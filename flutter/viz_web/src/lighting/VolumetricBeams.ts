import * as THREE from 'three';
import type { QualityTier } from '../protocol';
import type { RoomBounds } from '../scene/VenueScene';
import { MAX_SHADOW_TILES } from './ShadowAtlas';
import {
  MAX_STAGE_LIGHTS,
  type ActiveBeamSlot,
  type StageLightSystem,
} from './StageLightSystem';

export const MAX_INSTANCED_SHAFTS = 384;

export interface PrismFacetBasis {
  dir: [number, number, number];
  right: [number, number, number];
}

/**
 * Computes unit direction and orthonormal right vectors for each prism facet.
 * Matches the surface projection in stageMaterialPatch.ts and the Ultra
 * raymarcher so mid-air shafts land squarely on their floor/wall spots.
 */
export function computePrismFacetDirections(
  dir: readonly [number, number, number],
  right: readonly [number, number, number],
  facets: number,
  spreadRad: number,
  angleRad: number,
  linear: boolean
): PrismFacetBasis[] {
  const count = facets > 1.5 ? Math.max(2, Math.min(8, Math.round(facets))) : 1;
  if (count <= 1 || spreadRad <= 1e-4) {
    return [{ dir: [dir[0], dir[1], dir[2]], right: [right[0], right[1], right[2]] }];
  }

  // beamUp = normalize(cross(dir, right)) for right-handed (right, up, dir)
  let ux = dir[1] * right[2] - dir[2] * right[1];
  let uy = dir[2] * right[0] - dir[0] * right[2];
  let uz = dir[0] * right[1] - dir[1] * right[0];
  const uLen = Math.hypot(ux, uy, uz) || 1;
  ux /= uLen;
  uy /= uLen;
  uz /= uLen;

  const offsetTan = Math.tan(Math.min(0.95, spreadRad));
  const out: PrismFacetBasis[] = [];

  for (let k = 0; k < count; k++) {
    let ox: number;
    let oy: number;
    if (linear) {
      const u = count > 1 ? (k / (count - 1)) * 2 - 1 : 0;
      ox = Math.cos(angleRad) * u * offsetTan;
      oy = Math.sin(angleRad) * u * offsetTan;
    } else {
      const fa = angleRad + (k / count) * Math.PI * 2;
      ox = Math.cos(fa) * offsetTan;
      oy = Math.sin(fa) * offsetTan;
    }

    let fx = dir[0] + right[0] * ox + ux * oy;
    let fy = dir[1] + right[1] * ox + uy * oy;
    let fz = dir[2] + right[2] * ox + uz * oy;
    const fLen = Math.hypot(fx, fy, fz) || 1;
    fx /= fLen;
    fy /= fLen;
    fz /= fLen;

    // Build orthonormal right vector for the tilted facet shaft: right = normalize(cross(up, fDir))
    let rx = uy * fz - uz * fy;
    let ry = uz * fx - ux * fz;
    let rz = ux * fy - uy * fx;
    let rLen = Math.hypot(rx, ry, rz);
    if (rLen < 1e-4) {
      // Fallback if facet points near up
      rx = right[0];
      ry = right[1];
      rz = right[2];
      rLen = Math.hypot(rx, ry, rz) || 1;
    }
    rx /= rLen;
    ry /= rLen;
    rz /= rLen;

    out.push({
      dir: [fx, fy, fz],
      right: [rx, ry, rz],
    });
  }

  return out;
}

/**
 * Pure optical lateral chromatic dispersion tint for multi-facet glass prisms
 * and crisp dichroic beam edges. Outer rim shifts slightly warm (red),
 * inner edge shifts cool (blue-violet), preserving overall luminance.
 */
export function computePrismDispersionRgb(
  radialEdgeBias: number,
  prismFacets: number,
  edgeSoftness: number
): [number, number, number] {
  const soft = Math.max(0, Math.min(1, edgeSoftness));
  const bias = Math.max(-1, Math.min(1, radialEdgeBias));
  const prismBoost = prismFacets > 1.5 ? 0.22 : 0.08;
  const strength = prismBoost * (1 - soft * 0.72) * bias;
  return [
    Math.max(0.65, Math.min(1.35, 1 + strength)),
    1,
    Math.max(0.65, Math.min(1.35, 1 - strength)),
  ];
}

// ---------------------------------------------------------------------------
// Instanced volumetric shaft shader (Lite + Balanced):
// ONE single draw call for all active fixture beams AND all prism sub-shafts.
// Packed into 8 varying vectors so every desktop and mobile GPU links cleanly.
// Uses exact analytical ray-to-axis volumetric chord thickness so beams read
// as solid light shafts in haze with zero polygonal faceting.
// ---------------------------------------------------------------------------
const SHAFT_VERT = /* glsl */ `
attribute vec4 aOriginLen;
attribute vec4 aDirLens;
attribute vec4 aRightEndR;
attribute vec4 aColorA;
attribute vec4 aColorB;
attribute vec4 aParams;
attribute vec4 aOptics;

varying vec4 vWorldPosAlong;
varying vec4 vWorldNormAngle;
varying vec4 vOriginLen;
varying vec4 vDirLens;
varying vec4 vColorA;
varying vec4 vColorB;
varying vec4 vParamsEndR;
varying vec4 vOptics;
varying float vCollimation;

void main() {
  vec3 origin = aOriginLen.xyz;
  float beamLen = aOriginLen.w;
  vec3 dir = normalize( aDirLens.xyz );
  float lensR = aDirLens.w;
  vec3 rightAxis = normalize( aRightEndR.xyz );
  float endR = aRightEndR.w;
  vec3 upAxis = normalize( cross( dir, rightAxis ) );

  float zFrac = position.z;
  float r = mix( lensR, endR, zFrac );
  vec3 radial = rightAxis * position.x + upAxis * position.y;
  vec3 worldPos = origin + dir * ( zFrac * beamLen ) + radial * r;

  float slope = ( endR - lensR ) / max( beamLen, 0.1 );
  vec3 worldNorm = normalize( radial - dir * slope );

  vWorldPosAlong = vec4( worldPos, zFrac );
  vWorldNormAngle = vec4( worldNorm, atan( position.y, position.x ) );
  vOriginLen = vec4( origin, beamLen );
  vDirLens = vec4( dir, lensR );
  vColorA = aColorA;
  vColorB = aColorB;
  vParamsEndR = vec4( aParams.x, aParams.y, aParams.z, endR );
  vOptics = aOptics;
  vCollimation = aParams.w;

  gl_Position = projectionMatrix * viewMatrix * vec4( worldPos, 1.0 );
}
`;

