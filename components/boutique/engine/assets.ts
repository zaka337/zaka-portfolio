import * as THREE from "three";
import type { ChunkInfo, DetailFile, LightFile, LightSet, Manifest } from "./types";

/* Loading: the manifest, the gzipped geometry files, the pictures. Nothing here touches the scene. */

export async function loadManifest(): Promise<Manifest> {
  const r = await fetch("/labs/boutique-manifest.json", { cache: "no-cache" });
  if (!r.ok) throw new Error("manifest " + r.status);
  return (await r.json()) as Manifest;
}

/** One file, optionally gunzipped in the browser. onBytes is told how many bytes of it have arrived so far. */
export async function fetchBin(url: string, onBytes?: (n: number) => void): Promise<ArrayBuffer> {
  const r = await fetch(url);
  if (!r.ok || !r.body) throw new Error(url + " " + r.status);
  let body: ReadableStream<Uint8Array> = r.body;
  if (onBytes) {
    const reader = body.getReader();
    let got = 0;
    body = new ReadableStream<Uint8Array>({
      async pull(c) {
        const { done, value } = await reader.read();
        if (done) { c.close(); return; }
        got += value.length; onBytes(got); c.enqueue(value);
      },
    });
  }
  if (url.endsWith(".gz")) {
    if (typeof DecompressionStream === "undefined") throw new Error("no DecompressionStream");
    body = body.pipeThrough(new DecompressionStream("gzip") as unknown as TransformStream<Uint8Array, Uint8Array>);
  }
  return await new Response(body).arrayBuffer();
}

export async function fetchBitmap(url: string): Promise<ImageBitmap> {
  const r = await fetch(url);
  if (!r.ok) throw new Error(url + " " + r.status);
  return await createImageBitmap(await r.blob(), { premultiplyAlpha: "none", colorSpaceConversion: "none" });
}

/** A chunk of the room: positions are stored 0..1 inside the chunk's box (the mesh is scaled and moved to the box), normals are world normals. */
export function chunkGeometry(c: ChunkInfo, buf: ArrayBuffer): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(new Uint16Array(buf, c.pos, c.n * 3), 3, true));
  g.setAttribute("normal", new THREE.BufferAttribute(new Int8Array(buf, c.nor, c.n * 4), 4, true));
  if (c.col !== undefined) g.setAttribute("color", new THREE.BufferAttribute(new Uint8Array(buf, c.col, c.n * 4), 4, true));
  g.setIndex(new THREE.BufferAttribute(c.u32 ? new Uint32Array(buf, c.idx, c.m * 3) : new Uint16Array(buf, c.idx, c.m * 3), 1));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0.5, 0.5, 0.5), 0.8661);
  g.boundingBox = new THREE.Box3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(1, 1, 1));
  return g;
}

/** A shelf-version bottle part (solid or see-through): positions in metres, material in vertex data (albedo rgb, then metal / rough / glass). */
export function lightGeometry(s: LightSet, buf: ArrayBuffer): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(buf, s.pos, s.n * 3), 3));
  g.setAttribute("normal", new THREE.BufferAttribute(new Int8Array(buf, s.nor, s.n * 4), 4, true));
  g.setAttribute("alb", new THREE.BufferAttribute(new Uint8Array(buf, s.alb, s.n * 4), 4, true));
  g.setAttribute("mr", new THREE.BufferAttribute(new Uint8Array(buf, s.mr, s.n * 4), 4, true));
  g.setIndex(new THREE.BufferAttribute(new Uint16Array(buf, s.idx, s.m * 3), 1));
  g.computeBoundingSphere();
  return g;
}

export interface LightBottleGeo { height: number; halfW: number; solid?: THREE.BufferGeometry; clear?: THREE.BufferGeometry }
export function lightBottles(f: LightFile, buf: ArrayBuffer): Record<string, LightBottleGeo> {
  const out: Record<string, LightBottleGeo> = {};
  for (const [k, b] of Object.entries(f.bottles)) {
    out[k] = { height: b.height, halfW: b.halfW, solid: b.solid ? lightGeometry(b.solid, buf) : undefined, clear: b.clear ? lightGeometry(b.clear, buf) : undefined };
  }
  return out;
}

export interface DetailPartGeo { info: DetailFile["parts"][number]; geo: THREE.BufferGeometry }
/** A bottle at full detail, one geometry per part (the close-up viewer gives each its own glass or metal). */
export function detailGeometry(d: DetailFile, buf: ArrayBuffer): DetailPartGeo[] {
  return d.parts.map((p) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(buf, p.pos, p.n * 3), 3));
    g.setAttribute("normal", new THREE.BufferAttribute(new Int16Array(buf, p.nor, p.n * 4), 4, true));
    g.setIndex(new THREE.BufferAttribute(p.u32 ? new Uint32Array(buf, p.idx, p.m * 3) : new Uint16Array(buf, p.idx, p.m * 3), 1));
    g.computeBoundingSphere();
    return { info: p, geo: g };
  });
}
