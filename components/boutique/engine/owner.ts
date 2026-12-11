import * as THREE from "three";
import { GREETING, type Action } from "@/lib/boutique-owner";
import type { BottleKey } from "@/lib/boutique-data";
import type { BottleField } from "./bottles";
import type { ArmCmd } from "./idle";
import { AREAS, SALESMAN } from "./layout";
import type { Salesman } from "./salesman";
import { Voice } from "./voice";

/* The owner's behaviour: who he notices, when he greets, how he follows the visitor with his head, and the gestures that go with what he says.
   It reads the visitor's position in the virtual shop (the camera) and nothing else: no webcam, no identity. It does not know the dialogue
   (lib/boutique-owner.ts says WHAT and hands over plain actions) and it does not rotate bones itself (idle.ts does).

   States: idle -> noticing -> greeting -> waiting, and when the visitor talks to him: listening <-> speaking, then goodbye -> idle.
   He greets once per visit (sessionStorage), never because the visitor stepped in and out of range. */

export type OwnerState = "idle" | "noticing" | "greeting" | "waiting" | "listening" | "speaking" | "goodbye";
export interface OwnerEvents { say(text: string | null): void; state?(s: OwnerState): void }

const GREETED = "bq-owner-greeted";
const AWARE = 10.5;          // metres: he can notice a visitor this close
const GREET_AT = 8.5;        // and says hello this close
const TALK_AT = 2.9;         // E talks to him this close, from the front
const sm = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const env = (age: number, up: number, hold: number, down: number) => (age < 0 ? 0 : age < up ? sm(age / up) : age < up + hold ? 1 : age < up + hold + down ? 1 - sm((age - up - hold) / down) : 0);
const rand = (a: number, b: number) => a + Math.random() * (b - a);

type Gesture =
  | { kind: "wave"; at: number; len: number }
  | { kind: "point"; at: number; len: number; p: THREE.Vector3 };
interface Held { key: BottleKey; obj: THREE.Group; h: number; dispose(): void; at: number; phase: "reach" | "lift" | "hold" | "return" | "rest"; phaseAt: number; holdUntil: number; carried: boolean }

export class Owner {
  readonly voice = new Voice();
  state: OwnerState = "idle";
  private t = 0;
  private dt = 0.016;
  private conv = false;
  private talk = false;
  private greeted = false;
  private noticeAt = -1;                        // when he will notice the visitor who just came into range
  private aware = false;
  private att = { on: false, until: 0 };        // looking at the visitor now / looking away now
  private gesture: Gesture | null = null;
  private held: Held | null = null;
  private lookP: THREE.Vector3 | null = null; private lookUntil = 0;
  private stateAt = 0;
  private skip = false;
  /** 0 = full detail every frame, 1 = body animation at half rate (slower devices) */
  level = 0;

  private R: ArmCmd & { dir: THREE.Vector3 } = { w: 0, target: new THREE.Vector3(), pole: new THREE.Vector3(), dir: new THREE.Vector3() };
  private L: ArmCmd & { dir: THREE.Vector3 } = { w: 0, target: new THREE.Vector3(), pole: new THREE.Vector3(), dir: new THREE.Vector3() };
  private tmp = new THREE.Vector3(); private tmp2 = new THREE.Vector3(); private sh = new THREE.Vector3();
  private rw = 0; private lw = 0;              // eased arm weights

  constructor(private sal: Salesman, private field: BottleField, private scene: THREE.Scene, private ev: OwnerEvents) {
    try { this.greeted = sessionStorage.getItem(GREETED) === "1"; } catch { /* no storage: once per page load */ }
  }

  private set(s: OwnerState) { if (s !== this.state) { this.state = s; this.stateAt = this.t; this.ev.state?.(s); } }
  private local(x: number, y: number, z: number, out = this.tmp) { return out.set(x, y, z).applyMatrix4(this.sal.root.matrixWorld); }

  /** Can the visitor talk to him from here? (close, in front of the counter, roughly facing him) */
  canTalk(px: number, pz: number, dx: number, dz: number) {
    const ox = SALESMAN.x - px, oz = SALESMAN.z - pz, d = Math.hypot(ox, oz);
    if (d > TALK_AT || pz > SALESMAN.z + 0.1 + d) return false;
    return (ox * dx + oz * dz) / (d * Math.hypot(dx, dz) + 1e-4) > 0.35;
  }

