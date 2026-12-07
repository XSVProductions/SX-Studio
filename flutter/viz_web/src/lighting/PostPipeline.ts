import * as THREE from 'three';
import type { QualityTier } from '../protocol';
import type { VolumetricBeams } from './VolumetricBeams';

const FULLSCREEN_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4( position.xy, 0.0, 1.0 );
}
`;

// Soft-threshold bright pass for bloom (includes brightest Ultra beam cores + camera-facing flares)
const BRIGHT_FRAG = /* glsl */ `
uniform sampler2D uInput;
uniform sampler2D uVolumetric;
uniform float uUseVolumetric;
uniform float uThreshold;
uniform float uKnee;
varying vec2 vUv;

void main() {
  vec3 c = texture2D( uInput, vUv ).rgb;
  if ( uUseVolumetric > 0.5 ) {
    c += texture2D( uVolumetric, vUv ).rgb * 0.55;
  }
  float br = max( c.r, max( c.g, c.b ) );
  float soft = br - uThreshold + uKnee;
  soft = clamp( soft, 0.0, 2.0 * uKnee );
  soft = soft * soft / max( 4.0 * uKnee, 0.0001 );
  float contrib = max( soft, br - uThreshold ) / max( br, 0.0001 );
  gl_FragColor = vec4( c * max( contrib, 0.0 ), 1.0 );
}
`;

// Dual-Kawase 5-tap downsample
const DOWNSAMPLE_FRAG = /* glsl */ `
uniform sampler2D uInput;
uniform vec2 uTexelSize;
varying vec2 vUv;

void main() {
  vec2 o = uTexelSize * 1.25;
  vec3 c = texture2D( uInput, vUv ).rgb * 0.5;
  c += texture2D( uInput, vUv + vec2( -o.x, -o.y ) ).rgb * 0.125;
  c += texture2D( uInput, vUv + vec2(  o.x, -o.y ) ).rgb * 0.125;
  c += texture2D( uInput, vUv + vec2( -o.x,  o.y ) ).rgb * 0.125;
  c += texture2D( uInput, vUv + vec2(  o.x,  o.y ) ).rgb * 0.125;
  gl_FragColor = vec4( c, 1.0 );
}
`;

// Dual-Kawase tent upsample + additive blend with previous mip
const UPSAMPLE_FRAG = /* glsl */ `
uniform sampler2D uInput;
uniform sampler2D uHigher;
uniform vec2 uTexelSize;
uniform float uBlend;
varying vec2 vUv;

void main() {
  vec2 o = uTexelSize * 1.4;
  vec3 up = texture2D( uInput, vUv + vec2( -o.x, -o.y ) ).rgb * 0.125;
  up += texture2D( uInput, vUv + vec2(  o.x, -o.y ) ).rgb * 0.125;
  up += texture2D( uInput, vUv + vec2( -o.x,  o.y ) ).rgb * 0.125;
  up += texture2D( uInput, vUv + vec2(  o.x,  o.y ) ).rgb * 0.125;
  up += texture2D( uInput, vUv ).rgb * 0.5;
  vec3 hi = texture2D( uHigher, vUv ).rgb;
  gl_FragColor = vec4( hi + up * uBlend, 1.0 );
}
`;

// Final composite: HDR scene + optional Ultra volumetrics + presentation DoF/motion blur + Bloom + AgX tone mapping
const COMPOSITE_FRAG = /* glsl */ `
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform sampler2D uVolumetric;
uniform sampler2D uDepthTex;
uniform vec2 uSceneTexelSize;
uniform vec2 uVolTexelSize;
uniform float uUseVolumetric;
uniform float uBloomStrength;
uniform float uExposure;
uniform float uDofStrength;
uniform float uFocusDistance;
uniform float uDofAperture;
uniform float uCameraNear;
uniform float uCameraFar;
uniform vec2 uMotionVec;
varying vec2 vUv;

float linearizeDepth( float d ) {
  float z = d * 2.0 - 1.0;
  return ( 2.0 * uCameraNear * uCameraFar ) / max( uCameraFar + uCameraNear - z * ( uCameraFar - uCameraNear ), 0.0001 );
}

