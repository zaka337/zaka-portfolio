import * as THREE from "three";
import { resolve } from "./collide";
import { EYE, START } from "./layout";

/* The visitor: a first-person body. Mouse (pointer lock) or touch to look, WASD / arrows / a thumb stick to walk, Shift to hurry. The head bobs a
   little and each footfall is reported so the engine can play a step. */

export interface Step { moving: boolean; speed: number; stepped: boolean }

const WALK = 1.85, RUN = 3.5;
const WALK_KEYS = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright", "shift"]);

export class Player {
  readonly cam: THREE.PerspectiveCamera;
  pos = new THREE.Vector3(START.x, EYE, START.z);
  yaw = START.yaw;
  pitch = 0;
  enabled = false;                       // false while a panel is open or the pointer is free
  locked = false;
  stick = { x: 0, y: 0 };                // the on-screen thumb stick, -1..1
  onLock?: (l: boolean) => void;
  onKey?: (k: string) => void;
  onTap?: () => void;
  /** The browser will not hold the mouse (no pointer lock, or it keeps refusing): the picture is turned by dragging instead. */
  dragLook = false;
  onDragMode?: (on: boolean) => void;
  private lockFails = 0;
  private dragMoved = 0;
  private drag: { id: number; x: number; y: number; moved: number } | null = null;
  private keys = new Set<string>();
  private vel = new THREE.Vector2();
  private phase = 0;
  private lookTouch: { id: number; x: number; y: number } | null = null;
  private moveTouch: { id: number; x: number; y: number } | null = null;
  private tapStart = 0;
  private tapMoved = 0;
  private off: Array<() => void> = [];
  readonly touch: boolean;

  constructor(private dom: HTMLElement, cam: THREE.PerspectiveCamera) {
    this.cam = cam;
    cam.rotation.order = "YXZ";
    this.touch = matchMedia("(pointer: coarse)").matches && "ontouchstart" in window;
    const on = (t: EventTarget, k: string, f: (e: Event) => void, o?: AddEventListenerOptions) => {
      t.addEventListener(k, f, o); this.off.push(() => t.removeEventListener(k, f, o));
    };

    if (!this.touch && typeof dom.requestPointerLock !== "function") this.dragLook = true;
    on(document, "pointerlockchange", () => {
      this.locked = document.pointerLockElement === dom;
      if (this.locked) { this.lockFails = 0; if (this.dragLook) { this.dragLook = false; this.onDragMode?.(false); } }
      this.onLock?.(this.locked);
      if (!this.locked) this.keys.clear();
    });
    on(document, "pointerlockerror", () => {
      if (++this.lockFails >= 3 && !this.dragLook && !this.touch) { this.dragLook = true; this.onDragMode?.(true); }
    });
    on(document, "mousemove", (ev) => {
      const e = ev as MouseEvent;
      if (!this.locked || !this.enabled) return;
      this.yaw -= e.movementX * 0.0022;
      this.pitch = Math.max(-1.45, Math.min(1.45, this.pitch - e.movementY * 0.0022));
    });
    // In the capture phase, so the walking keys never reach the rest of the site (holding D there starts the doodle, for one).
    on(window, "keydown", (ev) => {
      const e = ev as KeyboardEvent;
      if ((e.target as HTMLElement | null)?.closest?.("input, textarea, select, [contenteditable]")) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (this.enabled && WALK_KEYS.has(k)) {
        this.keys.add(k);
        if (k.startsWith("arrow")) e.preventDefault();
        e.stopPropagation();
      }
      if (k === "e" || k === "enter") { if (this.enabled) e.stopPropagation(); }
      this.onKey?.(k);
    }, { capture: true });
    on(window, "keyup", (ev) => { this.keys.delete((ev as KeyboardEvent).key.toLowerCase()); });
    on(window, "blur", () => { this.keys.clear(); this.stick.x = this.stick.y = 0; });

    // desktop: a click starts looking around (pointer lock); a click while looking is the "use" button
    on(dom, "click", () => {
      if (this.touch) return;
      if (this.dragLook) { if (this.enabled && this.dragMoved < 6) this.onTap?.(); return; }
      if (!this.locked) { if (this.enabled) this.requestLock(); } else this.onTap?.();
    });
    // the same without pointer lock: hold the button and drag to turn
    on(dom, "pointerdown", (ev) => {
      const e = ev as PointerEvent;
      if (!this.dragLook || !this.enabled || e.pointerType === "touch" || e.button !== 0) return;
      this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: 0 };
      try { dom.setPointerCapture(e.pointerId); } catch { /* fine */ }
    });
    on(dom, "pointermove", (ev) => {
      const e = ev as PointerEvent, d = this.drag;
      if (!d || e.pointerId !== d.id || !this.enabled) return;
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      d.x = e.clientX; d.y = e.clientY; d.moved += Math.abs(dx) + Math.abs(dy);
      this.yaw -= dx * 0.0042;
      this.pitch = Math.max(-1.45, Math.min(1.45, this.pitch - dy * 0.0042));
    });
    const dragEnd = (ev: Event) => {
      const d = this.drag;
      if (!d || (ev as PointerEvent).pointerId !== d.id) return;
      this.dragMoved = d.moved; this.drag = null;
      window.setTimeout(() => { this.dragMoved = 0; }, 0);             // the click that follows the release still sees how far the drag went
    };
    on(dom, "pointerup", dragEnd); on(dom, "pointercancel", dragEnd);

