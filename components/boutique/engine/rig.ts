import * as THREE from "three";

/* Small helpers for posing the owner's skeleton by world directions and positions (the model's bones do not share one convention, so nothing here relies on their axes). */

const _p = new THREE.Vector3(), _c = new THREE.Vector3(), _bw = new THREE.Quaternion(), _pw = new THREE.Quaternion(), _d = new THREE.Quaternion();

/** Turns a bone so the line from it to its child points along a world direction (the bones' own axes are not the same on every model, so this does not rely on them). */
export function aim(bone: THREE.Bone, child: THREE.Bone, dir: THREE.Vector3) {
  bone.updateWorldMatrix(true, false); child.updateWorldMatrix(true, false);
  bone.getWorldPosition(_p); child.getWorldPosition(_c);
  _c.sub(_p).normalize();
  _d.setFromUnitVectors(_c, dir.clone().normalize());
  bone.getWorldQuaternion(_bw);
  (bone.parent as THREE.Object3D).getWorldQuaternion(_pw);
  bone.quaternion.copy(_pw.invert().multiply(_d.multiply(_bw)));
  bone.updateMatrixWorld(true);
}

/** The model comes in a T-pose: let the arms hang, a little away from the body, forearms slightly forward (the way someone stands behind a counter). */
export function restPose(root: THREE.Object3D, bones: Map<string, THREE.Bone>) {
  const yaw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), root.rotation.y);
  for (const [side, sx] of [["Left", 1], ["Right", -1]] as const) {
    const arm = bones.get(side + "Arm"), fore = bones.get(side + "ForeArm"), hand = bones.get(side + "Hand");
    if (!arm || !fore || !hand) continue;
    aim(arm, fore, new THREE.Vector3(sx * 0.16, -1, -0.04).applyQuaternion(yaw));
    aim(fore, hand, new THREE.Vector3(sx * 0.1, -1, 0.26).applyQuaternion(yaw));
  }
}


const _s = new THREE.Vector3(), _e = new THREE.Vector3(), _t = new THREE.Vector3(), _dir = new THREE.Vector3(), _pole = new THREE.Vector3(), _w = new THREE.Vector3();

/** Reaches the wrist of a two-bone arm (arm, forearm, hand) to a world position, the elbow bent toward `pole`. Returns false if the bones are missing. */
export function reach(arm: THREE.Bone, fore: THREE.Bone, hand: THREE.Bone, target: THREE.Vector3, pole: THREE.Vector3): boolean {
  arm.updateWorldMatrix(true, false); fore.updateWorldMatrix(true, false); hand.updateWorldMatrix(true, false);
  arm.getWorldPosition(_s); fore.getWorldPosition(_e); hand.getWorldPosition(_w);
  const l1 = _s.distanceTo(_e), l2 = _e.distanceTo(_w);
  _dir.copy(target).sub(_s);
  const full = _dir.length();
  if (full < 1e-4) return false;
  _dir.divideScalar(full);
  const d = Math.min(full, l1 + l2 - 0.004);
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  _pole.copy(pole).addScaledVector(_dir, -pole.dot(_dir)).normalize();
  _e.copy(_s).addScaledVector(_dir, a).addScaledVector(_pole, h);
  _t.copy(_s).addScaledVector(_dir, d);
  aim(arm, fore, _w.copy(_e).sub(_s));
  aim(fore, hand, _w.copy(_t).sub(_e));
  return true;
}