  /** The visitor started or ended a conversation (the panel opened or closed). */
  conversation(on: boolean) {
    this.conv = on;
    this.greeted = true; try { sessionStorage.setItem(GREETED, "1"); } catch { /* ignore */ }
    if (on) { this.ev.say(null); this.sal.idle.smile(); this.sal.idle.nod(0.8); this.set("listening"); }
    else {
      this.speaking(false); this.voice.cancel();
      this.sal.idle.smile(); this.sal.idle.nod(0.8);
      if (this.held && this.held.phase !== "rest") { this.held.phase = "return"; this.held.phaseAt = this.t; }
      this.set("goodbye");
    }
  }

  /** He is saying something (the panel is showing or speaking a line) or has stopped. */
  speaking(on: boolean) {
    this.talk = on;
    this.sal.idle.talking = on;
    if (this.conv) this.set(on ? "speaking" : "listening");
  }

  /** What the dialogue wants his body to do. Actions the page handles itself (bag, station) are ignored here. */
  run(actions: Action[]) {
    for (const a of actions) {
      if (a.t === "smile") this.sal.idle.smile();
      else if (a.t === "nod") this.sal.idle.nod();
      else if (a.t === "point") this.pointTo(a.area);
      else if (a.t === "present") this.present(a.key);
    }
  }

  private pointTo(area: string) {
    const p = new THREE.Vector3();
    if (area === "checkout") this.local(-0.55, 1.04, 0.5, p);
    else {
      const a = AREAS.find((x) => x.id === area);
      if (!a) return;
      p.set((a.x0 + a.x1) / 2, 1.5, (a.z0 + a.z1) / 2);
    }
    this.gesture = { kind: "point", at: this.t, len: 3.8, p };
  }

  private present(key: BottleKey) {
    if (this.held?.key === key && this.held.phase !== "rest") return;
    this.dropHeld();
    const h = this.field.makeHeld(key);
    if (!h) return;
    h.group.scale.setScalar(0.01);
    this.scene.add(h.group);
    this.held = { key, obj: h.group, h: h.height, dispose: h.dispose, at: this.t, phase: "reach", phaseAt: this.t, holdUntil: 0, carried: false };
    this.placeOnCounter(this.held);
  }

  private dropHeld() {
    if (!this.held) return;
    this.scene.remove(this.held.obj); this.held.dispose(); this.held = null;
  }

  private spot(out: THREE.Vector3) { return this.local(-0.38, 1.05, 0.34, out); }
  private placeOnCounter(h: Held) { this.spot(h.obj.position); h.obj.rotation.set(0, 0.15, 0); }

