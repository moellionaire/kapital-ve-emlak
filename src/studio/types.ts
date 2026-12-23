export type Vec3 = [number, number, number];

export type TextureKind = "none" | "wood" | "concrete" | "plaster" | "stone" | "tiles" | "brick" | "fabric" | "grass";

/** PBR material parameters, edited in the inspector. */
export interface Mat {
  preset: string;
  color: string;
  roughness: number;
  metalness: number;
  texture: TextureKind;
  /** size of one texture tile in metres */
  textureScale: number;
  opacity: number;
}

export type WallIndex = 0 | 1 | 2 | 3;

export interface Opening {
  id: string;
  kind: "door" | "window";
  /** 0 back, 1 right, 2 front, 3 left */
  wall: WallIndex;
  /** centre of the opening along the wall, metres from the wall centre */
  offset: number;
  width: number;
  height: number;
  sill: number;
  /** door leaf angle in degrees */
  open: number;
}

export interface RoomShell {
  type: "room";
  width: number;
  depth: number;
  height: number;
  thickness: number;
  floor: Mat;
  walls: Mat;
  ceiling: Mat;
  openings: Opening[];
}

export interface FacadeShell {
  type: "facade";
  width: number;
  depth: number;
  floors: number;
  floorHeight: number;
  windowsPerFloor: number;
  windowWidth: number;
  windowHeight: number;
  balconies: boolean;
  wall: Mat;
  trim: Mat;
}

export interface YardShell {
  type: "yard";
  width: number;
  depth: number;
  pathWidth: number;
  terrace: number;
  fence: boolean;
  fenceHeight: number;
  pool: boolean;
  lawn: Mat;
  paving: Mat;
}

export interface CommercialShell {
  type: "commercial";
  width: number;
  depth: number;
  height: number;
  /** share of the front wall that is glass, 0..1 */
  glazing: number;
  columnSpacing: number;
  counter: boolean;
  floor: Mat;
  walls: Mat;
}

export type Shell = RoomShell | FacadeShell | YardShell | CommercialShell;
export type ShellType = Shell["type"];

export interface Item {
  id: string;
  type: string;
  name: string;
  position: Vec3;
  /** degrees around the vertical axis */
  rotationY: number;
  scale: Vec3;
  mat: Mat;
  light?: { intensity: number; color: string };
  /** imported GLB model kept in the browser's IndexedDB */
  assetId?: string;
}

export interface Shot {
  id: string;
  name: string;
  position: Vec3;
  target: Vec3;
}

export interface Keyframe {
  id: string;
  t: number;
  position: Vec3;
  target: Vec3;
  sunHour: number;
  /** door leaf angle applied to every door */
  door: number;
}

export interface Env {
  sky: "day" | "studio" | "night";
  sunHour: number;
  sunStrength: number;
  exposure: number;
  shadows: boolean;
}

export interface Project {
  version: 1;
  id: string;
  name: string;
  shell: Shell;
  items: Item[];
  env: Env;
  shots: Shot[];
  anim: { duration: number; fps: number; keyframes: Keyframe[] };
  createdAt: number;
  updatedAt: number;
}

export type Selection =
  | { kind: "item"; id: string }
  | { kind: "surface"; key: string }
  | { kind: "opening"; id: string }
  | null;