const SHAFT_FRAG = /* glsl */ `
uniform float uHaze;
uniform float uTime;
uniform float uUseNoise;
uniform float uTierGain;
uniform vec3 uRoomMin;
uniform vec3 uRoomMax;
uniform sampler2D uShadowAtlas;
uniform mat4 uShadowMatrices[${MAX_SHADOW_TILES}];
uniform float uShadowsEnabled;

varying vec4 vWorldPosAlong;
varying vec4 vWorldNormAngle;
varying vec4 vOriginLen;
varying vec4 vDirLens;
varying vec4 vColorA;
varying vec4 vColorB;
varying vec4 vParamsEndR;
varying vec4 vOptics;
varying float vCollimation;

float hash31( vec3 p ) {
  p = fract( p * 0.1031 );
  p += dot( p, p.yzx + 33.33 );
  return fract( ( p.x + p.y ) * p.z );
}

float noise3( vec3 p ) {
  vec3 i = floor( p );
  vec3 f = fract( p );
  f = f * f * ( 3.0 - 2.0 * f );
  float n000 = hash31( i + vec3( 0, 0, 0 ) );
  float n100 = hash31( i + vec3( 1, 0, 0 ) );
  float n010 = hash31( i + vec3( 0, 1, 0 ) );
  float n110 = hash31( i + vec3( 1, 1, 0 ) );
  float n001 = hash31( i + vec3( 0, 0, 1 ) );
  float n101 = hash31( i + vec3( 1, 0, 1 ) );
  float n011 = hash31( i + vec3( 0, 1, 1 ) );
  float n111 = hash31( i + vec3( 1, 1, 1 ) );
  float nx00 = mix( n000, n100, f.x );
  float nx10 = mix( n010, n110, f.x );
  float nx01 = mix( n001, n101, f.x );
  float nx11 = mix( n011, n111, f.x );
  float nxy0 = mix( nx00, nx10, f.y );
  float nxy1 = mix( nx01, nx11, f.y );
  return mix( nxy0, nxy1, f.z );
}

mat4 selectShadowMatrix( int tileIndex ) {
  for ( int idx = 0; idx < ${MAX_SHADOW_TILES}; idx++ ) {
    if ( idx == tileIndex ) return uShadowMatrices[idx];
  }
  return mat4( 1.0 );
}

float evalShaftShadowPoint( mat4 shMat, vec2 tileOrigin, vec3 worldPos ) {
  vec4 clip = shMat * vec4( worldPos, 1.0 );
  if ( clip.w <= 0.001 ) return 1.0;
  vec3 ndc = clip.xyz / clip.w;
  vec2 tileUv = ndc.xy * 0.5 + 0.5;
  float depth = ndc.z * 0.5 + 0.5;
  if ( tileUv.x <= 0.01 || tileUv.x >= 0.99 || tileUv.y <= 0.01 || tileUv.y >= 0.99 || depth >= 1.0 ) {
    return 1.0;
  }
  vec2 atlasUv = ( tileOrigin + tileUv ) * 0.25;
  return ( depth - 0.0014 <= texture2D( uShadowAtlas, atlasUv ).r ) ? 1.0 : 0.0;
}

void main() {
  vec3 worldPos = vWorldPosAlong.xyz;
  float along = vWorldPosAlong.w;
  vec3 worldNormal = vWorldNormAngle.xyz;
  float angle = vWorldNormAngle.w;
  vec3 origin = vOriginLen.xyz;
  float beamLen = vOriginLen.w;
  vec3 dir = normalize( vDirLens.xyz );
  float lensR = vDirLens.w;
  float endR = vParamsEndR.w;
  float corePower = vParamsEndR.x;
  float goboStreak = vParamsEndR.y;
  float goboRot = vParamsEndR.z;
  int shadowTile = int( floor( vOptics.x + 0.5 ) );
  float edgeSoftness = clamp( vOptics.y, 0.0, 1.0 );

  // Clip cleanly at room interior walls, floor and ceiling with a silky 36 cm melt
  // so beams blend seamlessly into bright floor/wall pools without a plastic ring lip.
  vec3 dMin = worldPos - uRoomMin;
  vec3 dMax = uRoomMax - worldPos;
  float minEdge = min( min( min( dMin.x, dMin.y ), dMin.z ), min( min( dMax.x, dMax.y ), dMax.z ) );
  if ( minEdge <= -0.015 ) discard;
  float roomFade = pow( smoothstep( -0.015, 0.36, minEdge ), 0.85 );

  vec3 toFrag = worldPos - cameraPosition;
  float fragDist = length( toFrag );
  vec3 rd = toFrag / max( fragDist, 1e-4 );

  // Analytical closest approach of camera view ray to the beam centerline.
  // Gives exact cylindrical/conical volumetric chord thickness independent of mesh segments.
  vec3 w0 = cameraPosition - origin;
  float b = dot( rd, dir );
  float sinSq = max( 1.0 - b * b, 1e-4 );
  float d = dot( w0, dir );
  float e = dot( w0, rd );
  float zClosest = clamp( ( d - b * e ) / sinSq, 0.0, beamLen );
  float tRay = max( ( b * d - e ) / sinSq, 0.0 );
  vec3 pRay = cameraPosition + rd * tRay;
  vec3 pAxis = origin + dir * zClosest;
  float radialDist = length( pRay - pAxis );

  // Blend cleanly to surface-normal falloff when viewing almost straight down the barrel
  float endOnBlend = smoothstep( 0.015, 0.16, sinSq );
  float zEval = mix( along * beamLen, zClosest, endOnBlend );
  float zFrac = clamp( zEval / max( beamLen, 0.1 ), 0.0, 1.0 );
  float localR = mix( lensR, endR, zFrac );
  float normR = clamp( radialDist / max( localR, 0.005 ), 0.0, 1.0 );
  float chordAnalytical = sqrt( max( 0.0, 1.0 - normR * normR ) );
  float ndotv = abs( dot( normalize( worldNormal ), -rd ) );
  float chord = mix( clamp( ndotv, 0.0, 1.0 ), chordAnalytical, endOnBlend );

  // Balanced-tier volumetric beam occlusion via 7-tap ShadowAtlas chord sampling
  // (Lite skips completely: uShadowsEnabled == 0.0).
  float shadowVis = 1.0;
  if ( uShadowsEnabled > 0.5 && shadowTile >= 0 && shadowTile < ${MAX_SHADOW_TILES} ) {
    mat4 shMat = selectShadowMatrix( shadowTile );
    float colIdx = float( shadowTile - ( shadowTile / 4 ) * 4 );
    float rowIdx = float( shadowTile / 4 );
    vec2 tileOrigin = vec2( colIdx, rowIdx );
    float r2 = max( 0.0, localR * localR - radialDist * radialDist );
    float halfChord = min( sqrt( r2 ) / sqrt( sinSq ), max( localR * 1.35, 0.35 ) );
    vec3 chordCenter = mix( worldPos, pRay, endOnBlend );
    float jitter = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) );
    float visSum = 0.0;
    for ( int k = 0; k < 7; k++ ) {
      float u = ( ( float( k ) + jitter ) / 7.0 ) * 2.0 - 1.0;
      vec3 sp = chordCenter + rd * ( u * halfChord * 0.92 );
      visSum += evalShaftShadowPoint( shMat, tileOrigin, sp );
    }
    shadowVis = visSum / 7.0;
    if ( shadowVis <= 0.01 ) discard;
  }

  // Velvety two-zone optical beam profile (crisp collimated core + Gaussian haze shoulder)
  float edgeInner = mix( 0.74, 0.16, edgeSoftness );
  float crispEdge = smoothstep( 1.0, edgeInner, normR );
  float gaussShoulder = exp( -normR * normR * mix( 2.1, 3.8, edgeSoftness ) );
  float solidWall = mix( pow( chord, mix( 0.58, 1.38, edgeSoftness ) ) * gaussShoulder, crispEdge * ( 0.45 + 0.55 * gaussShoulder ), mix( 0.58, 0.22, edgeSoftness ) );
  float axialCore = pow( chord, max( 2.2, corePower * mix( 1.08, 1.56, edgeSoftness ) ) );

  // Calibrated inverse-square photometric falloff along throw length (hot near lens, true 1/d^2 taper)
  float lengthCoreFalloff = 1.0 / ( 0.44 + 0.24 * zEval + 0.052 * zEval * zEval );
  float profile = solidWall * mix( 0.64, 0.54, edgeSoftness ) + axialCore * ( 0.46 + 0.92 * lengthCoreFalloff );

  // Conservation of flux along the shaft: brightness falls smoothly as beam cross-section expands
  float widthRatio = clamp( lensR / max( localR, lensR ), 0.0, 1.0 );
  float widthFalloff = pow( widthRatio, 0.54 );
  float tipFade = smoothstep( 0.0, 0.03, zEval );
  float rangeFade = pow( clamp( 1.0 - zFrac * zFrac, 0.0, 1.0 ), 0.85 );
  float camNearFade = smoothstep( 0.22, 1.05, fragDist );

  // Henyey-Greenstein forward scattering in haze (looking toward rig brightens shafts)
  float cosView = dot( rd, dir );
  float g = 0.60;
  float hg = ( 1.0 - g * g ) / ( 12.56637 * pow( max( 1.0 + g * g - 2.0 * g * cosView, 0.07 ), 1.5 ) );
  float scatter = mix( 0.72, 1.68, clamp( hg * 1.55, 0.0, 1.0 ) );

  // Height-stratified + multi-octave slow drifting volumetric haze turbulence
  float heightStrat = mix( 1.16, 0.78, smoothstep( 0.25, max( uRoomMax.y - 0.25, 1.0 ), worldPos.y ) );
  float modFactor = heightStrat;
  if ( uUseNoise > 0.5 ) {
    vec3 np1 = worldPos * 0.24 + vec3( uTime * 0.044, uTime * 0.018, -uTime * 0.030 );
    vec3 np2 = worldPos * 0.68 + vec3( -uTime * 0.028, uTime * 0.036, uTime * 0.024 );
    float drift = noise3( np1 ) * 0.62 + noise3( np2 ) * 0.38;
    float driftDepth = mix( 0.20, 0.42, clamp( uHaze, 0.0, 1.0 ) );
    modFactor *= mix( 1.0 - driftDepth, 1.0 + driftDepth, drift );
  }

  // Subtle angular gobo ray structure when a gobo is active without prism
  if ( goboStreak > 0.5 ) {
    float s = 0.5 + 0.5 * cos( ( angle + goboRot ) * 6.0 );
    modFactor *= mix( 0.66, 1.20, s );
  }

  float splitMix = vColorA.w;
  float split = splitMix > 0.01 ? smoothstep( -0.22, 0.22, cos( angle ) ) * clamp( splitMix * 2.0, 0.0, 1.0 ) : 0.0;
  vec3 baseCol = mix( vColorA.rgb, vColorB.rgb, split );
  // Subtle dichroic edge dispersion on crisp profiles & prism shafts
  float edgeRim = smoothstep( 0.68, 0.98, normR ) * ( 1.0 - edgeSoftness * 0.72 );
  float dispSign = sin( angle + goboRot );
  baseCol *= vec3( 1.0 + edgeRim * dispSign * 0.14, 1.0, 1.0 - edgeRim * dispSign * 0.14 );

  // Incandescent white-hot core confined near lens aperture so mid/far shafts stay richly saturated
  float nearLens = smoothstep( 3.2, 0.22, zEval );
  float hotCore = pow( chord, 4.4 ) * nearLens * clamp( 0.58 + vCollimation * 0.24, 0.5, 1.15 ) * mix( 1.0, 0.48, edgeSoftness );
  vec3 col = mix( baseCol, vec3( 1.0 ), clamp( hotCore * 0.52, 0.0, 0.52 ) ) + baseCol * ( hotCore * 0.36 );

  float hazeCurve = pow( clamp( uHaze, 0.0, 1.0 ), 1.12 );
  float alpha = vColorB.w * hazeCurve * uTierGain * profile * widthFalloff * tipFade * rangeFade * roomFade * camNearFade * scatter * modFactor * shadowVis;
  if ( alpha <= 0.0005 ) discard;

  gl_FragColor = vec4( col * alpha, 1.0 );
}
`;

