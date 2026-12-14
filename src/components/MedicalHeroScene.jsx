"use client";

import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";

function MedicalCross() {
  return (
    <group rotation={[0.15, -0.35, -0.15]}>
      <mesh castShadow>
        <boxGeometry args={[0.75, 2.35, 0.48]} />
        <MeshDistortMaterial
          color="#55d9ee"
          roughness={0.16}
          metalness={0.55}
          distort={0.12}
          speed={1.5}
        />
      </mesh>

      <mesh castShadow>
        <boxGeometry args={[2.35, 0.75, 0.48]} />
        <MeshDistortMaterial
          color="#55d9ee"
          roughness={0.16}
          metalness={0.55}
          distort={0.12}
          speed={1.5}
        />
      </mesh>

      <mesh position={[0, 0, 0.27]}>
        <boxGeometry args={[0.45, 1.8, 0.08]} />
        <meshStandardMaterial
          color="#e8fdff"
          emissive="#8ceeff"
          emissiveIntensity={0.6}
        />
      </mesh>
    </group>
  );
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={1.5} />
      <directionalLight position={[4, 5, 5]} intensity={2.5} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={35} color="#25c7e8" />
      <pointLight position={[3, 3, -3]} intensity={20} color="#3679ff" />

      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.65}>
        <MedicalCross />
      </Float>

      <mesh rotation={[1.2, 0.3, 0.2]}>
        <torusGeometry args={[2.05, 0.025, 16, 120]} />
        <meshStandardMaterial
          color="#65e5f3"
          emissive="#24a9dc"
          emissiveIntensity={1.5}
        />
      </mesh>

      <mesh rotation={[0.4, 0.9, 0.6]}>
        <torusGeometry args={[2.35, 0.012, 12, 120]} />
        <meshStandardMaterial
          color="#7d9cff"
          emissive="#426bff"
          emissiveIntensity={1.2}
        />
      </mesh>

      <Sparkles
        count={75}
        scale={5.5}
        size={2.5}
        speed={0.35}
        opacity={0.75}
        color="#a7f5ff"
      />
    </>
  );
}

export default function MedicalHeroScene() {
  return (
    <div style={{ width: "100%", height: "100%" }}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <SceneContent />
      </Canvas>
    </div>
  );
}