  update(dt: number, camera: THREE.Camera) {
    this.t += dt; this.dt = dt;
    const t = this.t, idle = this.sal.idle;
    const px = camera.position.x, pz = camera.position.z, py = camera.position.y;
    const dx = px - SALESMAN.x, dz = pz - SALESMAN.z, d = Math.hypot(dx, dz);
    const yawTo = Math.atan2(dx, dz);
    const inShop = pz < 0.3;
    const inFront = dz > 0.2 && Math.abs(yawTo) < 1.35;
    const inRange = inShop && inFront && d < AWARE;

    // ---- noticing: he goes on with what he was doing, then looks up a moment after the visitor comes into range
    if (inRange && !this.aware) { this.aware = true; this.noticeAt = t + rand(0.6, 1.5); this.att = { on: false, until: this.noticeAt }; }
    if (!inRange && this.aware && d > AWARE + 1.5) { this.aware = false; }
    if (!inShop || !inFront) { this.aware = false; }

    // ---- attention: looks at the visitor in turns, more often the closer they are; far away he only glances
    let want = 0;
    if (this.conv) want = 1;
    else if (this.aware && t >= this.noticeAt) {
      if (t >= this.att.until) {
        const on = !this.att.on;
        const band = d > 7 ? 0 : d > 3.6 ? 1 : 2;
        this.att = { on, until: t + (on ? [rand(1.6, 3), rand(5, 9), rand(8, 14)][band] : [rand(4, 8), rand(1.2, 2.5), rand(1, 2)][band]) };
      }
      want = this.att.on ? 1 : (d < 3.6 ? -1 : 0);          // -1: eyes down at the counter while looking away
    }
    let fy = 0, fp = 0, fwT = 0;
    if (want > 0) { fy = THREE.MathUtils.clamp(yawTo, -1.2, 1.2); fp = THREE.MathUtils.clamp(Math.atan2(1.64 - py, Math.max(0.3, d)), -0.3, 0.3); fwT = 1; }
    else if (want < 0) { fy = 0; fp = 0.34; fwT = 0.7; }
    if (this.lookP && t < this.lookUntil) {            // glancing at what he is pointing at
      fy = THREE.MathUtils.clamp(Math.atan2(this.lookP.x - SALESMAN.x, this.lookP.z - SALESMAN.z), -1.0, 1.0); fp = 0.05; fwT = 1;
    }
    idle.setFollow(fy, fp, fwT);

    // ---- greeting, once
    if (!this.greeted && this.aware && t >= this.noticeAt && d < GREET_AT && !this.conv) this.greet();
    if (this.state === "greeting" && t - this.stateAt > 8.2) { idle.talking = false; this.set("waiting"); this.ev.say(null); }
    if (this.state === "goodbye" && t - this.stateAt > 2.6) this.set(this.aware ? "waiting" : "idle");
    if (this.state === "waiting" && !this.aware && t - this.stateAt > 6) this.set("idle");
    if (this.state === "idle" && this.aware && t >= this.noticeAt && this.greeted) this.set("waiting");

    // ---- the posture: attentive (hands on the counter) when someone is close or talking to him
    const attentive = this.conv || (this.aware && d < 3.8 && want > 0);
    idle.setRestBias(attentive ? 1 : 0);
    idle.busy = this.conv || this.state === "greeting" || !!this.gesture || (!!this.held && this.held.phase !== "rest");

    // ---- gestures and the bottle: the wishes for each arm
    this.armWishes();

    // ---- the body (at half rate on slower devices)
    if (this.level === 1) { this.skip = !this.skip; if (this.skip) { this.carry(); return; } dt *= 2; }
    this.sal.update(dt, camera);
    this.carry();
  }

  private greet() {
    this.greeted = true;
    try { sessionStorage.setItem(GREETED, "1"); } catch { /* ignore */ }
    this.set("greeting");
    this.sal.idle.smile();
    this.sal.idle.talking = true;
    this.gesture = { kind: "wave", at: this.t + 0.5, len: 2.6 };
    this.ev.say(GREETING);
    if (this.voice.enabled) void this.voice.speak(GREETING);
  }