// ---------------------------------------------------------------------------
// Instanced camera-facing optical lens flare & Ultra starburst billboard shader
// (1 draw call for all lit heads; feeds HDR peak into Ultra 7-mip bloom)
// ---------------------------------------------------------------------------
const FLARE_VERT = /* glsl */ `
attribute vec4 aFlarePosScale;
attribute vec4 aFlareColorAlpha;
attribute vec4 aFlareDirAngle;

uniform float uUltraFlare;

varying vec2 vUv;
varying vec3 vColor;
varying float vAlpha;
varying float vFacing;

void main() {
  vUv = uv;
  vec3 flarePos = aFlarePosScale.xyz;
  vec3 beamDir = normalize( aFlareDirAngle.xyz );
  float outerAngle = aFlareDirAngle.w;

  vec3 toCam = normalize( cameraPosition - flarePos );
  float facing = dot( beamDir, toCam );
  float cosCone = cos( min( 1.42, outerAngle + 0.34 ) );
  float viewAlign = smoothstep( cosCone - 0.42, min( 0.995, cosCone + 0.22 ), facing );
  float directGlare = pow( max( facing, 0.0 ), 5.0 );

  // Luminous corona off-axis; blossoms into crisp optical starburst + anamorphic flare facing camera
  float dynScale = aFlarePosScale.w * mix( 0.52, 1.52 + directGlare * 0.62 * uUltraFlare, viewAlign );
  vColor = aFlareColorAlpha.rgb;
  vAlpha = aFlareColorAlpha.a * mix( 0.34, 1.05 + directGlare * 1.25 * uUltraFlare, viewAlign );
  vFacing = viewAlign * ( 0.38 + 0.62 * directGlare );

  vec3 camRight = vec3( viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0] );
  vec3 camUp = vec3( viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1] );
  // Nudge 6 cm forward along beam axis so the fixture's own bezel never clips its flare
  vec3 worldPos = flarePos + beamDir * 0.06 + ( camRight * position.x + camUp * position.y ) * dynScale;

  gl_Position = projectionMatrix * viewMatrix * vec4( worldPos, 1.0 );
}
`;

const FLARE_FRAG = /* glsl */ `
uniform float uUltraFlare;

varying vec2 vUv;
varying vec3 vColor;
varying float vAlpha;
varying float vFacing;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length( p );
  if ( r >= 1.0 ) discard;

  // Blazing optical core + soft atmospheric corona halo + subtle chromatic ring
  float core = exp( -r * r * 38.0 );
  float halo = pow( max( 0.0, 1.0 - r ), 2.9 ) * 0.58;
  float ring = exp( -pow( ( r - 0.34 ) * 9.5, 2.0 ) ) * 0.14 * vFacing;

  float rays = 0.0;
  float streak = 0.0;
  if ( uUltraFlare > 0.5 && vFacing > 0.06 ) {
    // 6-point camera-aperture diffraction starburst + delicate anamorphic horizontal streak
    float ang = atan( p.y, p.x );
    float star6 = pow( abs( cos( ang * 3.0 ) ), 22.0 );
    rays = star6 * pow( max( 0.0, 1.0 - r ), 1.9 ) * 0.78 * vFacing;
    streak = exp( -abs( p.y ) * 26.0 ) * pow( max( 0.0, 1.0 - abs( p.x ) ), 1.8 ) * 0.52 * vFacing;
  }

  float mask = core * 1.55 + halo + ring + rays + streak;
  float a = mask * vAlpha;
  if ( a <= 0.001 ) discard;

  vec3 col = mix( vColor, vec3( 1.0 ), clamp( core * 0.85, 0.0, 0.9 ) );
  gl_FragColor = vec4( col * a, 1.0 );
}
`;

// ---------------------------------------------------------------------------
// Ultra tier: half-res cone-bounded volumetric raymarcher with analytical
// ray-cone entry clamping, physical lens aperture, mid-air gobos, circular &
// linear prism splits, and shadow atlas occlusion (GLSL3).
// ---------------------------------------------------------------------------
const ULTRA_RAYMARCH_VERT = /* glsl */ `
in vec4 aUltraOriginLen;
in vec4 aUltraQuat;
in vec4 aUltraMeta;

out vec3 vWorldPos;
out vec4 vClipPos;
flat out int vLightSlot;
flat out float vLensRadius;
flat out float vCollimation;

vec3 rotateByQuat( vec3 v, vec4 q ) {
  vec3 t = 2.0 * cross( q.xyz, v );
  return v + q.w * t + cross( q.xyz, t );
}

void main() {
  vec3 scaled = vec3( position.xy * aUltraMeta.x, position.z * aUltraOriginLen.w );
  vec3 worldPos = aUltraOriginLen.xyz + rotateByQuat( scaled, aUltraQuat );
  vWorldPos = worldPos;
  vClipPos = projectionMatrix * viewMatrix * vec4( worldPos, 1.0 );
  vLightSlot = int( floor( aUltraMeta.w + 0.5 ) );
  vLensRadius = aUltraMeta.y;
  vCollimation = aUltraMeta.z;
  gl_Position = vClipPos;
}
`;

