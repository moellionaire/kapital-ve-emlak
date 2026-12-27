import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Canvas, useThree } from "@react-three/fiber";
import { Environment, Grid, OrbitControls, TransformControls } from "@react-three/drei";
import * as THREE from "three";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import {
  ArrowLeft, Box, Camera, Copy, Download, Eye, FileUp, Film, Grid3X3,
  ImageDown, Layers3, Move3D, Pause, Play, Redo2, RotateCw, Search, Trash2, Undo2, ZoomIn
} from "lucide-react";
import { CATALOG_LIST, CATEGORIES, type CatalogItem, type Part, type Slot } from "@/studio/catalog";
import type { Env, Item, Keyframe, Mat, Opening, Project, RoomShell, Shell, ShellType, Vec3 } from "@/studio/types";
import { formatNumber } from "@/lib/format";

const uid = () => globalThis.crypto?.randomUUID?.() ?? `id-${Date.now()}-${Math.random().toString(36).slice(2)}`;
const material = (color: string, texture: Mat["texture"] = "none", roughness = 0.72): Mat => ({
  preset: texture, color, roughness, metalness: 0, texture, textureScale: 1, opacity: 1,
});
const defaultShell = (): Shell => ({
  type: "room", width: 6, depth: 5, height: 3, thickness: 0.16,
  floor: material("#b89a72", "wood", 0.55), walls: material("#e9e5dc", "plaster"),
  ceiling: material("#f7f5ef", "plaster"), openings: [],
});
const defaultEnv: Env = { sky: "studio", sunHour: 14, sunStrength: 2, exposure: 1, shadows: true };
const createProject = (): Project => ({
  version: 1, id: uid(), name: "Yeni interyer layihəsi", shell: defaultShell(), items: [],
  env: defaultEnv, shots: [], anim: { duration: 8, fps: 24, keyframes: [] },
  createdAt: Date.now(), updatedAt: Date.now(),
});
const palettes: Record<string, string> = {
  main: "#b89a72", wood: "#98704b", metal: "#555b61", dark: "#252a30",
  light: "#e9e3d8", white: "#f5f3ed", glass: "#9bc8d5", leaf: "#557b4e",
  glow: "#ffe2a0", water: "#5aabc4",
};
const presets: { name: string; color: string; texture: Mat["texture"] }[] = [
  { name: "Açıq palıd", color: "#b89a72", texture: "wood" },
  { name: "Tünd qoz", color: "#684b38", texture: "wood" },
  { name: "Ağ suvaq", color: "#e9e5dc", texture: "plaster" },
  { name: "Beton", color: "#92918d", texture: "concrete" },
  { name: "Mərmər", color: "#d8d5cd", texture: "stone" },
  { name: "Antrasit", color: "#34383c", texture: "none" },
  { name: "Zeytun", color: "#68744c", texture: "fabric" },
  { name: "Şüşə", color: "#a9d2dd", texture: "none" },
];
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));
const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

export const Route = createFileRoute("/studio")({ head: () => ({ meta: [{ name: "robots", content: "noindex, nofollow" }, { title: "3D Studio | MILYONCHU" }] }), component: StudioPage });

