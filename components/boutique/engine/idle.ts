import * as THREE from "three";
import { life } from "@/components/face/life";
import { NEUTRAL, setFace } from "@/components/face/expressions";
import { aim, reach } from "./rig";

/* The owner's body language, one layer: it turns small numbers into bone rotations. It does not decide anything about the visitor or the dialogue;
   the behaviour code (owner.ts) tells it where to look, what the arms should do and whether he is talking, and this file makes it move naturally.

   On its own (nobody around) he does one small thing at a time with pauses between: rest his hands on the counter, look round the shop, glance down at the
   counter, shift his weight, roll a shoulder, smile. Always on: breathing, a tiny drift of the head, relaxed fingers, blinking (the skin shader, via
   components/face/life.ts).

   The model has no animation clips, so everything is a small rotation added on top of the rest pose, plus a two-bone solver for the hands (rig.ts). */

const sm = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const rand = (a: number, b: number) => a + Math.random() * (b - a);
/** 0 -> 1 over `up`, held `hold`, back to 0 over `down` */
const env = (age: number, up: number, hold: number, down: number) => (age < 0 ? 0 : age < up ? sm(age / up) : age < up + hold ? 1 : age < up + hold + down ? 1 - sm((age - up - hold) / down) : 0);

type Act = "rest" | "lookAround" | "lookDown" | "shift" | "shrug" | "smile";
const ACTS: { id: Act; w: number }[] = [
  { id: "rest", w: 3.5 }, { id: "lookAround", w: 3 }, { id: "lookDown", w: 2.2 }, { id: "shift", w: 2 }, { id: "shrug", w: 1 }, { id: "smile", w: 1.2 },
];

/** What one arm should do right now: reach the wrist to a world position, elbow toward `pole`, hand pointing along `dir`. w = how much (0 = none). */
export interface ArmCmd { w: number; target: THREE.Vector3; pole: THREE.Vector3; dir?: THREE.Vector3; grip?: number; point?: boolean }

interface Slot { bone: THREE.Bone; base: THREE.Quaternion }
const _q = new THREE.Quaternion(), _e = new THREE.Euler();
const rot = (s: Slot, x: number, y: number, z: number) => { _e.set(x, y, z); s.bone.quaternion.copy(s.base).multiply(_q.setFromEuler(_e)); };

export class Idle {
  private slot = new Map<string, Slot>();
  private hipsBase = new THREE.Vector3();
  private t = 0;
  private act: { id: Act; at: number; len: number; a: number; b: number } | null = null;
  private last: Act | null = null;
  private next = 2.5;
  private gaze = { yaw: 0, pitch: 0 };
  private fingers: { s: Slot; side: number; k: number; name: string }[] = [];
  private root: THREE.Object3D;
  private bonesAll: Map<string, THREE.Bone>;
  private fw = 0; private fyaw = 0; private fpitch = 0; private fwT = 0;       // following the visitor: weight (eased), where, and the weight wanted
  private restB = 0; private restBT = 0;
  private nodAt = -9; private nodK = 1;
  private grip = { L: 0, R: 0 }; private pnt = { L: 0, R: 0 };
  /** the arms' wishes, set every frame by the behaviour code (null = nothing special) */
  arms: { L: ArmCmd | null; R: ArmCmd | null } = { L: null, R: null };
  /** he is talking: a slight smile, brows that move, a little more head and body */
  talking = false;
  /** the behaviour code is in charge: no random actions start */
  busy = false;
  calm: boolean;