const ULTRA_RAYMARCH_FRAG = /* glsl */ `
precision highp float;
precision highp sampler2D;

uniform sampler2D uStageLightState;
uniform sampler2D uGoboAtlas;
uniform sampler2D uShadowAtlas;
uniform mat4 uShadowMatrices[${MAX_SHADOW_TILES}];
uniform float uShadowsEnabled;
uniform sampler2D uSceneDepth;
uniform mat4 uInvProjection;
uniform mat4 uInvView;
uniform float uCameraNear;
uniform float uCameraFar;
uniform float uHaze;
uniform float uTime;
uniform vec3 uRoomMin;
uniform vec3 uRoomMax;

in vec3 vWorldPos;
in vec4 vClipPos;
flat in int vLightSlot;
flat in float vLensRadius;
flat in float vCollimation;
out vec4 fragColor;

float hash31( vec3 p ) {
  p = fract( p * 0.1031 );
  p += dot( p, p.yzx + 33.33 );
  return fract( ( p.x + p.y ) * p.z );
}

float noise3( vec3 p ) {
  vec3 i = floor( p );
  vec3 f = fract( p );
  f = f * f * ( 3.0 - 2.0 * f );
  return mix(
    mix( mix( hash31( i ), hash31( i + vec3(1,0,0) ), f.x ),
         mix( hash31( i + vec3(0,1,0) ), hash31( i + vec3(1,1,0) ), f.x ), f.y ),
    mix( mix( hash31( i + vec3(0,0,1) ), hash31( i + vec3(1,0,1) ), f.x ),
         mix( hash31( i + vec3(0,1,1) ), hash31( i + vec3(1,1,1) ), f.x ), f.y ),
    f.z
  );
}

float sampleShadow( int tileIndex, vec3 worldPos ) {
  if ( uShadowsEnabled < 0.5 || tileIndex < 0 || tileIndex >= ${MAX_SHADOW_TILES} ) {
    return 1.0;
  }
  vec4 clip = uShadowMatrices[tileIndex] * vec4( worldPos, 1.0 );
  if ( clip.w <= 0.001 ) return 1.0;
  vec3 ndc = clip.xyz / clip.w;
  vec2 tileUv = ndc.xy * 0.5 + 0.5;
  float depth = ndc.z * 0.5 + 0.5;
  if ( tileUv.x <= 0.01 || tileUv.x >= 0.99 || tileUv.y <= 0.01 || tileUv.y >= 0.99 || depth >= 1.0 ) {
    return 1.0;
  }
  float col = float( tileIndex - ( tileIndex / 4 ) * 4 );
  float row = float( tileIndex / 4 );
  vec2 atlasUv = ( vec2( col, row ) + tileUv ) * 0.25;
  return ( depth - 0.0014 <= texture( uShadowAtlas, atlasUv ).r ) ? 1.0 : 0.0;
}

float sampleGobo( vec2 localProj, float tanOuter, vec4 goboRect, float goboRot, float focusLod ) {
  if ( goboRect.z <= 0.0001 ) return 1.0;
  vec2 norm = localProj / max( tanOuter, 0.001 );
  if ( dot( norm, norm ) > 1.0 ) return 0.0;
  float c = cos( goboRot );
  float s = sin( goboRot );
  vec2 rot = vec2( norm.x * c - norm.y * s, norm.x * s + norm.y * c );
  vec2 uv = rot * 0.5 + 0.5;
  return textureLod( uGoboAtlas, goboRect.xy + clamp( uv, 0.0, 1.0 ) * goboRect.zw, focusLod ).r;
}

// Ray-box intersection against room interior
vec2 intersectBox( vec3 ro, vec3 rd, vec3 bmin, vec3 bmax ) {
  vec3 inv = 1.0 / ( rd + vec3( 1e-6 ) );
  vec3 t0 = ( bmin - ro ) * inv;
  vec3 t1 = ( bmax - ro ) * inv;
  vec3 tmin = min( t0, t1 );
  vec3 tmax = max( t0, t1 );
  float enter = max( max( tmin.x, tmin.y ), tmin.z );
  float exit = min( min( tmax.x, tmax.y ), tmax.z );
  return vec2( enter, exit );
}

// Exact analytical ray-cone [tEnter, tExit] interval so all 32 raymarch steps
// pack densely inside the actual beam chord thickness (eliminates grain/streaks
// and produces razor-crisp optical edges across 60x80 ft venues).
vec2 intersectConeInterval( vec3 ro, vec3 rd, vec3 apex, vec3 axis, float cosBound, float tMin, float tMax ) {
  vec3 co = ro - apex;
  float dv = dot( rd, axis );
  float cv = dot( co, axis );
  float cos2 = cosBound * cosBound;

  float a = dv * dv - cos2;
  float b = 2.0 * ( dv * cv - cos2 * dot( rd, co ) );
  float c = cv * cv - cos2 * dot( co, co );
  float disc = b * b - 4.0 * a * c;

  float cuts[4];
  int n = 0;
  cuts[n++] = tMin;

  if ( disc >= 0.0 ) {
    float sqrtDisc = sqrt( disc );
    if ( abs( a ) > 1e-5 ) {
      float inv2a = 0.5 / a;
      float r0 = ( -b - sqrtDisc ) * inv2a;
      float r1 = ( -b + sqrtDisc ) * inv2a;
      if ( r0 > r1 ) {
        float tmp = r0;
        r0 = r1;
        r1 = tmp;
      }
      if ( r0 > tMin && r0 < tMax && ( cv + dv * r0 ) > 0.0 ) cuts[n++] = r0;
      if ( r1 > tMin && r1 < tMax && ( cv + dv * r1 ) > 0.0 ) cuts[n++] = r1;
    } else if ( abs( b ) > 1e-5 ) {
      float r0 = -c / b;
      if ( r0 > tMin && r0 < tMax && ( cv + dv * r0 ) > 0.0 ) cuts[n++] = r0;
    }
  }
  cuts[n++] = tMax;

  float outStart = tMax;
  float outEnd = tMin;
  for ( int i = 0; i < 3; i++ ) {
    if ( i >= n - 1 ) break;
    float s0 = cuts[i];
    float s1 = cuts[i + 1];
    float mid = 0.5 * ( s0 + s1 );
    float cm = cv + dv * mid;
    vec3 pm = co + rd * mid;
    if ( cm > 0.0 && cm * cm >= cos2 * dot( pm, pm ) ) {
      outStart = min( outStart, s0 );
      outEnd = max( outEnd, s1 );
    }
  }
  return vec2( outStart, outEnd );
}

void main() {
  vec4 t0 = texelFetch( uStageLightState, ivec2( 0, vLightSlot ), 0 );
  float intensity = t0.w;
  if ( intensity <= 0.001 || uHaze <= 0.001 ) discard;

  vec4 t1 = texelFetch( uStageLightState, ivec2( 1, vLightSlot ), 0 );
  vec4 t2 = texelFetch( uStageLightState, ivec2( 2, vLightSlot ), 0 );
  vec4 t3 = texelFetch( uStageLightState, ivec2( 3, vLightSlot ), 0 );
  vec4 t4 = texelFetch( uStageLightState, ivec2( 4, vLightSlot ), 0 );
  vec4 t5 = texelFetch( uStageLightState, ivec2( 5, vLightSlot ), 0 );
  vec4 t6 = texelFetch( uStageLightState, ivec2( 6, vLightSlot ), 0 );
  vec4 t7 = texelFetch( uStageLightState, ivec2( 7, vLightSlot ), 0 );

  vec2 screenUv = ( vClipPos.xy / vClipPos.w ) * 0.5 + 0.5;
  float rawDepth = texture( uSceneDepth, screenUv ).r;
  vec3 ro = cameraPosition;
  vec3 toBack = vWorldPos - ro;
  float tBack = length( toBack );
  vec3 rd = toBack / max( tBack, 0.0001 );

  // Reconstruct scene world hit distance along this ray
  vec4 ndcScene = vec4( screenUv * 2.0 - 1.0, rawDepth * 2.0 - 1.0, 1.0 );
  vec4 viewScene = uInvProjection * ndcScene;
  viewScene /= max( viewScene.w, 1e-5 );
  vec3 worldScene = ( uInvView * viewScene ).xyz;
  float tScene = rawDepth < 0.9999 ? length( worldScene - ro ) : tBack;

  vec2 roomHit = intersectBox( ro, rd, uRoomMin, uRoomMax );
  float tStart = max( 0.08, roomHit.x );
  float tEnd = min( min( tBack, tScene ), roomHit.y );
  if ( tEnd <= tStart ) discard;

  vec3 lPos = t0.xyz;
  vec3 beamDir = t1.xyz;
  float cosOuter = t1.w;
  vec3 beamRight = t2.xyz;
  float cosInner = t2.w;
  vec3 beamUp = normalize( cross( beamDir, beamRight ) );
  float rangeM = max( t7.y, 0.5 );
  int shadowTile = int( floor( t7.x + 0.5 ) );
  int flags = int( t7.w + 0.5 );
  bool isLinearPrism = ( flags & 8 ) != 0;

  float outerHalf = acos( clamp( cosOuter, -1.0, 1.0 ) );
  float tanOuter = sqrt( max( 1.0 - cosOuter * cosOuter, 0.0001 ) ) / max( cosOuter, 0.05 );
  float tanInner = sqrt( max( 1.0 - cosInner * cosInner, 0.0001 ) ) / max( cosInner, 0.05 );
  float focusLod = max( t4.w, 2.3 );
  float prismFacets = t6.y;
  float prismSpread = t6.z;
  float prismRot = t6.w;
  float offsetTan = tan( prismSpread );

  // Tighten march interval to exact [tEnter, tExit] of the beam bounding cone
  float boundHalf = min( 1.38, outerHalf + ( prismFacets > 1.5 ? prismSpread : 0.0 ) + 0.015 );
  float cosBound = cos( boundHalf );
  float tanBound = max( tan( boundHalf ), 0.025 );
  vec3 virtualApex = lPos - beamDir * ( ( vLensRadius + 0.04 ) / tanBound );
  vec2 coneHit = intersectConeInterval( ro, rd, virtualApex, beamDir, cosBound, tStart, tEnd );
  tStart = max( tStart, coneHit.x );
  tEnd = min( tEnd, coneHit.y );
  if ( tEnd <= tStart + 0.002 ) discard;

  // Low-discrepancy interleaved jitter with 32 densely-packed steps inside the cone
  float jitter = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) );
  const int STEPS = 32;
  float stepLen = ( tEnd - tStart ) / float( STEPS );

  // Henyey-Greenstein forward scattering phase (stronger cinematic backlight glow in haze)
  float cosView = dot( rd, beamDir );
  float g = 0.62;
  float phase = ( 1.0 - g * g ) / ( 12.56637 * pow( max( 1.0 + g * g - 2.0 * g * cosView, 0.055 ), 1.5 ) );
  phase = mix( 0.26, phase, 0.72 );

  float effectiveOuterTan = prismFacets > 1.5 ? tanOuter * 0.80 : tanOuter;
  float lensR = prismFacets > 1.5 ? vLensRadius * 0.68 : vLensRadius;
  float edgeSoftness = clamp( t7.z, 0.0, 1.0 );
  // Velvety optical beam edge: distinct collimated profile (0.76) vs plush wash (0.16), zero plastic rim
  float edgeSharpness = mix( 0.76, 0.16, edgeSoftness );
  float coreExp = mix( 2.1, 3.6, edgeSoftness );

  vec3 accum = vec3( 0.0 );
  for ( int s = 0; s < STEPS; s++ ) {
    float t = tStart + ( float( s ) + jitter ) * stepLen;
    vec3 p = ro + rd * t;
    vec3 toP = p - lPos;
    float distSq = dot( toP, toP );
    if ( distSq >= rangeM * rangeM || distSq < 0.002 ) continue;
    float zAxis = dot( toP, beamDir );
    if ( zAxis <= 0.01 ) continue;

    // Account for physical lens aperture so narrow 2-4 deg zoom beams stay solid out of the lens
    vec2 localXY = vec2( dot( toP, beamRight ), dot( toP, beamUp ) );
    float localOuterR = lensR + zAxis * effectiveOuterTan;
    float localInnerR = localOuterR * edgeSharpness;
    vec2 localProj = localXY / max( zAxis, 0.05 );

    float mask = 0.0;
    float coreEnergy = 0.0;
    float dispAccum = 0.0;
    if ( prismFacets > 1.5 ) {
      int facets = int( clamp( prismFacets + 0.5, 2.0, 8.0 ) );
      float gain = 1.0 / pow( float( facets ), 0.48 );
      for ( int k = 0; k < 8; k++ ) {
        if ( k >= facets ) break;
        vec2 fCenter;
        if ( isLinearPrism ) {
          float u = ( float( k ) / max( float( facets - 1 ), 1.0 ) ) * 2.0 - 1.0;
          fCenter = vec2( cos( prismRot ), sin( prismRot ) ) * ( u * offsetTan * zAxis );
        } else {
          float fa = prismRot + ( float( k ) / float( facets ) ) * 6.2831853;
          fCenter = vec2( cos( fa ), sin( fa ) ) * ( offsetTan * zAxis );
        }
        vec2 fpXY = localXY - fCenter;
        float rXY = length( fpXY );
        float spot = 1.0 - smoothstep( localInnerR, localOuterR, rXY );
        if ( spot > 0.005 ) {
          vec2 fpAngle = fpXY / max( zAxis, 0.05 );
          float gVal = mix( 0.56, 1.0, sampleGobo( fpAngle, effectiveOuterTan, t5, t6.x, focusLod ) );
          float rNorm = clamp( rXY / max( localOuterR, 0.008 ), 0.0, 1.0 );
          float axialCore = pow( max( 0.0, 1.0 - rNorm * rNorm ), coreExp );
          float fW = spot * ( mix( 0.82, 0.56, edgeSoftness ) + mix( 0.58, 0.82, edgeSoftness ) * axialCore ) * gVal * gain;
          mask += fW;
          coreEnergy += axialCore * spot * gain;
          // Radial prism chromatic dispersion: outer side shifts warm (red), inner shifts cool (blue-violet)
          float fLen = length( fCenter );
          float radialAlign = fLen > 0.0005 && rXY > 0.0005 ? dot( fpXY / rXY, fCenter / fLen ) : 0.0;
          dispAccum += radialAlign * smoothstep( 0.42, 0.98, rNorm ) * fW;
        }
      }
    } else {
      float rXY = length( localXY );
      float spot = 1.0 - smoothstep( localInnerR, localOuterR, rXY );
      if ( spot > 0.005 ) {
        float gVal = mix( 0.56, 1.0, sampleGobo( localProj, effectiveOuterTan, t5, t6.x, focusLod ) );
        float rNorm = clamp( rXY / max( localOuterR, 0.008 ), 0.0, 1.0 );
        float axialCore = pow( max( 0.0, 1.0 - rNorm * rNorm ), coreExp );
        mask = spot * ( mix( 0.82, 0.52, edgeSoftness ) + mix( 0.62, 0.92, edgeSoftness ) * axialCore ) * gVal;
        coreEnergy = axialCore * spot;
        // Subtle dichroic fringe on crisp gobo/spot outer perimeter
        dispAccum = smoothstep( 0.72, 0.98, rNorm ) * ( 1.0 - edgeSoftness ) * 0.35 * mask;
      }
    }
    if ( mask <= 0.002 ) continue;

    float sh = sampleShadow( shadowTile, p );
    if ( sh <= 0.01 ) continue;

    float dist = sqrt( distSq );
    float rangeRatio = clamp( dist / rangeM, 0.0, 1.0 );
    float rSq = rangeRatio * rangeRatio;
    // Calibrated inverse-square photometric falloff along the beam + cross-sectional area conservation
    float crossWidth = max( localOuterR, 0.045 );
    float lengthCoreFalloff = 1.0 / ( 0.42 + 0.22 * zAxis + 0.044 * zAxis * zAxis );
    float atten = clamp( 1.0 - rSq * rSq, 0.0, 1.0 ) * ( 0.35 + 1.05 * lengthCoreFalloff ) / ( 0.12 + crossWidth * crossWidth * 2.4 + 0.018 * dist );

    // Height-stratified + multi-octave slow drifting volumetric haze clouds (billowing 3m + fine 1.1m wisps)
    float heightStrat = mix( 1.18, 0.74, smoothstep( 0.25, max( uRoomMax.y - 0.25, 1.0 ), p.y ) );
    vec3 np1 = p * 0.24 + vec3( uTime * 0.042, uTime * 0.018, -uTime * 0.030 );
    vec3 np2 = p * 0.68 + vec3( -uTime * 0.026, uTime * 0.034, uTime * 0.022 );
    float drift = noise3( np1 ) * 0.62 + noise3( np2 ) * 0.38;
    float driftAmp = mix( 0.22, 0.44, clamp( uHaze, 0.0, 1.0 ) );
    float density = mix( 1.0 - driftAmp, 1.0 + driftAmp, drift ) * heightStrat;

    float splitF = t3.w > 0.01 ? smoothstep( -tanOuter * 0.15, tanOuter * 0.15, localProj.x ) * clamp( t3.w * 2.0, 0.0, 1.0 ) : 0.0;
    vec3 baseCol = mix( t3.rgb, t4.rgb, splitF );
    // Apply optical chromatic dispersion across prism facets and crisp dichroic edges
    float dispBias = clamp( dispAccum / max( mask, 0.005 ), -1.0, 1.0 );
    float dispScale = ( prismFacets > 1.5 ? 0.24 : 0.10 ) * ( 1.0 - edgeSoftness * 0.72 ) * dispBias;
    baseCol *= vec3( 1.0 + dispScale, 1.0, 1.0 - dispScale );
    // Keep rich chromatic color along the shaft; confine incandescent white core tightly near the lens
    float nearLens = smoothstep( 3.2, 0.24, zAxis );
    float hotWhite = clamp( pow( coreEnergy, 1.3 ) * nearLens * 0.48, 0.0, 0.50 );
    vec3 col = mix( baseCol, vec3( 1.0 ), hotWhite );

    // Silky contact melt near solid floor/walls so volumetric shafts blend smoothly into bright floor pools
    float contactFade = pow( smoothstep( 0.0, 0.42, tScene - t ), 0.85 );
    accum += col * ( intensity * atten * mask * sh * density * contactFade * stepLen );
  }

  float hazeCurve = pow( clamp( uHaze, 0.0, 1.0 ), 1.12 );
  vec3 finalRgb = accum * ( hazeCurve * phase * 0.128 * vCollimation );
  if ( dot( finalRgb, vec3( 1.0 ) ) <= 0.0002 ) discard;
  fragColor = vec4( finalRgb, 1.0 );
}
`;

