import * as THREE from 'three';
import { MAX_SHADOW_TILES } from './ShadowAtlas';

export interface StageLightingUniforms {
  uStageLightState: { value: THREE.DataTexture };
  uStageLightCount: { value: number };
  uGoboAtlas: { value: THREE.Texture };
  uShadowAtlas: { value: THREE.Texture };
  uShadowMatrices: { value: THREE.Matrix4[] };
  uShadowsEnabled: { value: number };
  uShadowTexelSize: { value: number };
}

const VERT_HEADER = /* glsl */ `
varying vec3 vStageWorldPos;
varying vec3 vStageWorldNormal;
`;

const VERT_BODY = /* glsl */ `
{
  vec4 sxWorldPos = vec4( transformed, 1.0 );
  vec3 sxWorldNorm = objectNormal;
  #ifdef USE_BATCHING
    sxWorldPos = batchingMatrix * sxWorldPos;
    sxWorldNorm = mat3( batchingMatrix ) * sxWorldNorm;
  #endif
  #ifdef USE_INSTANCING
    sxWorldPos = instanceMatrix * sxWorldPos;
    sxWorldNorm = mat3( instanceMatrix ) * sxWorldNorm;
  #endif
  sxWorldPos = modelMatrix * sxWorldPos;
  vStageWorldPos = sxWorldPos.xyz;
  vStageWorldNormal = normalize( mat3( modelMatrix ) * sxWorldNorm );
}
`;