  /** Sets what the right and left arms should do this frame. */
  private armWishes() {
    const t = this.t, idle = this.sal.idle;
    const R = this.R, L = this.L;
    let rw = 0, rGrip = 0, rPoint = false;
    const lw = 0;
    const sh = this.sh;
    const rs = this.sal.bones.get("RightArm");
    if (rs) { rs.updateWorldMatrix(true, false); rs.getWorldPosition(sh); }

    const g = this.gesture;
    if (g && t - g.at > g.len) { this.gesture = null; this.lookP = null; }
    if (g && g.kind === "wave" && t >= g.at && t - g.at <= g.len) {
      const a = t - g.at, w = env(a, 0.5, g.len - 1.1, 0.6);
      this.local(-0.3 + 0.08 * Math.sin(a * 8), 1.5, 0.26, R.target);
      this.local(-0.9, -0.3, -0.2, R.pole).sub(this.local(0, 0, 0, this.tmp2));
      this.local(0, 0.9, 0.5, R.dir).sub(this.tmp2);
      rw = w;
    } else if (g && g.kind === "point" && t >= g.at) {
      const a = t - g.at, w = env(a, 0.7, g.len - 1.6, 0.9);
      this.tmp2.copy(g.p).sub(sh); this.tmp2.y = Math.min(this.tmp2.y, 0.25) * 0.3 + 0.05;
      this.tmp2.normalize();
      R.target.copy(sh).addScaledVector(this.tmp2, 0.5);
      R.dir.copy(this.tmp2);
      this.local(-0.9, -0.5, 0, R.pole).sub(this.local(0, 0, 0, this.tmp));
      rw = w; rPoint = true;
      this.lookP = g.p; this.lookUntil = g.at + 1.5;
    }

    // the bottle
    const hd = this.held;
    if (hd) {
      const ph = t - hd.phaseAt;
      hd.obj.scale.setScalar(Math.max(0.01, sm((t - hd.at) / 0.5)));
      const spot = this.spot(this.tmp2.set(0, 0, 0)).clone();
      const grab = new THREE.Vector3(spot.x, 1.05 + hd.h * 0.45, spot.z - 0.075);
      const show = this.local(-0.2, 1.33, 0.4, new THREE.Vector3());
      this.local(0.05, 0.0, 1, R.dir).sub(this.local(0, 0, 0, this.tmp));
      R.pole.copy(this.local(-0.9, -0.5, 0, this.tmp)).sub(this.local(0, 0, 0, this.tmp2));
      if (hd.phase === "reach") {
        rw = env(ph, 0.8, 99, 1); R.target.copy(grab); rGrip = ph > 1.0 ? Math.min(1, (ph - 1.0) / 0.4) : 0;
        if (ph > 1.5) { hd.phase = "lift"; hd.phaseAt = t; hd.carried = true; }
      } else if (hd.phase === "lift") {
        const k = sm(ph / 1.3); rw = 1; rGrip = 1; R.target.lerpVectors(grab, show, k);
        if (ph > 1.3) { hd.phase = "hold"; hd.phaseAt = t; hd.holdUntil = t + 7; }
      } else if (hd.phase === "hold") {
        rw = 1; rGrip = 1; R.target.copy(show); R.target.y += Math.sin(ph * 1.2) * 0.012;
        if (this.talk) hd.holdUntil = Math.max(hd.holdUntil, t + 2.5);
        if (t > hd.holdUntil) { hd.phase = "return"; hd.phaseAt = t; }
      } else if (hd.phase === "return") {
        const k = sm(ph / 1.5); rw = 1; rGrip = ph > 1.5 ? 0 : 1; R.target.lerpVectors(show, grab, k);
        if (ph > 1.5) { hd.carried = false; this.placeOnCounter(hd); hd.phase = "rest"; hd.phaseAt = t; }
      } else {
        rw = Math.max(0, 1 - ph / 0.9); R.target.copy(grab);
        if ((!this.conv && ph > 4) || ph > 60) this.dropHeld();           // it stays on the counter while they talk
      }
    }
    if (!g && this.talk && this.conv && (!hd || hd.phase === "rest")) {
      // explaining: one open hand, moving a little (the other stays on the counter)
      const a = t * 1;
      rw = 0.85;
      this.local(-0.3 + 0.05 * Math.sin(a * 1.7), 1.2 + 0.05 * Math.sin(a * 2.3 + 1), 0.36 + 0.04 * Math.sin(a * 1.3), R.target);
      this.local(-0.9, -0.5, 0, R.pole).sub(this.local(0, 0, 0, this.tmp));
      this.local(0.15, 0.25, 1, R.dir).sub(this.tmp);
    }

    this.rw += (rw - this.rw) * (1 - Math.exp(-this.dt * 14));
    this.lw += (lw - this.lw) * (1 - Math.exp(-this.dt * 9));
    R.w = this.rw; L.w = this.lw; R.grip = rGrip; R.point = rPoint; L.grip = 0; L.point = false;
    idle.arms.R = R.w > 0.003 ? R : null;
    idle.arms.L = L.w > 0.003 ? L : null;
  }

  /** The bottle follows the hand that holds it. */
  private carry() {
    const h = this.held;
    if (!h) return;
    h.obj.visible = true;
    if (h.carried) {
      const pos = this.tmp, dir = this.tmp2;
      if (this.sal.idle.handPose("Right", pos, dir)) {
        h.obj.position.copy(pos).addScaledVector(dir, 0.07);
        h.obj.position.y -= h.h * 0.45;
        h.obj.rotation.set(0, 0.25 * Math.sin((this.t - h.phaseAt) * 0.9), 0);
      }
    }
  }

  dispose() {
    this.voice.cancel();
    this.dropHeld();
    this.ev.say(null);
  }
}