/**
 * Tiered volumetric beam system:
 * - Lite (phone tier): 1 instanced draw call for ALL solid haze shafts + true
 *   multi-shaft prism splits (circular & linear, zero 3D noise) + 1 instanced
 *   lens-flare draw call.
 * - Balanced: 1 instanced draw call for ALL solid haze shafts + true multi-shaft
 *   prism splits + animated 3D volumetric haze noise + gobo streaks + 1 instanced
 *   lens-flare draw call.
 * - Ultra: 1 instanced half-res ray-cone clamped 32-step volumetric raymarcher
 *   with physical lens aperture, mid-air gobos, circular & linear prisms, and
 *   shadow atlas occlusion.
 * - Optional lineMode for thin crisp aiming rays.
 */
export class VolumetricBeams {
  public readonly group = new THREE.Group();
  public readonly ultraScene = new THREE.Scene();

  private readonly shaftGeo: THREE.InstancedBufferGeometry;
  private readonly shaftMat: THREE.ShaderMaterial;
  private readonly shaftMesh: THREE.Mesh;
  private readonly attrOriginLen: THREE.InstancedBufferAttribute;
  private readonly attrDirLens: THREE.InstancedBufferAttribute;
  private readonly attrRightEndR: THREE.InstancedBufferAttribute;
  private readonly attrColorA: THREE.InstancedBufferAttribute;
  private readonly attrColorB: THREE.InstancedBufferAttribute;
  private readonly attrParams: THREE.InstancedBufferAttribute;
  private readonly attrOptics: THREE.InstancedBufferAttribute;

  private readonly flareGeo: THREE.InstancedBufferGeometry;
  private readonly flareMat: THREE.ShaderMaterial;
  private readonly flareMesh: THREE.Mesh;
  private readonly flareTexture: THREE.CanvasTexture;
  private readonly attrFlarePosScale: THREE.InstancedBufferAttribute;
  private readonly attrFlareColorAlpha: THREE.InstancedBufferAttribute;
  private readonly attrFlareDirAngle: THREE.InstancedBufferAttribute;

  private readonly ultraGeo: THREE.InstancedBufferGeometry;
  private readonly ultraMat: THREE.ShaderMaterial;
  private readonly ultraMesh: THREE.Mesh;
  private readonly attrUltraOriginLen: THREE.InstancedBufferAttribute;
  private readonly attrUltraQuat: THREE.InstancedBufferAttribute;
  private readonly attrUltraMeta: THREE.InstancedBufferAttribute;
  private readonly closedConeGeo: THREE.BufferGeometry;
  private readonly lineSegments: THREE.LineSegments;
  private readonly linePositions: Float32Array;
  private readonly lineColors: Float32Array;