const FRAG_HEADER = /* glsl */ `
uniform sampler2D uStageLightState;
uniform int uStageLightCount;
uniform sampler2D uGoboAtlas;
uniform sampler2D uShadowAtlas;
uniform mat4 uShadowMatrices[${MAX_SHADOW_TILES}];
uniform float uShadowsEnabled;
uniform float uShadowTexelSize;

varying vec3 vStageWorldPos;
varying vec3 vStageWorldNormal;

float sxSampleShadowTile( int tileIndex, vec3 worldPos, vec3 worldNormal, vec3 lightDir ) {
  if ( uShadowsEnabled < 0.5 || tileIndex < 0 || tileIndex >= ${MAX_SHADOW_TILES} ) {
    return 1.0;
  }
  vec3 biasedPos = worldPos + worldNormal * 0.028;
  vec4 clip = uShadowMatrices[tileIndex] * vec4( biasedPos, 1.0 );
  if ( clip.w <= 0.0001 ) return 1.0;
  vec3 ndc = clip.xyz / clip.w;
  vec2 tileUv = ndc.xy * 0.5 + 0.5;
  float currentDepth = ndc.z * 0.5 + 0.5;
  if ( tileUv.x <= 0.01 || tileUv.x >= 0.99 || tileUv.y <= 0.01 || tileUv.y >= 0.99 || currentDepth >= 1.0 ) {
    return 1.0;
  }

  float col = float( tileIndex - ( tileIndex / 4 ) * 4 );
  float row = float( tileIndex / 4 );
  vec2 tileOrigin = vec2( col, row ) * 0.25;
  vec2 tileMin = tileOrigin + vec2( uShadowTexelSize * 1.5 );
  vec2 tileMax = tileOrigin + vec2( 0.25 - uShadowTexelSize * 1.5 );
  vec2 atlasUv = tileOrigin + tileUv * 0.25;
  float ndotl = max( dot( worldNormal, -lightDir ), 0.0 );
  float bias = max( 0.0005, 0.0022 * ( 1.0 - ndotl ) );
  float refDepth = currentDepth - bias;

  // Interleaved gradient noise rotation eliminates banding across PCSS penumbra taps
  float ang = 6.2831853 * fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) );
  float cs = cos( ang );
  float sn = sin( ang );
  mat2 rot = mat2( cs, -sn, sn, cs );

  // Stage 1: 4-tap PCSS blocker search (early-outs on unshadowed pixels for performance)
  float searchR = uShadowTexelSize * 4.5;
  float blockerSum = 0.0;
  float blockerCount = 0.0;
  vec2 bOff0 = rot * vec2( 0.75, 0.25 ) * searchR;
  vec2 bOff1 = rot * vec2( -0.25, 0.75 ) * searchR;
  vec2 bOff2 = rot * vec2( -0.75, -0.25 ) * searchR;
  vec2 bOff3 = rot * vec2( 0.25, -0.75 ) * searchR;
  float d0 = texture2D( uShadowAtlas, clamp( atlasUv + bOff0, tileMin, tileMax ) ).r;
  float d1 = texture2D( uShadowAtlas, clamp( atlasUv + bOff1, tileMin, tileMax ) ).r;
  float d2 = texture2D( uShadowAtlas, clamp( atlasUv + bOff2, tileMin, tileMax ) ).r;
  float d3 = texture2D( uShadowAtlas, clamp( atlasUv + bOff3, tileMin, tileMax ) ).r;
  if ( d0 < refDepth ) { blockerSum += d0; blockerCount += 1.0; }
  if ( d1 < refDepth ) { blockerSum += d1; blockerCount += 1.0; }
  if ( d2 < refDepth ) { blockerSum += d2; blockerCount += 1.0; }
  if ( d3 < refDepth ) { blockerSum += d3; blockerCount += 1.0; }
  if ( blockerCount < 0.5 ) {
    return 1.0;
  }

  // Stage 2: distance-proportional penumbra radius (sharp contact at shoes, soft theatrical edge afar)
  float avgBlocker = blockerSum / blockerCount;
  float receiverGap = max( 0.0, refDepth - avgBlocker );
  float penumbraTexels = clamp( 0.9 + ( receiverGap / max( avgBlocker, 0.025 ) ) * 22.0, 0.9, 6.2 );
  float filterR = penumbraTexels * uShadowTexelSize;

  // Stage 3: 9-tap rotated Vogel/Poisson disk PCF inside clamped atlas tile bounds
  float vis = 0.0;
  vis += ( refDepth <= texture2D( uShadowAtlas, clamp( atlasUv, tileMin, tileMax ) ).r ) ? 1.0 : 0.0;
  vis += ( refDepth <= texture2D( uShadowAtlas, clamp( atlasUv + rot * vec2(  0.34,  0.14 ) * filterR, tileMin, tileMax ) ).r ) ? 1.0 : 0.0;
  vis += ( refDepth <= texture2D( uShadowAtlas, clamp( atlasUv + rot * vec2( -0.18,  0.42 ) * filterR, tileMin, tileMax ) ).r ) ? 1.0 : 0.0;
  vis += ( refDepth <= texture2D( uShadowAtlas, clamp( atlasUv + rot * vec2( -0.44, -0.22 ) * filterR, tileMin, tileMax ) ).r ) ? 1.0 : 0.0;
  vis += ( refDepth <= texture2D( uShadowAtlas, clamp( atlasUv + rot * vec2(  0.22, -0.46 ) * filterR, tileMin, tileMax ) ).r ) ? 1.0 : 0.0;
  vis += ( refDepth <= texture2D( uShadowAtlas, clamp( atlasUv + rot * vec2(  0.88,  0.28 ) * filterR, tileMin, tileMax ) ).r ) ? 1.0 : 0.0;
  vis += ( refDepth <= texture2D( uShadowAtlas, clamp( atlasUv + rot * vec2( -0.32,  0.86 ) * filterR, tileMin, tileMax ) ).r ) ? 1.0 : 0.0;
  vis += ( refDepth <= texture2D( uShadowAtlas, clamp( atlasUv + rot * vec2( -0.86, -0.34 ) * filterR, tileMin, tileMax ) ).r ) ? 1.0 : 0.0;
  vis += ( refDepth <= texture2D( uShadowAtlas, clamp( atlasUv + rot * vec2(  0.34, -0.88 ) * filterR, tileMin, tileMax ) ).r ) ? 1.0 : 0.0;
  return vis * 0.11111111;
}

float sxSampleGobo( vec2 localProj, float tanOuter, vec4 goboRect, float goboRot, float focusLod ) {
  if ( goboRect.z <= 0.0001 ) {
    return 1.0;
  }
  vec2 norm = localProj / max( tanOuter, 0.001 );
  float r2 = dot( norm, norm );
  if ( r2 > 1.0 ) return 0.0;

  float c = cos( goboRot );
  float s = sin( goboRot );
  vec2 rot = vec2( norm.x * c - norm.y * s, norm.x * s + norm.y * c );
  vec2 uv = rot * 0.5 + 0.5;
  vec2 atlasUv = goboRect.xy + clamp( uv, 0.0, 1.0 ) * goboRect.zw;
  return textureLod( uGoboAtlas, atlasUv, focusLod ).r;
}

void sxEvalStageLights(
  vec3 worldPos,
  vec3 worldNormal,
  vec3 viewDirW,
  vec3 diffuseAlbedo,
  vec3 specColor,
  float roughness,
  inout vec3 directDiff,
  inout vec3 directSpec
) {
  float rough = clamp( roughness, 0.08, 1.0 );
  float specPow = mix( 110.0, 8.0, rough * rough );
  float specNorm = ( specPow + 8.0 ) / 25.13274;

  // High-lux response for dark marley/stage floors and walls while preserving surface color/grid detail
  float maxAlb = max( diffuseAlbedo.r, max( diffuseAlbedo.g, diffuseAlbedo.b ) );
  vec3 albTint = maxAlb > 0.005 ? diffuseAlbedo / maxAlb : vec3( 1.0 );
  vec3 stageAlbedo = max( diffuseAlbedo, albTint * 0.085 );

  // Keep uplights and gobo projections off downward-facing ceilings
  if ( worldNormal.y < -0.75 ) {
    return;
  }

  bool isCeilingFacing = worldNormal.y < -0.35;

  for ( int i = 0; i < 64; i++ ) {
    if ( i >= uStageLightCount ) break;

    vec4 t0 = texelFetch( uStageLightState, ivec2( 0, i ), 0 );
    float intensity = t0.w;
    if ( intensity <= 0.001 ) continue;

    vec4 t7 = texelFetch( uStageLightState, ivec2( 7, i ), 0 );
    int flags = int( t7.w + 0.5 );
    // Bit 0: throwsLight, Bit 1: strobeOn
    if ( ( flags & 3 ) != 3 ) continue;

    vec3 lPos = t0.xyz;
    vec3 toFrag = worldPos - lPos;
    float distSq = dot( toFrag, toFrag );
    float rangeM = max( t7.y, 0.5 );
    if ( distSq >= rangeM * rangeM || distSq < 0.0004 ) continue;

    vec4 t3 = texelFetch( uStageLightState, ivec2( 3, i ), 0 );

    // Subtle indirect bounce spill on angled rigging undersides only (ceilings return above)
    if ( isCeilingFacing ) {
      float spillAtten = 1.0 / ( 1.8 + 0.085 * distSq );
      float ceilingFactor = clamp( -worldNormal.y, 0.0, 1.0 );
      directDiff += t3.rgb * ( intensity * spillAtten * ceilingFactor * 0.004 ) * stageAlbedo;
    }

    float dist = sqrt( distSq );
    vec3 rayDir = toFrag / dist;
    float ndotl = dot( worldNormal, -rayDir );
    if ( ndotl <= 0.0 ) continue;

    vec4 t1 = texelFetch( uStageLightState, ivec2( 1, i ), 0 );
    vec3 beamDir = t1.xyz;
    float cosOuter = t1.w;

    vec4 t2 = texelFetch( uStageLightState, ivec2( 2, i ), 0 );
    vec3 beamRight = t2.xyz;
    float cosInner = t2.w;

    vec4 t6 = texelFetch( uStageLightState, ivec2( 6, i ), 0 );
    float prismFacets = t6.y;
    float prismSpread = t6.z;
    float prismRot = t6.w;

    // Expand cull cone to include optical penumbra / atmospheric spill pool around every beam
    float outerAngle = acos( clamp( cosOuter, -1.0, 1.0 ) );
    float spillAngle = min( 1.44, outerAngle * 1.65 + 0.065 + ( prismFacets > 1.5 ? prismSpread : 0.0 ) );
    float maxCosBound = cos( spillAngle );
    float cosTheta = dot( rayDir, beamDir );
    if ( cosTheta < maxCosBound ) continue;

    vec3 beamUp = normalize( cross( beamDir, beamRight ) );
    float zAxis = max( dot( toFrag, beamDir ), 0.01 );
    vec2 localProj = vec2( dot( toFrag, beamRight ), dot( toFrag, beamUp ) ) / zAxis;

    vec4 t4 = texelFetch( uStageLightState, ivec2( 4, i ), 0 );
    vec4 t5 = texelFetch( uStageLightState, ivec2( 5, i ), 0 );

    float tanOuter = sqrt( max( 1.0 - cosOuter * cosOuter, 0.0001 ) ) / max( cosOuter, 0.05 );
    float tanInner = sqrt( max( 1.0 - cosInner * cosInner, 0.0001 ) ) / max( cosInner, 0.05 );
    float focusLod = t4.w;
    float edgeSoftness = clamp( t7.z, 0.0, 1.0 );
    // Hard optical edge (edgeSoftness ~ 0) preserves razor-crisp spot/gobo boundary;
    // soft/frosted edge (edgeSoftness ~ 1) creates a velvety wash pool with wider penumbra.
    float effInner = min( tanInner, tanOuter * 0.985 );
    float spillWeight = mix( 0.075, 0.42, edgeSoftness );
    float poolOuter = max( tanOuter * mix( 1.24, 1.82, edgeSoftness ), 0.065 );

    float beamMask = 0.0;
    vec3 beamMaskRgb = vec3( 0.0 );
    float spillPool = 0.0;
    bool isLinearPrism = ( flags & 8 ) != 0;
    if ( prismFacets > 1.5 ) {
      int facets = int( clamp( prismFacets + 0.5, 2.0, 8.0 ) );
      float facetGain = 1.0 / pow( float( facets ), 0.42 );
      float offsetTan = tan( prismSpread );
      float facetOuter = max( tanOuter * 0.92, 0.045 );
      float facetInner = min( effInner * 0.92, facetOuter * 0.98 );
      float facetPoolR = max( facetOuter * mix( 1.25, 1.75, edgeSoftness ), 0.075 );
      // Lateral chromatic dispersion for glass multi-facet prisms (red refracts less, blue-violet more)
      float dispAmt = mix( 0.055, 0.015, edgeSoftness ) * clamp( prismSpread / 0.16, 0.5, 1.6 );
      for ( int k = 0; k < 8; k++ ) {
        if ( k >= facets ) break;
        vec2 fOffset;
        if ( isLinearPrism ) {
          float u = ( float( k ) / max( float( facets - 1 ), 1.0 ) ) * 2.0 - 1.0;
          fOffset = vec2( cos( prismRot ), sin( prismRot ) ) * ( u * offsetTan );
        } else {
          float fa = prismRot + ( float( k ) / float( facets ) ) * 6.2831853;
          fOffset = vec2( cos( fa ), sin( fa ) ) * offsetTan;
        }
        vec2 fProj = localProj - fOffset;
        float rTan = length( fProj );
        vec2 dispVec = fOffset * dispAmt;
        float rTanR = length( fProj - dispVec );
        float rTanB = length( fProj + dispVec );
        float spotG = 1.0 - smoothstep( facetInner, facetOuter, rTan );
        float spotR = 1.0 - smoothstep( facetInner, facetOuter, rTanR );
        float spotB = 1.0 - smoothstep( facetInner, facetOuter, rTanB );
        if ( spotR + spotG + spotB > 0.002 ) {
          float goboFloor = mix( 0.05, 0.24, edgeSoftness );
          float gR = mix( goboFloor, 1.0, sxSampleGobo( fProj - dispVec, facetOuter, t5, t6.x, focusLod ) );
          float gG = mix( goboFloor, 1.0, sxSampleGobo( fProj, facetOuter, t5, t6.x, focusLod ) );
          float gB = mix( goboFloor, 1.0, sxSampleGobo( fProj + dispVec, facetOuter, t5, t6.x, focusLod ) );
          vec3 rgbFacet = vec3( spotR * gR, spotG * gG, spotB * gB ) * facetGain;
          beamMaskRgb += rgbFacet;
          beamMask += ( rgbFacet.r + rgbFacet.g + rgbFacet.b ) * 0.3333333;
        }
        if ( rTan < facetPoolR * 1.3 ) {
          float pr = rTan / facetPoolR;
          spillPool += exp( -3.0 * pr * pr ) * ( spillWeight * 0.65 ) * facetGain;
        }
      }
      // Unified soft floor bounce halo spanning the prism cluster
      float envR = length( localProj ) / max( offsetTan + facetOuter * 1.35, 0.12 );
      spillPool += exp( -2.4 * envR * envR ) * ( spillWeight * 0.55 );
    } else {
      float rTan = length( localProj );
      float spot = 1.0 - smoothstep( effInner, tanOuter, rTan );
      float rFrac = clamp( rTan / max( tanOuter, 0.001 ), 0.0, 1.0 );
      // Flat uniform field on hard profiles vs cosine-peaked IES falloff on soft washes
      float iesField = mix( 1.0, pow( max( 0.0, 1.0 - rFrac * rFrac ), 0.68 ), edgeSoftness * 0.78 );
      float hasGobo = step( 0.0001, t5.z );
      float goboFloor = mix( 0.04, 0.24, edgeSoftness );
      if ( hasGobo > 0.5 && edgeSoftness < 0.45 && spot > 0.002 ) {
        // Subtle optical chromatic dispersion at crisp glass gobo & condenser lens edges
        float gDisp = ( 1.0 - edgeSoftness / 0.45 ) * 0.024 * smoothstep( 0.25, 0.98, rFrac );
        float gR = mix( goboFloor, 1.0, sxSampleGobo( localProj * ( 1.0 - gDisp ), tanOuter, t5, t6.x, focusLod ) );
        float gG = mix( goboFloor, 1.0, sxSampleGobo( localProj, tanOuter, t5, t6.x, focusLod ) );
        float gB = mix( goboFloor, 1.0, sxSampleGobo( localProj * ( 1.0 + gDisp ), tanOuter, t5, t6.x, focusLod ) );
        float spotR = 1.0 - smoothstep( effInner, tanOuter * ( 1.0 + gDisp * 0.75 ), rTan );
        float spotB = 1.0 - smoothstep( effInner, tanOuter * ( 1.0 - gDisp * 0.75 ), rTan );
        beamMaskRgb = vec3( spotR * gR, spot * gG, spotB * gB ) * iesField;
        beamMask = ( beamMaskRgb.r + beamMaskRgb.g + beamMaskRgb.b ) * 0.3333333;
      } else {
        float g = sxSampleGobo( localProj, tanOuter, t5, t6.x, focusLod );
        float goboField = mix( 1.0, mix( goboFloor, 1.0, g ), hasGobo );
        beamMask = spot * iesField * goboField;
        beamMaskRgb = vec3( beamMask );
      }
      // Soft atmospheric penumbra pool with smooth Gaussian falloff
      float pr = rTan / poolOuter;
      spillPool = exp( -2.85 * pr * pr ) * spillWeight;
    }

    // Smoothly taper spill pool to zero before the cull cone boundary so floor pools never show a ring edge
    float boundFade = smoothstep( maxCosBound, min( 0.999, maxCosBound + 0.085 ), cosTheta );
    spillPool *= boundFade;

    float totalMask = beamMask + spillPool;
    if ( totalMask <= 0.002 ) continue;

    // Shadow atlas lookup (slots 0..15)
    int shadowTile = int( floor( t7.x + 0.5 ) );
    float shadow = sxSampleShadowTile( shadowTile, worldPos, worldNormal, rayDir );
    if ( shadow <= 0.001 ) continue;

    // Split colour wheel interpolation across local X axis
    float splitFactor = t3.w > 0.01
      ? smoothstep( -tanOuter * 0.12, tanOuter * 0.12, localProj.x ) * clamp( t3.w * 2.0, 0.0, 1.0 )
      : 0.0;
    vec3 lightCol = mix( t3.rgb, t4.rgb, splitFactor );

    // Calibrated inverse-square photometric attenuation (1 / (d0^2 + d^2)) with smooth range window
    float rangeRatio = clamp( dist / rangeM, 0.0, 1.0 );
    float rSq = rangeRatio * rangeRatio;
    float window = clamp( 1.0 - rSq * rSq, 0.0, 1.0 );
    float atten = ( window * window ) / ( 1.32 + 0.145 * distSq );

    vec3 totalMaskRgb = beamMaskRgb + vec3( spillPool );
    vec3 radiance = lightCol * totalMaskRgb * ( intensity * atten * shadow * 4.55 );
    // Slight hot center boost inside the direct beam core for realistic high-lux pools
    vec3 coreLift = vec3( beamMask * beamMask * 0.11 * intensity * atten * shadow );
    directDiff += ( radiance + coreLift ) * ( ndotl * 0.31830989 ) * stageAlbedo;

    vec3 halfVec = normalize( -rayDir + viewDirW );
    float ndoth = max( dot( worldNormal, halfVec ), 0.0 );
    float specAmt = pow( ndoth, specPow ) * specNorm * ndotl;
    directSpec += radiance * specAmt * max( specColor, vec3( 0.06 ) ) * 1.45;
  }
}
`;

