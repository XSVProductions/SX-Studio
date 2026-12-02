import * as THREE from 'three';
import type { QualityTier } from '../protocol';
import type { RoomBounds } from '../scene/VenueScene';
import { MAX_SHADOW_TILES } from './ShadowAtlas';
import {
  MAX_STAGE_LIGHTS,
  type ActiveBeamSlot,
  type StageLightSystem,
} from './StageLightSystem';

// Soft Fresnel cone shader for Lite (single cone) and Balanced (dual nested cones + haze noise)
const CONE_VERT = /* glsl */ `
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vAlong;
varying float vAngle;

void main() {
  vec4 wp = modelMatrix * vec4( position, 1.0 );
  vWorldPos = wp.xyz;
  vWorldNormal = normalize( mat3( modelMatrix ) * normal );
  vAlong = position.z;
  vAngle = atan( position.y, position.x );
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const CONE_FRAG = /* glsl */ `
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uSplitMix;
uniform float uOpacity;
uniform float uHaze;
uniform float uTime;
uniform float uFresnelPower;
uniform float uUseNoise;
uniform float uGoboStreak;
uniform float uGoboRot;
uniform float uPrismFacets;
uniform vec3 uRoomMin;
uniform vec3 uRoomMax;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vAlong;
varying float vAngle;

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

void main() {
  // Analytically clip and softly fade near room walls/floor/ceiling so beams never poke outside
  vec3 dMin = vWorldPos - uRoomMin;
  vec3 dMax = uRoomMax - vWorldPos;
  float minEdge = min( min( min( dMin.x, dMin.y ), dMin.z ), min( min( dMax.x, dMax.y ), dMax.z ) );
  if ( minEdge <= -0.02 ) discard;
  float roomFade = smoothstep( -0.02, 0.42, minEdge );

  vec3 viewDir = normalize( cameraPosition - vWorldPos );
  float ndotv = abs( dot( normalize( vWorldNormal ), viewDir ) );
  float fresnel = pow( clamp( ndotv, 0.0, 1.0 ), uFresnelPower );

  // Smooth tip fade (near lens) and tail fade (far end)
  float tipFade = smoothstep( 0.0, 0.045, vAlong );
  float distFade = pow( clamp( 1.0 - vAlong, 0.0, 1.0 ), 1.65 );

  float modFactor = 1.0;
  if ( uUseNoise > 0.5 ) {
    vec3 np = vWorldPos * 0.42 + vec3( uTime * 0.12, -uTime * 0.08, uTime * 0.06 );
    float n = noise3( np ) * 0.65 + noise3( np * 2.1 + 4.3 ) * 0.35;
    modFactor *= mix( 0.72, 1.28, n );
  }

  // Subtle mid-air angular streak cue for gobos and multi-facet prisms
  if ( uGoboStreak > 0.5 ) {
    float rays = uPrismFacets > 1.5 ? uPrismFacets : 6.0;
    float s = 0.5 + 0.5 * cos( ( vAngle + uGoboRot ) * rays );
    modFactor *= mix( 0.58, 1.25, s );
  }

  float split = uSplitMix > 0.01 ? smoothstep( -0.25, 0.25, cos( vAngle ) ) * clamp( uSplitMix * 2.0, 0.0, 1.0 ) : 0.0;
  vec3 col = mix( uColorA, uColorB, split );

  float alpha = uOpacity * uHaze * fresnel * tipFade * distFade * roomFade * modFactor;
  if ( alpha <= 0.0005 ) discard;

  gl_FragColor = vec4( col * alpha, 1.0 );
}
`;

// Ultra tier: half-res cone-bounded volumetric raymarcher with mid-air gobos, prisms & shadows (GLSL3)
const ULTRA_RAYMARCH_VERT = /* glsl */ `
out vec3 vWorldPos;
out vec4 vClipPos;