  private readonly roomMin = new THREE.Vector3(-9, 0, -12);
  private readonly roomMax = new THREE.Vector3(9, 4.5, 12);
  private roomDiagM = 30.5;
  private tier: QualityTier = 'balanced';
  private haze = 0.55;
  private lineMode = false;

  private readonly tmpQuat = new THREE.Quaternion();
  private readonly tmpZ = new THREE.Vector3(0, 0, 1);
  private readonly tmpEnd = new THREE.Vector3();
  private readonly tmpInvProj = new THREE.Matrix4();
  private readonly tmpInvView = new THREE.Matrix4();

  constructor(lightSystem: StageLightSystem) {
    this.group.name = 'VolumetricBeams';

    // Unit open-ended cylinder along +Z (z in 0..1, xy on unit circle) for instanced shafts
    const baseCyl = new THREE.CylinderGeometry(1, 1, 1, 16, 1, true);
    baseCyl.translate(0, -0.5, 0);
    baseCyl.rotateX(-Math.PI * 0.5);

    this.shaftGeo = new THREE.InstancedBufferGeometry();
    this.shaftGeo.index = baseCyl.index;
    this.shaftGeo.attributes.position = baseCyl.attributes.position;
    this.shaftGeo.instanceCount = 0;

    this.attrOriginLen = new THREE.InstancedBufferAttribute(
      new Float32Array(MAX_INSTANCED_SHAFTS * 4),
      4
    );
    this.attrDirLens = new THREE.InstancedBufferAttribute(
      new Float32Array(MAX_INSTANCED_SHAFTS * 4),
      4
    );
    this.attrRightEndR = new THREE.InstancedBufferAttribute(
      new Float32Array(MAX_INSTANCED_SHAFTS * 4),
      4
    );
    this.attrColorA = new THREE.InstancedBufferAttribute(
      new Float32Array(MAX_INSTANCED_SHAFTS * 4),
      4
    );
    this.attrColorB = new THREE.InstancedBufferAttribute(
      new Float32Array(MAX_INSTANCED_SHAFTS * 4),
      4
    );
    this.attrParams = new THREE.InstancedBufferAttribute(
      new Float32Array(MAX_INSTANCED_SHAFTS * 4),
      4
    );
    this.attrOptics = new THREE.InstancedBufferAttribute(
      new Float32Array(MAX_INSTANCED_SHAFTS * 4),
      4
    );

    this.attrOriginLen.setUsage(THREE.DynamicDrawUsage);
    this.attrDirLens.setUsage(THREE.DynamicDrawUsage);
    this.attrRightEndR.setUsage(THREE.DynamicDrawUsage);
    this.attrColorA.setUsage(THREE.DynamicDrawUsage);
    this.attrColorB.setUsage(THREE.DynamicDrawUsage);
    this.attrParams.setUsage(THREE.DynamicDrawUsage);
    this.attrOptics.setUsage(THREE.DynamicDrawUsage);

    this.shaftGeo.setAttribute('aOriginLen', this.attrOriginLen);
    this.shaftGeo.setAttribute('aDirLens', this.attrDirLens);
    this.shaftGeo.setAttribute('aRightEndR', this.attrRightEndR);
    this.shaftGeo.setAttribute('aColorA', this.attrColorA);
    this.shaftGeo.setAttribute('aColorB', this.attrColorB);
    this.shaftGeo.setAttribute('aParams', this.attrParams);
    this.shaftGeo.setAttribute('aOptics', this.attrOptics);

    this.shaftMat = new THREE.ShaderMaterial({
      vertexShader: SHAFT_VERT,
      fragmentShader: SHAFT_FRAG,
      uniforms: {
        uHaze: { value: this.haze },
        uTime: { value: 0 },
        uUseNoise: { value: 1 },
        uTierGain: { value: 1 },
        uRoomMin: { value: this.roomMin },
        uRoomMax: { value: this.roomMax },
        uShadowAtlas: lightSystem.uniforms.uShadowAtlas,
        uShadowMatrices: lightSystem.uniforms.uShadowMatrices,
        uShadowsEnabled: lightSystem.uniforms.uShadowsEnabled,
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.FrontSide,
    });

    this.shaftMesh = new THREE.Mesh(this.shaftGeo, this.shaftMat);
    this.shaftMesh.visible = false;
    this.shaftMesh.frustumCulled = false;
    this.shaftMesh.renderOrder = 20;
    this.group.add(this.shaftMesh);

    // Instanced billboard lens flare (1 draw call for all lit fixtures)
    this.flareTexture = this.createFlareTexture();
    const baseQuad = new THREE.PlaneGeometry(1, 1);
    this.flareGeo = new THREE.InstancedBufferGeometry();
    this.flareGeo.index = baseQuad.index;
    this.flareGeo.attributes.position = baseQuad.attributes.position;
    this.flareGeo.attributes.uv = baseQuad.attributes.uv;
    this.flareGeo.instanceCount = 0;

    this.attrFlarePosScale = new THREE.InstancedBufferAttribute(
      new Float32Array(MAX_STAGE_LIGHTS * 4),
      4
    );
    this.attrFlareColorAlpha = new THREE.InstancedBufferAttribute(
      new Float32Array(MAX_STAGE_LIGHTS * 4),
      4
    );
    this.attrFlareDirAngle = new THREE.InstancedBufferAttribute(
      new Float32Array(MAX_STAGE_LIGHTS * 4),
      4
    );
    this.attrFlarePosScale.setUsage(THREE.DynamicDrawUsage);
    this.attrFlareColorAlpha.setUsage(THREE.DynamicDrawUsage);
    this.attrFlareDirAngle.setUsage(THREE.DynamicDrawUsage);
    this.flareGeo.setAttribute('aFlarePosScale', this.attrFlarePosScale);
    this.flareGeo.setAttribute('aFlareColorAlpha', this.attrFlareColorAlpha);
    this.flareGeo.setAttribute('aFlareDirAngle', this.attrFlareDirAngle);

    this.flareMat = new THREE.ShaderMaterial({
      vertexShader: FLARE_VERT,
      fragmentShader: FLARE_FRAG,
      uniforms: {
        uUltraFlare: { value: 0 },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthTest: true,
      depthWrite: false,
    });
    this.flareMesh = new THREE.Mesh(this.flareGeo, this.flareMat);
    this.flareMesh.visible = false;
    this.flareMesh.frustumCulled = false;
    this.flareMesh.renderOrder = 25;
    this.group.add(this.flareMesh);

    // Closed bounding cone for Ultra raymarching (1 instanced draw call for all active beams)
    this.closedConeGeo = this.createClosedBoundingConeGeometry(18);
    this.ultraGeo = new THREE.InstancedBufferGeometry();
    this.ultraGeo.index = this.closedConeGeo.index;
    this.ultraGeo.attributes.position = this.closedConeGeo.attributes.position;
    this.ultraGeo.instanceCount = 0;

    this.attrUltraOriginLen = new THREE.InstancedBufferAttribute(
      new Float32Array(MAX_STAGE_LIGHTS * 4),
      4
    );
    this.attrUltraQuat = new THREE.InstancedBufferAttribute(
      new Float32Array(MAX_STAGE_LIGHTS * 4),
      4
    );
    this.attrUltraMeta = new THREE.InstancedBufferAttribute(
      new Float32Array(MAX_STAGE_LIGHTS * 4),
      4
    );
    this.attrUltraOriginLen.setUsage(THREE.DynamicDrawUsage);
    this.attrUltraQuat.setUsage(THREE.DynamicDrawUsage);
    this.attrUltraMeta.setUsage(THREE.DynamicDrawUsage);
    this.ultraGeo.setAttribute('aUltraOriginLen', this.attrUltraOriginLen);
    this.ultraGeo.setAttribute('aUltraQuat', this.attrUltraQuat);
    this.ultraGeo.setAttribute('aUltraMeta', this.attrUltraMeta);

    this.ultraMat = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: ULTRA_RAYMARCH_VERT,
      fragmentShader: ULTRA_RAYMARCH_FRAG,
      uniforms: {
        uStageLightState: lightSystem.uniforms.uStageLightState,
        uGoboAtlas: lightSystem.uniforms.uGoboAtlas,
        uShadowAtlas: lightSystem.uniforms.uShadowAtlas,
        uShadowMatrices: lightSystem.uniforms.uShadowMatrices,
        uShadowsEnabled: lightSystem.uniforms.uShadowsEnabled,
        uSceneDepth: { value: null },
        uInvProjection: { value: this.tmpInvProj },
        uInvView: { value: this.tmpInvView },
        uCameraNear: { value: 0.1 },
        uCameraFar: { value: 100 },
        uHaze: { value: this.haze },
        uTime: { value: 0 },
        uRoomMin: { value: this.roomMin },
        uRoomMax: { value: this.roomMax },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthTest: false,
      depthWrite: false,
      side: THREE.BackSide,
    });
    this.ultraMesh = new THREE.Mesh(this.ultraGeo, this.ultraMat);
    this.ultraMesh.visible = false;
    this.ultraMesh.frustumCulled = false;
    this.ultraScene.add(this.ultraMesh);

    // Line mode geometry (aiming rays)
    this.linePositions = new Float32Array(MAX_STAGE_LIGHTS * 2 * 3);
    this.lineColors = new Float32Array(MAX_STAGE_LIGHTS * 2 * 3);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(this.linePositions, 3)
    );
    lineGeo.setAttribute(
      'color',
      new THREE.BufferAttribute(this.lineColors, 3)
    );
    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.lineSegments = new THREE.LineSegments(lineGeo, lineMat);
    this.lineSegments.visible = false;
    this.lineSegments.frustumCulled = false;
    this.lineSegments.renderOrder = 30;
    this.group.add(this.lineSegments);
  }

