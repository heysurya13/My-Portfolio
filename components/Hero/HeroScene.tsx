"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Icosahedron, Torus, Octahedron } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh } from "three";

function Shape({
  position,
  color,
  geometry,
  scale = 1,
}: {
  position: [number, number, number];
  color: string;
  geometry: "icosahedron" | "torus" | "octahedron";
  scale?: number;
}) {
  const ref = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.15;
      ref.current.rotation.y += delta * 0.2;
    }
  });

  const material = (
    <MeshDistortMaterial
      color={color}
      distort={0.35}
      speed={1.5}
      roughness={0.2}
      metalness={0.6}
      transparent
      opacity={0.55}
    />
  );

  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.4}>
      <group position={position} scale={scale}>
        {geometry === "icosahedron" && (
          <Icosahedron ref={ref} args={[1, 0]}>
            {material}
          </Icosahedron>
        )}
        {geometry === "torus" && (
          <Torus ref={ref} args={[0.8, 0.28, 16, 40]}>
            {material}
          </Torus>
        )}
        {geometry === "octahedron" && (
          <Octahedron ref={ref} args={[1, 0]}>
            {material}
          </Octahedron>
        )}
      </group>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 4, 4]} intensity={1.2} />
      <Shape position={[-3.2, 1.4, -2]} color="#4F46E5" geometry="icosahedron" scale={0.9} />
      <Shape position={[3.4, -0.8, -3]} color="#06B6D4" geometry="torus" scale={1} />
      <Shape position={[2.2, 2, -4]} color="#9333EA" geometry="octahedron" scale={0.7} />
    </Canvas>
  );
}
