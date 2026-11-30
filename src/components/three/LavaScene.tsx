"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "@/lib/useTheme";
import { LavaLake } from "./LavaLake";
import { Embers } from "./Embers";
import { LAVA_PALETTES } from "./palette";

type Props = {
  /** false when the hero is off screen: rendering stops completely */
  active: boolean;
  onReady: () => void;
};

// The 3D canvas behind the hero. Loaded lazily by LavaBackground (never on the server).
export default function LavaScene({ active, onReady }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const pointer = useRef(new THREE.Vector2(0.5, 0.15));
  const palette = LAVA_PALETTES[useTheme() ?? "dark"];
  const [reducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  // Render below full resolution: the lava is soft anyway and this is the
  // biggest performance win. PerformanceMonitor lowers it further if FPS drops.
  const maxDpr = Math.min(window.devicePixelRatio, 2) * 0.75;
  const [dpr, setDpr] = useState(maxDpr);

  // Track the pointer relative to the hero (0..1, origin bottom-left) without re-rendering
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const rect = container.current?.getBoundingClientRect();
      if (!rect) return;
      pointer.current.set(
        (e.clientX - rect.left) / rect.width,
        1 - (e.clientY - rect.top) / rect.height,
      );
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div ref={container} className="absolute inset-0">
      <Canvas
        // reduced motion: draw one still frame; off screen: draw nothing
        frameloop={reducedMotion ? "demand" : active ? "always" : "never"}
        dpr={dpr}
        gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
        flat
        linear
        onCreated={onReady}
        fallback={null} // no WebGL: the CSS glow underneath stays
      >
        <PerformanceMonitor
          onDecline={() => setDpr((d) => Math.max(0.5, d - 0.25))}
          onIncline={() => setDpr((d) => Math.min(maxDpr, d + 0.25))}
        />
        <LavaLake palette={palette} pointer={pointer} />
        {!reducedMotion && <Embers />}
      </Canvas>
    </div>
  );
}
