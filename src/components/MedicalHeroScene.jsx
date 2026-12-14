"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox, Sparkles, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

function UltrasoundMachine() {
  const machineRef = useRef(null);
  const scanLineRef = useRef(null);
  const waveformRef = useRef(null);

  const waveform = useMemo(() => {
    const points = [];

    for (let i = 0; i <= 60; i++) {
      const x = -0.82 + (i / 60) * 1.64;
      const y = Math.sin(i * 0.45) * 0.035 + Math.sin(i * 0.13) * 0.025;

      points.push(new THREE.Vector3(x, y, 0));
    }

    return new THREE.CatmullRomCurve3(points);
  }, []);

  const cableCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(1.05, -0.35, 0.12),
        new THREE.Vector3(1.4, -0.5, 0.15),
        new THREE.Vector3(1.55, -0.85, 0.2),
        new THREE.Vector3(1.2, -1.05, 0.2),
        new THREE.Vector3(0.95, -0.85, 0.2),
      ]),
    [],
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (machineRef.current) {
      machineRef.current.rotation.y = Math.sin(t * 0.35) * 0.12;
      machineRef.current.position.y = Math.sin(t * 0.7) * 0.045;
    }

    if (scanLineRef.current) {
      scanLineRef.current.position.y = 0.88 - ((t * 0.42) % 1) * 0.78;
    }

    if (waveformRef.current) {
      waveformRef.current.material.opacity = 0.65 + Math.sin(t * 2) * 0.25;
    }
  });

  return (
    <group ref={machineRef}>
      {/* MONITOR BODY */}
      <RoundedBox
        args={[2.25, 1.65, 0.22]}
        radius={0.12}
        smoothness={5}
        position={[0, 0.48, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#123f5e"
          metalness={0.65}
          roughness={0.24}
        />
      </RoundedBox>

      {/* DISPLAY */}
      <RoundedBox
        args={[2.02, 1.39, 0.035]}
        radius={0.07}
        smoothness={4}
        position={[0, 0.49, 0.125]}
      >
        <meshStandardMaterial
          color="#041d32"
          emissive="#062c48"
          emissiveIntensity={0.8}
          roughness={0.2}
        />
      </RoundedBox>

      {/* DISPLAY SCANNING AREA */}
      <mesh position={[0, 0.49, 0.15]}>
        <planeGeometry args={[1.82, 1.2]} />
        <meshBasicMaterial color="#082e48" />
      </mesh>

      {/* SCAN RINGS */}
      <mesh position={[0, 0.49, 0.17]}>
        <ringGeometry args={[0.38, 0.405, 80]} />
        <meshBasicMaterial color="#25cde4" transparent opacity={0.55} />
      </mesh>

      <mesh position={[0, 0.49, 0.17]}>
        <ringGeometry args={[0.62, 0.635, 80]} />
        <meshBasicMaterial color="#25cde4" transparent opacity={0.3} />
      </mesh>

      {/* ULTRASOUND WAVEFORM */}
      <mesh position={[0, 0.13, 0.19]} ref={waveformRef}>
        <tubeGeometry args={[waveform, 90, 0.012, 8, false]} />
        <meshBasicMaterial color="#63eaff" transparent opacity={0.9} />
      </mesh>

      {/* MOVING SCAN LINE */}
      <mesh ref={scanLineRef} position={[0, 0.88, 0.185]}>
        <planeGeometry args={[1.75, 0.012]} />
        <meshBasicMaterial color="#7af6ff" transparent opacity={0.85} />
      </mesh>

      {/* MONITOR STAND */}
      <RoundedBox
        args={[0.22, 0.65, 0.25]}
        radius={0.06}
        smoothness={4}
        position={[0, -0.68, -0.02]}
      >
        <meshStandardMaterial
          color="#1c7393"
          metalness={0.7}
          roughness={0.25}
        />
      </RoundedBox>

      {/* MACHINE BASE */}
      <RoundedBox
        args={[1.2, 0.14, 0.65]}
        radius={0.06}
        smoothness={4}
        position={[0, -1.02, 0]}
      >
        <meshStandardMaterial
          color="#164b6b"
          metalness={0.7}
          roughness={0.24}
        />
      </RoundedBox>

      {/* ULTRASOUND PROBE HOLDER */}
      <mesh position={[1.1, -0.4, 0.1]}>
        <cylinderGeometry args={[0.09, 0.11, 0.35, 24]} />
        <meshStandardMaterial
          color="#55c9dc"
          metalness={0.55}
          roughness={0.25}
        />
      </mesh>

      {/* ULTRASOUND PROBE HANDLE */}
      <group position={[1.18, -0.72, 0.17]} rotation={[0.15, 0, -0.35]}>
        <mesh>
          <cylinderGeometry args={[0.07, 0.11, 0.55, 24]} />
          <meshStandardMaterial
            color="#d5f6f8"
            metalness={0.5}
            roughness={0.25}
          />
        </mesh>

        <mesh position={[0, -0.3, 0]}>
          <sphereGeometry args={[0.1, 24, 24]} />
          <meshStandardMaterial
            color="#36cce0"
            emissive="#137b9c"
            emissiveIntensity={0.6}
          />
        </mesh>
      </group>

      {/* PROBE CABLE */}
      <mesh>
        <tubeGeometry args={[cableCurve, 60, 0.018, 8, false]} />
        <meshStandardMaterial
          color="#67dbe8"
          metalness={0.45}
          roughness={0.35}
        />
      </mesh>

      {/* SMALL CONTROL PANEL */}
      <RoundedBox
        args={[0.42, 0.2, 0.08]}
        radius={0.035}
        smoothness={4}
        position={[-0.78, -0.52, 0.18]}
      >
        <meshStandardMaterial
          color="#32b8d3"
          emissive="#087d9b"
          emissiveIntensity={0.4}
        />
      </RoundedBox>
    </group>
  );
}

function SceneContent() {
  const orbitRef = useRef(null);

  useFrame((state) => {
    if (orbitRef.current) {
      orbitRef.current.rotation.z = state.clock.elapsedTime * 0.12;
    }
  });

  return (
    <>
      <ambientLight intensity={1.3} />

      <directionalLight position={[4, 5, 5]} intensity={2.4} color="#ffffff" />

      <pointLight position={[-3, 1, 3]} intensity={35} color="#35d9ee" />

      <pointLight position={[3, -2, -2]} intensity={22} color="#287eff" />

      <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.28}>
        <UltrasoundMachine />
      </Float>

      {/* LARGE HOLOGRAPHIC ORBITS */}
      <group ref={orbitRef}>
        <mesh rotation={[1.2, 0.3, 0.4]}>
          <torusGeometry args={[2.05, 0.012, 12, 120]} />
          <meshBasicMaterial color="#54e5f3" transparent opacity={0.75} />
        </mesh>

        <mesh rotation={[0.5, 0.8, 1.1]}>
          <torusGeometry args={[2.3, 0.009, 12, 120]} />
          <meshBasicMaterial color="#729cff" transparent opacity={0.65} />
        </mesh>
      </group>

      <Sparkles
        count={85}
        scale={5.8}
        size={2.2}
        speed={0.3}
        opacity={0.7}
        color="#a5f7ff"
      />

      <ContactShadows
        position={[0, -1.2, -0.4]}
        opacity={0.35}
        scale={5}
        blur={2.5}
        far={3}
      />
    </>
  );
}

export default function MedicalHeroScene() {
  return (
    <div style={{ width: "100%", height: "100%" }}>
      <Canvas
        camera={{ position: [0, 0, 6.4], fov: 42 }}
        dpr={[1, 1.5]}
        shadows
        gl={{ alpha: true, antialias: true }}
      >
        <SceneContent />
      </Canvas>
    </div>
  );
}
