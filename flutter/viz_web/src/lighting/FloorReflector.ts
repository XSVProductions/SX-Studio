import * as THREE from 'three';
import type { QualityTier, RoomSpec } from '../protocol';

const REFL_VERT = /* glsl */ `
uniform mat4 uTextureMatrix;
varying vec4 vReflUv;
varying vec3 vWorldPos;

void main() {
  vec4 worldPos = modelMatrix * vec4( position, 1.0 );
  vWorldPos = worldPos.xyz;
  vReflUv = uTextureMatrix * vec4( position, 1.0 );
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

const REFL_FRAG = /* glsl */ `
uniform sampler2D uReflectionMap;
uniform vec2 uTexelSize;
uniform vec4 uDanceRect; // cx, cz, halfW, halfL
uniform float uDanceStrength;
uniform float uOuterStrength;

varying vec4 vReflUv;
varying vec3 vWorldPos;

void main() {
  vec2 uv = vReflUv.xy / max( vReflUv.w, 0.0001 );
  if ( uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0 ) {
    discard;
  }

  // Smooth mask distinguishing polished dance floor from satin outer floor
  vec2 d = abs( vWorldPos.xz - uDanceRect.xy ) - uDanceRect.zw;
  float edgeDist = max( d.x, d.y );
  float hasDance = step( 0.1, uDanceRect.z ) * step( 0.1, uDanceRect.w );
  float inDance = ( 1.0 - smoothstep( -0.06, 0.06, edgeDist ) ) * hasDance;

  vec3 viewDir = normalize( cameraPosition - vWorldPos );
  float ndotv = max( viewDir.y, 0.0 );
  // Schlick Fresnel curve: grazing angles gleam, top-down stays subtle so floor grid/gobos remain sharp
  float fresnel = pow( 1.0 - ndotv, 2.6 );

  // Distance-modulated blur simulates real glossy ballroom/marley floor micro-roughness
  float blurScale = mix( 2.8, 1.15, inDance );
  vec2 o = uTexelSize * blurScale;
  vec3 col = texture2D( uReflectionMap, uv ).rgb * 0.40;
  col += texture2D( uReflectionMap, clamp( uv + vec2( -o.x, -o.y ), 0.002, 0.998 ) ).rgb * 0.15;
  col += texture2D( uReflectionMap, clamp( uv + vec2(  o.x, -o.y ), 0.002, 0.998 ) ).rgb * 0.15;
  col += texture2D( uReflectionMap, clamp( uv + vec2( -o.x,  o.y ), 0.002, 0.998 ) ).rgb * 0.15;
  col += texture2D( uReflectionMap, clamp( uv + vec2(  o.x,  o.y ), 0.002, 0.998 ) ).rgb * 0.15;

  float baseStr = mix( uOuterStrength, uDanceStrength, inDance );
  float alpha = baseStr * mix( 0.32, 1.0, fresnel );
  // Fade slightly at very steep overhead views so plan views remain crisp
  alpha *= smoothstep( 0.97, 0.72, ndotv );

  if ( alpha <= 0.005 ) {
    discard;
  }

  // Soft-compress extreme white hotspots so glossy black marble gleams without milky blowout
  vec3 richCol = col / ( vec3( 1.0 ) + col * 0.34 );
  gl_FragColor = vec4( richCol * 0.76, clamp( alpha, 0.0, 0.36 ) );
}
`;

/**
 * Lightweight planar floor reflection overlay for Balanced and Ultra tiers.
 * Disabled on Lite (zero FBOs, zero extra render pass) to protect mobile GPUs.
 * Uses oblique near-plane clipping (matching Three.js Reflector) with a
 * Fresnel + roughness-blurred composite so the polished dance floor and outer
 * room floor reflect fixtures, trusses, stage, and volumetric beams realistically.
 */
export class FloorReflector {
  public readonly mesh: THREE.Mesh;

  private tier: QualityTier = 'balanced';
  private readonly halfFloatSupported: boolean;
  private renderTarget: THREE.WebGLRenderTarget | null = null;
  private readonly material: THREE.ShaderMaterial;
  private readonly virtualCamera = new THREE.PerspectiveCamera();

  private readonly reflectorPlane = new THREE.Plane();
  private readonly normal = new THREE.Vector3();
  private readonly reflectorWorldPosition = new THREE.Vector3();
  private readonly cameraWorldPosition = new THREE.Vector3();
  private readonly rotationMatrix = new THREE.Matrix4();
  private readonly lookAtPosition = new THREE.Vector3(0, 0, -1);
  private readonly clipPlane = new THREE.Vector4();
  private readonly view = new THREE.Vector3();
  private readonly target = new THREE.Vector3();
  private readonly q = new THREE.Vector4();
  private readonly textureMatrix = new THREE.Matrix4();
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

    this.material = new THREE.ShaderMaterial({
      vertexShader: REFL_VERT,
      fragmentShader: REFL_FRAG,
      uniforms: {
        uReflectionMap: { value: this.dummyTex },
        uTextureMatrix: { value: this.textureMatrix },
        uTexelSize: { value: new THREE.Vector2(1 / 512, 1 / 512) },
        uDanceRect: { value: new THREE.Vector4(0, 0, 4.25, 4.25) },
        uDanceStrength: { value: 0.34 },
        uOuterStrength: { value: 0.10 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      toneMapped: false,
    });

    const geo = new THREE.PlaneGeometry(18, 24);
    this.mesh = new THREE.Mesh(geo, this.material);
    this.mesh.rotation.x = -Math.PI * 0.5;
    this.mesh.position.y = 0.008;
    this.mesh.renderOrder = 2;
    this.mesh.name = 'FloorReflectionOverlay';
    this.mesh.visible = false;
  }

  public isEnabled(): boolean {
    return this.tier !== 'lite' && this.renderTarget !== null;
  }

  public setTier(tier: QualityTier): void {
    this.tier = tier;
    this.rebuildTarget();
  }

  public setRoom(room: RoomSpec): void {
    const prev = this.mesh.geometry;
    this.mesh.geometry = new THREE.PlaneGeometry(room.width, room.length);
    prev.dispose();

    const cx = room.danceFloorOffsetX ?? 0;
    const cz = room.danceFloorOffsetZ ?? 0;
    const hw = Math.max(0, room.danceFloorWidth * 0.5);
    const hl = Math.max(0, room.danceFloorLength * 0.5);
    (this.material.uniforms.uDanceRect.value as THREE.Vector4).set(cx, cz, hw, hl);
  }

  public forceRebuild(): void {
    this.rebuildTarget();
  }

  /**
   * Renders the mirrored scene into the offscreen reflection target before the main pass.
   */
  public render(
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    hideDuringReflection: THREE.Object3D[] = []
  ): void {
    if (this.tier === 'lite' || !this.renderTarget) {
      this.mesh.visible = false;
      return;
    }

    // Only reflect when camera is above the floor plane
    camera.updateMatrixWorld();
    this.mesh.updateMatrixWorld();
    this.reflectorWorldPosition.setFromMatrixPosition(this.mesh.matrixWorld);
    this.cameraWorldPosition.setFromMatrixPosition(camera.matrixWorld);

    this.rotationMatrix.extractRotation(this.mesh.matrixWorld);
    this.normal.set(0, 0, 1).applyMatrix4(this.rotationMatrix);

    this.view.subVectors(this.reflectorWorldPosition, this.cameraWorldPosition);
    if (this.view.dot(this.normal) > 0 || this.cameraWorldPosition.y <= 0.04) {
      this.mesh.visible = false;
      return;
    }

    this.view.reflect(this.normal).negate();
    this.view.add(this.reflectorWorldPosition);

    this.rotationMatrix.extractRotation(camera.matrixWorld);
    this.lookAtPosition.set(0, 0, -1).applyMatrix4(this.rotationMatrix);
    this.lookAtPosition.add(this.cameraWorldPosition);

    this.target.subVectors(this.reflectorWorldPosition, this.lookAtPosition);
    this.target.reflect(this.normal).negate();
    this.target.add(this.reflectorWorldPosition);

    this.virtualCamera.position.copy(this.view);
    this.virtualCamera.up.set(0, 1, 0).applyMatrix4(this.rotationMatrix);
    this.virtualCamera.up.reflect(this.normal);
    this.virtualCamera.lookAt(this.target);
    this.virtualCamera.near = camera.near;
    this.virtualCamera.far = camera.far;
    this.virtualCamera.fov = camera.fov;
    this.virtualCamera.aspect = camera.aspect;
    this.virtualCamera.updateMatrixWorld();
    this.virtualCamera.projectionMatrix.copy(camera.projectionMatrix);
    // Horizontal mirror compensation matching Three.js Reflector
    this.virtualCamera.projectionMatrix.elements[8] *= -1;
    this.virtualCamera.projectionMatrix.elements[12] *= -1;

    this.textureMatrix.set(
      0.5, 0.0, 0.0, 0.5,
      0.0, 0.5, 0.0, 0.5,
      0.0, 0.0, 0.5, 0.5,
      0.0, 0.0, 0.0, 1.0
    );
    this.textureMatrix.multiply(this.virtualCamera.projectionMatrix);
    this.textureMatrix.multiply(this.virtualCamera.matrixWorldInverse);
    this.textureMatrix.multiply(this.mesh.matrixWorld);

    // Oblique near-plane clipping (Lengyel) so geometry below floor never bleeds into reflection
    this.reflectorPlane.setFromNormalAndCoplanarPoint(
      this.normal,
      this.reflectorWorldPosition
    );
    this.reflectorPlane.applyMatrix4(this.virtualCamera.matrixWorldInverse);

    this.clipPlane.set(
      this.reflectorPlane.normal.x,
      this.reflectorPlane.normal.y,
      this.reflectorPlane.normal.z,
      this.reflectorPlane.constant
    );

    const proj = this.virtualCamera.projectionMatrix;
    this.q.x =
      (Math.sign(this.clipPlane.x) + proj.elements[8]) / proj.elements[0];
    this.q.y =
      (Math.sign(this.clipPlane.y) + proj.elements[9]) / proj.elements[5];
    this.q.z = -1.0;
    this.q.w = (1.0 + proj.elements[10]) / proj.elements[14];

    const dotQ = this.clipPlane.dot(this.q);
    if (Math.abs(dotQ) > 1e-6) {
      this.clipPlane.multiplyScalar(2.0 / dotQ);
      proj.elements[2] = this.clipPlane.x;
      proj.elements[6] = this.clipPlane.y;
      proj.elements[10] = this.clipPlane.z + 1.0 - 0.004;
      proj.elements[14] = this.clipPlane.w;
    }

    const prevVisibility = hideDuringReflection.map((obj) => obj.visible);
    for (const obj of hideDuringReflection) {
      obj.visible = false;
    }
    this.mesh.visible = false;

    const prevTarget = renderer.getRenderTarget();
    const prevToneMapping = renderer.toneMapping;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setRenderTarget(this.renderTarget);
    renderer.setViewport(0, 0, this.renderTarget.width, this.renderTarget.height);
    renderer.clear(true, true, false);
    renderer.render(scene, this.virtualCamera);

    renderer.toneMapping = prevToneMapping;
    renderer.setRenderTarget(prevTarget);

    for (let i = 0; i < hideDuringReflection.length; i++) {
      hideDuringReflection[i].visible = prevVisibility[i];
    }
    this.mesh.visible = true;
  }

  public dispose(): void {
    this.disposeTarget();
    this.mesh.geometry.dispose();
    this.material.dispose();
    this.dummyTex.dispose();
  }

  private rebuildTarget(): void {
    this.disposeTarget();
    if (this.tier === 'lite') {
      this.mesh.visible = false;
      this.material.uniforms.uReflectionMap.value = this.dummyTex;
      return;
    }

    const size = this.tier === 'ultra' ? 768 : 512;
    const texType = this.halfFloatSupported
      ? THREE.HalfFloatType
      : THREE.UnsignedByteType;
    this.renderTarget = new THREE.WebGLRenderTarget(size, size, {
      type: texType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true,
      stencilBuffer: false,
    });
    this.material.uniforms.uReflectionMap.value = this.renderTarget.texture;
    (this.material.uniforms.uTexelSize.value as THREE.Vector2).set(
      1 / size,
      1 / size
    );
    this.material.uniforms.uDanceStrength.value =
      this.tier === 'ultra' ? 0.36 : 0.32;
    this.material.uniforms.uOuterStrength.value =
      this.tier === 'ultra' ? 0.10 : 0.08;
  }

  private disposeTarget(): void {
    if (this.renderTarget) {
      this.renderTarget.dispose();
      this.renderTarget = null;
    }
  }
}
