import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshDistortMaterial, OrbitControls, RoundedBox } from "@react-three/drei";
import type { Mesh } from "three";

function Core({ reducedMotion }: { reducedMotion: boolean }) {
  const core = useRef<Mesh>(null);
  const ring = useRef<Mesh>(null);
  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (core.current) {
      core.current.rotation.y += delta * 0.16;
      core.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.12;
    }
    if (ring.current) ring.current.rotation.z -= delta * 0.11;
  });
  return <group>
    <Float speed={1.15} rotationIntensity={0.16} floatIntensity={0.28}>
      <mesh ref={core} castShadow><icosahedronGeometry args={[1.42, 5]}/><MeshDistortMaterial color="#b7d8d1" roughness={0.16} metalness={0.72} distort={0.22} speed={1.35}/></mesh>
      <mesh ref={ring} rotation={[1.08,0.22,0.18]}><torusGeometry args={[2.02,0.018,16,180]}/><meshStandardMaterial color="#e8d5ad" metalness={0.88} roughness={0.2}/></mesh>
      <mesh rotation={[0.35,0.7,0.92]}><torusGeometry args={[2.28,0.009,12,180]}/><meshStandardMaterial color="#f7f4eb" metalness={0.8} roughness={0.24} transparent opacity={0.65}/></mesh>
      <Float speed={1.8} floatIntensity={0.5}><RoundedBox args={[0.72,0.46,0.08]} radius={0.08} smoothness={5} position={[1.7,0.78,0.28]} rotation={[0.1,-0.3,-0.16]}><meshPhysicalMaterial color="#f6f2e8" roughness={0.22} metalness={0.12} transmission={0.18} thickness={0.4}/></RoundedBox></Float>
      <Float speed={1.4} floatIntensity={0.42}><mesh position={[-1.72,-0.9,0.25]} rotation={[0.4,0.2,0.55]}><octahedronGeometry args={[0.34,0]}/><meshStandardMaterial color="#d3a86d" metalness={0.82} roughness={0.2}/></mesh></Float>
    </Float>
  </group>;
}

export function CapitalOrb() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return <div className="capital-orb" role="img" aria-label="Interactive three-dimensional abstract financial sculpture">
    <Canvas dpr={[1,1.5]} frameloop={reducedMotion ? "demand" : "always"} camera={{position:[0,0,6.8],fov:38}} gl={{alpha:true,antialias:true}}>
      <ambientLight intensity={0.75}/><directionalLight position={[4,5,5]} intensity={2.2}/><pointLight position={[-4,-2,3]} color="#8db8ad" intensity={18}/>
      <Core reducedMotion={reducedMotion}/>
      <Suspense fallback={null}><Environment preset="studio"/></Suspense>
      <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI/2.8} maxPolarAngle={Math.PI/1.8} autoRotate={!reducedMotion} autoRotateSpeed={0.42}/>
    </Canvas>
    <span className="capital-orb-caption">CAPITAL / IN MOTION</span>
  </div>;
}
