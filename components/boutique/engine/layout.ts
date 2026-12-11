import type { Box, Circle } from "./types";

/* Where things are, in the page's axes (x right, y up, z towards the shop front: the shop runs from z = 0 at its glass front to z = -12.5 at the back wall;
   Blender's y is -z). The numbers come from scripts/blender/boutique/store.py. The colliders are what the player cannot walk through. */

export const HW = 5;              // half the shop's width
export const DEPTH = 12.5;
export const H = 4.2;
export const EYE = 1.62;
export const RADIUS = 0.28;       // the player's body

export const TABLE = { x: 0, z: -6.4 };
export const STATION = { x: -3.0, z: -1.45 };
export const CHECKOUT = { x: 3.0, z: -10.9 };
export const LOUNGE = { x: -2.3, z: -10.7 };
/** The owner, behind the checkout counter (its back edge is z = -11.38, the back wall is z = -12.3). yaw 0 = facing +z, out into the shop. */
export const SALESMAN = { x: 3.0, z: -11.64, yaw: 0, height: 1.76 };

export const PORTAL = { x0: -2.6, x1: 2.6, top: 3.45 };        // the glass front
export const DOOR = { half: 1.2, top: 2.55, z: 0.11 };         // two sliding leaves, each `half` wide

export const START = { x: 0.0, z: 7.5, yaw: 0 };              // on the plaza, facing the shop (yaw 0 looks along -z)
export const PLAZA = { x0: -11, x1: 11, z0: 0.5, z1: 14 };

const box = (x0: number, x1: number, z0: number, z1: number): Box => ({ x0, x1, z0, z1 });

export const WALLS: Box[] = [
  box(-17, -4.88, -14, 0.38), box(4.88, 17, -14, 0.38),               // the building: its side walls and the stone front either side of the glass
  box(-17, 17, -14, -12.3),                                           // back wall
  box(-4.88, -2.6, -0.3, 0.38), box(2.6, 4.88, -0.3, 0.38),           // the stone piers beside the glass
  box(-2.6, -1.2, -0.04, 0.26), box(1.2, 2.6, -0.04, 0.26),           // fixed glass
];
export const DOOR_BOX = box(-1.2, 1.2, -0.12, 0.28);                  // the sliding doors, while they are shut

export const FURNITURE: Box[] = [
  box(-4.9, -4.42, -11.45, -1.95),                                    // left wall bays (five)
  box(4.42, 4.9, -9.55, -1.95),                                       // right wall bays (four)
  box(-3.5, -2.5, -6.95, -4.25), box(2.5, 3.5, -6.95, -4.25),         // island counters
  box(1.35, 4.65, -11.38, -10.42),                                    // checkout
  box(-3.38, -2.62, -1.76, -1.14),                                    // discovery station
  box(-3.8, -3.0, -11.05, -10.35), box(-1.6, -0.8, -11.05, -10.35),   // armchairs
];
export const POSTS: Circle[] = [
  { x: TABLE.x, z: TABLE.z, r: 1.5 },                                 // the table's plinth
  { x: -2.3, z: -10.7, r: 0.47 },                                     // coffee table
  { x: -4.05, z: -11.75, r: 0.2 },                                    // floor lamp
  { x: -3.4, z: 1.7, r: 0.46 }, { x: 3.4, z: 1.7, r: 0.46 },          // planters by the entrance
  { x: -6.2, z: 3.6, r: 0.2 }, { x: 6.2, z: 3.6, r: 0.2 },            // street lamps
];

/** Spots where pressing E does something (the bottles are found by looking at them instead). */
export interface Hotspot { id: "station" | "checkout"; x: number; z: number; r: number; label: string }
export const HOTSPOTS: Hotspot[] = [
  { id: "station", x: STATION.x, z: STATION.z, r: 1.55, label: "Fragrance discovery" },
  { id: "checkout", x: CHECKOUT.x, z: CHECKOUT.z, r: 2.1, label: "Checkout (demo)" },
];

/** The names of the places, for the heads-up display and the map. Rectangles in x and z; first match wins. */
export interface Area { id: string; name: string; x0: number; x1: number; z0: number; z1: number }
export const AREAS: Area[] = [
  { id: "station", name: "Fragrance Discovery", x0: -4.6, x1: -1.6, z0: -2.6, z1: -0.1 },
  { id: "her", name: "For Her", x0: -5, x1: -2.2, z0: -5.75, z1: -2.6 },
  { id: "unisex", name: "Unisex", x0: -5, x1: -2.2, z0: -9.55, z1: -5.75 },
  { id: "exclusive", name: "Exclusive", x0: -5, x1: -2.2, z0: -11.6, z1: -9.55 },
  { id: "him", name: "For Him", x0: 2.2, x1: 5, z0: -5.75, z1: -2.6 },
  { id: "new", name: "New Arrivals", x0: 2.2, x1: 5, z0: -9.55, z1: -5.75 },
  { id: "table", name: "The Collector's Table", x0: -2.3, x1: 2.3, z0: -8.7, z1: -4.1 },
  { id: "lounge", name: "Lounge", x0: -4.6, x1: -0.3, z0: -12.2, z1: -9.4 },
  { id: "checkout", name: "Checkout", x0: 0.9, x1: 5, z0: -12.2, z1: -9.4 },
  { id: "entrance", name: "Entrance", x0: -5, x1: 5, z0: -2.6, z1: 0.6 },
];
export const areaAt = (x: number, z: number): Area | null => {
  for (const a of AREAS) if (x >= a.x0 && x <= a.x1 && z >= a.z0 && z <= a.z1) return a;
  return null;
};

/** The keys of the products an area's shelves hold, from store.py's AREA_KEYS (used for the "this wall" link in the guide) */
export const AREA_PRODUCTS: Record<string, string[]> = {
  her: ["B04", "B06", "B08", "B05"], unisex: ["B01", "B03", "B09", "B05"], exclusive: ["B10", "B06", "B05"],
  him: ["B02", "B07", "B03", "B09"], new: ["B08", "B09", "B07", "B01"],
};
