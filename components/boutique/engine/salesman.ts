import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { SALESMAN } from "./layout";
import { patchExpressions } from "@/components/face/expressions";
import { Idle } from "./idle";
import { restPose } from "./rig";

/* The owner behind the checkout counter: the same Avaturn model the home page uses (public/Avatar.glb), full body this time.
   Step 1 only places him: scale, feet on the floor, lit by the shop's own reflection picture (no scene lights, so the baked shop
   materials are untouched). Behaviour (idle, gaze, talk) comes in later steps and will live in other files. */

export interface Salesman {
  root: THREE.Group;
  bones: Map<string, THREE.Bone>;
  /** Where the box around him is, for checking he clears the counter. */
  bounds(): THREE.Box3;
  idle: Idle;
  /** Once a frame. Does nothing while he is out of sight or far away. */
  update(dt: number, camera: THREE.Camera): void;
  dispose(): void;
}

export async function loadSalesman(scene: THREE.Scene, env: THREE.Texture): Promise<Salesman> {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.loadAsync("/Avatar.glb");
  const model = gltf.scene;

  // scale to a real height, feet on the floor
  model.updateMatrixWorld(true);
  const raw = new THREE.Box3().setFromObject(model);
  const k = SALESMAN.height / (raw.max.y - raw.min.y);
  model.scale.setScalar(k);
  model.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(model);
  model.position.y -= box.min.y;

  const root = new THREE.Group();
  root.name = "salesman";
  root.position.set(SALESMAN.x, 0, SALESMAN.z);
  root.rotation.y = SALESMAN.yaw;
  root.add(model);

  const bones = new Map<string, THREE.Bone>();
  const mats: THREE.Material[] = [];
  model.traverse((o) => {
    if ((o as THREE.Bone).isBone) bones.set(o.name, o as THREE.Bone);
    const m = o as THREE.Mesh;
    if (m.isMesh) {
      m.frustumCulled = false;                       // skinned: the box of the rest pose is not where he is drawn
      const list = Array.isArray(m.material) ? m.material : [m.material];
      for (const mat of list) {
        const s = mat as THREE.MeshStandardMaterial;
        if (s.isMeshStandardMaterial) {
          s.envMap = env;
          s.envMapIntensity = 1.15;
          s.metalness = 0;
          s.roughness = Math.max(0.5, s.roughness);
          if (s.name.toLowerCase().includes("body")) {            // the skin: blinks and smiles are drawn by its shader (components/face/expressions.ts)
            s.onBeforeCompile = (sh) => patchExpressions(sh);
            s.customProgramCacheKey = () => "zk-owner-skin";
          }
          s.needsUpdate = true;
        }
        mats.push(mat);
      }
    }
  });

  scene.add(root);
  root.updateMatrixWorld(true);
  restPose(root, bones);
  const idle = new Idle(root, bones);
  const sphere = new THREE.Sphere(new THREE.Vector3(SALESMAN.x, 0.9, SALESMAN.z), 1.3);
  const frustum = new THREE.Frustum(), pv = new THREE.Matrix4();

  return {
    root,
    bones,
    bounds: () => new THREE.Box3().setFromObject(root),
    idle,
    update(dt, camera) {
      pv.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      frustum.setFromProjectionMatrix(pv);
      if (camera.position.distanceTo(sphere.center) > 28 || !frustum.intersectsSphere(sphere)) return;   // not seen: no work
      idle.update(dt);
    },
    dispose() {
      idle.release();
      scene.remove(root);
      root.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) m.geometry.dispose(); });
      for (const m of mats) { const s = m as THREE.MeshStandardMaterial; s.map?.dispose(); s.normalMap?.dispose(); m.dispose(); }
    },
  };
}
