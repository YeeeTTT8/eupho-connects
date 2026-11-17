"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { scrollState } from "@/lib/scroll";

type Key = { x: number; y: number; s: number; spin: number; dim: number };

// Where the star sits for each section. x/y are fractions of the half-viewport.
const DESKTOP: Record<string, Key> = {
  hero: { x: 0.6, y: 0.02, s: 0.8, spin: 0.25, dim: 1 },
  work: { x: 0.3, y: 0.44, s: 0.34, spin: 0.9, dim: 1 },
  reels: { x: 0.74, y: 0.62, s: 0.36, spin: 1.1, dim: 0.9 },
  services: { x: 0.62, y: 0.62, s: 0.4, spin: 0.35, dim: 0.9 },
  proof: { x: 0.7, y: 0.5, s: 0.5, spin: 1.6, dim: 0.9 },
  process: { x: -0.66, y: -0.1, s: 0.8, spin: 0.4, dim: 0.6 },
  contact: { x: 0, y: -1.02, s: 1.3, spin: 0.2, dim: 0.6 },
};

const MOBILE: Record<string, Key> = {
  hero: { x: 0.62, y: -0.18, s: 0.36, spin: 0.25, dim: 0.9 },
  work: { x: 0.55, y: 0.42, s: 0.26, spin: 0.9, dim: 1 },
  reels: { x: 0.62, y: 0.62, s: 0.28, spin: 1.1, dim: 0.45 },
  services: { x: 0.6, y: 0.55, s: 0.3, spin: 0.35, dim: 0.45 },
  proof: { x: 0.6, y: 0.6, s: 0.3, spin: 1.6, dim: 0.45 },
  process: { x: 0.6, y: 0.62, s: 0.3, spin: 0.4, dim: 0.45 },
  contact: { x: 0, y: -1.05, s: 0.7, spin: 0.2, dim: 0.6 },
};

const PURPLE = new THREE.Color("#6A14F5");

function useStarGeometry() {
  return useMemo(() => {
    // Traced from the Eupho logo: an uneven five-point star, tilted, long arm up-right.
    // [angle in degrees, radius] going round: dip, tip, dip, tip...
    const polar: [number, number][] = [
      [0, 0.81], [28, 1.71], [55, 0.83], [82, 1.5], [117, 0.68],
      [176, 1.39], [207, 0.82], [234, 1.77], [270, 0.71], [307, 1.23],
    ];
    const pts: [number, number][] = polar.map(([deg, r]) => {
      const a = (deg * Math.PI) / 180;
      return [Math.cos(a) * r, Math.sin(a) * r];
    });
    const shape = new THREE.Shape();
    pts.forEach(([x, y], i) => (i === 0 ? shape.moveTo(x, y) : shape.lineTo(x, y)));
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.3,
      bevelSize: 0.2,
      bevelSegments: 1,
    });
    geo.center();
    return geo;
  }, []);
}

function useGlowTexture() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, "rgba(255,255,255,0.55)");
    grad.addColorStop(0.25, "rgba(255,255,255,0.18)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
}