  public setRoomBounds(bounds: RoomBounds): void {
    this.roomMin.set(bounds.minX, bounds.minY, bounds.minZ);
    this.roomMax.set(bounds.maxX, bounds.maxY, bounds.maxZ);
    const dx = bounds.maxX - bounds.minX;
    const dy = bounds.maxY - bounds.minY;
    const dz = bounds.maxZ - bounds.minZ;
    this.roomDiagM = Math.max(16, Math.hypot(dx, dy, dz));
  }

  public getTier(): QualityTier {
    return this.tier;
  }

  public setTier(tier: QualityTier): void {
    this.tier = tier;
  }

  public setHaze(haze: number): void {
    this.haze = Math.max(0, Math.min(1, haze));
  }

  public setLineMode(enabled: boolean): void {
    this.lineMode = enabled;
  }

  public getLastShaftInstanceCount(): number {
    return this.shaftGeo.instanceCount;
  }

  public getLastUltraInstanceCount(): number {
    return this.ultraGeo.instanceCount;
  }

  /**
   * Enables the lightweight instanced shafts during the planar floor reflection
   * pass or orthographic quad-view panes on Ultra so beams render cleanly in 1
   * draw call without running extra raymarch passes.
   */
  public setReflectionPass(active: boolean): void {
    if (this.tier === 'ultra') {
      const hasBeams =
        !this.lineMode && this.haze > 0.005 && this.shaftGeo.instanceCount > 0;
      this.shaftMesh.visible = active && hasBeams;
    }
  }

