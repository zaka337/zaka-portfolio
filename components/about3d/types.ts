import type * as THREE from "three";
import type { Ink } from "./ink";

/* Each chapter of the About page is a window into its own little world (a Zone). The page's sticky blocks scroll over one another;
   the world draws each zone into exactly the part of the screen its block covers, so the 3D slides with the text. */

export interface Frame {
  t: number;            // seconds since the world started
  dt: number;           // seconds since the last frame (capped)
  ptr: { x: number; y: number; on: boolean }; // pointer, -1..1, smoothed. on = a real mouse is moving
  warp: number;         // scroll speed, 0..1 (used to stretch the lens)
  w: number;            // viewport width and height in CSS pixels
  h: number;
  lite: boolean;        // a phone, an in-app browser, ?lite
  portrait: boolean;    // a tall screen: width at most 9/10 of the height (the css media query (max-aspect-ratio: 9/10) says the same)
  ink: Ink;
}

export interface Pose {
  px: number; py: number; pz: number;   // camera position (zone's own space)
  lx: number; ly: number; lz: number;   // what it looks at
  fov: number;                          // vertical, degrees
  roll: number;                         // radians
  cx: number; cy: number;               // where the middle of the world lands on the screen, 0..1 (0.5 = centre)
}

export interface ZoneLook {
  bg: "paper" | "deep";
  /** 0 = the zone's own look, 1 = the opposite (the hero turns dark as the pins fall away) */
  flip?: number;
  fogNear: number;
  fogFar: number;
}

export interface Zone {
  scene: THREE.Scene;
  look(c: number, f: Frame): ZoneLook;
  /** c is the chapter's own progress 0..1, the same number the text uses */
  update(c: number, f: Frame): void;
  camera(c: number, f: Frame, out: Pose): void;
  dispose(): void;
}

/** A zone is built in small steps. Between two steps a builder awaits this: it returns at once while the step is still short, and
 *  otherwise waits for a moment the browser has to spare, so building a chapter never takes a frame away from the visitor. */
export type Pause = () => Promise<void>;
export const noPause: Pause = () => Promise.resolve();

export interface Palette {
  paper: THREE.Color;
  ink: THREE.Color;
  deep: THREE.Color;
  onDeep: THREE.Color;
}