void main() {
  vec4 wp = modelMatrix * vec4( position, 1.0 );
  vWorldPos = wp.xyz;
  vClipPos = projectionMatrix * viewMatrix * wp;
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
uniform int uLightSlot;
uniform float uHaze;
uniform float uTime;
uniform vec3 uRoomMin;
uniform vec3 uRoomMax;

in vec3 vWorldPos;
in vec4 vClipPos;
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
  return ( depth - 0.002 <= texture( uShadowAtlas, atlasUv ).r ) ? 1.0 : 0.0;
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

void main() {
  vec4 t0 = texelFetch( uStageLightState, ivec2( 0, uLightSlot ), 0 );
  float intensity = t0.w;
  if ( intensity <= 0.001 || uHaze <= 0.001 ) discard;

  vec4 t1 = texelFetch( uStageLightState, ivec2( 1, uLightSlot ), 0 );
  vec4 t2 = texelFetch( uStageLightState, ivec2( 2, uLightSlot ), 0 );
  vec4 t3 = texelFetch( uStageLightState, ivec2( 3, uLightSlot ), 0 );
  vec4 t4 = texelFetch( uStageLightState, ivec2( 4, uLightSlot ), 0 );
  vec4 t5 = texelFetch( uStageLightState, ivec2( 5, uLightSlot ), 0 );
  vec4 t6 = texelFetch( uStageLightState, ivec2( 6, uLightSlot ), 0 );
  vec4 t7 = texelFetch( uStageLightState, ivec2( 7, uLightSlot ), 0 );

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

  float tanOuter = sqrt( max( 1.0 - cosOuter * cosOuter, 0.0001 ) ) / max( cosOuter, 0.05 );
  float tanInner = sqrt( max( 1.0 - cosInner * cosInner, 0.0001 ) ) / max( cosInner, 0.05 );
  // Haze softens gobo rays slightly in mid-air compared to hard surface projections
  float focusLod = max( t4.w, 1.6 );
  float prismFacets = t6.y;
  float prismSpread = t6.z;
  float prismRot = t6.w;
  float offsetTan = tan( prismSpread );

  // Interleaved gradient jitter to eliminate banding at 24 steps
  float jitter = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) );
  const int STEPS = 24;
  float stepLen = ( tEnd - tStart ) / float( STEPS );

  // Henyey-Greenstein forward scattering phase
  float cosView = dot( rd, beamDir );
  float g = 0.52;
  float phase = ( 1.0 - g * g ) / ( 12.56637 * pow( max( 1.0 + g * g - 2.0 * g * cosView, 0.05 ), 1.5 ) );
  phase = mix( 0.22, phase, 0.65 );

  vec3 accum = vec3( 0.0 );
  for ( int s = 0; s < STEPS; s++ ) {
    float t = tStart + ( float( s ) + jitter ) * stepLen;
    vec3 p = ro + rd * t;
    vec3 toP = p - lPos;
    float distSq = dot( toP, toP );
    if ( distSq >= rangeM * rangeM || distSq < 0.02 ) continue;
    float zAxis = dot( toP, beamDir );
    if ( zAxis <= 0.05 ) continue;

    vec2 localProj = vec2( dot( toP, beamRight ), dot( toP, beamUp ) ) / zAxis;
    float mask = 0.0;
    if ( prismFacets > 1.5 ) {
      int facets = int( clamp( prismFacets + 0.5, 2.0, 8.0 ) );
      float gain = 1.0 / sqrt( float( facets ) );
      for ( int k = 0; k < 8; k++ ) {
        if ( k >= facets ) break;
        float fa = prismRot + ( float( k ) / float( facets ) ) * 6.2831853;
        vec2 fp = localProj - vec2( cos( fa ), sin( fa ) ) * offsetTan;
        float rTan = length( fp );
        float spot = 1.0 - smoothstep( tanInner * 0.7, tanOuter, rTan );
        if ( spot > 0.005 ) {
          mask += spot * sampleGobo( fp, tanOuter, t5, t6.x, focusLod ) * gain;
        }
      }
    } else {
      float rTan = length( localProj );
      float spot = 1.0 - smoothstep( tanInner * 0.7, tanOuter, rTan );
      if ( spot > 0.005 ) {
        mask = spot * sampleGobo( localProj, tanOuter, t5, t6.x, focusLod );
      }
    }
    if ( mask <= 0.002 ) continue;

    float sh = sampleShadow( shadowTile, p );
    if ( sh <= 0.01 ) continue;

    float dist = sqrt( distSq );
    float rangeRatio = clamp( dist / rangeM, 0.0, 1.0 );
    float atten = ( 1.0 - rangeRatio * rangeRatio ) / ( 1.0 + 0.24 * distSq );

    // Animated volumetric haze density
    float hNoise = noise3( p * 0.48 + vec3( uTime * 0.14, -uTime * 0.09, uTime * 0.07 ) );
    float density = mix( 0.65, 1.35, hNoise );

    float splitF = t3.w > 0.01 ? smoothstep( -tanOuter * 0.15, tanOuter * 0.15, localProj.x ) * clamp( t3.w * 2.0, 0.0, 1.0 ) : 0.0;
    vec3 col = mix( t3.rgb, t4.rgb, splitF );

    accum += col * ( intensity * atten * mask * sh * density * stepLen );
  }

  vec3 finalRgb = accum * ( uHaze * phase * 0.14 );
  if ( dot( finalRgb, vec3( 1.0 ) ) <= 0.0002 ) discard;
  fragColor = vec4( finalRgb, 1.0 );
}
`;

interface BeamPoolEntry {
  outerMesh: THREE.Mesh;
  outerMat: THREE.ShaderMaterial;
  innerMesh: THREE.Mesh;
  innerMat: THREE.ShaderMaterial;
  flareSprite: THREE.Sprite;
  flareMat: THREE.SpriteMaterial;
  ultraMesh: THREE.Mesh;
  ultraMat: THREE.ShaderMaterial;
}

/**
 * Tiered volumetric beam system:
 * - Lite: single soft Fresnel additive cone + flare sprite
 * - Balanced: dual nested Fresnel cones + scrolling 3D haze noise + gobo/prism streaks
 * - Ultra: half-res cone-bounded 24-step raymarcher with mid-air gobos, prisms & shadows
 * - Optional lineMode for thin crisp aiming rays
 */
export class VolumetricBeams {
  public readonly group = new THREE.Group();
  public readonly ultraScene = new THREE.Scene();

  private readonly pool: BeamPoolEntry[] = [];
  private readonly coneGeo: THREE.BufferGeometry;
  private readonly closedConeGeo: THREE.BufferGeometry;
  private readonly flareTexture: THREE.CanvasTexture;
  private readonly lineSegments: THREE.LineSegments;
  private readonly linePositions: Float32Array;
  private readonly lineColors: Float32Array;

  private readonly roomMin = new THREE.Vector3(-9, 0, -12);
  private readonly roomMax = new THREE.Vector3(9, 4.5, 12);
  private tier: QualityTier = 'balanced';
  private haze = 0.5;
  private lineMode = false;

  private readonly tmpQuat = new THREE.Quaternion();
  private readonly tmpZ = new THREE.Vector3(0, 0, 1);
  private readonly tmpEnd = new THREE.Vector3();
  private readonly tmpInvProj = new THREE.Matrix4();
  private readonly tmpInvView = new THREE.Matrix4();

  constructor(lightSystem: StageLightSystem) {
    this.group.name = 'VolumetricBeams';

    // Unit cone with apex at (0,0,0), base radius 1 at z = +1
    this.coneGeo = this.createUnitConeGeometry(20, true);
    this.closedConeGeo = this.createUnitConeGeometry(18, false);
    this.flareTexture = this.createFlareTexture();

    for (let i = 0; i < MAX_STAGE_LIGHTS; i++) {
      const outerMat = this.createConeMaterial(1.9, 1.0);
      const outerMesh = new THREE.Mesh(this.coneGeo, outerMat);
      outerMesh.visible = false;
      outerMesh.frustumCulled = false;
      outerMesh.renderOrder = 20;

      const innerMat = this.createConeMaterial(3.2, 1.0);
      const innerMesh = new THREE.Mesh(this.coneGeo, innerMat);
      innerMesh.visible = false;
      innerMesh.frustumCulled = false;
      innerMesh.renderOrder = 21;

      const flareMat = new THREE.SpriteMaterial({
        map: this.flareTexture,
        color: 0xffffff,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const flareSprite = new THREE.Sprite(flareMat);
      flareSprite.visible = false;
      flareSprite.renderOrder = 25;

      const ultraMat = new THREE.ShaderMaterial({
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
          uLightSlot: { value: i },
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
      const ultraMesh = new THREE.Mesh(this.closedConeGeo, ultraMat);
      ultraMesh.visible = false;
      ultraMesh.frustumCulled = false;

      this.group.add(outerMesh, innerMesh, flareSprite);
      this.ultraScene.add(ultraMesh);

      this.pool.push({
        outerMesh,
        outerMat,
        innerMesh,
        innerMat,
        flareSprite,
        flareMat,
        ultraMesh,
        ultraMat,
      });
    }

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

  public update(slots: ActiveBeamSlot[], elapsedSec: number): void {
    const showUltra = this.tier === 'ultra' && !this.lineMode && this.haze > 0.005;
    const showBalanced =
      this.tier === 'balanced' && !this.lineMode && this.haze > 0.005;
    const showLite = this.tier === 'lite' && !this.lineMode && this.haze > 0.005;

    let lineVerts = 0;

    for (let i = 0; i < MAX_STAGE_LIGHTS; i++) {
      const entry = this.pool[i];
      if (i >= slots.length) {
        entry.outerMesh.visible = false;
        entry.innerMesh.visible = false;
        entry.flareSprite.visible = false;
        entry.ultraMesh.visible = false;
        continue;
      }

      const slot = slots[i];
      const fx = slot.fixture;
      const isUplight = fx.spec.category === 'uplight';
      const isStrobe = fx.spec.category === 'strobe';
      const isPixel = fx.spec.category === 'pixel_bar';

      // Align cone +Z axis with fixture beam direction
      this.tmpQuat.setFromUnitVectors(this.tmpZ, fx.worldDir);

      // Expand cone radius when multi-facet prism is engaged
      const prismExtra = slot.prismFacets > 1.5 ? slot.prismSpread : 0;
      const beamLen = isUplight
        ? Math.min(slot.rangeM, 4.4)
        : Math.min(slot.rangeM, 16.0);
      const outerRadius =
        Math.tan(Math.min(1.22, slot.outerAngleRad + prismExtra)) * beamLen;
      const innerRadius =
        Math.tan(Math.max(0.025, slot.innerAngleRad * 0.65)) * beamLen;

      const beamBaseOpacity = isStrobe
        ? 0.06
        : isPixel
          ? 0.055
          : isUplight
            ? 0.085
            : 0.16;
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

      // Lite / Balanced cone meshes
      if (showLite || showBalanced) {
        entry.outerMesh.visible = true;
        entry.outerMesh.position.copy(fx.worldPos);
        entry.outerMesh.quaternion.copy(this.tmpQuat);
        entry.outerMesh.scale.set(outerRadius, outerRadius, beamLen);

        const ou = entry.outerMat.uniforms;
        (ou.uColorA.value as THREE.Vector3).set(
          slot.colorA[0],
          slot.colorA[1],
          slot.colorA[2]
        );
        (ou.uColorB.value as THREE.Vector3).set(
          slot.colorB[0],
          slot.colorB[1],
          slot.colorB[2]
        );
        ou.uSplitMix.value = slot.splitMix;
        ou.uOpacity.value = beamBaseOpacity * normIntensity;
        ou.uHaze.value = this.haze;
        ou.uTime.value = elapsedSec;
        ou.uUseNoise.value = showBalanced ? 1 : 0;
        ou.uGoboStreak.value =
          showBalanced && (slot.goboSlot > 0 || slot.prismFacets > 1.5) ? 1 : 0;
        ou.uGoboRot.value =
          slot.prismFacets > 1.5 ? slot.prismAngle : slot.goboAngle;
        ou.uPrismFacets.value = slot.prismFacets;

        if (showBalanced && !isUplight && !isStrobe && !isPixel) {
          entry.innerMesh.visible = true;
          entry.innerMesh.position.copy(fx.worldPos);
          entry.innerMesh.quaternion.copy(this.tmpQuat);
          entry.innerMesh.scale.set(innerRadius, innerRadius, beamLen * 0.96);

          const iu = entry.innerMat.uniforms;
          (iu.uColorA.value as THREE.Vector3).set(
            slot.colorA[0],
            slot.colorA[1],
            slot.colorA[2]
          );
          (iu.uColorB.value as THREE.Vector3).set(
            slot.colorB[0],
            slot.colorB[1],
            slot.colorB[2]
          );
          iu.uSplitMix.value = slot.splitMix;
          iu.uOpacity.value = beamBaseOpacity * 0.9 * normIntensity;
          iu.uHaze.value = this.haze;
          iu.uTime.value = elapsedSec;
          iu.uUseNoise.value = 1;
          iu.uGoboStreak.value =
            slot.goboSlot > 0 || slot.prismFacets > 1.5 ? 1 : 0;
          iu.uGoboRot.value =
            slot.prismFacets > 1.5 ? slot.prismAngle : slot.goboAngle;
          iu.uPrismFacets.value = slot.prismFacets;
        } else {
          entry.innerMesh.visible = false;
        }
      } else {
        entry.outerMesh.visible = false;
        entry.innerMesh.visible = false;
      }

      // Lens flare sprite on Lite tier (replaces HDR bloom glare cheaply)
      if (this.tier === 'lite' && !isPixel && normIntensity > 0.08) {
        entry.flareSprite.visible = true;
        entry.flareSprite.position.copy(fx.worldPos);
        const s = (isStrobe ? 0.85 : 0.52) * Math.min(1.5, 0.5 + normIntensity * 0.45);
        entry.flareSprite.scale.set(s, s, 1);
        entry.flareMat.color.setRGB(
          Math.min(1, slot.colorA[0] * 1.15),
          Math.min(1, slot.colorA[1] * 1.15),
          Math.min(1, slot.colorA[2] * 1.15),
          THREE.LinearSRGBColorSpace
        );
        entry.flareMat.opacity = Math.min(0.85, 0.25 + normIntensity * 0.35);
      } else {
        entry.flareSprite.visible = false;
      }

      // Ultra half-res volumetric raymarch cone
      if (showUltra && !isPixel) {
        entry.ultraMesh.visible = true;
        entry.ultraMesh.position.copy(fx.worldPos);
        entry.ultraMesh.quaternion.copy(this.tmpQuat);
        const rUltra = outerRadius * 1.08;
        entry.ultraMesh.scale.set(rUltra, rUltra, beamLen);

        const uu = entry.ultraMat.uniforms;
        uu.uLightSlot.value = slot.slotIndex;
        uu.uHaze.value = this.haze;
        uu.uTime.value = elapsedSec;
      } else {
        entry.ultraMesh.visible = false;
      }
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

    for (const entry of this.pool) {
      if (!entry.ultraMesh.visible) continue;
      const u = entry.ultraMat.uniforms;
      u.uSceneDepth.value = sceneDepthTexture;
      u.uCameraNear.value = camera.near;
      u.uCameraFar.value = camera.far;
    }

    const prevTarget = renderer.getRenderTarget();
    const prevClearColor = renderer.getClearColor(new THREE.Color());
    const prevClearAlpha = renderer.getClearAlpha();

    renderer.setRenderTarget(target);
    renderer.setViewport(0, 0, target.width, target.height);
    renderer.setClearColor(0x000000, 0);
    renderer.clear(true, false, false);
    renderer.render(this.ultraScene, camera);

    renderer.setClearColor(prevClearColor, prevClearAlpha);
    renderer.setRenderTarget(prevTarget);
  }

  public dispose(): void {
    this.coneGeo.dispose();
    this.closedConeGeo.dispose();
    this.flareTexture.dispose();
    this.lineSegments.geometry.dispose();
    (this.lineSegments.material as THREE.Material).dispose();
    for (const entry of this.pool) {
      entry.outerMat.dispose();
      entry.innerMat.dispose();
      entry.flareMat.dispose();
      entry.ultraMat.dispose();
    }
    this.pool.length = 0;
  }

  private createConeMaterial(
    fresnelPower: number,
    useNoise: number
  ): THREE.ShaderMaterial {
    return new THREE.ShaderMaterial({
      vertexShader: CONE_VERT,
      fragmentShader: CONE_FRAG,
      uniforms: {
        uColorA: { value: new THREE.Vector3(1, 1, 1) },
        uColorB: { value: new THREE.Vector3(1, 1, 1) },
        uSplitMix: { value: 0 },
        uOpacity: { value: 0.14 },
        uHaze: { value: this.haze },
        uTime: { value: 0 },
        uFresnelPower: { value: fresnelPower },
        uUseNoise: { value: useNoise },
        uGoboStreak: { value: 0 },
        uGoboRot: { value: 0 },
        uPrismFacets: { value: 1 },
        uRoomMin: { value: this.roomMin },
        uRoomMax: { value: this.roomMax },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.FrontSide,
    });
  }

  private createUnitConeGeometry(
    radialSegments: number,
    openEnded: boolean
  ): THREE.BufferGeometry {
    // CylinderGeometry along Y (top radius 0.035 at +0.5, bottom radius 1 at -0.5)
    // Shift and rotate so apex is at z = 0 and base radius 1 is at z = +1.
    const geo = new THREE.CylinderGeometry(
      0.035,
      1.0,
      1.0,
      radialSegments,
      1,
      openEnded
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
    grad.addColorStop(0.18, 'rgba(255,255,255,0.65)');
    grad.addColorStop(0.5, 'rgba(255,255,255,0.16)');
    grad.addColorStop(1.0, 'rgba(255,255,255,0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }
}
