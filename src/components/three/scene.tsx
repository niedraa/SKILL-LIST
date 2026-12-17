"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

export type SceneVariant = "hero" | "crystal";

function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/** Deterministic PRNG so renders stay pure and stable. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Spiral galaxy of particles colored along a gradient. */
function Galaxy({ count = 5000, colors }: { count?: number; colors: string[] }) {
  const ref = useRef<THREE.Points>(null);
  const { positions, cols } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    const palette = colors.map((c) => new THREE.Color(c));
    const random = mulberry32(42);
    const branches = 4;
    for (let i = 0; i < count; i++) {
      const r = Math.pow(random(), 1.6) * 7 + 1.6;
      const branch = ((i % branches) / branches) * Math.PI * 2;
      const spin = r * 0.55;
      const rnd = (s: number) => Math.pow(random(), 3) * (random() < 0.5 ? 1 : -1) * s * (r * 0.18);
      positions[i * 3] = Math.cos(branch + spin) * r + rnd(1);
      positions[i * 3 + 1] = rnd(0.5);
      positions[i * 3 + 2] = Math.sin(branch + spin) * r + rnd(1);
      const t = Math.min(1, (r - 1.6) / 7);
      const idx = t * (palette.length - 1);
      const c = palette[Math.floor(idx)].clone().lerp(palette[Math.ceil(idx)], idx % 1);
      cols.set([c.r, c.g, c.b], i * 3);
    }
    return { positions, cols };
  }, [count, colors]);

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.04;
  });

  return (
    <points ref={ref} rotation={[0.42, 0, 0.12]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[cols, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} sizeAttenuation vertexColors transparent opacity={0.9} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function Core({ colors, scale = 1 }: { colors: string[]; scale?: number }) {
  const wire = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (wire.current) {
      wire.current.rotation.x = t * 0.15;
      wire.current.rotation.y = t * 0.2;
    }
  });
  return (
    <Float speed={1.6} rotationIntensity={0.6} floatIntensity={0.8}>
      <group scale={scale}>
        <mesh>
          <icosahedronGeometry args={[1.25, 24]} />
          <MeshDistortMaterial
            color={colors[0]}
            distort={0.32}
            speed={1.8}
            roughness={0.08}
            metalness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.1}
            iridescence={1}
            iridescenceIOR={1.4}
            iridescenceThicknessRange={[100, 900]}
            envMapIntensity={1.4}
          />
        </mesh>
        <mesh ref={wire} scale={1.75}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color={colors[1]} wireframe transparent opacity={0.22} />
        </mesh>
      </group>
    </Float>
  );
}

/** Small orbiting shards representing categories. */
function Shards({ colors }: { colors: string[] }) {
  const group = useRef<THREE.Group>(null);
  const shards = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const a = (i / 18) * Math.PI * 2;
        const r = 2.6 + (i % 3) * 0.55;
        return {
          pos: [Math.cos(a) * r, Math.sin(i * 1.7) * 0.7, Math.sin(a) * r] as [number, number, number],
          color: colors[i % colors.length],
          s: 0.09 + ((i * 7) % 5) * 0.025,
        };
      }),
    [colors],
  );
  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y -= dt * 0.12;
  });
  return (
    <group ref={group} rotation={[0.35, 0, -0.08]}>
      {shards.map((s, i) => (
        <Float key={i} speed={2 + (i % 4)} floatIntensity={0.6} rotationIntensity={2}>
          <mesh position={s.pos} scale={s.s}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color={s.color} emissive={s.color} emissiveIntensity={0.6} roughness={0.25} metalness={0.4} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function Rig({ strength = 0.6 }: { strength?: number }) {
  const { camera, pointer } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, dt) => {
    target.set(pointer.x * strength, pointer.y * strength * 0.6 + 0.4, camera.position.z);
    camera.position.lerp(target, Math.min(1, dt * 2));
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Scene({ variant = "hero", colors }: { variant?: SceneVariant; colors?: string[] }) {
  const reduced = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const palette = useMemo(() => colors ?? ["#a78bfa", "#f472b6", "#22d3ee", "#60a5fa"], [colors]);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const hero = variant === "hero";
  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden>
      <Canvas
        dpr={[1, 1.75]}
        frameloop={reduced || !visible ? "demand" : "always"}
        camera={{ position: [0, 0.4, hero ? 7.5 : 4.6], fov: hero ? 45 : 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[4, 6, 4]} intensity={1.2} />
        <pointLight position={[-4, -2, -3]} intensity={30} color={palette[2 % palette.length]} />
        <Core colors={palette} scale={hero ? 1 : 1.05} />
        {hero && <Shards colors={palette} />}
        <Galaxy colors={palette} count={hero ? 6000 : 2200} />
        <Environment resolution={128}>
          <Lightformer intensity={2} position={[0, 4, -6]} scale={[10, 3, 1]} color={palette[0]} />
          <Lightformer intensity={1.5} position={[-6, 0, 2]} scale={[3, 8, 1]} color={palette[1 % palette.length]} />
          <Lightformer intensity={1.5} position={[6, -1, 2]} scale={[3, 8, 1]} color={palette[2 % palette.length]} />
          <Lightformer intensity={0.8} position={[0, -5, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} color="#ffffff" />
        </Environment>
        {!reduced && <Rig strength={hero ? 0.8 : 0.5} />}
      </Canvas>
    </div>
  );
}
