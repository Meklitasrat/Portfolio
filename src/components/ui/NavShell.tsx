"use client";

import { useEffect, useState } from "react";

// The <nav> element itself. On small screens it slides away while you scroll
// down (more room for content) and comes back as soon as you scroll up.
export function NavShell({ children }: { children: React.ReactNode }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      if (Math.abs(delta) < 6) return; // ignore tiny jitters
      setHidden(delta > 0 && y > 120); // never hide near the top
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-page/70 backdrop-blur-md transition-transform duration-300 ${
        hidden ? "max-md:-translate-y-full" : ""
      }`}
    >
      {children}
    </nav>
  );
}
