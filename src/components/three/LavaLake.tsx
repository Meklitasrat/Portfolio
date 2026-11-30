"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { lavaFragment, lavaVertex } from "./shaders/lava";
import { LAVA_COLORS, type LavaPalette } from "./palette";

type Props = {
  palette: LavaPalette;
  /** Pointer position over the hero, 0..1 with origin bottom-left. Updated outside React. */
  pointer: React.RefObject<THREE.Vector2>;
};

// A full-screen plane running the lava shader.
export function LavaLake({ palette, pointer }: Props) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const invalidate = useThree((s) => s.invalidate);

  // Created once; values are updated through the material ref below.
  const uniforms = useMemo(
    () => ({
      uTime: { value: 12 }, // start mid-flow so the first (or only) frame looks alive
      uResolution: { value: new THREE.Vector2(1, 1) },
      uMouse: { value: new THREE.Vector2(0.5, 0.15) },
      uCrust: { value: new THREE.Vector3() },
      uMagma: { value: new THREE.Vector3(...LAVA_COLORS.magma) },
      uMolten: { value: new THREE.Vector3(...LAVA_COLORS.molten) },
      uCrustAlpha: { value: 0.92 },
    }),
    [],
  );

  // Theme change: request a redraw so the new crust shows even when the scene
  // is showing a single still frame (reduced motion). The frame applies it below.
  useEffect(() => invalidate(), [palette, invalidate]);

  useFrame((state, delta) => {
    const u = material.current?.uniforms;
    if (!u) return;
    u.uTime.value += Math.min(delta, 0.1); // clamp so a long pause doesn't jump the flow
    u.uCrust.value.set(...palette.crust);
    u.uCrustAlpha.value = palette.crustAlpha;
    u.uResolution.value.set(state.size.width, state.size.height);
    if (pointer.current) u.uMouse.value.lerp(pointer.current, 0.06); // ease toward the cursor
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        vertexShader={lavaVertex}
        fragmentShader={lavaFragment}
        uniforms={uniforms}
        transparent
        premultipliedAlpha
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}