  constructor(root: THREE.Object3D, bones: Map<string, THREE.Bone>) {
    this.root = root; this.bonesAll = bones;
    for (const n of ["Hips", "Spine", "Spine1", "Spine2", "Neck", "Head", "LeftShoulder", "RightShoulder", "LeftArm", "RightArm", "LeftForeArm", "RightForeArm", "LeftHand", "RightHand"]) {
      const b = bones.get(n);
      if (b) this.slot.set(n, { bone: b, base: b.quaternion.clone() });
    }
    const hips = bones.get("Hips");
    if (hips) this.hipsBase.copy(hips.position);
    for (const side of ["Left", "Right"]) {
      for (const f of ["Thumb", "Index", "Middle", "Ring", "Pinky"]) {
        for (let j = 1; j <= 3; j++) {
          const b = bones.get(`${side}Hand${f}${j}`);
          if (b) this.fingers.push({ name: f, s: { bone: b, base: b.quaternion.clone() }, side: side === "Left" ? 1 : -1, k: f === "Thumb" ? 0.25 : f === "Index" ? 0.3 : 0.45 + (f === "Pinky" ? 0.1 : 0) + j * 0.05 });
        }
      }
    }
    this.calm = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /** Where the head should look while following the visitor (radians from straight ahead) and how much (0 = ignore, 1 = fully). */
  setFollow(yaw: number, pitch: number, weight: number) { this.fyaw = yaw; this.fpitch = pitch; this.fwT = weight; }
  /** 1 = hands resting on the counter whenever nothing else is asked of them (an attentive stance). */
  setRestBias(v: number) { this.restBT = v; }
  nod(k = 1) { this.nodAt = this.t; this.nodK = k; }
  get following() { return this.fw; }
  smile() { life.moment("smile"); }

  private pick() {
    const pool = ACTS.filter((a) => a.id !== this.last);
    let r = Math.random() * pool.reduce((s, a) => s + a.w, 0);
    for (const a of pool) { r -= a.w; if (r <= 0) return a.id; }
    return pool[0].id;
  }

  private start(id: Act) {
    this.last = id;
    const s = Math.random() < 0.5 ? -1 : 1;
    switch (id) {
      case "rest": this.act = { id, at: this.t, len: rand(9, 14), a: 0, b: 0 }; break;
      case "lookAround": this.act = { id, at: this.t, len: rand(4, 6.5), a: s * rand(0.35, 0.7), b: rand(-0.05, 0.12) }; break;
      case "lookDown": this.act = { id, at: this.t, len: rand(3, 5), a: s * rand(0, 0.2), b: rand(0.3, 0.42) }; break;
      case "shift": this.act = { id, at: this.t, len: rand(3.5, 5), a: s, b: 0 }; break;
      case "shrug": this.act = { id, at: this.t, len: 2.4, a: 0, b: 0 }; break;
      case "smile": this.act = { id, at: this.t, len: 3, a: 0, b: 0 }; life.moment("smile"); break;
    }
  }

  update(dt: number) {
    dt = Math.min(0.1, dt);
    this.t += dt;
    const t = this.t, S = this.slot;
    const amp = this.calm ? 0.25 : 1;

    // ---- the easing of what the behaviour code asks for
    this.fw += (this.fwT - this.fw) * (1 - Math.exp(-dt * 3.2));
    this.restB += (this.restBT - this.restB) * (1 - Math.exp(-dt * 2.5));

    // ---- one small action at a time, only when nothing else is going on
    if (this.act && (t - this.act.at > this.act.len || this.fw > 0.35 || this.busy)) this.act = null;
    if (!this.act && !this.calm && !this.busy && this.fw < 0.2 && t >= this.next) {
      this.start(this.pick());
      const len = (this.act as { len: number } | null)?.len ?? 0;
      this.next = t + len + rand(3.5, 8);
    }
    const a = this.act, age = a ? t - a.at : 0;

    // ---- gaze: the idle action's, or the visitor's, eased, plus a never-still drift so the head is not a statue
    let ty = 0, tp = 0;
    if (a && a.id === "lookAround") { const e = env(age, 0.9, a.len - 2.6, 1.1); ty = a.a * e; tp = a.b * e; }
    if (a && a.id === "lookDown") { const e = env(age, 0.7, a.len - 2.2, 0.9); ty = a.a * e; tp = a.b * e; }
    ty += (this.fyaw - ty) * this.fw; tp += (this.fpitch - tp) * this.fw;
    const k = 1 - Math.exp(-dt * 6);
    this.gaze.yaw += (ty - this.gaze.yaw) * k;
    this.gaze.pitch += (tp - this.gaze.pitch) * k;
    const dy = (Math.sin(t * 0.37) * 0.6 + Math.sin(t * 0.91 + 1.3) * 0.4) * 0.03 * amp;
    const dp = (Math.sin(t * 0.43 + 2.1) * 0.6 + Math.sin(t * 1.07) * 0.4) * 0.018 * amp;
    const talkNod = this.talking ? Math.sin(t * 2.3) * 0.02 + Math.max(0, Math.sin(t * 1.1)) * 0.02 : 0;
    const nodE = env(t - this.nodAt, 0.16, 0.05, 0.3) * 0.12 * this.nodK;
    const yaw = this.gaze.yaw + dy, pitch = this.gaze.pitch + dp + talkNod + nodE;
    const neck = S.get("Neck"), head = S.get("Head");
    // the eyes are painted on the model, so the head, neck and upper body do the looking, each with its own share and limit
    if (neck) rot(neck, pitch * 0.3, THREE.MathUtils.clamp(yaw * 0.3, -0.3, 0.3), 0);
    if (head) rot(head, pitch * 0.7, THREE.MathUtils.clamp(yaw * 0.5, -0.5, 0.5), -dy * 0.25);
    const bodyYaw = THREE.MathUtils.clamp(yaw * 0.2, -0.25, 0.25);

    // ---- breathing: about 14 a minute, the chest rises, the shoulders lift a hair, the head rides it
    const br = Math.sin(t * 1.5 + 0.4);
    const brA = this.calm ? 0.3 : 1;
    const sp = S.get("Spine"), sp1 = S.get("Spine1"), sp2 = S.get("Spine2");
    let sw = 0;
    if (a && a.id === "shift") sw = a.a * env(age, 1.2, a.len - 3.4, 1.6);
    const roll = sw * 0.028 * amp;
    const hips = S.get("Hips");
    if (hips) { rot(hips, 0, 0, roll); hips.bone.position.set(this.hipsBase.x + sw * 0.012 * amp, this.hipsBase.y - Math.abs(sw) * 0.004, this.hipsBase.z); }
    if (sp) rot(sp, br * 0.006 * brA, 0, -roll * 0.5);
    if (sp1) rot(sp1, br * 0.008 * brA, bodyYaw * 0.4, -roll * 0.3);
    if (sp2) rot(sp2, br * 0.011 * brA, bodyYaw * 0.6, -roll * 0.3);

    // ---- shoulders: a lift with each breath, and the occasional roll
    const sh = a && a.id === "shrug" ? env(age, 0.5, 0.5, 1.2) : 0;
    for (const [n, side] of [["LeftShoulder", 1], ["RightShoulder", -1]] as const) {
      const s = S.get(n);
      if (s) rot(s, 0, 0, side * (br * 0.006 * brA + sh * 0.1));
    }

    // ---- arms hang with a little life
    for (const [side, sx] of [["Left", 1], ["Right", -1]] as const) {
      const arm = S.get(side + "Arm"), fore = S.get(side + "ForeArm"), h = S.get(side + "Hand");
      const wob = Math.sin(t * 0.8 + sx) * 0.012 * amp;
      if (arm) rot(arm, wob, 0, 0);
      if (fore) rot(fore, 0, 0, br * 0.004 * brA);
      if (h) rot(h, Math.sin(t * 0.6 + sx * 2) * 0.03 * amp, 0, Math.sin(t * 0.5 + sx) * 0.02 * amp);
    }

    // ---- hands on the counter top (an idle action, or the attentive stance), then whatever the behaviour code asks of the arms
    const rw = Math.max(a && a.id === "rest" ? env(age, 1.6, a.len - 3.6, 2.0) : 0, this.restB);
    if (rw > 0.001) for (const side of ["Left", "Right"] as const) {
      const sx = side === "Left" ? 1 : -1;
      const settle = Math.sin(t * 0.5 + sx) * 0.004;
      this.driveArm(side, { w: rw, target: this.root.localToWorld(new THREE.Vector3(sx * 0.25, 1.082 + settle, 0.36)), pole: new THREE.Vector3(sx * 0.7, -0.7, -0.2).applyQuaternion(this.root.quaternion), dir: new THREE.Vector3(sx * 0.12, -0.12, 1).applyQuaternion(this.root.quaternion) });
    }
    for (const side of ["Left", "Right"] as const) {
      const key = side === "Left" ? "L" : "R";
      const c = this.arms[key];
      if (c && c.w > 0.001) this.driveArm(side, c);
      this.grip[key] += ((c?.grip ?? 0) - this.grip[key]) * (1 - Math.exp(-dt * 8));
      this.pnt[key] += ((c?.point ? 1 : 0) - this.pnt[key]) * (1 - Math.exp(-dt * 10));
    }

    // ---- fingers: a loose curl, never straight, never a fist; a grip closes them round a bottle, a point straightens the first one
    for (const f of this.fingers) {
      const key = f.side === 1 ? "L" : "R";
      const g = this.grip[key], p = this.pnt[key];
      let c = f.k * (1 + 0.06 * Math.sin(t * 0.7 + f.k * 9));
      c += (f.name === "Thumb" ? 0.9 : 1.9) * g;
      if (f.name === "Index") c = c * (1 - p) + 0.02 * p;
      else if (f.name !== "Thumb") c += 1.0 * p;
      rot(f.s, 0, 0, f.side * c);
    }

    // ---- the face: blinks, the occasional small smile, a slight smile and lively brows while he talks (the same director as the home head)
    life.update(dt, { calm: this.calm, sleep: 0, dizzy: false, grabbed: false, squished: false, talking: this.talking });
  }

  /** Reaches one arm to a wish, blended over what the arm was already doing. */
  private driveArm(side: "Left" | "Right", c: ArmCmd) {
    const arm = this.bonesAll.get(side + "Arm"), fore = this.bonesAll.get(side + "ForeArm"), hand = this.bonesAll.get(side + "Hand");
    if (!arm || !fore || !hand) return;
    const qa = arm.quaternion.clone(), qf = fore.quaternion.clone(), qh = hand.quaternion.clone();
    if (!reach(arm, fore, hand, c.target, c.pole)) return;
    const mid = this.bonesAll.get(side + "HandMiddle1");
    if (mid && c.dir) aim(hand, mid, c.dir); else hand.quaternion.copy(qh);
    const w = Math.min(1, c.w);
    arm.quaternion.slerpQuaternions(qa, arm.quaternion.clone(), w);
    fore.quaternion.slerpQuaternions(qf, fore.quaternion.clone(), w);
    hand.quaternion.slerpQuaternions(qh, hand.quaternion.clone(), w);
  }

  /** World position of a hand and the way its fingers point (for carrying a bottle). */
  handPose(side: "Left" | "Right", pos: THREE.Vector3, dir: THREE.Vector3) {
    const hand = this.bonesAll.get(side + "Hand"), mid = this.bonesAll.get(side + "HandMiddle1");
    if (!hand) return false;
    hand.updateWorldMatrix(true, false);
    hand.getWorldPosition(pos);
    if (mid) { mid.updateWorldMatrix(true, false); mid.getWorldPosition(dir); dir.sub(pos).normalize(); } else dir.set(0, 0, 1);
    return true;
  }

  /** Puts the face back to neutral (the expression numbers are shared with the home head). */
  release() { setFace(NEUTRAL); }
}
