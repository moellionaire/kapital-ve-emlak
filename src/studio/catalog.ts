import type { Vec3 } from "./types";

export type Slot = "main" | "wood" | "metal" | "dark" | "light" | "white" | "glass" | "leaf" | "glow" | "water";

export interface Part {
  shape: "box" | "cyl" | "sphere";
  /** box: w,h,d · cyl: diameter,height,top diameter · sphere: diameter */
  size: Vec3;
  /** centre, y measured from the floor */
  pos: Vec3;
  slot: Slot;
}

export type Category = "mebel" | "isiq" | "dekor" | "bayir" | "ticaret" | "forma";

export interface CatalogItem {
  type: string;
  name: string;
  category: Category;
  /** bounding size w,h,d in metres */
  size: Vec3;
  parts: Part[];
  mat: string;
  light?: { kind: "point" | "spot"; pos: Vec3; intensity: number };
  /** hangs from the ceiling: placed so that its top touches it */
  ceiling?: boolean;
}

export const CATEGORIES: { key: Category; label: string }[] = [
  { key: "mebel", label: "Mebel" },
  { key: "isiq", label: "İşıqlandırma" },
  { key: "dekor", label: "Dekor" },
  { key: "ticaret", label: "Kommersiya" },
  { key: "bayir", label: "Həyət və landşaft" },
  { key: "forma", label: "Sadə formalar" },
];

const box = (size: Vec3, pos: Vec3, slot: Slot = "main"): Part => ({ shape: "box", size, pos, slot });
const cyl = (d: number, h: number, pos: Vec3, slot: Slot = "main", top = d): Part => ({ shape: "cyl", size: [d, h, top], pos, slot });
const ball = (d: number, pos: Vec3, slot: Slot = "main"): Part => ({ shape: "sphere", size: [d, d, d], pos, slot });

function legs(w: number, d: number, h: number, t = 0.05, slot: Slot = "dark"): Part[] {
  const x = w / 2 - t;
  const z = d / 2 - t;
  return [
    box([t, h, t], [x, h / 2, z], slot),
    box([t, h, t], [-x, h / 2, z], slot),
    box([t, h, t], [x, h / 2, -z], slot),
    box([t, h, t], [-x, h / 2, -z], slot),
  ];
}

function shelves(w: number, h: number, d: number, n: number, slot: Slot = "main"): Part[] {
  const parts: Part[] = [
    box([0.03, h, d], [-w / 2 + 0.015, h / 2, 0], slot),
    box([0.03, h, d], [w / 2 - 0.015, h / 2, 0], slot),
    box([w, h, 0.015], [0, h / 2, -d / 2 + 0.008], slot),
  ];
  for (let i = 0; i <= n; i++) {
    const y = 0.04 + (i * (h - 0.06)) / n;
    parts.push(box([w - 0.06, 0.03, d - 0.02], [0, y, 0.005], slot));
  }
  return parts;
}

