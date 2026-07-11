"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, AdaptiveDpr, Preload } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import HeroObject from "./HeroObject";
import NodeField from "./NodeField";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/** Smoothly tracks the pointer in normalized (-1..1) device coords. */
function usePointerTracker() {
  const pointer = useRef(new THREE.Vector2(0, 0));
  return pointer;
}

function Rig({ pointer }: { pointer: React.RefObject<THREE.Vector2> }) {
  const { camera } = useThree();

  useFrame((state, delta) => {
    // Read live pointer from three's state and store smoothed value.
    pointer.current.x = THREE.MathUtils.damp(
      pointer.current.x,
      state.pointer.x,
      4,
      delta
    );
    pointer.current.y = THREE.MathUtils.damp(
      pointer.current.y,
      state.pointer.y,
      4,
      delta
    );
    // Subtle camera parallax
    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      pointer.current.x * 0.6,
      2,
      delta
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      pointer.current.y * 0.4,
      2,
      delta
    );
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function Scene() {
  const pointer = usePointerTracker();
  const reduced = usePrefersReducedMotion();

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{
        position: "absolute",
        inset: 0,
        transition: "opacity 0.4s ease",
      }}
      onCreated={({ gl }) => {
        const el = gl.domElement;
        // A lost GPU context repaints the canvas opaque white. Fade it out
        // so the dark CSS fallback shows through instead of a white flash,
        // and fade back in once the browser restores the context.
        el.addEventListener(
          "webglcontextlost",
          (e) => {
            e.preventDefault();
            el.style.opacity = "0";
          },
          false
        );
        el.addEventListener(
          "webglcontextrestored",
          () => {
            el.style.opacity = "1";
          },
          false
        );
      }}
    >
      <color attach="background" args={["#06060b"]} />
      <fog attach="fog" args={["#06060b", 7, 16]} />

      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-6, -3, -4]} intensity={40} color="#22d3ee" />
      <pointLight position={[6, 4, 2]} intensity={30} color="#ff5db1" />

      <HeroObject pointer={pointer.current} />
      <NodeField pointer={pointer.current} count={reduced ? 60 : 150} />

      <Environment preset="night" />

      {!reduced && (
        <EffectComposer>
          <Bloom
            intensity={0.9}
            luminanceThreshold={0.25}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
        </EffectComposer>
      )}

      {!reduced && <Rig pointer={pointer} />}
      <AdaptiveDpr pixelated />
      <Preload all />
    </Canvas>
  );
}