    // touch: the left part of the screen is a stick, the rest turns the head; a short tap uses what is in the middle
    on(dom, "touchstart", (ev) => {
      const e = ev as TouchEvent;
      if (!this.enabled) return;
      for (const t of Array.from(e.changedTouches)) {
        if (t.clientX < innerWidth * 0.38 && !this.moveTouch) this.moveTouch = { id: t.identifier, x: t.clientX, y: t.clientY };
        else if (!this.lookTouch) { this.lookTouch = { id: t.identifier, x: t.clientX, y: t.clientY }; this.tapStart = performance.now(); this.tapMoved = 0; }
      }
      e.preventDefault();
    }, { passive: false });
    on(dom, "touchmove", (ev) => {
      const e = ev as TouchEvent;
      if (!this.enabled) return;
      for (const t of Array.from(e.changedTouches)) {
        if (this.moveTouch && t.identifier === this.moveTouch.id) {
          const dx = (t.clientX - this.moveTouch.x) / 60, dy = (t.clientY - this.moveTouch.y) / 60;
          const l = Math.hypot(dx, dy) || 1, k = Math.min(1, l) / l;
          this.stick.x = dx * k; this.stick.y = dy * k;
        } else if (this.lookTouch && t.identifier === this.lookTouch.id) {
          const dx = t.clientX - this.lookTouch.x, dy = t.clientY - this.lookTouch.y;
          this.yaw -= dx * 0.005; this.pitch = Math.max(-1.45, Math.min(1.45, this.pitch - dy * 0.005));
          this.tapMoved += Math.abs(dx) + Math.abs(dy);
          this.lookTouch.x = t.clientX; this.lookTouch.y = t.clientY;
        }
      }
      e.preventDefault();
    }, { passive: false });
    const end = (ev: Event) => {
      const e = ev as TouchEvent;
      for (const t of Array.from(e.changedTouches)) {
        if (this.moveTouch && t.identifier === this.moveTouch.id) { this.moveTouch = null; this.stick.x = this.stick.y = 0; }
        if (this.lookTouch && t.identifier === this.lookTouch.id) {
          if (performance.now() - this.tapStart < 280 && this.tapMoved < 14) this.onTap?.();
          this.lookTouch = null;
        }
      }
    };
    on(dom, "touchend", end); on(dom, "touchcancel", end);
  }

  /** Asks the browser to hold the mouse for looking round. It refuses (quietly) unless this follows a click or a key press, and for a moment after Esc. */
  requestLock() {
    if (this.touch || this.locked || this.dragLook) return;
    try {
      const r = this.dom.requestPointerLock?.() as unknown;
      if (r && typeof (r as Promise<void>).catch === "function") (r as Promise<void>).catch(() => { /* try again on the next click */ });
    } catch { /* same */ }
  }
  setPose(x: number, z: number, yaw: number, pitch = 0) { this.pos.set(x, EYE, z); this.yaw = yaw; this.pitch = pitch; this.vel.set(0, 0); }
  releaseLock() { if (document.pointerLockElement === this.dom) document.exitPointerLock(); }

  update(dt: number, doorOpen: number): Step {
    let fx = 0, fz = 0, run = false;
    if (this.enabled) {
      const k = this.keys;
      fz = (k.has("w") || k.has("arrowup") ? 1 : 0) - (k.has("s") || k.has("arrowdown") ? 1 : 0);
      fx = (k.has("d") ? 1 : 0) - (k.has("a") ? 1 : 0);
      if (k.has("arrowleft")) this.yaw += 1.9 * dt;
      if (k.has("arrowright")) this.yaw -= 1.9 * dt;
      run = k.has("shift");
      fx += this.stick.x; fz -= this.stick.y;
      const l = Math.hypot(fx, fz);
      if (l > 1) { fx /= l; fz /= l; }
      if (this.touch && l > 0.85) run = true;
    }
    const sp = run ? RUN : WALK;
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw);
    // forward is -z at yaw 0
    const tx = (fx * c - fz * s) * sp, tz = (-fx * s - fz * c) * sp;
    const a = 1 - Math.exp(-dt * 11);
    this.vel.x += (tx - this.vel.x) * a; this.vel.y += (tz - this.vel.y) * a;
    const bx = this.pos.x, bz = this.pos.z;
    const p = { x: this.pos.x + this.vel.x * dt, z: this.pos.z + this.vel.y * dt };
    resolve(p, doorOpen);
    this.pos.x = p.x; this.pos.z = p.z;
    const moved = Math.hypot(this.pos.x - bx, this.pos.z - bz) / Math.max(dt, 1e-4);
    const prevPhase = this.phase;
    this.phase += moved * dt * 4.1;
    const bob = Math.min(1, moved / 2) * (run ? 0.02 : 0.013);
    this.cam.position.set(this.pos.x, EYE + Math.sin(this.phase) * bob, this.pos.z);
    this.cam.rotation.set(this.pitch, this.yaw, 0);
    const stepped = moved > 0.4 && Math.floor(prevPhase / Math.PI) !== Math.floor(this.phase / Math.PI);
    return { moving: moved > 0.2, speed: moved, stepped };
  }

  dispose() { this.off.forEach((f) => f()); this.off = []; this.releaseLock(); }
}
