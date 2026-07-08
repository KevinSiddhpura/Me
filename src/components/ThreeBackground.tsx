"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { THEME_COLORS } from "@/lib/theme";

const PARTICLE_PALETTE = [
  new THREE.Color(THEME_COLORS.primary),
  new THREE.Color(THEME_COLORS.accent),
  new THREE.Color(THEME_COLORS.purple),
  new THREE.Color(THEME_COLORS.mutedForeground),
];

function ParticleField() {
  const meshRef = useRef<THREE.Points>(null);
  const count = 800;
  const geometry = useMemo(() => new THREE.BufferGeometry(), []);

  useEffect(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;

      const colorChoice = Math.random();
      const color =
        colorChoice < 0.4
          ? PARTICLE_PALETTE[0]
          : colorChoice < 0.7
          ? PARTICLE_PALETTE[1]
          : colorChoice < 0.9
          ? PARTICLE_PALETTE[2]
          : PARTICLE_PALETTE[3];
      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;
    }
    geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(col, 3));
  }, [geometry]);

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime();
      meshRef.current.rotation.y = t * 0.03;
      meshRef.current.rotation.x = Math.sin(t * 0.1) * 0.05;
    }
  });

  return (
    <points ref={meshRef} geometry={geometry}>
      <pointsMaterial
        size={0.03}
        vertexColors
        transparent
        opacity={0.7}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function GridLines() {
  const gridRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (gridRef.current) {
      const t = state.clock.getElapsedTime();
      gridRef.current.position.z = (t * 0.15) % 2;
    }
  });

  const linePoints = useMemo(() => {
    const points: [number, number, number][][] = [];
    for (let i = -10; i <= 10; i++) {
      points.push([
        [i, -6, 0],
        [i, 6, 0],
      ]);
    }
    for (let j = -6; j <= 6; j++) {
      points.push([
        [-10, j, 0],
        [10, j, 0],
      ]);
    }
    return points;
  }, []);

  return (
    <group ref={gridRef}>
      {linePoints.map((pts, i) => (
        <Line
          key={i}
          points={pts}
          color={THEME_COLORS.gridLine}
          transparent
          opacity={0.4}
          lineWidth={0.5}
        />
      ))}
    </group>
  );
}

export default function ThreeBackground() {
  useEffect(() => {
    const originalWarn = console.warn;
    console.warn = (...args: unknown[]) => {
      if (typeof args[0] === "string" && args[0].includes("THREE.Clock")) return;
      originalWarn.apply(console, args);
    };
    return () => {
      console.warn = originalWarn;
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.1} />
        <ParticleField />
        <GridLines />
      </Canvas>
      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-linear-to-b from-background/80 via-transparent to-background/90 pointer-events-none" />
    </div>
  );
}