function StudioPage() {
  const [project, setProject] = useState<Project>(() => createProject());
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [category, setCategory] = useState<string>("mebel");
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<"translate" | "rotate" | "scale">("translate");
  const [activeTab, setActiveTab] = useState<"obyekt" | "sehne">("obyekt");
  const [saved, setSaved] = useState(false);
  const [showCeiling, setShowCeiling] = useState(false);
  const [cameraPreset, setCameraPreset] = useState<"perspective" | "top" | "front">("perspective");
  const [playhead, setPlayhead] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [doorAngle, setDoorAngle] = useState(0);
  const cameraRef = useRef<THREE.Camera | null>(null);
  const registerCamera = useCallback((camera: THREE.Camera) => { cameraRef.current = camera; }, []);
  const [history, setHistory] = useState<Project[]>([]);
  const [future, setFuture] = useState<Project[]>([]);
  const [viewportCanvas, setViewportCanvas] = useState<HTMLCanvasElement | null>(null);
  const importRef = useRef<HTMLInputElement>(null);
  const exportRef = useRef<THREE.Group>(null);
  const selected = project.items.find((item) => item.id === selectedId) ?? null;
  const shell = project.shell;
  const roomShell = shell.type === "room" ? shell : null;
  const facadeShell = shell.type === "facade" ? shell : null;
  const yardShell = shell.type === "yard" ? shell : null;
  const commercialShell = shell.type === "commercial" ? shell : null;
  const shellWithHeight = "height" in shell ? shell : null;
  useEffect(() => {
    if (!playing) return;
    const step = 1 / Math.max(1, project.anim.fps);
    const timer = window.setInterval(() => {
      setPlayhead((value) => value >= project.anim.duration ? 0 : Math.min(project.anim.duration, value + step));
    }, 1000 / Math.max(1, project.anim.fps));
    return () => window.clearInterval(timer);
  }, [playing, project.anim.duration, project.anim.fps]);

  useEffect(() => {
    const frames = [...project.anim.keyframes].sort((a, b) => a.t - b.t);
    if (!frames.length || !cameraRef.current) return;
    let left = frames[0]!;
    let right = frames[frames.length - 1]!;
    for (let i = 0; i < frames.length - 1; i++) {
      if (playhead >= frames[i]!.t && playhead <= frames[i + 1]!.t) {
        left = frames[i]!;
        right = frames[i + 1]!;
        break;
      }
    }
    const span = right.t - left.t;
    const amount = span <= 0 ? 0 : clamp((playhead - left.t) / span, 0, 1);
    const lerp = (a: number, b: number) => a + (b - a) * amount;
    cameraRef.current.position.set(
      lerp(left.position[0], right.position[0]),
      lerp(left.position[1], right.position[1]),
      lerp(left.position[2], right.position[2]),
    );
    cameraRef.current.lookAt(
      lerp(left.target[0], right.target[0]),
      lerp(left.target[1], right.target[1]),
      lerp(left.target[2], right.target[2]),
    );
    setDoorAngle(lerp(left.door, right.door));
    setProject((current) => ({ ...current, env: { ...current.env, sunHour: lerp(left.sunHour, right.sunHour) } }));
  }, [playhead, project.anim.keyframes]);


  useEffect(() => {
    try {
      const raw = localStorage.getItem("kapital-emlak-studio-v1");
      if (raw) {
        const parsed = JSON.parse(raw) as Project;
        if (parsed.version === 1 && parsed.shell && Array.isArray(parsed.items)) setProject(parsed);
      }
    } catch { /* corrupted local save is safely ignored */ }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try { localStorage.setItem("kapital-emlak-studio-v1", JSON.stringify(project)); setSaved(true); }
      catch { setSaved(false); }
    }, 500);
    return () => window.clearTimeout(timer);
  }, [project]);

  const commit = useCallback((next: Project) => {
    setHistory((h) => [...h.slice(-39), clone(project)]);
    setFuture([]);
    setProject({ ...next, updatedAt: Date.now() });
  }, [project]);

  const patchItem = useCallback((id: string, patch: Partial<Item>) => {
    commit({ ...project, items: project.items.map((item) => item.id === id ? { ...item, ...patch } : item) });
  }, [commit, project]);

  const addItem = (entry: CatalogItem) => {
    const [w, , d] = entry.size;
    const shellWidth = project.shell.type === "facade" ? project.shell.width : project.shell.width;
    const shellDepth = project.shell.depth;
    const item: Item = {
      id: uid(), type: entry.type, name: entry.name,
      position: [clamp((Math.random() - 0.5) * 0.8, -shellWidth / 2 + w / 2, shellWidth / 2 - w / 2), 0, clamp((Math.random() - 0.5) * 0.8, -shellDepth / 2 + d / 2, shellDepth / 2 - d / 2)],
      rotationY: 0, scale: [1, 1, 1], mat: material(presets.find((p) => p.name === "Açıq palıd")?.color ?? "#b89a72", "wood"),
    };
    if (entry.ceiling) item.position[1] = Math.max(0.2, (project.shell.type === "room" || project.shell.type === "commercial" ? project.shell.height : 3) - entry.size[1]);
    commit({ ...project, items: [...project.items, item] });
    setSelectedId(item.id);
    setActiveTab("obyekt");
  };

  const removeSelected = () => {
    if (!selectedId) return;
    commit({ ...project, items: project.items.filter((item) => item.id !== selectedId) });
    setSelectedId(null);
  };
  const duplicateSelected = () => {
    if (!selected) return;
    const copy = { ...clone(selected), id: uid(), name: `${selected.name} (surət)`, position: [selected.position[0] + 0.45, selected.position[1], selected.position[2] + 0.45] as Vec3 };
    commit({ ...project, items: [...project.items, copy] });
    setSelectedId(copy.id);
  };
  const undo = () => {
    const previous = history.at(-1);
    if (!previous) return;
    setFuture((f) => [clone(project), ...f]);
    setHistory((h) => h.slice(0, -1));
    setProject(previous);
  };
  const redo = () => {
    const next = future[0];
    if (!next) return;
    setHistory((h) => [...h, clone(project)]);
    setFuture((f) => f.slice(1));
    setProject(next);
  };
  const addOpening = (kind: Opening["kind"]) => {
    if (project.shell.type !== "room") return;
    const width = kind === "door" ? 0.9 : 1.4;
    const height = kind === "door" ? 2.1 : 1.25;
    const opening: Opening = { id: uid(), kind, wall: 2, offset: 0, width, height, sill: kind === "door" ? 0 : 0.9, open: 0 };
    commit({ ...project, shell: { ...project.shell, openings: [...project.shell.openings, opening] } });
  };
  const removeOpening = (id: string) => {
    if (project.shell.type !== "room") return;
    commit({ ...project, shell: { ...project.shell, openings: project.shell.openings.filter((o) => o.id !== id) } });
  };

  const addKeyframe = () => {
    const camera = cameraRef.current;
    if (!camera) return;
    const frame: Keyframe = {
      id: uid(), t: Number(playhead.toFixed(2)),
      position: [camera.position.x, camera.position.y, camera.position.z],
      target: [0, shellHeight * 0.35, 0],
      sunHour: project.env.sunHour, door: doorAngle,
    };
    commit({ ...project, anim: { ...project.anim, keyframes: [...project.anim.keyframes.filter((key) => Math.abs(key.t - frame.t) > 0.01), frame].sort((a, b) => a.t - b.t) } });
  };

  const changeShell = (type: ShellType) => {
    const common = { width: 8, depth: 6 };
    let shell: Shell;
    if (type === "room") shell = { type, ...common, height: 3, thickness: 0.16, floor: material("#b89a72", "wood"), walls: material("#e9e5dc", "plaster"), ceiling: material("#f7f5ef", "plaster"), openings: [] };
    else if (type === "facade") shell = { type, ...common, floors: 3, floorHeight: 3.1, windowsPerFloor: 4, windowWidth: 1.4, windowHeight: 1.5, balconies: true, wall: material("#d9d1c2", "plaster"), trim: material("#5c6266") };
    else if (type === "yard") shell = { type, ...common, pathWidth: 1.5, terrace: 2.5, fence: true, fenceHeight: 1.4, pool: false, lawn: material("#71915a", "grass"), paving: material("#a8a39a", "stone") };
    else shell = { type, ...common, height: 3.6, glazing: 0.7, columnSpacing: 4, counter: true, floor: material("#aaa69d", "concrete"), walls: material("#e9e5dc", "plaster") };
    commit({ ...project, shell, items: [] });
    setSelectedId(null);
  };

  const exportProject = () => {
    const blob = new Blob([JSON.stringify(project, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `${project.name.replace(/[^a-z0-9-]/gi, "-")}.json`; a.click(); URL.revokeObjectURL(url);
  };
  const importProject = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text()) as Project;
      if (parsed.version !== 1 || !parsed.shell || !Array.isArray(parsed.items)) throw new Error("Layihə formatı uyğun deyil");
      commit({ ...parsed, id: uid(), name: file.name.replace(/\.json$/i, "") });
    } catch { window.alert("Fayl oxunmadı. Studio JSON layihə faylını seçin."); }
    event.target.value = "";
  };
  const exportGlb = () => {
    const group = exportRef.current;
    if (!group) return;
    new GLTFExporter().parse(group, (result) => {
      if (!(result instanceof ArrayBuffer)) return;
      const blob = new Blob([result], { type: "model/gltf-binary" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a"); a.href = url; a.download = "kapital-emlak-model.glb"; a.click();
      URL.revokeObjectURL(url);
    }, (error) => { console.error(error); window.alert("GLB ixracı zamanı xəta baş verdi."); }, { binary: true });
  };
  const exportImage = () => {
    if (!viewportCanvas) return;
    const a = document.createElement("a"); a.href = viewportCanvas.toDataURL("image/png"); a.download = "kapital-emlak-render.png"; a.click();
  };

  const filtered = useMemo(() => CATALOG_LIST.filter((item) => (category === "hamisi" || item.category === category) && item.name.toLowerCase().includes(query.toLowerCase())), [category, query]);
  const shellLabel = project.shell.type === "room" ? "Otaq" : project.shell.type === "facade" ? "Fasad" : project.shell.type === "yard" ? "Həyət" : "Kommersiya";
  const shellHeight = project.shell.type === "room" || project.shell.type === "commercial" ? project.shell.height : project.shell.type === "facade" ? project.shell.floors * project.shell.floorHeight : 0.2;

  return (
    <div className="studio-shell min-h-screen bg-[#111821] text-slate-100">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#17212c] px-4 py-3">
        <div className="flex items-center gap-3">
          <Link to="/" className="grid size-9 place-items-center rounded-lg border border-white/10 text-slate-300 hover:bg-white/10" aria-label="Sayta qayıt"><ArrowLeft size={18}/></Link>
          <div><div className="text-xs uppercase tracking-[.2em] text-emerald-300">Kapital və Əmlak</div><h1 className="text-lg font-semibold">3D Studio <span className="text-xs font-normal text-slate-400">/ {shellLabel}</span></h1></div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input value={project.name} onChange={(e) => commit({ ...project, name: e.target.value })} className="w-40 rounded-md border border-white/10 bg-[#0f1720] px-3 py-2 text-sm outline-none focus:border-emerald-400 sm:w-56" aria-label="Layihənin adı"/>
          <span className="hidden text-xs text-slate-400 sm:inline">{saved ? "Avtomatik saxlanılıb" : "Saxlanılır…"}</span>
          <button onClick={undo} disabled={!history.length} title="Geri al" className="studio-icon"><Undo2 size={17}/></button>
          <button onClick={redo} disabled={!future.length} title="Təkrar et" className="studio-icon"><Redo2 size={17}/></button>
          <button onClick={exportProject} className="studio-action"><Download size={16}/> JSON</button>
          <button onClick={exportGlb} className="studio-action"><Box size={16}/> GLB</button>
          <button onClick={() => importRef.current?.click()} className="studio-action"><FileUp size={16}/> Aç</button>
          <input ref={importRef} type="file" accept="application/json,.json" onChange={importProject} className="hidden"/>
        </div>
      </header>

      <div className="grid min-h-[calc(100vh-65px)] grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)_290px]">
        <aside className="order-2 border-t border-white/10 bg-[#17212c] lg:order-1 lg:border-r lg:border-t-0">
          <div className="border-b border-white/10 p-4"><div className="mb-3 flex items-center justify-between"><h2 className="font-semibold">Obyekt kitabxanası</h2><span className="text-xs text-slate-400">{filtered.length} obyekt</span></div>
            <div className="relative"><Search size={15} className="absolute left-3 top-3 text-slate-500"/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Mebel və obyekt axtar…" className="w-full rounded-md border border-white/10 bg-[#0f1720] py-2 pl-9 pr-3 text-sm outline-none focus:border-emerald-400"/></div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <button onClick={() => setCategory("hamisi")} className={`studio-chip ${category === "hamisi" ? "studio-chip-active" : ""}`}>Hamısı</button>
              {CATEGORIES.map((c) => <button key={c.key} onClick={() => setCategory(c.key)} className={`studio-chip ${category === c.key ? "studio-chip-active" : ""}`}>{c.label}</button>)}
            </div>
          </div>
          <div className="grid max-h-[52vh] grid-cols-2 gap-2 overflow-y-auto p-3 lg:max-h-[calc(100vh-190px)]">
            {filtered.map((entry) => <button key={entry.type} onClick={() => addItem(entry)} className="rounded-lg border border-white/10 bg-[#202c38] p-3 text-left transition hover:border-emerald-400/70 hover:bg-[#263747]"><span className="mb-2 grid size-9 place-items-center rounded-md bg-[#344555] text-emerald-300"><Box size={18}/></span><span className="block text-sm font-medium">{entry.name}</span><span className="mt-1 block text-xs text-slate-400">{formatNumber(entry.size[0], 2)} × {formatNumber(entry.size[2], 2)} m</span></button>)}
          </div>
        </aside>

        <main className="order-1 min-h-[62vh] bg-[#0d141c] lg:order-2">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#141e28] px-3 py-2">
            <div className="flex flex-wrap items-center gap-1">
              <button onClick={() => setMode("translate")} className={`studio-tool ${mode === "translate" ? "studio-tool-active" : ""}`} title="Daşı"><Move3D size={16}/> Daşı</button>
              <button onClick={() => setMode("rotate")} className={`studio-tool ${mode === "rotate" ? "studio-tool-active" : ""}`} title="Fırlat"><RotateCw size={16}/> Fırlat</button>
              <button onClick={() => setMode("scale")} className={`studio-tool ${mode === "scale" ? "studio-tool-active" : ""}`} title="Ölçüləndir"><ZoomIn size={16}/> Ölçü</button>
              <span className="mx-1 h-6 w-px bg-white/10"/>
              <button onClick={() => setCameraPreset("perspective")} className="studio-tool"><Camera size={16}/> 3D</button>
              <button onClick={() => setCameraPreset("top")} className="studio-tool"><Grid3X3 size={16}/> Plan</button>
              <button onClick={() => setCameraPreset("front")} className="studio-tool"><Eye size={16}/> Ön</button>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setShowCeiling((v) => !v)} className="studio-tool"><Eye size={16}/>{showCeiling ? "Tavanı gizlət" : "Tavanı göstər"}</button>
              <button onClick={exportImage} className="studio-tool"><ImageDown size={16}/> PNG</button>
            </div>
          </div>
          <div className="relative h-[62vh] min-h-[480px] lg:h-[calc(100vh-116px)]">
            <Canvas shadows dpr={[1, 1.7]} onPointerMissed={() => setSelectedId(null)} camera={{ position: [9, 7, 10], fov: 45 }} gl={{ preserveDrawingBuffer: true, antialias: true }} onCreated={({ gl }) => setViewportCanvas(gl.domElement)}>
              <color attach="background" args={["#dce3e6"]}/>
              <ambientLight intensity={project.env.sky === "night" ? 0.25 : 0.8}/>
              <directionalLight position={[Math.cos((project.env.sunHour / 24) * Math.PI * 2) * 10, Math.max(2, Math.sin((project.env.sunHour / 24) * Math.PI * 2) * 12), Math.sin((project.env.sunHour / 24) * Math.PI * 2) * 10]} intensity={project.env.sunStrength} castShadow={project.env.shadows}/>
              <Environment preset={project.env.sky === "night" ? "night" : project.env.sky === "day" ? "city" : "studio"}/>
              <group ref={exportRef}>
                <SceneShell shell={project.shell} showCeiling={showCeiling} doorAngle={doorAngle}/>
                {project.items.map((item) => <SceneItem key={item.id} item={item} selected={item.id === selectedId} mode={mode} onSelect={() => setSelectedId(item.id)} onCommit={(position, rotation, scale) => patchItem(item.id, { position, rotationY: rotation, scale })}/>)}
              </group>
              <Grid position={[0, -0.015, 0]} args={[40, 40]} cellSize={1} cellThickness={0.5} cellColor="#87949c" sectionSize={5} sectionThickness={1} sectionColor="#65737e" fadeDistance={30} infiniteGrid/>
              <OrbitControls makeDefault minDistance={2} maxDistance={35} maxPolarAngle={Math.PI / 2.03}/>
              <CameraController preset={cameraPreset} shellHeight={shellHeight} onReady={registerCamera}/>
            </Canvas>
            <div className="pointer-events-none absolute bottom-4 left-4 rounded-lg border border-white/50 bg-white/80 px-3 py-2 text-xs text-slate-700 shadow"><strong>{shellLabel}</strong> · {project.items.length} obyekt · Ölçülər metr ilə</div>
          </div>
          <div className="border-t border-white/10 bg-[#111a23] px-4 py-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-semibold"><Film size={16} className="text-emerald-300"/> Animasiya timeline</div>
              <div className="flex items-center gap-2"><button onClick={() => setPlaying((v) => !v)} className="studio-action">{playing ? <Pause size={15}/> : <Play size={15}/>} {playing ? "Dayandır" : "Oynat"}</button><button onClick={addKeyframe} className="studio-action">+ Keyframe</button><span className="text-xs text-slate-400">{playhead.toFixed(2)}s / {project.anim.duration}s</span></div>
            </div>
            <input aria-label="Animasiya vaxtı" type="range" min="0" max={project.anim.duration} step="0.05" value={playhead} onChange={(e) => { setPlaying(false); setPlayhead(Number(e.target.value)); }} className="mt-3 w-full accent-emerald-400"/>
            <div className="mt-2 flex flex-wrap gap-2">{project.anim.keyframes.map((frame) => <button key={frame.id} onClick={() => { setPlaying(false); setPlayhead(frame.t); }} className="rounded border border-white/10 bg-[#202c38] px-2 py-1 text-[11px] text-slate-300 hover:border-emerald-400">● {frame.t.toFixed(2)}s</button>)}{project.anim.keyframes.length === 0 && <span className="text-xs text-slate-500">Kameranı yerləşdir, vaxtı seç və keyframe əlavə et.</span>}</div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#141e28] px-4 py-3 text-xs text-slate-400"><span>Sol klik: seç · Sürüşdür: kamera · Təkər: yaxınlaşdır</span><span>Layihə brauzerdə avtomatik saxlanılır</span></div>
        </main>

        <aside className="order-3 border-t border-white/10 bg-[#17212c] lg:border-l lg:border-t-0">
          <div className="flex border-b border-white/10"><button onClick={() => setActiveTab("obyekt")} className={`flex-1 px-3 py-3 text-sm ${activeTab === "obyekt" ? "border-b-2 border-emerald-400 text-emerald-300" : "text-slate-400"}`}>Obyekt inspector</button><button onClick={() => setActiveTab("sehne")} className={`flex-1 px-3 py-3 text-sm ${activeTab === "sehne" ? "border-b-2 border-emerald-400 text-emerald-300" : "text-slate-400"}`}>Səhnə</button></div>
          {activeTab === "obyekt" ? <div className="space-y-5 p-4">
            {selected ? <>
              <div><div className="text-xs uppercase tracking-wider text-emerald-300">Seçilmiş obyekt</div><h2 className="mt-1 text-lg font-semibold">{selected.name}</h2><p className="text-xs text-slate-400">{selected.type}</p></div>
              <Field label="Ad" value={selected.name} onChange={(v) => patchItem(selected.id, { name: v })} />
              <div><h3 className="mb-2 text-sm font-semibold">Mövqe (m)</h3><VectorFields values={selected.position} onChange={(v) => patchItem(selected.id, { position: v })}/></div>
              <div><h3 className="mb-2 text-sm font-semibold">Ölçü (miqyas)</h3><VectorFields values={selected.scale} step={0.1} onChange={(v) => patchItem(selected.id, { scale: v })}/></div>
              <Field label="Fırlanma (°)" type="number" value={String(selected.rotationY)} onChange={(v) => patchItem(selected.id, { rotationY: Number(v) })}/>
              <div><h3 className="mb-2 text-sm font-semibold">Material rəngi</h3><div className="flex flex-wrap gap-2">{presets.map((p) => <button key={p.name} title={p.name} onClick={() => patchItem(selected.id, { mat: { ...selected.mat, color: p.color, texture: p.texture } })} className={`size-8 rounded-full border-2 ${selected.mat.color === p.color ? "border-emerald-300" : "border-white/20"}`} style={{ backgroundColor: p.color }}/>)}</div><p className="mt-2 text-xs text-slate-400">{selected.mat.texture} · {selected.mat.color}</p></div>
              <div><label className="mb-1 block text-xs text-slate-400">Səthin parlaqlığı</label><input type="range" min="0" max="1" step="0.05" value={selected.mat.roughness} onChange={(e) => patchItem(selected.id, { mat: { ...selected.mat, roughness: Number(e.target.value) } })} className="w-full accent-emerald-400"/></div>
              <div className="grid grid-cols-2 gap-2"><button onClick={duplicateSelected} className="studio-action justify-center"><Copy size={15}/> Dublikat</button><button onClick={removeSelected} className="studio-danger justify-center"><Trash2 size={15}/> Sil</button></div>
            </> : <div className="rounded-lg border border-dashed border-white/15 p-5 text-center text-sm text-slate-400"><Layers3 className="mx-auto mb-2 size-7 opacity-50"/>Səhnədə obyekt seçin və ya soldakı kitabxanadan əlavə edin.</div>}
          </div> : <div className="space-y-5 p-4">
            <div><h2 className="mb-3 text-sm font-semibold">Səhnə tipi</h2><div className="grid grid-cols-2 gap-2">{([{type:"room",label:"Otaq"},{type:"facade",label:"Fasad"},{type:"yard",label:"Həyət"},{type:"commercial",label:"Kommersiya"}] as const).map((s) => <button key={s.type} onClick={() => changeShell(s.type)} className={`rounded-md border px-3 py-2 text-sm ${project.shell.type === s.type ? "border-emerald-400 bg-emerald-400/10 text-emerald-200" : "border-white/10 bg-[#202c38]"}`}>{s.label}</button>)}</div></div>
            <div>
              <h2 className="mb-2 text-sm font-semibold">Ölçülər (metr)</h2>
              <div className="grid grid-cols-2 gap-2">
                <Field label="En" type="number" value={String(shell.width)} onChange={(v) => commit({ ...project, shell: { ...shell, width: clamp(Number(v), 2, 80) } })} />
                <Field label="Dərinlik" type="number" value={String(shell.depth)} onChange={(v) => commit({ ...project, shell: { ...shell, depth: clamp(Number(v), 2, 80) } })} />
                {shellWithHeight ? <Field label="Hündürlük" type="number" value={String(shellWithHeight.height)} onChange={(v) => commit({ ...project, shell: { ...shellWithHeight, height: clamp(Number(v), 2, 12) } })} /> : null}
              </div>
            </div>
            {roomShell ? (
              <>
                <div>
                  <h2 className="mb-2 text-sm font-semibold">Qapı və pəncərə</h2>
                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => addOpening("door")} className="studio-action justify-center">+ Qapı</button>
                    <button onClick={() => addOpening("window")} className="studio-action justify-center">+ Pəncərə</button>
                  </div>
                  <div className="mt-2 space-y-2">
                    {roomShell.openings.map((opening) => (
                      <div key={opening.id} className="flex items-center justify-between rounded-md bg-[#202c38] px-3 py-2 text-xs">
                        <span>{opening.kind === "door" ? "Qapı" : "Pəncərə"} · {opening.width} × {opening.height} m</span>
                        <button onClick={() => removeOpening(opening.id)} className="text-rose-300 hover:text-rose-200">Sil</button>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h2 className="mb-2 text-sm font-semibold">Otaq materialları</h2>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="text-xs text-slate-400">Döşəmə
                      <input type="color" value={roomShell.floor.color} onChange={(e) => commit({ ...project, shell: { ...roomShell, floor: { ...roomShell.floor, color: e.target.value } } })} className="mt-1 h-9 w-full cursor-pointer rounded bg-transparent" />
                    </label>
                    <label className="text-xs text-slate-400">Divarlar
                      <input type="color" value={roomShell.walls.color} onChange={(e) => commit({ ...project, shell: { ...roomShell, walls: { ...roomShell.walls, color: e.target.value } } })} className="mt-1 h-9 w-full cursor-pointer rounded bg-transparent" />
                    </label>
                  </div>
                </div>
              </>
            ) : null}
            {commercialShell ? (
              <div>
                <h2 className="mb-2 text-sm font-semibold">Səth materialları</h2>
                <div className="grid grid-cols-2 gap-3">
                  <label className="text-xs text-slate-400">Döşəmə
                    <input type="color" value={commercialShell.floor.color} onChange={(e) => commit({ ...project, shell: { ...commercialShell, floor: { ...commercialShell.floor, color: e.target.value } } })} className="mt-1 h-9 w-full cursor-pointer rounded bg-transparent" />
                  </label>
                  <label className="text-xs text-slate-400">Divarlar
                    <input type="color" value={commercialShell.walls.color} onChange={(e) => commit({ ...project, shell: { ...commercialShell, walls: { ...commercialShell.walls, color: e.target.value } } })} className="mt-1 h-9 w-full cursor-pointer rounded bg-transparent" />
                  </label>
                </div>
              </div>
            ) : null}
            {facadeShell ? (
              <>
                <div>
                  <h2 className="mb-2 text-sm font-semibold">Fasad materialı</h2>
                  <label className="text-xs text-slate-400">Xarici divar
                    <input type="color" value={facadeShell.wall.color} onChange={(e) => commit({ ...project, shell: { ...facadeShell, wall: { ...facadeShell.wall, color: e.target.value } } })} className="mt-1 h-9 w-full cursor-pointer rounded bg-transparent" />
                  </label>
                </div>
                <div>
                  <h2 className="mb-2 text-sm font-semibold">Fasad parametrləri</h2>
                  <div className="grid grid-cols-2 gap-2">
                    <Field label="Mərtəbə sayı" type="number" value={String(facadeShell.floors)} onChange={(v) => commit({ ...project, shell: { ...facadeShell, floors: clamp(Math.round(Number(v)), 1, 30) } })} />
                    <Field label="Pəncərə sayı / mərtəbə" type="number" value={String(facadeShell.windowsPerFloor)} onChange={(v) => commit({ ...project, shell: { ...facadeShell, windowsPerFloor: clamp(Math.round(Number(v)), 1, 20) } })} />
                  </div>
                  <label className="mt-3 flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={facadeShell.balconies} onChange={(e) => commit({ ...project, shell: { ...facadeShell, balconies: e.target.checked } })} /> Balkonlar
                  </label>
                </div>
              </>
            ) : null}
            {yardShell ? (
              <>
                <div>
                  <h2 className="mb-2 text-sm font-semibold">Landşaft materialları</h2>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="text-xs text-slate-400">Yaşıllıq
                      <input type="color" value={yardShell.lawn.color} onChange={(e) => commit({ ...project, shell: { ...yardShell, lawn: { ...yardShell.lawn, color: e.target.value } } })} className="mt-1 h-9 w-full cursor-pointer rounded bg-transparent" />
                    </label>
                    <label className="text-xs text-slate-400">Örtük
                      <input type="color" value={yardShell.paving.color} onChange={(e) => commit({ ...project, shell: { ...yardShell, paving: { ...yardShell.paving, color: e.target.value } } })} className="mt-1 h-9 w-full cursor-pointer rounded bg-transparent" />
                    </label>
                  </div>
                </div>
                <div>
                  <h2 className="mb-2 text-sm font-semibold">Həyət elementləri</h2>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={yardShell.pool} onChange={(e) => commit({ ...project, shell: { ...yardShell, pool: e.target.checked } })} /> Hovuz
                  </label>
                  <label className="mt-2 flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={yardShell.fence} onChange={(e) => commit({ ...project, shell: { ...yardShell, fence: e.target.checked } })} /> Hasar
                  </label>
                </div>
              </>
            ) : null}
            <div>
              <h2 className="mb-2 text-sm font-semibold">Mühit və işıq</h2>
              <label className="mb-1 block text-xs text-slate-400">Mühit</label>
              <select value={project.env.sky} onChange={(e) => commit({ ...project, env: { ...project.env, sky: e.target.value as Env["sky"] } })} className="studio-select">
                <option value="studio">Studia</option><option value="day">Gündüz</option><option value="night">Gecə</option>
              </select>
              <label className="mb-1 mt-3 block text-xs text-slate-400">Günün saatı: {project.env.sunHour.toFixed(1)}:00</label>
              <input type="range" min="0" max="23.5" step="0.5" value={project.env.sunHour} onChange={(e) => commit({ ...project, env: { ...project.env, sunHour: Number(e.target.value) } })} className="w-full accent-emerald-400" />
              <label className="mb-1 mt-3 block text-xs text-slate-400">Günəş gücü: {project.env.sunStrength.toFixed(1)}</label>
              <input type="range" min="0" max="5" step="0.1" value={project.env.sunStrength} onChange={(e) => commit({ ...project, env: { ...project.env, sunStrength: Number(e.target.value) } })} className="w-full accent-emerald-400" />
              <label className="mt-3 flex items-center gap-2 text-sm">
                <input type="checkbox" checked={project.env.shadows} onChange={(e) => commit({ ...project, env: { ...project.env, shadows: e.target.checked } })} /> Kölgələr
              </label>
            </div>
            {commercialShell ? (
              <div>
                <h2 className="mb-2 text-sm font-semibold">Kommersiya vitrini</h2>
                <label className="mb-1 block text-xs text-slate-400">Şüşələnmə: {Math.round(commercialShell.glazing * 100)}%</label>
                <input type="range" min="0.2" max="1" step="0.05" value={commercialShell.glazing} onChange={(e) => commit({ ...project, shell: { ...commercialShell, glazing: Number(e.target.value) } })} className="w-full accent-emerald-400" />
                <label className="mt-2 flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={commercialShell.counter} onChange={(e) => commit({ ...project, shell: { ...commercialShell, counter: e.target.checked } })} /> Kassa piştaxtası
                </label>
              </div>
            ) : null}
            <div className="rounded-lg bg-[#202c38] p-3">
              <div className="text-xs text-slate-400">Hesablanan sahə</div>
              <div className="mt-1 text-2xl font-semibold">{formatNumber(shell.width * shell.depth, 2)} m²</div>
              <div className="mt-1 text-xs text-slate-400">Təxmini daxili döşəmə sahəsi</div>
            </div>
            <button onClick={() => { const shot = { id: uid(), name: `Kamera ${project.shots.length + 1}`, position: [9, 7, 10] as Vec3, target: [0, 1, 0] as Vec3 }; commit({ ...project, shots: [...project.shots, shot] }); }} className="studio-action w-full justify-center"><Camera size={15}/> Kamera nöqtəsi əlavə et</button>
          </div>}
        </aside>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return <label className="block min-w-0"><span className="mb-1 block text-xs text-slate-400">{label}</span><input type={type} value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-md border border-white/10 bg-[#0f1720] px-3 py-2 text-sm outline-none focus:border-emerald-400"/></label>;
}
function VectorFields({ values, onChange, step = 0.1 }: { values: Vec3; onChange: (v: Vec3) => void; step?: number }) {
  return <div className="grid grid-cols-3 gap-1.5">{(["X","Y","Z"] as const).map((axis, i) => <label key={axis} className="min-w-0"><span className="mb-1 block text-[10px] text-slate-500">{axis}</span><input type="number" step={step} value={Number((values[i] ?? 0).toFixed(2))} onChange={(e) => { const next = [...values] as Vec3; next[i] = Number(e.target.value); onChange(next); }} className="w-full min-w-0 rounded border border-white/10 bg-[#0f1720] px-2 py-2 text-xs"/></label>)}</div>;
}

function CameraController({ preset, shellHeight, onReady }: { preset: "perspective" | "top" | "front"; shellHeight: number; onReady: (camera: THREE.Camera) => void }) {
  const { camera } = useThree();
  useEffect(() => {
    onReady(camera);
    if (preset === "top") camera.position.set(0, Math.max(12, shellHeight * 2.2), 0.01);
    else if (preset === "front") camera.position.set(0, Math.max(2.5, shellHeight * 0.65), 14);
    else camera.position.set(9, Math.max(6, shellHeight * 1.8), 10);
    camera.lookAt(0, shellHeight * 0.35, 0);
  }, [camera, preset, shellHeight, onReady]);
  return null;
}
function SceneShell({ shell, showCeiling, doorAngle }: { shell: Shell; showCeiling: boolean; doorAngle: number }) {
  const height = shell.type === "room" || shell.type === "commercial" ? shell.height : shell.type === "facade" ? shell.floors * shell.floorHeight : 0.15;
  const floorColor = shell.type === "room" ? shell.floor.color : shell.type === "commercial" ? shell.floor.color : shell.type === "yard" ? shell.paving.color : "#9c9c98";
  const wallColor = shell.type === "room" ? shell.walls.color : shell.type === "commercial" ? shell.walls.color : shell.type === "facade" ? shell.wall.color : "#b7b4ad";
  if (shell.type === "yard") return <group><mesh receiveShadow rotation={[-Math.PI/2,0,0]} position={[0,0,0]}><planeGeometry args={[shell.width,shell.depth]}/><meshStandardMaterial color={shell.lawn.color}/></mesh><mesh receiveShadow position={[0,0.02,0]}><boxGeometry args={[shell.width*0.32,0.04,shell.depth]}/><meshStandardMaterial color={shell.paving.color}/></mesh>{shell.pool && <mesh position={[0,0.08,0]}><boxGeometry args={[Math.min(3,shell.width/2),0.12,Math.min(2,shell.depth/2)]}/><meshStandardMaterial color="#55a9c9" roughness={0.2}/></mesh>}{shell.fence && <group>{<mesh position={[0,shell.fenceHeight/2,-shell.depth/2]}><boxGeometry args={[shell.width,shell.fenceHeight,0.08]}/><meshStandardMaterial color="#7d756b"/></mesh>}<mesh position={[0,shell.fenceHeight/2,shell.depth/2]}><boxGeometry args={[shell.width,shell.fenceHeight,0.08]}/><meshStandardMaterial color="#7d756b"/></mesh><mesh position={[-shell.width/2,shell.fenceHeight/2,0]}><boxGeometry args={[0.08,shell.fenceHeight,shell.depth]}/><meshStandardMaterial color="#7d756b"/></mesh><mesh position={[shell.width/2,shell.fenceHeight/2,0]}><boxGeometry args={[0.08,shell.fenceHeight,shell.depth]}/><meshStandardMaterial color="#7d756b"/></mesh></group>}</group>;
  if (shell.type === "facade") return <group><mesh position={[0,height/2,0]} castShadow receiveShadow><boxGeometry args={[shell.width,height,shell.depth]}/><meshStandardMaterial color={wallColor}/></mesh>{Array.from({length:shell.floors}).flatMap((_,floor) => Array.from({length:shell.windowsPerFloor}).map((__,i) => <mesh key={`${floor}-${i}`} position={[-shell.width/2+(i+1)*shell.width/(shell.windowsPerFloor+1),floor*shell.floorHeight+shell.floorHeight*0.58,shell.depth/2+0.01]}><boxGeometry args={[shell.windowWidth,shell.windowHeight,0.04]}/><meshStandardMaterial color="#8bb9c7" metalness={0.25} roughness={0.18}/></mesh>))}{shell.balconies && Array.from({length:shell.floors}).flatMap((_,floor) => Array.from({length:Math.max(1,Math.floor(shell.windowsPerFloor/2))}).map((__,i) => <mesh key={`bal-${floor}-${i}`} position={[-shell.width/2+(i+1)*shell.width/(Math.max(1,Math.floor(shell.windowsPerFloor/2))+1),floor*shell.floorHeight+0.95,shell.depth/2+0.38]}><boxGeometry args={[1.3,0.08,0.72]}/><meshStandardMaterial color="#8b8e8c"/></mesh>))}</group>;
  return <group>
    <mesh receiveShadow rotation={[-Math.PI/2,0,0]} position={[0,0,0]}><planeGeometry args={[shell.width,shell.depth]}/><meshStandardMaterial color={floorColor} roughness={0.78}/></mesh>
    <mesh position={[0,height/2,-shell.depth/2]} castShadow><boxGeometry args={[shell.width,height,0.14]}/><meshStandardMaterial color={wallColor}/></mesh>
    <mesh position={[-shell.width/2,height/2,0]} castShadow><boxGeometry args={[0.14,height,shell.depth]}/><meshStandardMaterial color={wallColor}/></mesh>
    <mesh position={[shell.width/2,height/2,0]} castShadow><boxGeometry args={[0.14,height,shell.depth]}/><meshStandardMaterial color={wallColor}/></mesh>
    {shell.type === "room" ? <FrontWall shell={shell} height={height} color={wallColor} doorAngle={doorAngle}/> : <mesh position={[0,height/2,shell.depth/2]} castShadow><boxGeometry args={[shell.width,height,0.14]}/><meshStandardMaterial color={wallColor}/></mesh>}
    {showCeiling && <mesh position={[0,height,0]}><boxGeometry args={[shell.width,0.08,shell.depth]}/><meshStandardMaterial color="#f7f5ef" transparent opacity={0.72}/></mesh>}
    {shell.type === "commercial" && <><mesh position={[0,height*0.48,shell.depth/2+0.08]}><boxGeometry args={[shell.width*shell.glazing,height*0.86,0.06]}/><meshStandardMaterial color="#91c2d0" transparent opacity={0.35} metalness={0.2}/></mesh>{shell.counter && <mesh position={[0,0.55,0]} castShadow><boxGeometry args={[2.2,1.1,0.65]}/><meshStandardMaterial color="#79583e"/></mesh>}</>}
  </group>;
}


function FrontWall({ shell, height, color, doorAngle }: { shell: RoomShell; height: number; color: string; doorAngle: number }) {
  const front = shell.openings.filter((o) => o.wall === 2);
  if (!front.length) return <mesh position={[0, height / 2, shell.depth / 2]} castShadow><boxGeometry args={[shell.width, height, 0.14]}/><meshStandardMaterial color={color}/></mesh>;
  return <group>
    {front.map((o) => {
      const left = o.offset - o.width / 2;
      const right = o.offset + o.width / 2;
      const sillTop = o.sill;
      const openingTop = Math.min(height, o.sill + o.height);
      const z = shell.depth / 2;
      return <group key={o.id}>
        {left > -shell.width / 2 && <mesh position={[(left - shell.width / 2) / 2, height / 2, z]} castShadow><boxGeometry args={[left + shell.width / 2, height, 0.14]}/><meshStandardMaterial color={color}/></mesh>}
        {right < shell.width / 2 && <mesh position={[(right + shell.width / 2) / 2, height / 2, z]} castShadow><boxGeometry args={[shell.width / 2 - right, height, 0.14]}/><meshStandardMaterial color={color}/></mesh>}
        {sillTop > 0 && <mesh position={[o.offset, sillTop / 2, z]} castShadow><boxGeometry args={[o.width, sillTop, 0.14]}/><meshStandardMaterial color={color}/></mesh>}
        {openingTop < height && <mesh position={[o.offset, (openingTop + height) / 2, z]} castShadow><boxGeometry args={[o.width, height - openingTop, 0.14]}/><meshStandardMaterial color={color}/></mesh>}
        {o.kind === "window" ? <mesh position={[o.offset, o.sill + o.height / 2, z + 0.035]}><boxGeometry args={[o.width - 0.08, o.height - 0.08, 0.035]}/><meshStandardMaterial color="#8fc5d4" transparent opacity={0.42} roughness={0.16}/></mesh> : <group position={[left, 0, z + 0.1]} rotation={[0, (doorAngle || o.open) * Math.PI / 180, 0]}><mesh position={[o.width / 2, o.height / 2, 0]} castShadow><boxGeometry args={[o.width - 0.06, o.height - 0.04, 0.055]}/><meshStandardMaterial color="#8a6344" roughness={0.58}/></mesh><mesh position={[o.width - 0.1, o.height / 2, 0.04]}><sphereGeometry args={[0.035, 12, 10]}/><meshStandardMaterial color="#d4b56d" metalness={0.75}/></mesh></group>}
        <mesh position={[left + 0.025, (o.sill + openingTop) / 2, z + 0.09]}><boxGeometry args={[0.05, openingTop - o.sill, 0.08]}/><meshStandardMaterial color="#d1c2a9"/></mesh>
        <mesh position={[right - 0.025, (o.sill + openingTop) / 2, z + 0.09]}><boxGeometry args={[0.05, openingTop - o.sill, 0.08]}/><meshStandardMaterial color="#d1c2a9"/></mesh>
        <mesh position={[o.offset, openingTop - 0.025, z + 0.09]}><boxGeometry args={[o.width, 0.05, 0.08]}/><meshStandardMaterial color="#d1c2a9"/></mesh>
      </group>;
    })}
  </group>;
}

function SceneItem({ item, selected, mode, onSelect, onCommit }: { item: Item; selected: boolean; mode: "translate" | "rotate" | "scale"; onSelect: () => void; onCommit: (p: Vec3, r: number, s: Vec3) => void }) {
  const ref = useRef<THREE.Group>(null);
  const entry = CATALOG_LIST.find((c) => c.type === item.type);
  if (!entry) return null;
  const content = <group ref={ref} position={item.position} rotation={[0, item.rotationY * Math.PI/180, 0]} scale={item.scale} onClick={(e) => { e.stopPropagation(); onSelect(); }}>
    {entry.parts.map((part, index) => <PartMesh key={index} part={part} item={item} entry={entry}/>)}
    {selected && <mesh position={[0, entry.size[1]/2, 0]}><boxGeometry args={[entry.size[0]+0.06,entry.size[1]+0.06,entry.size[2]+0.06]}/><meshBasicMaterial color="#28d8a0" wireframe transparent opacity={0.7}/></mesh>}
  </group>;
  if (!selected) return content;
  return <TransformControls mode={mode} onMouseUp={() => { if (ref.current) onCommit([ref.current.position.x,ref.current.position.y,ref.current.position.z],ref.current.rotation.y*180/Math.PI,[ref.current.scale.x,ref.current.scale.y,ref.current.scale.z]); }}>{content}</TransformControls>;
}
function PartMesh({ part, item, entry }: { part: Part; item: Item; entry: CatalogItem }) {
  const color = item.mat.color === "#b89a72" ? palettes[part.slot] ?? item.mat.color : part.slot === "main" ? item.mat.color : palettes[part.slot] ?? item.mat.color;
  const materialProps = { color, roughness: part.slot === "glass" ? 0.18 : item.mat.roughness, metalness: part.slot === "metal" ? 0.7 : 0, transparent: part.slot === "glass", opacity: part.slot === "glass" ? 0.38 : 1 };
  return <mesh position={part.pos} castShadow receiveShadow>
    {part.shape === "box" ? <boxGeometry args={part.size}/> : part.shape === "cyl" ? <cylinderGeometry args={[part.size[0]/2,part.size[2]/2,part.size[1],24]}/> : <sphereGeometry args={[part.size[0]/2,20,16]}/>}
    <meshStandardMaterial {...materialProps}/>
    {entry.light && part.slot === "glow" && <pointLight position={entry.light.pos} intensity={entry.light.intensity} color="#ffdfa3" distance={7}/>}
  </mesh>;
}
