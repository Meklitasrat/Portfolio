"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// three.js + the shaders load as a separate chunk, only in the browser,
// after the page has rendered. The hero text never waits for it.
const LavaScene = dynamic(() => import("./LavaScene"), { ssr: false });

export function LavaBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const [ready, setReady] = useState(false);

  // Pause the lava whenever the hero is scrolled off screen
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0">
      {/* CSS glow: shows instantly, and stays as the fallback without WebGL */}
      <div
        className="absolute inset-x-0 bottom-0 h-2/3"
        style={{
          background:
            "radial-gradient(ellipse at bottom, color-mix(in oklab, var(--accent) 33%, transparent) 0%, color-mix(in oklab, var(--glow) 8%, transparent) 35%, transparent 70%)",
        }}
      />
      {/* The lava fades in over the glow once WebGL is ready */}
      <div
        className={`absolute inset-0 transition-opacity duration-[1500ms] ${ready ? "opacity-100" : "opacity-0"}`}
      >
        <LavaScene active={active} onReady={() => setReady(true)} />
      </div>
    </div>
  );
}