function Star() {
  const group = useRef<THREE.Group>(null!);
  const gem = useRef<THREE.Mesh>(null!);
  const mat = useRef<THREE.MeshPhysicalMaterial>(null!);
  const glow = useRef<THREE.SpriteMaterial>(null!);
  const rings = useRef<THREE.Group>(null!);
  const sats = useRef<THREE.Group>(null!);
  const geo = useStarGeometry();
  const glowTex = useGlowTexture();
  const { viewport } = useThree();
  const target = useRef({ x: 0, y: 0, s: 1, spin: 0.25, dim: 1 });
  const accent = useMemo(() => new THREE.Color(), []);
  const tint = useMemo(() => new THREE.Color(), []);

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05);
    const keys = viewport.aspect < 0.85 ? MOBILE : DESKTOP;
    const w = scrollState.weights;

    let sum = 0, x = 0, y = 0, s = 0, spin = 0, dim = 0;
    for (const id in keys) {
      const wt = w[id] ?? 0;
      if (wt <= 0) continue;
      const k = keys[id];
      sum += wt; x += k.x * wt; y += k.y * wt; s += k.s * wt; spin += k.spin * wt; dim += k.dim * wt;
    }
    const t = target.current;
    if (sum > 0.001) {
      t.x = x / sum; t.y = y / sum; t.s = s / sum; t.spin = spin / sum; t.dim = dim / sum;
    }

    const hw = viewport.width / 2;
    const hh = viewport.height / 2;
    const g = group.current;
    const ease = 1 - Math.exp(-d * 3.2);
    const px = scrollState.pointer.x, py = scrollState.pointer.y;
    g.position.x += (t.x * hw + px * 0.25 - g.position.x) * ease;
    g.position.y += (t.y * hh + py * 0.18 - g.position.y) * ease;
    const sc = g.scale.x + (t.s - g.scale.x) * ease;
    g.scale.setScalar(sc);

    const still = scrollState.reducedMotion;
    const time = state.clock.elapsedTime;
    if (!still) gem.current.rotation.y += d * t.spin;
    gem.current.rotation.x = (still ? 0.25 : Math.sin(time * 0.35) * 0.22) + py * 0.35;
    gem.current.rotation.z = (still ? 0.1 : Math.cos(time * 0.27) * 0.12) - px * 0.2;
    if (!still) {
      rings.current.rotation.x = time * 0.21;
      rings.current.rotation.y = time * 0.17;
      sats.current.rotation.y = time * 0.3;
      sats.current.rotation.z = Math.sin(time * 0.2) * 0.25;
    }

    // Tint toward the active client's colour while the work carousel is on screen.
    const workW = w.work ?? 0;
    accent.set(scrollState.accent);
    tint.copy(PURPLE).lerp(accent, workW * 0.75);
    mat.current.color.lerp(tint, ease);
    mat.current.envMapIntensity += (1.5 * t.dim - mat.current.envMapIntensity) * ease;
    glow.current.color.lerp(tint, ease);
    glow.current.opacity += (0.5 * t.dim - glow.current.opacity) * ease;

    const sv = w.services ?? 0;
    const ss = sats.current.scale.x + (sv - sats.current.scale.x) * ease;
    sats.current.scale.setScalar(Math.max(0.0001, ss));
  });

  return (
    <group ref={group} position={[2, 0, 0]}>
      <sprite scale={[9, 9, 1]} position={[0, 0, -1.5]}>
        <spriteMaterial ref={glow} map={glowTex} color="#8B5CF6" transparent opacity={0.5} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      <mesh ref={gem} geometry={geo}>
        <meshPhysicalMaterial
          ref={mat}
          color="#6A14F5"
          emissive="#4A0FD0"
          emissiveIntensity={0.55}
          metalness={0.55}
          roughness={0.22}
          clearcoat={1}
          clearcoatRoughness={0.1}
          iridescence={0.9}
          iridescenceIOR={1.6}
          envMapIntensity={1.5}
          flatShading
        />
        <mesh geometry={geo} scale={[1.09, 1.09, 0.5]}>
          <meshStandardMaterial color="#F4F2F7" roughness={0.55} metalness={0.05} />
        </mesh>
      </mesh>
      <group ref={rings}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.35, 0.006, 8, 160]} />
          <meshBasicMaterial color="#C4B5FD" transparent opacity={0.45} />
        </mesh>
        <mesh rotation={[0.5, 0.9, 0]}>
          <torusGeometry args={[2.75, 0.004, 8, 160]} />
          <meshBasicMaterial color="#8B5CF6" transparent opacity={0.4} />
        </mesh>
      </group>
      <group ref={sats} scale={0.0001}>
        {Array.from({ length: 6 }, (_, i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 3.3, Math.sin(a * 2) * 0.5, Math.sin(a) * 3.3]} scale={0.16}>
              <octahedronGeometry args={[1, 0]} />
              <meshPhysicalMaterial color="#C4B5FD" metalness={0.9} roughness={0.2} flatShading />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

const DUST_VERT = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float tw = 0.55 + 0.45 * sin(uTime * 1.3 + aPhase);
    vAlpha = tw * smoothstep(26.0, 6.0, -mv.z);
    gl_PointSize = aSize * uPixelRatio * (34.0 / -mv.z);
  }
`;
const DUST_FRAG = /* glsl */ `
  varying float vAlpha;
  uniform vec3 uColor;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(uColor, a * a * vAlpha * 0.8);
  }
`;

function Dust({ count }: { count: number }) {
  const points = useRef<THREE.Points>(null!);
  const { geometry, uniforms } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const size = new Float32Array(count);
    const phase = new Float32Array(count);
    // Deterministic pseudo-random so the field is the same on every visit.
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < count; i++) {
      const r = 5 + rnd() * 13;
      const th = rnd() * Math.PI * 2;
      const ph = Math.acos(2 * rnd() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.cos(ph) * 1.4;
      pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th) - 4;
      size[i] = 0.5 + rnd() * 1.6;
      phase[i] = rnd() * 6.28;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    g.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
    return {
      geometry: g,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: 1 },
        uColor: { value: new THREE.Color("#B9A5FF") },
      },
    };
  }, [count]);

  const smooth = useRef(0);
  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05);
    uniforms.uPixelRatio.value = state.gl.getPixelRatio();
    smooth.current += (scrollState.progress - smooth.current) * (1 - Math.exp(-d * 4));
    const p = points.current;
    // Scrolling lifts the camera through the field.
    p.position.y = smooth.current * 9;
    p.rotation.y = smooth.current * 1.4 + (scrollState.reducedMotion ? 0 : state.clock.elapsedTime * 0.012);
    if (!scrollState.reducedMotion) uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <points ref={points} geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        vertexShader={DUST_VERT}
        fragmentShader={DUST_FRAG}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function Scene() {
  const small = typeof window !== "undefined" && window.innerWidth < 760;
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 8], fov: 40, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 6, 5]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-5, -2, 3]} intensity={30} color="#8B5CF6" />
      <Star />
      <Dust count={small ? 600 : 1600} />
      {/* A studio built from light panels: no HDR file to download. */}
      <Environment resolution={256} frames={1}>
        <color attach="background" args={["#07060b"]} />
        <Lightformer form="rect" intensity={5} color="#ffffff" position={[0, 5, -2]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={3} color="#C4B5FD" position={[-6, 1, 2]} scale={[2, 8, 1]} />
        <Lightformer form="rect" intensity={3.5} color="#8B5CF6" position={[6, -1, 2]} scale={[2, 8, 1]} />
        <Lightformer form="ring" intensity={2.5} color="#F3D9A4" position={[0, -5, 3]} scale={5} />
        <Lightformer form="circle" intensity={2} color="#ffffff" position={[0, 0, 8]} scale={3} />
      </Environment>
    </Canvas>
  );
}