  public update(slots: ActiveBeamSlot[], elapsedSec: number): void {
    const showUltra = this.tier === 'ultra' && !this.lineMode && this.haze > 0.005;
    const showBalanced =
      this.tier === 'balanced' && !this.lineMode && this.haze > 0.005;
    const showLite = this.tier === 'lite' && !this.lineMode && this.haze > 0.005;

    let lineVerts = 0;
    let shaftCount = 0;
    let flareCount = 0;
    let ultraCount = 0;

    const originLenArr = this.attrOriginLen.array as Float32Array;
    const dirLensArr = this.attrDirLens.array as Float32Array;
    const rightEndRArr = this.attrRightEndR.array as Float32Array;
    const colorAArr = this.attrColorA.array as Float32Array;
    const colorBArr = this.attrColorB.array as Float32Array;
    const paramsArr = this.attrParams.array as Float32Array;
    const opticsArr = this.attrOptics.array as Float32Array;
    const flarePosArr = this.attrFlarePosScale.array as Float32Array;
    const flareColArr = this.attrFlareColorAlpha.array as Float32Array;
    const flareDirArr = this.attrFlareDirAngle.array as Float32Array;
    const ultraOriginLenArr = this.attrUltraOriginLen.array as Float32Array;
    const ultraQuatArr = this.attrUltraQuat.array as Float32Array;
    const ultraMetaArr = this.attrUltraMeta.array as Float32Array;

    const maxRoomLen = Math.min(36.0, this.roomDiagM + 2.5);
    const uplightMaxLen = Math.max(4.6, this.roomMax.y - this.roomMin.y + 1.2);

    const activeCount = Math.min(MAX_STAGE_LIGHTS, slots.length);
    for (let i = 0; i < activeCount; i++) {
      const slot = slots[i];
      const fx = slot.fixture;
      const isUplight = fx.spec.category === 'uplight';
      const isStrobe = fx.spec.category === 'strobe';
      const isPixel = fx.spec.category === 'pixel_bar';

      const beamLen = isUplight
        ? Math.min(slot.rangeM, uplightMaxLen)
        : Math.min(Math.max(slot.rangeM, 18.0), maxRoomLen);

      const hasPrism = slot.prismFacets > 1.5 && slot.prismSpread > 1e-4;
      const lensR = Math.max(0.03, slot.lensRadiusM);
      const normIntensity = Math.min(2.4, slot.intensity * 0.12);

      // Line mode aiming rays
      if (this.lineMode) {
        this.tmpEnd.copy(fx.worldPos).addScaledVector(fx.worldDir, beamLen);
        const base = lineVerts * 3;
        this.linePositions[base + 0] = fx.worldPos.x;
        this.linePositions[base + 1] = fx.worldPos.y;
        this.linePositions[base + 2] = fx.worldPos.z;
        this.linePositions[base + 3] = this.tmpEnd.x;
        this.linePositions[base + 4] = this.tmpEnd.y;
        this.linePositions[base + 5] = this.tmpEnd.z;

        const r = Math.min(1, slot.colorA[0] * 1.4 + 0.15);
        const g = Math.min(1, slot.colorA[1] * 1.4 + 0.15);
        const b = Math.min(1, slot.colorA[2] * 1.4 + 0.15);
        this.lineColors[base + 0] = r;
        this.lineColors[base + 1] = g;
        this.lineColors[base + 2] = b;
        this.lineColors[base + 3] = r * 0.3;
        this.lineColors[base + 4] = g * 0.3;
        this.lineColors[base + 5] = b * 0.3;
        lineVerts += 2;
      }

      // Instanced solid shafts + true multi-shaft prism splits (also feeds Ultra floor reflections)
      if (showLite || showBalanced || showUltra) {
        const beamBaseOpacity = isStrobe
          ? 0.08
          : isPixel
            ? 0.07
            : isUplight
              ? 0.14
              : 0.34;

        // Tighter zoom produces a crisper, denser solid shaft core (like beam heads in haze)
        const tightBlend = THREE.MathUtils.clamp(
          (0.18 - slot.outerAngleRad) / 0.15,
          0,
          1
        );
        const corePower = THREE.MathUtils.lerp(2.4, 1.75, tightBlend);

        const facetBases = hasPrism
          ? computePrismFacetDirections(
              [fx.worldDir.x, fx.worldDir.y, fx.worldDir.z],
              [fx.worldRight.x, fx.worldRight.y, fx.worldRight.z],
              slot.prismFacets,
              slot.prismSpread,
              slot.prismAngle,
              slot.prismLinear
            )
          : [
              {
                dir: [fx.worldDir.x, fx.worldDir.y, fx.worldDir.z] as [
                  number,
                  number,
                  number,
                ],
                right: [fx.worldRight.x, fx.worldRight.y, fx.worldRight.z] as [
                  number,
                  number,
                  number,
                ],
              },
            ];

        const facetCount = facetBases.length;
        const facetOpacityGain =
          facetCount > 1 ? 1 / Math.pow(facetCount, 0.52) : 1.0;
        const shaftLensR = facetCount > 1 ? lensR * 0.65 : lensR;
        const shaftHalfAngle =
          facetCount > 1
            ? Math.min(1.1, slot.outerAngleRad * 0.76)
            : Math.min(1.22, slot.outerAngleRad);
        const shaftEndR = shaftLensR + Math.tan(shaftHalfAngle) * beamLen;
        const shaftOpacity =
          beamBaseOpacity *
          normIntensity *
          slot.collimationGain *
          facetOpacityGain;
        const goboStreak =
          showBalanced && !hasPrism && slot.goboSlot > 0 ? 1.0 : 0.0;

        for (let k = 0; k < facetCount; k++) {
          if (shaftCount >= MAX_INSTANCED_SHAFTS) break;
          const fb = facetBases[k];
          const off = shaftCount * 4;

          originLenArr[off + 0] = fx.worldPos.x;
          originLenArr[off + 1] = fx.worldPos.y;
          originLenArr[off + 2] = fx.worldPos.z;
          originLenArr[off + 3] = beamLen;

          dirLensArr[off + 0] = fb.dir[0];
          dirLensArr[off + 1] = fb.dir[1];
          dirLensArr[off + 2] = fb.dir[2];
          dirLensArr[off + 3] = shaftLensR;

          rightEndRArr[off + 0] = fb.right[0];
          rightEndRArr[off + 1] = fb.right[1];
          rightEndRArr[off + 2] = fb.right[2];
          rightEndRArr[off + 3] = shaftEndR;

          colorAArr[off + 0] = slot.colorA[0];
          colorAArr[off + 1] = slot.colorA[1];
          colorAArr[off + 2] = slot.colorA[2];
          colorAArr[off + 3] = slot.splitMix;

          colorBArr[off + 0] = slot.colorB[0];
          colorBArr[off + 1] = slot.colorB[1];
          colorBArr[off + 2] = slot.colorB[2];
          colorBArr[off + 3] = shaftOpacity;

          paramsArr[off + 0] = corePower;
          paramsArr[off + 1] = goboStreak;
          paramsArr[off + 2] = slot.goboAngle;
          paramsArr[off + 3] = slot.collimationGain;

          opticsArr[off + 0] = slot.shadowTile;
          opticsArr[off + 1] = slot.edgeSoftness;
          opticsArr[off + 2] = slot.frost;
          opticsArr[off + 3] = slot.iris;

          shaftCount++;
        }
      }

      // Instanced camera-facing optical lens flare across all tiers (HDR starburst + bloom at Ultra)
      if (!isPixel && !this.lineMode && normIntensity > 0.05) {
        const off = flareCount * 4;
        const baseSize = isStrobe
          ? 1.05
          : this.tier === 'ultra'
            ? 0.92
            : this.tier === 'balanced'
              ? 0.62
              : 0.58;
        const s = baseSize * Math.min(1.5, 0.58 + normIntensity * 0.45);
        flarePosArr[off + 0] = fx.worldPos.x;
        flarePosArr[off + 1] = fx.worldPos.y;
        flarePosArr[off + 2] = fx.worldPos.z;
        flarePosArr[off + 3] = s;

        const alphaScale =
          this.tier === 'ultra' ? 1.05 : this.tier === 'balanced' ? 0.62 : 0.78;
        const flareAlpha = Math.min(
          1.45,
          (0.32 + normIntensity * 0.42) * alphaScale
        );
        flareColArr[off + 0] = Math.min(1.8, slot.colorA[0] * 1.25 + 0.16);
        flareColArr[off + 1] = Math.min(1.8, slot.colorA[1] * 1.25 + 0.16);
        flareColArr[off + 2] = Math.min(1.8, slot.colorA[2] * 1.25 + 0.16);
        flareColArr[off + 3] = flareAlpha;

        flareDirArr[off + 0] = fx.worldDir.x;
        flareDirArr[off + 1] = fx.worldDir.y;
        flareDirArr[off + 2] = fx.worldDir.z;
        flareDirArr[off + 3] = slot.outerAngleRad;
        flareCount++;
      }

      // Ultra half-res volumetric raymarch bounding cone (packed into 1 instanced draw call)
      if (showUltra && !isPixel) {
        this.tmpQuat.setFromUnitVectors(this.tmpZ, fx.worldDir);
        const prismExtra = hasPrism ? slot.prismSpread : 0;
        const boundAngle = Math.min(1.36, slot.outerAngleRad + prismExtra + 0.025);
        const outerRadius = lensR + Math.tan(boundAngle) * beamLen;
        const rUltra = Math.max(outerRadius * 1.08, lensR * 3.0);

        const off = ultraCount * 4;
        // Start bounding cone 12 cm behind lens so closed frustum strictly encloses the lens aperture
        ultraOriginLenArr[off + 0] = fx.worldPos.x - fx.worldDir.x * 0.12;
        ultraOriginLenArr[off + 1] = fx.worldPos.y - fx.worldDir.y * 0.12;
        ultraOriginLenArr[off + 2] = fx.worldPos.z - fx.worldDir.z * 0.12;
        ultraOriginLenArr[off + 3] = beamLen + 0.16;

        ultraQuatArr[off + 0] = this.tmpQuat.x;
        ultraQuatArr[off + 1] = this.tmpQuat.y;
        ultraQuatArr[off + 2] = this.tmpQuat.z;
        ultraQuatArr[off + 3] = this.tmpQuat.w;

        ultraMetaArr[off + 0] = rUltra;
        ultraMetaArr[off + 1] = lensR;
        ultraMetaArr[off + 2] = slot.collimationGain;
        ultraMetaArr[off + 3] = slot.slotIndex;
        ultraCount++;
      }
    }

    // Commit instanced Ultra volumetric raymarch buffers (single draw call!)
    this.ultraGeo.instanceCount = ultraCount;
    this.ultraMesh.visible = showUltra && ultraCount > 0;
    if (ultraCount > 0) {
      this.attrUltraOriginLen.needsUpdate = true;
      this.attrUltraQuat.needsUpdate = true;
      this.attrUltraMeta.needsUpdate = true;
      this.ultraMat.uniforms.uHaze.value = this.haze;
      this.ultraMat.uniforms.uTime.value = elapsedSec;
    }

    // Commit instanced shaft buffers (single draw call!)
    this.shaftGeo.instanceCount = shaftCount;
    this.shaftMesh.visible = (showLite || showBalanced) && shaftCount > 0;
    if (shaftCount > 0) {
      this.attrOriginLen.needsUpdate = true;
      this.attrDirLens.needsUpdate = true;
      this.attrRightEndR.needsUpdate = true;
      this.attrColorA.needsUpdate = true;
      this.attrColorB.needsUpdate = true;
      this.attrParams.needsUpdate = true;
      this.attrOptics.needsUpdate = true;

      this.shaftMat.uniforms.uHaze.value = this.haze;
      this.shaftMat.uniforms.uTime.value = elapsedSec;
      this.shaftMat.uniforms.uUseNoise.value = showBalanced || showUltra ? 1 : 0;
      // Calibrate HDR (Balanced/Ultra, with bloom + single-gamma AgX) vs LDR (Lite, direct AgX)
      this.shaftMat.uniforms.uTierGain.value = showLite ? 1.08 : 0.92;
    }

    // Commit instanced lens flare buffers (single draw call!)
    this.flareGeo.instanceCount = flareCount;
    this.flareMesh.visible = flareCount > 0;
    if (flareCount > 0) {
      this.attrFlarePosScale.needsUpdate = true;
      this.attrFlareColorAlpha.needsUpdate = true;
      this.attrFlareDirAngle.needsUpdate = true;
      this.flareMat.uniforms.uUltraFlare.value = this.tier === 'ultra' ? 1 : 0;
    }

    this.lineSegments.visible = this.lineMode && lineVerts > 0;
    if (this.lineSegments.visible) {
      const geo = this.lineSegments.geometry;
      geo.setDrawRange(0, lineVerts);
      (geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      (geo.attributes.color as THREE.BufferAttribute).needsUpdate = true;
    }
  }

  public renderUltraPass(
    renderer: THREE.WebGLRenderer,
    camera: THREE.PerspectiveCamera,
    target: THREE.WebGLRenderTarget,
    sceneDepthTexture: THREE.Texture
  ): void {
    this.tmpInvProj.copy(camera.projectionMatrixInverse);
    this.tmpInvView.copy(camera.matrixWorld);

    const u = this.ultraMat.uniforms;
    u.uSceneDepth.value = sceneDepthTexture;
    u.uCameraNear.value = camera.near;
    u.uCameraFar.value = camera.far;

    const prevTarget = renderer.getRenderTarget();
    const prevClearColor = renderer.getClearColor(new THREE.Color());
    const prevClearAlpha = renderer.getClearAlpha();

    renderer.setRenderTarget(target);
    renderer.setViewport(0, 0, target.width, target.height);
    renderer.setClearColor(0x000000, 0);
    renderer.clear(true, false, false);
    if (this.ultraMesh.visible && this.ultraGeo.instanceCount > 0) {
      renderer.render(this.ultraScene, camera);
    }

    renderer.setClearColor(prevClearColor, prevClearAlpha);
    renderer.setRenderTarget(prevTarget);
  }

  public dispose(): void {
    this.shaftGeo.dispose();
    this.shaftMat.dispose();
    this.flareGeo.dispose();
    this.flareMat.dispose();
    this.flareTexture.dispose();
    this.ultraGeo.dispose();
    this.ultraMat.dispose();
    this.closedConeGeo.dispose();
    this.lineSegments.geometry.dispose();
    (this.lineSegments.material as THREE.Material).dispose();
  }

  private createClosedBoundingConeGeometry(
    radialSegments: number
  ): THREE.BufferGeometry {
    // Closed frustum along +Z from z = 0 (radius 0.25) to z = 1 (radius 1.0)
    const geo = new THREE.CylinderGeometry(
      0.25,
      1.0,
      1.0,
      radialSegments,
      1,
      false
    );
    geo.translate(0, -0.5, 0);
    geo.rotateX(-Math.PI * 0.5);
    return geo;
  }

  private createFlareTexture(): THREE.CanvasTexture {
    const size = 128;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const cx = size * 0.5;
    const grad = ctx.createRadialGradient(cx, cx, 0, cx, cx, cx);
    grad.addColorStop(0.0, 'rgba(255,255,255,1.0)');
    grad.addColorStop(0.16, 'rgba(255,255,255,0.72)');
    grad.addColorStop(0.45, 'rgba(255,255,255,0.18)');
    grad.addColorStop(1.0, 'rgba(255,255,255,0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }
}
