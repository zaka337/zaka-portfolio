import * as THREE from "three";
import type { Shared } from "./materials";

/* The live reflection in the floor and the wet plaza: the scene drawn again from where the camera would be if it stood below the floor, looking up,
   into a half-size picture. The floor and the ground then look that picture up (projected from the real camera) instead of drawing it themselves.
   The same idea as three.js's Reflector, written here so the pass can leave things out and be switched off when the device cannot afford it. */

export class Mirror {
  readonly rt: THREE.WebGLRenderTarget;
  private cam = new THREE.PerspectiveCamera();
  private bias = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
  private p = new THREE.Vector3();
  private f = new THREE.Vector3();
  private u = new THREE.Vector3();
  scale = 0.5;
  on = true;

  constructor(private shared: Shared, private floatOk: boolean) {
    this.rt = new THREE.WebGLRenderTarget(512, 512, {
      type: floatOk ? THREE.HalfFloatType : THREE.UnsignedByteType, depthBuffer: true, generateMipmaps: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
    });
    shared.reflect.value = this.rt.texture;
  }

  resize(drawW: number, drawH: number) {
    const w = Math.max(160, Math.round(drawW * this.scale)), h = Math.max(160, Math.round(drawH * this.scale));
    if (w !== this.rt.width || h !== this.rt.height) this.rt.setSize(w, h);
    this.shared.reflectTexel.value.set(1 / w, 1 / h);
  }

  /** The camera the reflection is drawn from (valid after prepare()). */
  get camera() { return this.cam; }

  prepare(main: THREE.PerspectiveCamera) {
    main.updateMatrixWorld();
    this.p.setFromMatrixPosition(main.matrixWorld);
    this.f.set(0, 0, -1).transformDirection(main.matrixWorld);
    this.u.set(0, 1, 0).transformDirection(main.matrixWorld);
    this.cam.position.set(this.p.x, -this.p.y, this.p.z);
    this.cam.up.set(this.u.x, -this.u.y, this.u.z);
    this.cam.lookAt(this.p.x + this.f.x, -(this.p.y + this.f.y), this.p.z + this.f.z);
    this.cam.near = main.near; this.cam.far = main.far;
    this.cam.projectionMatrix.copy(main.projectionMatrix);
    this.cam.projectionMatrixInverse.copy(main.projectionMatrixInverse);
    this.cam.updateMatrixWorld();
    const m = this.shared.reflectMat.value;
    m.copy(this.bias).multiply(this.cam.projectionMatrix).multiply(this.cam.matrixWorldInverse);
  }

  /** Draws the reflection picture. `hide` are the things that show the picture (the floor and the ground): they stay out of it. */
  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, hide: THREE.Object3D[], beforeDraw?: (cam: THREE.Camera) => void) {
    const was = hide.map((o) => o.visible);
    hide.forEach((o) => { o.visible = false; });
    beforeDraw?.(this.cam);
    const prev = renderer.getRenderTarget();
    renderer.setRenderTarget(this.rt);
    renderer.clear();
    renderer.render(scene, this.cam);
    renderer.setRenderTarget(prev);
    hide.forEach((o, i) => { o.visible = was[i]; });
  }

  dispose() { this.rt.dispose(); }
}