float calcCoc( float linDepth ) {
  float diff = abs( linDepth - uFocusDistance );
  // Keep a generous crisp focus zone around center action, then smoothly ramp bokeh blur
  float norm = max( 0.0, diff - uFocusDistance * 0.16 ) / max( uFocusDistance, 1.5 );
  return clamp( norm * uDofAperture, 0.0, 1.0 );
}

vec3 agxDefaultContrastApprox( vec3 x ) {
  vec3 x2 = x * x;
  vec3 x4 = x2 * x2;
  return + 15.5     * x4 * x2
         - 40.14    * x4 * x
         + 31.96    * x4
         - 6.868    * x2 * x
         + 0.4298   * x2
         + 0.1191   * x
         - 0.00232;
}

vec3 agxToneMap( vec3 val ) {
  const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
    vec3( 0.6274, 0.0691, 0.0164 ),
    vec3( 0.3293, 0.9195, 0.0880 ),
    vec3( 0.0433, 0.0113, 0.8956 )
  );
  const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
    vec3( 1.6605, -0.1246, -0.0182 ),
    vec3( -0.5876, 1.1329, -0.1006 ),
    vec3( -0.0728, -0.0083, 1.1187 )
  );
  const mat3 AgXInsetMatrix = mat3(
    vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
    vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
    vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
  );
  const mat3 AgXOutsetMatrix = mat3(
    vec3( 1.1271005818144368, -0.1413297634984383, -0.14132976349843826 ),
    vec3( -0.11060664309660323, 1.157823702216272, -0.11060664309660294 ),
    vec3( -0.016493938717834573, -0.016493938717834257, 1.2519364065950405 )
  );

  val = max( val, vec3( 0.0 ) );
  val = LINEAR_SRGB_TO_LINEAR_REC2020 * val;
  val = AgXInsetMatrix * val;
  val = max( val, vec3( 1e-10 ) );
  val = log2( val );
  val = ( val - ( -12.47393 ) ) / ( 4.026069 - ( -12.47393 ) );
  val = clamp( val, 0.0, 1.0 );
  val = agxDefaultContrastApprox( val );
  val = AgXOutsetMatrix * val;
  // Convert AgX display-encoded curve back to linear before sRGB encode (matches THREE.AgXToneMapping)
  val = pow( max( vec3( 0.0 ), val ), vec3( 2.2 ) );
  val = LINEAR_REC2020_TO_LINEAR_SRGB * val;
  return clamp( val, 0.0, 1.0 );
}

vec3 linearToSrgb( vec3 c ) {
  vec3 lo = c * 12.92;
  vec3 hi = 1.055 * pow( max( c, vec3( 0.0 ) ), vec3( 1.0 / 2.4 ) ) - 0.055;
  return mix( lo, hi, step( vec3( 0.0031308 ), c ) );
}

vec2 bokehOffset( int i ) {
  if ( i == 0 ) return vec2(  0.28,  0.00 );
  if ( i == 1 ) return vec2( -0.22,  0.34 );
  if ( i == 2 ) return vec2(  0.04, -0.49 );
  if ( i == 3 ) return vec2(  0.46,  0.36 );
  if ( i == 4 ) return vec2( -0.63, -0.11 );
  if ( i == 5 ) return vec2(  0.38, -0.60 );
  if ( i == 6 ) return vec2(  0.14,  0.76 );
  if ( i == 7 ) return vec2( -0.71,  0.43 );
  if ( i == 8 ) return vec2(  0.84, -0.18 );
  if ( i == 9 ) return vec2( -0.45, -0.79 );
  if ( i == 10 ) return vec2( -0.25,  0.91 );
  return vec2(  0.78,  0.60 );
}

