"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { emberFragment, emberVertex } from "./shaders/lava";
import { LAVA_COLORS } from "./palette";

const COUNT = 90;

// Deterministic pseudo-random numbers (same embers every load, and React-pure).
function seededRandom(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Sparks rising from the lake. All motion happens in the vertex shader,
// so the CPU does nothing per frame except advance the time.
export function Embers() {
  const material = useRef<THREE.ShaderMaterial>(null);

  const { positions, seeds } = useMemo(() => {
    const random = seededRandom(42);
    const seeds = new Float32Array(COUNT * 4);
    for (let i = 0; i < seeds.length; i++) seeds[i] = random();
    return { positions: new Float32Array(COUNT * 3), seeds };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 12 },
      uPixelRatio: { value: 1 },
      uMagma: { value: new THREE.Vector3(...LAVA_COLORS.magma) },
      uMolten: { value: new THREE.Vector3(...LAVA_COLORS.molten) },
    }),
    [],
  );

  useFrame((state, delta) => {
    const u = material.current?.uniforms;
    if (!u) return;
    u.uTime.value += Math.min(delta, 0.1);
    u.uPixelRatio.value = state.viewport.dpr;
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 4]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        vertexShader={emberVertex}
        fragmentShader={emberFragment}
        uniforms={uniforms}
        transparent
        premultipliedAlpha
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        depthTest={false}
      />
    </points>
  );
}