const LIST: CatalogItem[] = [
  {
    type: "sofa", name: "Divan", category: "mebel", size: [2.1, 0.85, 0.95], mat: "fabricGrey",
    parts: [
      box([2.1, 0.3, 0.95], [0, 0.25, 0]),
      box([2.1, 0.5, 0.22], [0, 0.6, -0.365]),
      box([0.2, 0.32, 0.95], [-0.95, 0.52, 0]),
      box([0.2, 0.32, 0.95], [0.95, 0.52, 0]),
      box([0.82, 0.14, 0.66], [-0.43, 0.47, 0.09]),
      box([0.82, 0.14, 0.66], [0.43, 0.47, 0.09]),
      ...legs(2.0, 0.85, 0.1),
    ],
  },
  {
    type: "armchair", name: "Kreslo", category: "mebel", size: [0.9, 0.85, 0.9], mat: "fabricOlive",
    parts: [
      box([0.9, 0.3, 0.9], [0, 0.25, 0]),
      box([0.9, 0.5, 0.2], [0, 0.6, -0.35]),
      box([0.16, 0.3, 0.9], [-0.37, 0.52, 0]),
      box([0.16, 0.3, 0.9], [0.37, 0.52, 0]),
      box([0.56, 0.12, 0.62], [0, 0.46, 0.08]),
      ...legs(0.8, 0.8, 0.1),
    ],
  },
  {
    type: "bed", name: "İkinəfərlik çarpayı", category: "mebel", size: [1.7, 1.0, 2.1], mat: "oak",
    parts: [
      box([1.7, 0.28, 2.1], [0, 0.2, 0]),
      box([1.7, 1.0, 0.08], [0, 0.5, -1.01]),
      box([1.58, 0.2, 1.98], [0, 0.44, 0.02], "white"),
      box([0.62, 0.1, 0.4], [-0.4, 0.59, -0.68], "white"),
      box([0.62, 0.1, 0.4], [0.4, 0.59, -0.68], "white"),
      box([1.62, 0.05, 1.2], [0, 0.565, 0.4], "light"),
      ...legs(1.6, 2.0, 0.06, 0.08, "wood"),
    ],
  },
  {
    type: "table", name: "Yemək masası", category: "mebel", size: [1.6, 0.75, 0.9], mat: "oak",
    parts: [box([1.6, 0.05, 0.9], [0, 0.725, 0]), box([1.4, 0.08, 0.7], [0, 0.66, 0]), ...legs(1.5, 0.8, 0.7, 0.07, "main")],
  },
  {
    type: "chair", name: "Stul", category: "mebel", size: [0.45, 0.9, 0.48], mat: "oak",
    parts: [box([0.45, 0.05, 0.45], [0, 0.45, 0]), box([0.45, 0.42, 0.04], [0, 0.69, -0.21]), ...legs(0.43, 0.43, 0.45, 0.04, "main")],
  },
  {
    type: "coffee", name: "Jurnal masası", category: "mebel", size: [1.0, 0.4, 0.6], mat: "walnut",
    parts: [box([1.0, 0.05, 0.6], [0, 0.375, 0]), box([0.9, 0.03, 0.5], [0, 0.14, 0]), ...legs(0.95, 0.55, 0.36, 0.04, "dark")],
  },
  {
    type: "desk", name: "İş masası", category: "mebel", size: [1.4, 0.75, 0.7], mat: "oak",
    parts: [
      box([1.4, 0.04, 0.7], [0, 0.73, 0]),
      box([0.4, 0.5, 0.6], [0.45, 0.46, 0]),
      box([0.36, 0.01, 0.02], [0.45, 0.6, 0.305], "dark"),
      box([0.36, 0.01, 0.02], [0.45, 0.43, 0.305], "dark"),
      ...legs(1.34, 0.64, 0.71, 0.05, "dark"),
    ],
  },
  {
    type: "wardrobe", name: "Paltar şkafı", category: "mebel", size: [1.2, 2.1, 0.6], mat: "paintWhite",
    parts: [
      box([1.2, 2.04, 0.6], [0, 1.08, 0]),
      box([1.2, 0.06, 0.56], [0, 0.03, -0.01], "dark"),
      box([0.008, 2.0, 0.01], [0, 1.08, 0.301], "dark"),
      box([0.02, 0.3, 0.03], [-0.06, 1.1, 0.315], "metal"),
      box([0.02, 0.3, 0.03], [0.06, 1.1, 0.315], "metal"),
    ],
  },
  { type: "bookshelf", name: "Kitab rəfi", category: "mebel", size: [0.9, 1.9, 0.32], mat: "oak", parts: shelves(0.9, 1.9, 0.32, 5) },
  {
    type: "tv", name: "TV stendi və ekran", category: "mebel", size: [1.6, 1.3, 0.42], mat: "walnut",
    parts: [
      box([1.6, 0.42, 0.42], [0, 0.29, 0]),
      ...legs(1.5, 0.36, 0.08, 0.04, "dark"),
      box([1.25, 0.72, 0.04], [0, 0.94, -0.05], "dark"),
      box([0.3, 0.06, 0.18], [0, 0.53, -0.05], "dark"),
    ],
  },
  {
    type: "kitchen", name: "Mətbəx bloku", category: "mebel", size: [2.4, 2.15, 0.62], mat: "paintNavy",
    parts: [
      box([2.4, 0.78, 0.58], [0, 0.49, 0]),
      box([2.4, 0.1, 0.5], [0, 0.05, -0.03], "dark"),
      box([2.44, 0.04, 0.62], [0, 0.9, 0], "light"),
      box([0.5, 0.02, 0.4], [-0.6, 0.925, 0], "metal"),
      cyl(0.03, 0.25, [-0.6, 1.04, -0.22], "metal"),
      box([0.58, 0.012, 0.5], [0.6, 0.926, 0], "dark"),
      box([2.4, 0.65, 0.34], [0, 1.82, -0.13]),
    ],
  },
  { type: "rug", name: "Xalça", category: "dekor", size: [2.2, 0.02, 1.5], mat: "fabricNavy", parts: [box([2.2, 0.02, 1.5], [0, 0.01, 0])] },
  {
    type: "plant", name: "Otaq bitkisi", category: "dekor", size: [0.6, 1.3, 0.6], mat: "plaster",
    parts: [
      cyl(0.32, 0.36, [0, 0.18, 0], "main", 0.4),
      cyl(0.04, 0.5, [0, 0.6, 0], "wood"),
      ball(0.5, [0, 0.95, 0], "leaf"),
      ball(0.36, [0.14, 1.12, 0.06], "leaf"),
      ball(0.32, [-0.14, 0.8, -0.08], "leaf"),
    ],
  },
  {
    type: "picture", name: "Divar şəkli", category: "dekor", size: [0.9, 0.65, 0.04], mat: "fabricOlive",
    parts: [box([0.9, 0.65, 0.03], [0, 0.325, 0], "dark"), box([0.8, 0.55, 0.02], [0, 0.325, 0.012])],
  },
  {
    type: "floorlamp", name: "Torşer", category: "isiq", size: [0.45, 1.65, 0.45], mat: "blackMetal",
    light: { kind: "point", pos: [0, 1.45, 0], intensity: 12 },
    parts: [cyl(0.3, 0.03, [0, 0.015, 0]), cyl(0.03, 1.4, [0, 0.72, 0]), cyl(0.42, 0.3, [0, 1.5, 0], "glow", 0.3)],
  },
  {
    type: "pendant", name: "Asma lampa", category: "isiq", size: [0.5, 0.7, 0.5], mat: "blackMetal", ceiling: true,
    light: { kind: "point", pos: [0, 0.08, 0], intensity: 25 },
    parts: [cyl(0.015, 0.45, [0, 0.47, 0], "dark"), cyl(0.5, 0.22, [0, 0.16, 0], "main", 0.16), ball(0.12, [0, 0.08, 0], "glow")],
  },
  {
    type: "spot", name: "Tavan spotu", category: "isiq", size: [0.14, 0.12, 0.14], mat: "paintWhite", ceiling: true,
    light: { kind: "spot", pos: [0, 0.02, 0], intensity: 40 },
    parts: [cyl(0.14, 0.1, [0, 0.07, 0]), cyl(0.1, 0.02, [0, 0.015, 0], "glow")],
  },
  {
    type: "tablelamp", name: "Stolüstü lampa", category: "isiq", size: [0.28, 0.5, 0.28], mat: "brass",
    light: { kind: "point", pos: [0, 0.4, 0], intensity: 5 },
    parts: [cyl(0.16, 0.03, [0, 0.015, 0]), cyl(0.025, 0.3, [0, 0.18, 0]), cyl(0.28, 0.18, [0, 0.41, 0], "glow", 0.18)],
  },
  {
    type: "counter", name: "Kassa / bar piştaxtası", category: "ticaret", size: [2.2, 1.1, 0.65], mat: "walnut",
    parts: [box([2.2, 1.04, 0.6], [0, 0.52, 0]), box([2.3, 0.05, 0.7], [0, 1.075, 0.02], "light"), box([2.2, 0.1, 0.02], [0, 0.05, 0.305], "dark")],
  },
  { type: "rack", name: "Satış rəfi", category: "ticaret", size: [1.2, 1.8, 0.4], mat: "blackMetal", parts: shelves(1.2, 1.8, 0.4, 4) },
  {
    type: "cafetable", name: "Kafe masası", category: "ticaret", size: [0.75, 0.74, 0.75], mat: "marble",
    parts: [cyl(0.75, 0.03, [0, 0.725, 0]), cyl(0.06, 0.69, [0, 0.365, 0], "dark"), cyl(0.45, 0.02, [0, 0.01, 0], "dark")],
  },
  {
    type: "stool", name: "Bar stulu", category: "ticaret", size: [0.38, 0.78, 0.38], mat: "leather",
    parts: [cyl(0.38, 0.07, [0, 0.745, 0]), cyl(0.04, 0.7, [0, 0.36, 0], "metal"), cyl(0.36, 0.02, [0, 0.01, 0], "metal"), cyl(0.3, 0.015, [0, 0.28, 0], "metal")],
  },
  {
    type: "display", name: "Vitrin masası", category: "ticaret", size: [1.4, 0.95, 0.7], mat: "oak",
    parts: [box([1.4, 0.8, 0.7], [0, 0.4, 0]), box([1.36, 0.14, 0.66], [0, 0.87, 0], "glass"), box([1.4, 0.01, 0.7], [0, 0.945, 0], "glass")],
  },
  {
    type: "tree", name: "Ağac", category: "bayir", size: [2.6, 4.4, 2.6], mat: "walnut",
    parts: [
      cyl(0.22, 2.0, [0, 1.0, 0], "main", 0.3),
      ball(2.3, [0, 2.9, 0], "leaf"),
      ball(1.6, [0.6, 3.5, 0.3], "leaf"),
      ball(1.5, [-0.6, 3.3, -0.3], "leaf"),
    ],
  },
  {
    type: "bush", name: "Kol", category: "bayir", size: [1.1, 0.8, 1.1], mat: "grass",
    parts: [ball(0.9, [0, 0.38, 0], "leaf"), ball(0.6, [0.3, 0.3, 0.15], "leaf"), ball(0.55, [-0.28, 0.28, -0.12], "leaf")],
  },
  {
    type: "bench", name: "Skamya", category: "bayir", size: [1.6, 0.85, 0.55], mat: "oak",
    parts: [
      box([1.6, 0.05, 0.45], [0, 0.45, 0.03]),
      box([1.6, 0.3, 0.04], [0, 0.68, -0.22]),
      box([0.06, 0.45, 0.45], [-0.7, 0.225, 0.03], "dark"),
      box([0.06, 0.45, 0.45], [0.7, 0.225, 0.03], "dark"),
    ],
  },
  {
    type: "lamppost", name: "Bağ fənəri", category: "bayir", size: [0.3, 2.6, 0.3], mat: "blackMetal",
    light: { kind: "point", pos: [0, 2.45, 0], intensity: 40 },
    parts: [cyl(0.24, 0.1, [0, 0.05, 0]), cyl(0.07, 2.3, [0, 1.2, 0]), ball(0.28, [0, 2.45, 0], "glow")],
  },
  {
    type: "planter", name: "Gül qabı", category: "bayir", size: [1.2, 0.75, 0.4], mat: "concrete",
    parts: [box([1.2, 0.45, 0.4], [0, 0.225, 0]), ball(0.4, [-0.35, 0.55, 0], "leaf"), ball(0.44, [0, 0.58, 0], "leaf"), ball(0.4, [0.35, 0.55, 0], "leaf")],
  },
  {
    type: "parasol", name: "Çətirli masa", category: "bayir", size: [2.4, 2.4, 2.4], mat: "fabricOlive",
    parts: [cyl(0.9, 0.04, [0, 0.72, 0], "wood"), cyl(0.05, 2.3, [0, 1.15, 0], "metal"), cyl(2.4, 0.35, [0, 2.2, 0], "main", 0.1), cyl(0.5, 0.04, [0, 0.02, 0], "dark")],
  },
  { type: "cube", name: "Kub", category: "forma", size: [1, 1, 1], mat: "concrete", parts: [box([1, 1, 1], [0, 0.5, 0])] },
  { type: "cylinder", name: "Silindr", category: "forma", size: [1, 1, 1], mat: "concrete", parts: [cyl(1, 1, [0, 0.5, 0])] },
  { type: "sphere", name: "Kürə", category: "forma", size: [1, 1, 1], mat: "steel", parts: [ball(1, [0, 0.5, 0])] },
  { type: "partition", name: "Arakəsmə divar", category: "forma", size: [2, 2.6, 0.1], mat: "plaster", parts: [box([2, 2.6, 0.1], [0, 1.3, 0])] },
  { type: "glasswall", name: "Şüşə arakəsmə", category: "forma", size: [2, 2.4, 0.04], mat: "glass", parts: [box([2, 2.4, 0.02], [0, 1.2, 0]), box([2, 0.04, 0.05], [0, 0.02, 0], "metal"), box([2, 0.04, 0.05], [0, 2.38, 0], "metal")] },
];

export const CATALOG_LIST: readonly CatalogItem[] = LIST;
export const CATALOG: Readonly<Record<string, CatalogItem>> = Object.fromEntries(LIST.map((c) => [c.type, c]));