void main() {
  vec3 hdr = texture2D( uScene, vUv ).rgb;

  // True depth-aware Poisson bokeh DoF during Presentation / Flythrough (Ultra)
  if ( uDofStrength > 0.001 ) {
    float centerDepth = linearizeDepth( texture2D( uDepthTex, vUv ).r );
    float centerCoc = calcCoc( centerDepth ) * uDofStrength;
    if ( centerCoc > 0.015 ) {
      vec2 radius = uSceneTexelSize * ( centerCoc * 6.5 );
      vec3 acc = hdr;
      float wSum = 1.0;
      for ( int i = 0; i < 12; i++ ) {
        vec2 suv = clamp( vUv + bokehOffset( i ) * radius, vec2( 0.002 ), vec2( 0.998 ) );
        float sd = linearizeDepth( texture2D( uDepthTex, suv ).r );
        float sCoc = calcCoc( sd ) * uDofStrength;
        // Prevent crisp foreground silhouettes from smearing onto blurred background
        float bgGuard = sd >= centerDepth - 0.35 ? 1.0 : smoothstep( 0.0, 0.25, sCoc );
        vec3 sCol = texture2D( uScene, suv ).rgb;
        // Slight highlight bokeh energy weight gives creamy specular discs
        float lumW = 1.0 + clamp( max( sCol.r, max( sCol.g, sCol.b ) ) * 0.22, 0.0, 0.85 );
        float w = bgGuard * lumW;
        acc += sCol * w;
        wSum += w;
      }
      hdr = acc / wSum;
    }
  }

  // Subtle 5-tap directional shutter motion blur during Presentation / Flythrough camera movement
  float motionMag = length( uMotionVec );
  if ( motionMag > 0.00025 ) {
    vec3 mb = hdr * 0.34;
    mb += texture2D( uScene, clamp( vUv - uMotionVec * 0.5, vec2( 0.002 ), vec2( 0.998 ) ) ).rgb * 0.21;
    mb += texture2D( uScene, clamp( vUv + uMotionVec * 0.5, vec2( 0.002 ), vec2( 0.998 ) ) ).rgb * 0.21;
    mb += texture2D( uScene, clamp( vUv - uMotionVec, vec2( 0.002 ), vec2( 0.998 ) ) ).rgb * 0.12;
    mb += texture2D( uScene, clamp( vUv + uMotionVec, vec2( 0.002 ), vec2( 0.998 ) ) ).rgb * 0.12;
    hdr = mb;
  }

  if ( uUseVolumetric > 0.5 ) {
    // 5-tap smooth tent upsample hides half-res raymarch dithering cleanly
    vec2 o = uVolTexelSize * 0.85;
    vec3 vol = texture2D( uVolumetric, vUv ).rgb * 0.36;
    vol += texture2D( uVolumetric, vUv + vec2( -o.x, -o.y ) ).rgb * 0.16;
    vol += texture2D( uVolumetric, vUv + vec2(  o.x, -o.y ) ).rgb * 0.16;
    vol += texture2D( uVolumetric, vUv + vec2( -o.x,  o.y ) ).rgb * 0.16;
    vol += texture2D( uVolumetric, vUv + vec2(  o.x,  o.y ) ).rgb * 0.16;
    hdr += vol;
  }
  vec3 bloom = texture2D( uBloom, vUv ).rgb;
  hdr += bloom * uBloomStrength;
  // Subtle studio camera lens vignette adds architectural depth without darkening center action
  float vigR = length( ( vUv - 0.5 ) * vec2( 1.32, 1.18 ) );
  float vignette = mix( 1.0, 0.85, smoothstep( 0.46, 1.18, vigR ) );
  hdr *= uExposure * vignette;

  vec3 mapped = agxToneMap( hdr );
  gl_FragColor = vec4( linearToSrgb( mapped ), 1.0 );
}
`;

export interface CinematicPostParams {
  dofStrength: number;
  focusDistance: number;
  aperture: number;
  motionVec: [number, number];
}

/**
 * Pure tier-aware cinematic post parameters for Presentation and Flythrough modes:
 * - Lite (phone): disabled (zero cost, preserves 30 fps)
 * - Balanced: directional shutter motion blur only (no depth texture overhead)
 * - Ultra: depth-aware Poisson bokeh DoF + directional shutter motion blur
 */
export function computeCinematicPostParams(
  active: boolean,
  focusDistanceM: number,
  cameraVelUv: readonly [number, number],
  tier: QualityTier,
  aperture = 0.85
): CinematicPostParams {
  if (!active || tier === 'lite') {
    return {
      dofStrength: 0,
      focusDistance: Math.max(1.5, focusDistanceM),
      aperture: 0,
      motionVec: [0, 0],
    };
  }
  const maxBlurUv = 0.011;
  const vx = cameraVelUv[0];
  const vy = cameraVelUv[1];
  const mag = Math.hypot(vx, vy);
  const scale = mag > maxBlurUv ? maxBlurUv / mag : 1;
  return {
    dofStrength: tier === 'ultra' ? 1.0 : 0.0,
    focusDistance: Math.max(1.5, Math.min(40, focusDistanceM)),
    aperture: Math.max(0.1, Math.min(2.2, aperture)),
    motionVec: [vx * scale, vy * scale],
  };
}

/**
 * Tiered post-processing pipeline:
 * - Lite: direct LDR render to default backbuffer (0 FBOs, protects mobile GPU memory)
 * - Balanced: RGBA16F HDR target + 5-mip Bloom + AgX tone mapping
 * - Ultra: RGBA16F HDR target + DepthTexture + half-res volumetric composite + 7-mip Bloom + AgX
 */
export class PostPipeline {
  private tier: QualityTier = 'balanced';
  private width = 1;
  private height = 1;
  private exposure = 1.12;
  private halfFloatSupported = true;

  private hdrTarget: THREE.WebGLRenderTarget | null = null;
  private hdrDepthTex: THREE.DepthTexture | null = null;
  private volTarget: THREE.WebGLRenderTarget | null = null;
  private bloomDownTargets: THREE.WebGLRenderTarget[] = [];
  private bloomUpTargets: THREE.WebGLRenderTarget[] = [];

  private readonly quadScene = new THREE.Scene();
  private readonly quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly quadGeo = new THREE.PlaneGeometry(2, 2);
  private readonly quadMesh: THREE.Mesh;

  private readonly brightMat: THREE.ShaderMaterial;
  private readonly downMat: THREE.ShaderMaterial;
  private readonly upMat: THREE.ShaderMaterial;
  private readonly compositeMat: THREE.ShaderMaterial;
  private readonly dummyTex: THREE.DataTexture;

  constructor(halfFloatSupported: boolean) {
    this.halfFloatSupported = halfFloatSupported;

    this.dummyTex = new THREE.DataTexture(
      new Uint8Array([0, 0, 0, 255]),
      1,
      1,
      THREE.RGBAFormat
    );
    this.dummyTex.needsUpdate = true;

    this.brightMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: BRIGHT_FRAG,
      uniforms: {
        uInput: { value: this.dummyTex },
        uVolumetric: { value: this.dummyTex },
        uUseVolumetric: { value: 0 },
        uThreshold: { value: 0.92 },
        uKnee: { value: 0.40 },
      },
      depthTest: false,
      depthWrite: false,
    });

    this.downMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: DOWNSAMPLE_FRAG,
      uniforms: {
        uInput: { value: this.dummyTex },
        uTexelSize: { value: new THREE.Vector2(1, 1) },
      },
      depthTest: false,
      depthWrite: false,
    });

    this.upMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: UPSAMPLE_FRAG,
      uniforms: {
        uInput: { value: this.dummyTex },
        uHigher: { value: this.dummyTex },
        uTexelSize: { value: new THREE.Vector2(1, 1) },
        uBlend: { value: 0.85 },
      },
      depthTest: false,
      depthWrite: false,
    });

    this.compositeMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: COMPOSITE_FRAG,
      uniforms: {
        uScene: { value: this.dummyTex },
        uBloom: { value: this.dummyTex },
        uVolumetric: { value: this.dummyTex },
        uDepthTex: { value: this.dummyTex },
        uSceneTexelSize: { value: new THREE.Vector2(1 / 1280, 1 / 800) },
        uVolTexelSize: { value: new THREE.Vector2(1 / 640, 1 / 400) },
        uUseVolumetric: { value: 0 },
        uBloomStrength: { value: 0.34 },
        uExposure: { value: this.exposure },
        uDofStrength: { value: 0 },
        uFocusDistance: { value: 8.5 },
        uDofAperture: { value: 0.85 },
        uCameraNear: { value: 0.1 },
        uCameraFar: { value: 120.0 },
        uMotionVec: { value: new THREE.Vector2(0, 0) },
      },
      depthTest: false,
      depthWrite: false,
    });

    this.quadMesh = new THREE.Mesh(this.quadGeo, this.compositeMat);
    this.quadMesh.frustumCulled = false;
    this.quadScene.add(this.quadMesh);
  }

  public setExposure(exposure: number): void {
    this.exposure = Math.max(0.2, Math.min(3.0, exposure));
    this.compositeMat.uniforms.uExposure.value = this.exposure;
  }

  public setCinematicParams(params: CinematicPostParams): void {
    this.compositeMat.uniforms.uDofStrength.value = params.dofStrength;
    this.compositeMat.uniforms.uFocusDistance.value = params.focusDistance;
    this.compositeMat.uniforms.uDofAperture.value = params.aperture;
    (this.compositeMat.uniforms.uMotionVec.value as THREE.Vector2).set(
      params.motionVec[0],
      params.motionVec[1]
    );
  }

  public setTier(tier: QualityTier, width: number, height: number): void {
    const changed = tier !== this.tier || width !== this.width || height !== this.height;
    this.tier = tier;
    this.width = Math.max(2, Math.floor(width));
    this.height = Math.max(2, Math.floor(height));
    if (changed) {
      this.rebuildTargets();
    }
  }

  public forceRebuild(width: number, height: number): void {
    this.width = Math.max(2, Math.floor(width));
    this.height = Math.max(2, Math.floor(height));
    this.rebuildTargets();
  }

  public resize(width: number, height: number): void {
    const w = Math.max(2, Math.floor(width));
    const h = Math.max(2, Math.floor(height));
    if (w === this.width && h === this.height) return;
    this.width = w;
    this.height = h;
    if (this.tier !== 'lite') {
      this.rebuildTargets();
    }
  }

  public render(
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    beams: VolumetricBeams,
    outputViewport?: { x: number; y: number; width: number; height: number }
  ): void {
    // Lite tier or devices without half-float FBO support: direct LDR backbuffer render
    if (this.tier === 'lite' || !this.hdrTarget || this.bloomDownTargets.length === 0) {
      renderer.toneMapping = THREE.AgXToneMapping;
      renderer.toneMappingExposure = this.exposure * 1.45;
      renderer.setRenderTarget(null);
      if (outputViewport) {
        renderer.setScissorTest(true);
        renderer.setScissor(
          outputViewport.x,
          outputViewport.y,
          outputViewport.width,
          outputViewport.height
        );
        renderer.setViewport(
          outputViewport.x,
          outputViewport.y,
          outputViewport.width,
          outputViewport.height
        );
      } else {
        renderer.setScissorTest(false);
        renderer.setViewport(
          0,
          0,
          renderer.domElement.width / renderer.getPixelRatio(),
          renderer.domElement.height / renderer.getPixelRatio()
        );
      }
      renderer.clear(true, true, false);
      renderer.render(scene, camera);
      if (outputViewport) {
        renderer.setScissorTest(false);
      }
      return;
    }

    // Balanced / Ultra: linear HDR into RGBA16F target (tone mapping applied in composite)
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setScissorTest(false);
    renderer.setRenderTarget(this.hdrTarget);
    renderer.setViewport(0, 0, this.hdrTarget.width, this.hdrTarget.height);
    renderer.clear(true, true, false);
    renderer.render(scene, camera);

    // Ultra: half-res volumetric beam raymarching with scene depth occlusion
    let useVol = false;
    if (this.tier === 'ultra' && this.volTarget && this.hdrDepthTex) {
      beams.renderUltraPass(renderer, camera, this.volTarget, this.hdrDepthTex);
      useVol = true;
    }

    // Bloom bright pass -> mip 0 (includes Ultra volumetric beam cores + camera-facing flares)
    this.brightMat.uniforms.uInput.value = this.hdrTarget.texture;
    this.brightMat.uniforms.uVolumetric.value = useVol
      ? this.volTarget!.texture
      : this.dummyTex;
    this.brightMat.uniforms.uUseVolumetric.value = useVol ? 1 : 0;
    this.renderPass(renderer, this.brightMat, this.bloomDownTargets[0]);

    // Progressive downsample chain
    for (let i = 1; i < this.bloomDownTargets.length; i++) {
      const prev = this.bloomDownTargets[i - 1];
      const cur = this.bloomDownTargets[i];
      this.downMat.uniforms.uInput.value = prev.texture;
      (this.downMat.uniforms.uTexelSize.value as THREE.Vector2).set(
        1 / prev.width,
        1 / prev.height
      );
      this.renderPass(renderer, this.downMat, cur);
    }

    // Progressive upsample + accumulate chain
    const lastIdx = this.bloomDownTargets.length - 1;
    let bloomTex: THREE.Texture = this.bloomDownTargets[lastIdx].texture;
    for (let i = lastIdx - 1; i >= 0; i--) {
      const higher = this.bloomDownTargets[i];
      const dst = this.bloomUpTargets[i];
      const srcTarget =
        i === lastIdx - 1 ? this.bloomDownTargets[lastIdx] : this.bloomUpTargets[i + 1];
      this.upMat.uniforms.uInput.value = srcTarget.texture;
      this.upMat.uniforms.uHigher.value = higher.texture;
      (this.upMat.uniforms.uTexelSize.value as THREE.Vector2).set(
        1 / srcTarget.width,
        1 / srcTarget.height
      );
      this.renderPass(renderer, this.upMat, dst);
      bloomTex = dst.texture;
    }

    // Final AgX composite to default backbuffer
    this.compositeMat.uniforms.uScene.value = this.hdrTarget.texture;
    this.compositeMat.uniforms.uBloom.value = bloomTex;
    this.compositeMat.uniforms.uVolumetric.value = useVol
      ? this.volTarget!.texture
      : this.dummyTex;
    this.compositeMat.uniforms.uDepthTex.value = this.hdrDepthTex ?? this.dummyTex;
    (this.compositeMat.uniforms.uSceneTexelSize.value as THREE.Vector2).set(
      1 / Math.max(1, this.hdrTarget.width),
      1 / Math.max(1, this.hdrTarget.height)
    );
    this.compositeMat.uniforms.uCameraNear.value = camera.near;
    this.compositeMat.uniforms.uCameraFar.value = camera.far;
    if (!this.hdrDepthTex) {
      this.compositeMat.uniforms.uDofStrength.value = 0;
    }
    if (useVol && this.volTarget) {
      (this.compositeMat.uniforms.uVolTexelSize.value as THREE.Vector2).set(
        1 / this.volTarget.width,
        1 / this.volTarget.height
      );
    }
    this.compositeMat.uniforms.uUseVolumetric.value = useVol ? 1 : 0;
    this.compositeMat.uniforms.uBloomStrength.value =
      this.tier === 'ultra' ? 0.36 : 0.30;
    this.compositeMat.uniforms.uExposure.value = this.exposure * 1.45;

    this.renderPass(renderer, this.compositeMat, null, outputViewport);
  }

  public dispose(): void {
    this.disposeTargets();
    this.quadGeo.dispose();
    this.brightMat.dispose();
    this.downMat.dispose();
    this.upMat.dispose();
    this.compositeMat.dispose();
    this.dummyTex.dispose();
  }

  private renderPass(
    renderer: THREE.WebGLRenderer,
    material: THREE.Material,
    target: THREE.WebGLRenderTarget | null,
    outputViewport?: { x: number; y: number; width: number; height: number }
  ): void {
    this.quadMesh.material = material;
    renderer.setRenderTarget(target);
    if (target) {
      renderer.setScissorTest(false);
      renderer.setViewport(0, 0, target.width, target.height);
    } else if (outputViewport) {
      renderer.setScissorTest(true);
      renderer.setScissor(
        outputViewport.x,
        outputViewport.y,
        outputViewport.width,
        outputViewport.height
      );
      renderer.setViewport(
        outputViewport.x,
        outputViewport.y,
        outputViewport.width,
        outputViewport.height
      );
    } else {
      renderer.setScissorTest(false);
      const dpr = renderer.getPixelRatio();
      renderer.setViewport(
        0,
        0,
        renderer.domElement.width / dpr,
        renderer.domElement.height / dpr
      );
    }
    renderer.render(this.quadScene, this.quadCamera);
    if (!target && outputViewport) {
      renderer.setScissorTest(false);
    }
  }

  private rebuildTargets(): void {
    this.disposeTargets();
    if (this.tier === 'lite') {
      return;
    }

    const texType = this.halfFloatSupported
      ? THREE.HalfFloatType
      : THREE.UnsignedByteType;

    // Main HDR scene target
    if (this.tier === 'ultra') {
      this.hdrDepthTex = new THREE.DepthTexture(this.width, this.height);
      this.hdrDepthTex.format = THREE.DepthFormat;
      this.hdrDepthTex.type = THREE.UnsignedIntType;
      this.hdrDepthTex.minFilter = THREE.NearestFilter;
      this.hdrDepthTex.magFilter = THREE.NearestFilter;
    }

    const hdrOptions: THREE.RenderTargetOptions = {
      type: texType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true,
      stencilBuffer: false,
    };
    if (this.hdrDepthTex) {
      hdrOptions.depthTexture = this.hdrDepthTex;
    }
    this.hdrTarget = new THREE.WebGLRenderTarget(
      this.width,
      this.height,
      hdrOptions
    );

    // Half-res volumetric raymarch buffer for Ultra
    if (this.tier === 'ultra') {
      const vw = Math.max(2, Math.floor(this.width * 0.5));
      const vh = Math.max(2, Math.floor(this.height * 0.5));
      this.volTarget = new THREE.WebGLRenderTarget(vw, vh, {
        type: texType,
        format: THREE.RGBAFormat,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        depthBuffer: false,
        stencilBuffer: false,
      });
    }

    // 5-mip Bloom on Balanced, 7-mip Bloom on Ultra
    const mipCount = this.tier === 'ultra' ? 7 : 5;
    let mw = Math.max(2, Math.floor(this.width * 0.5));
    let mh = Math.max(2, Math.floor(this.height * 0.5));

    for (let i = 0; i < mipCount; i++) {
      this.bloomDownTargets.push(
        new THREE.WebGLRenderTarget(mw, mh, {
          type: texType,
          format: THREE.RGBAFormat,
          minFilter: THREE.LinearFilter,
          magFilter: THREE.LinearFilter,
          depthBuffer: false,
          stencilBuffer: false,
        })
      );
      if (i < mipCount - 1) {
        this.bloomUpTargets.push(
          new THREE.WebGLRenderTarget(mw, mh, {
            type: texType,
            format: THREE.RGBAFormat,
            minFilter: THREE.LinearFilter,
            magFilter: THREE.LinearFilter,
            depthBuffer: false,
            stencilBuffer: false,
          })
        );
      }
      mw = Math.max(2, Math.floor(mw * 0.5));
      mh = Math.max(2, Math.floor(mh * 0.5));
    }
  }

  private disposeTargets(): void {
    if (this.hdrDepthTex) {
      this.hdrDepthTex.dispose();
      this.hdrDepthTex = null;
    }
    if (this.hdrTarget) {
      this.hdrTarget.dispose();
      this.hdrTarget = null;
    }
    if (this.volTarget) {
      this.volTarget.dispose();
      this.volTarget = null;
    }
    for (const t of this.bloomDownTargets) t.dispose();
    for (const t of this.bloomUpTargets) t.dispose();
    this.bloomDownTargets.length = 0;
    this.bloomUpTargets.length = 0;
  }
}
