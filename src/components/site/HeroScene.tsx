import { Environment, Float, Lightformer, Sparkles } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Group, Mesh } from "three";

// Brand palette as hex: three.js materials cannot read CSS tokens.
const VOLTAGE = "#FF603E";
const LIME = "#B8D94B";
const CREAM = "#E9E4D9";

const pointer = { x: 0, y: 0 };

function rand(seed: number) {
  const x = Math.sin(seed * 127.1) * 43758.5453;
  return x - Math.floor(x);
}

function Sculpture({ still }: { still: boolean }) {
  const root = useRef<Group>(null);
  const knot = useRef<Mesh>(null);
  const ringA = useRef<Mesh>(null);
  const ringB = useRef<Mesh>(null);
  const ringC = useRef<Mesh>(null);
  const shards = useRef<Group>(null);
  const { size } = useThree();
  const portrait = size.width / size.height < 0.9;

  const shardData = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => {
        const a = rand(i + 1) * Math.PI * 2;
        const r = 2.1 + rand(i + 20) * 1.5;
        return {
          pos: [Math.cos(a) * r, (rand(i + 40) - 0.5) * 3.4, Math.sin(a) * r * 0.7] as [number, number, number],
          scale: 0.05 + rand(i + 60) * 0.13,
          speed: 0.3 + rand(i + 80) * 0.8,
          glow: i % 5 === 0,
        };
      }),
    [],
  );

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const g = root.current;
    if (!g) return;
    const scroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.2);
    const baseX = portrait ? 0 : 1.75;
    const baseY = portrait ? 0.95 : 0.1;
    const baseS = portrait ? 0.74 : 1.02;
    const k = 1 - Math.exp(-delta * 3.2);
    g.rotation.y += (pointer.x * 0.55 + scroll * 1.4 - g.rotation.y) * k;
    g.rotation.x += (-pointer.y * 0.35 + scroll * 0.5 - g.rotation.x) * k;
    g.position.x += (baseX + pointer.x * 0.18 - g.position.x) * k;
    g.position.y += (baseY + scroll * 1.1 + pointer.y * 0.12 - g.position.y) * k;
    const s = baseS * (1 - scroll * 0.18);
    g.scale.setScalar(g.scale.x + (s - g.scale.x) * k);
    if (still) return;
    if (knot.current) {
      knot.current.rotation.x = t * 0.16;
      knot.current.rotation.y = t * 0.22;
    }
    if (ringA.current) ringA.current.rotation.set(1.2 + Math.sin(t * 0.3) * 0.2, t * 0.35, 0);
    if (ringB.current) ringB.current.rotation.set(0.5, -t * 0.25, 0.9 + Math.cos(t * 0.2) * 0.2);
    if (ringC.current) ringC.current.rotation.set(-0.8 + t * 0.1, 0.4, t * 0.18);
    if (shards.current) {
      shards.current.rotation.y = t * 0.06;
      shards.current.children.forEach((c, i) => {
        const d = shardData[i];
        if (!d) return;
        c.rotation.x = t * d.speed;
        c.rotation.z = t * d.speed * 0.7;
        c.position.y = d.pos[1] + Math.sin(t * d.speed + i) * 0.18;
      });
    }
  });

  return (
    <group ref={root} position={[portrait ? 0 : 1.75, portrait ? 0.95 : 0.1, 0]} scale={portrait ? 0.74 : 1.02}>
      <Float speed={still ? 0 : 1.4} rotationIntensity={0.25} floatIntensity={0.6}>
        <mesh ref={knot}>
          <torusKnotGeometry args={[1, 0.34, 260, 40, 2, 3]} />
          <meshStandardMaterial color={CREAM} metalness={1} roughness={0.1} envMapIntensity={1.5} />
        </mesh>
        <mesh scale={0.34}>
          <icosahedronGeometry args={[1, 3]} />
          <meshBasicMaterial color={VOLTAGE} toneMapped={false} />
        </mesh>
        <pointLight color={VOLTAGE} intensity={18} distance={6} />
      </Float>

      <mesh ref={ringA}>
        <torusGeometry args={[1.95, 0.014, 12, 160]} />
        <meshBasicMaterial color={VOLTAGE} toneMapped={false} />
      </mesh>
      <mesh ref={ringB}>
        <torusGeometry args={[2.3, 0.008, 12, 160]} />
        <meshBasicMaterial color={LIME} toneMapped={false} />
      </mesh>
      <mesh ref={ringC}>
        <torusGeometry args={[2.65, 0.045, 16, 160]} />
        <meshStandardMaterial color="#8d8d96" metalness={1} roughness={0.22} envMapIntensity={1.2} />
      </mesh>

      <group ref={shards}>
        {shardData.map((d, i) => (
          <mesh key={i} position={d.pos} scale={d.scale}>
            <octahedronGeometry args={[1, 0]} />
            {d.glow ? (
              <meshBasicMaterial color={i % 2 ? LIME : VOLTAGE} toneMapped={false} />
            ) : (
              <meshStandardMaterial color={CREAM} metalness={1} roughness={0.18} flatShading />
            )}
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    const el = wrap.current;
    const io = new IntersectionObserver(([e]) => setVisible(e?.isIntersecting ?? true), { threshold: 0.01 });
    if (el) io.observe(el);
    return () => {
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
    };
  }, []);

  return (
    <div
      ref={wrap}
      data-scene-ready={ready ? "true" : undefined}
      className={`absolute inset-0 transition-opacity duration-[1600ms] ${ready ? "opacity-100" : "opacity-0"}`}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7], fov: 38, near: 0.5, far: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={visible ? "always" : "never"}
        onCreated={() => setReady(true)}
      >
        <Environment resolution={256} frames={1}>
          <color attach="background" args={["#050507"]} />
          <Lightformer form="rect" intensity={7} color={VOLTAGE} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
          <Lightformer form="rect" intensity={5} color={LIME} position={[6, -2, 1]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
          <Lightformer form="rect" intensity={4} color={CREAM} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[10, 4, 1]} />
          <Lightformer form="ring" intensity={6} color={CREAM} position={[0, 0, 7]} scale={3} />
          <Lightformer form="rect" intensity={2.5} color={VOLTAGE} position={[0, -6, -3]} rotation-x={-Math.PI / 2} scale={[10, 2, 1]} />
        </Environment>
        <directionalLight color={CREAM} intensity={1.4} position={[2, 5, 4]} />
        <pointLight color={LIME} intensity={40} distance={12} position={[4, -3, 2]} />
        <Sculpture still={still} />
        <Sparkles count={70} scale={[12, 8, 6]} size={2.2} speed={still ? 0 : 0.35} opacity={0.75} color={CREAM} />
        <Sparkles count={24} scale={[10, 7, 5]} size={4} speed={still ? 0 : 0.25} opacity={0.9} color={VOLTAGE} />
      </Canvas>
    </div>
  );
}
