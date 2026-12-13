"use client";

/**
 * Interactive security-topology shield.
 *
 * Deliberately cheap: three low-poly wireframe shells plus one points cloud,
 * all sharing basic materials. No lights, no shadows, no post-processing —
 * it renders in a couple of draw calls and stays smooth on integrated GPUs.
 */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const CRIMSON = "#DC2626";
const MAROON = "#991B1B";
const AMBER = "#D97706";

/* --------------------------------------------------------------- helpers */

/** Deterministic pseudo-random so server and client agree and runs look alike. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Evenly distributed points on a sphere (Fibonacci lattice). */
function fibonacciSphere(count: number, radius: number) {
  const points: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    points.push(
      new THREE.Vector3(
        Math.cos(theta) * r * radius,
        y * radius,
        Math.sin(theta) * r * radius,
      ),
    );
  }
  return points;
}

/* ------------------------------------------------------------- Topology */

function Topology() {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.Points>(null);
  const target = useRef({ x: 0, y: 0 });
  const pointer = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  /* The canvas is pointer-events:none so it never swallows a click on the
     hero copy, which also means R3F's own pointer state stays at zero. Track
     the cursor on the window instead and normalise it to -1..1. */
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  /* Node cloud + the links between nearby nodes, computed once. */
  const { nodeGeometry, links } = useMemo(() => {
    const radius = 2.08;
    const points = fibonacciSphere(46, radius);

    const positions = new Float32Array(points.length * 3);
    points.forEach((p, i) => {
      positions[i * 3] = p.x;
      positions[i * 3 + 1] = p.y;
      positions[i * 3 + 2] = p.z;
    });

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const rand = seeded(7919);
    const edges: Array<[THREE.Vector3, THREE.Vector3]> = [];
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const d = points[i].distanceTo(points[j]);
        if (d < radius * 0.52 && rand() > 0.42) {
          edges.push([points[i], points[j]]);
        }
      }
    }

    return { nodeGeometry: geometry, links: edges.slice(0, 54) };
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;

    /* Translate the normalised cursor position into a gentle tilt. */
    target.current.x = pointer.current.y * 0.26;
    target.current.y = pointer.current.x * 0.42;

    const ease = 1 - Math.pow(0.0015, delta);
    g.rotation.x += (target.current.x - g.rotation.x) * ease;
    g.rotation.y += (target.current.y - g.rotation.y) * ease;

    /* Constant slow drift keeps the mesh alive when the cursor is still. */
    g.rotation.z = Math.sin(state.clock.elapsedTime * 0.14) * 0.05;

    if (inner.current) {
      inner.current.rotation.y -= delta * 0.22;
      inner.current.rotation.x += delta * 0.09;
    }
    if (nodesRef.current) {
      nodesRef.current.rotation.y += delta * 0.045;
    }
  });

  /* Scale down on narrow viewports so the mesh never crowds the copy. */
  const scale = Math.min(1, Math.max(0.62, viewport.width / 9));

  return (
    <group ref={group} scale={scale}>
      {/* Outer shell — the "perimeter" */}
      <mesh>
        <icosahedronGeometry args={[2.55, 1]} />
        <meshBasicMaterial
          color={MAROON}
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Mid shell — slightly brighter, counter-rotating */}
      <mesh ref={inner}>
        <icosahedronGeometry args={[1.72, 2]} />
        <meshBasicMaterial
          color={CRIMSON}
          wireframe
          transparent
          opacity={0.17}
        />
      </mesh>

      {/* Core — solid matte, reads as the protected asset */}
      <mesh>
        <icosahedronGeometry args={[0.52, 1]} />
        <meshBasicMaterial color={AMBER} transparent opacity={0.62} />
      </mesh>

      {/* Topology nodes */}
      <points ref={nodesRef} geometry={nodeGeometry}>
        <pointsMaterial
          color={AMBER}
          size={0.055}
          sizeAttenuation
          transparent
          opacity={0.85}
        />
      </points>

      {/* Links between nearby nodes */}
      {links.map(([a, b], i) => (
        <Line
          key={i}
          points={[a, b]}
          color={i % 7 === 0 ? AMBER : CRIMSON}
          lineWidth={1}
          transparent
          opacity={i % 7 === 0 ? 0.42 : 0.2}
        />
      ))}
    </group>
  );
}

/* --------------------------------------------------------------- Canvas */

export default function ShieldScene({
  lowPower = false,
}: {
  lowPower?: boolean;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7.2], fov: 42 }}
      dpr={lowPower ? [1, 1.25] : [1, 1.75]}
      gl={{
        antialias: !lowPower,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ pointerEvents: "none" }}
    >
      <Topology />
    </Canvas>
  );
}
