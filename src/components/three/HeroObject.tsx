"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

/**
 * The "Eupho" signature object: a distorted, iridescent core that slowly
 * rotates, breathes, and eases toward the pointer — the euphoric heart of
 * the connection network.
 */
export default function HeroObject({ pointer }: { pointer: THREE.Vector2 }) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    // Ease the whole group toward the pointer for a parallax tilt.
    const targetX = pointer.y * 0.35;
    const targetY = pointer.x * 0.5;
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      targetX,
      3,
      delta
    );
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      targetY + state.clock.elapsedTime * 0.12,
      3,
      delta
    );
    if (core.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 1.1) * 0.03;
      core.current.scale.setScalar(s);
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.9}>
        {/* Iridescent distorted core */}
        <mesh ref={core} castShadow>
          <icosahedronGeometry args={[1.35, 24]} />
          <MeshDistortMaterial
            color="#7c5cff"
            emissive="#3a1e8a"
            emissiveIntensity={0.35}
            roughness={0.08}
            metalness={0.65}
            distort={0.38}
            speed={1.6}
            iridescence={1}
            iridescenceIOR={1.6}
            clearcoat={1}
          />
        </mesh>

        {/* Wireframe halo shell */}
        <mesh scale={1.9}>
          <icosahedronGeometry args={[1.35, 3]} />
          <meshBasicMaterial
            color="#22d3ee"
            wireframe
            transparent
            opacity={0.14}
          />
        </mesh>
      </Float>
    </group>
  );
}
