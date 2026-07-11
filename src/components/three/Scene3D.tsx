"use client";

import dynamic from "next/dynamic";
import { useMediaQuery } from "@/hooks/useMediaQuery";

// Canvas must be client-only: dynamic import with ssr:false lives here,
// inside a client component (required by Next 16).
const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

function SceneFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div
        className="glow"
        style={{
          width: 420,
          height: 420,
          background:
            "radial-gradient(circle, rgba(124,92,255,0.7), rgba(34,211,238,0.25) 55%, transparent 70%)",
          opacity: 0.7,
        }}
      />
    </div>
  );
}

/**
 * Loads the immersive 3D scene on capable devices. Very small screens get the
 * lightweight gradient fallback instead of the full R3F canvas.
 */
export default function Scene3D() {
  const isSmall = useMediaQuery("(max-width: 640px)");
  if (isSmall) return <SceneFallback />;
  return <Scene />;
}
