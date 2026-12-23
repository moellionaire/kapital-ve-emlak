import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";

function Room({ wall, floor, warm }: { wall: string; floor: string; warm: boolean }) {
  return <>
    <ambientLight intensity={warm ? 1.15 : 0.55}/>
    <directionalLight position={[4, 7, 5]} intensity={warm ? 2.2 : 1.25} castShadow/>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.02,0]} receiveShadow><planeGeometry args={[8,7]}/><meshStandardMaterial color={floor} roughness={0.82}/></mesh>
    <mesh position={[0,1.55,-3.45]} receiveShadow><boxGeometry args={[8,3.1,.16]}/><meshStandardMaterial color={wall} roughness={0.9}/></mesh>
    <mesh position={[-3.95,1.55,0]} rotation={[0,Math.PI/2,0]}><boxGeometry args={[7,3.1,.16]}/><meshStandardMaterial color={wall} roughness={0.9}/></mesh>
    <mesh position={[1.7,1.55,-3.34]}><boxGeometry args={[2.1,1.55,.04]}/><meshStandardMaterial color="#8eb7c4" emissive="#426b7a" emissiveIntensity={warm ? 0.18 : 0.05}/></mesh>
    <mesh position={[1.7,1.55,-3.29]}><boxGeometry args={[.07,1.7,.08]}/><meshStandardMaterial color="#f4f0e8"/></mesh>
    <mesh position={[1.7,1.55,-3.27]}><boxGeometry args={[2.2,.07,.08]}/><meshStandardMaterial color="#f4f0e8"/></mesh>
    <mesh position={[-.8,.38,-1.2]} castShadow><boxGeometry args={[2.4,.55,.95]}/><meshStandardMaterial color="#788779" roughness={.95}/></mesh>
    <mesh position={[-.8,.78,-1.58]} castShadow><boxGeometry args={[2.4,.5,.22]}/><meshStandardMaterial color="#788779" roughness={.95}/></mesh>
    <mesh position={[-1.93,.45,-1.2]} castShadow><boxGeometry args={[.28,.8,.95]}/><meshStandardMaterial color="#667766"/></mesh>
    <mesh position={[.33,.45,-1.2]} castShadow><boxGeometry args={[.28,.8,.95]}/><meshStandardMaterial color="#667766"/></mesh>
    <mesh position={[0,.28,.55]} castShadow><boxGeometry args={[1.5,.12,.85]}/><meshStandardMaterial color="#9a7652" roughness={.55}/></mesh>
    {[-.62,.62].map(x=>[-.28,.28].map(z=><mesh key={x+":"+z} position={[x,.13,.55+z]} castShadow><cylinderGeometry args={[.035,.035,.28,12]}/><meshStandardMaterial color="#5c4937"/></mesh>))}
    <mesh position={[2.45,.52,-.5]} castShadow><cylinderGeometry args={[.32,.38,1.05,24]}/><meshStandardMaterial color="#b9a78d"/></mesh>
    <mesh position={[2.45,1.12,-.5]} castShadow><sphereGeometry args={[.42,24,18]}/><meshStandardMaterial color="#55735d" roughness={.9}/></mesh>
    <mesh position={[0,3.1,0]} rotation={[Math.PI/2,0,0]}><planeGeometry args={[8,7]}/><meshStandardMaterial color={warm?"#f1e9d8":"#f7f7f3"} side={2}/></mesh>
  </>;
}

export function RoomPreview() {
  const [wall,setWall] = useState("#e6e0d4");
  const [floor,setFloor] = useState("#80664f");
  const [warm,setWarm] = useState(true);
  return <div className="overflow-hidden rounded-3xl border border-[#e2e4df] bg-[#e8e9e5]">
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/5 bg-white px-5 py-4">
      <div><p className="text-xs font-semibold tracking-[.18em] text-[#6d806f]">INTERACTIVE 3D / ROOM STUDY</p><p className="text-sm font-semibold text-[#202820]">Orbit · Zoom · Explore</p></div>
      <button type="button" onClick={()=>setWarm(v=>!v)} className="rounded-full border border-[#d9ddd7] px-4 py-2 text-xs font-semibold">{warm?"Warm daylight":"Neutral light"}</button>
    </div>
    <div className="h-[390px] w-full sm:h-[480px]"><Canvas shadows camera={{position:[6,4.3,7],fov:42}}><color attach="background" args={["#e8e9e5"]}/><Room wall={wall} floor={floor} warm={warm}/><OrbitControls makeDefault minDistance={4} maxDistance={13} maxPolarAngle={Math.PI/2.05}/><Environment preset="apartment"/></Canvas></div>
    <div className="flex flex-wrap items-center gap-5 border-t border-black/5 bg-white px-5 py-4 text-sm text-[#4c544c]">
      <div className="flex items-center gap-2"><span className="text-xs font-semibold">WALL</span>{["#e6e0d4","#d3d9d2","#b7c4cb","#d4c4b6"].map(color=><button key={color} type="button" aria-label={"Wall color "+color} onClick={()=>setWall(color)} className="h-6 w-6 rounded-full border-2 border-white shadow ring-1 ring-black/10" style={{backgroundColor:color}}/>)}</div>
      <div className="flex items-center gap-2"><span className="text-xs font-semibold">FLOOR</span>{["#80664f","#a58b6d","#5e5145","#c2b18f"].map(color=><button key={color} type="button" aria-label={"Floor color "+color} onClick={()=>setFloor(color)} className="h-6 w-6 rounded-full border-2 border-white shadow ring-1 ring-black/10" style={{backgroundColor:color}}/>)}</div>
      <span className="text-xs text-[#777]">Drag to rotate · Scroll to zoom</span>
    </div>
  </div>;
}