const FRAG_INJECT = /* glsl */ `
#include <lights_fragment_end>
{
  vec3 sxNormalW = normalize( vStageWorldNormal );
  if ( !gl_FrontFacing ) sxNormalW = -sxNormalW;
  vec3 sxViewDirW = normalize( cameraPosition - vStageWorldPos );
  sxEvalStageLights(
    vStageWorldPos,
    sxNormalW,
    sxViewDirW,
    material.diffuseColor,
    material.specularColor,
    material.roughness,
    reflectedLight.directDiffuse,
    reflectedLight.directSpecular
  );
}
`;

/**
 * Isolated single shader-patch module for Three.js MeshStandardMaterial.
 * Injects StageLightSystem direct spot + gobo + prism + shadow lighting
 * using the 8x64 RGBA32F NearestFilter state texture (2 texture units total).
 */
export function patchStageMaterial(
  material: THREE.MeshStandardMaterial,
  uniforms: StageLightingUniforms
): void {
  if (material.userData.sxStagePatched) {
    return;
  }
  material.userData.sxStagePatched = true;
  material.customProgramCacheKey = () => 'sx_stage_pbr_v1';

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uStageLightState = uniforms.uStageLightState;
    shader.uniforms.uStageLightCount = uniforms.uStageLightCount;
    shader.uniforms.uGoboAtlas = uniforms.uGoboAtlas;
    shader.uniforms.uShadowAtlas = uniforms.uShadowAtlas;
    shader.uniforms.uShadowMatrices = uniforms.uShadowMatrices;
    shader.uniforms.uShadowsEnabled = uniforms.uShadowsEnabled;
    shader.uniforms.uShadowTexelSize = uniforms.uShadowTexelSize;

    shader.vertexShader =
      VERT_HEADER +
      shader.vertexShader.replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>\n${VERT_BODY}`
      );

    shader.fragmentShader =
      FRAG_HEADER +
      shader.fragmentShader.replace(
        '#include <lights_fragment_end>',
        FRAG_INJECT
      );
  };
  material.needsUpdate = true;
}
