/* Shapes of the files the boutique page loads (scripts/pack-boutique.mjs writes them, scripts/blender/boutique/web_export.py and web_bottles.py make
   the numbers) and the small interfaces the engine and the React shell share. */

export interface ChunkInfo {
  cls: string; zone: string; n: number; m: number; u32: boolean;
  min: number[]; size: number[];
  pos: number; nor: number; idx: number; col?: number;        // byte offsets into the chunk file
}
export interface PlaneInfo {
  w: number; h: number; origin: number[]; u: number[]; v: number[]; su: number; sv: number; mean: number[]; max: number; url: string;
}
export interface LightSet { n: number; m: number; pos: number; nor: number; alb: number; mr: number; idx: number }
export interface LightBottle { height: number; halfW: number; name: string; solid?: LightSet; clear?: LightSet }
export interface LightFile { bottles: Record<string, LightBottle>; bin: string }
export interface PartInfo {
  name: string; role: "solid" | "glass"; col: number[]; metal: number; rough: number; ior: number; clear?: boolean; liquid?: boolean;
  part: string; n: number; m: number; u32: boolean; pos: number; nor: number; idx: number;
}
export interface DetailFile { key: string; name: string; height: number; halfW: number; parts: PartInfo[]; bin: string }
export interface Layout { keys: string[]; cols: string[]; rows: Array<[number, number, number, number, number, number, number, number, number, string]>; baked: boolean }

export interface Manifest {
  version: number; built: string; lmMax: number;
  static: { chunks: ChunkInfo[]; bin: string };
  planes: Record<string, PlaneInfo>;
  tex: Record<"floor" | "walnut" | "nero" | "champagne", string>;
  texInfo: { floor: { w: number; h: number; ppm: number; origin: number[]; size: number[] }; tile: { px: number; metres: number } };
  probe: string;
  layout: Layout;
  bottles: { near: LightFile; far: LightFile; detail: Record<string, DetailFile> };
}

/** Everything the page's React side needs to hear from the engine. */
export interface EngineEvents {
  onProgress?(p: number, label: string): void;
  /** the player is looking at a bottle close enough to pick it up (null = nothing) */
  onFocus?(f: Focus | null): void;
  onInspect?(key: string): void;
  onStation?(): void;
  onCheckout?(): void;
  /** E was pressed on the owner behind the counter */
  onOwner?(): void;
  /** what the owner is saying on his own (the greeting): shown as a subtitle; null = nothing */
  onOwnerSay?(text: string | null): void;
  onLock?(locked: boolean): void;
  /** the browser would not hold the mouse: from now on the picture is turned by dragging */
  onDragMode?(on: boolean): void;
  onArea?(areaId: string | null): void;
  onQuality?(info: QualityInfo): void;
  onFail?(why: string): void;
}
export interface Focus { kind: "bottle" | "station" | "checkout" | "door" | "owner"; key?: string; label: string }
export interface QualityInfo { tier: number; pixelRatio: number; reflection: boolean; fps: number }

export interface Circle { x: number; z: number; r: number }
export interface Box { x0: number; x1: number; z0: number; z1: number }
