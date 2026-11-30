"use client";

import { useEffect, useState } from "react";
import type { Section } from "@/content/types";

// Highlights the link of the section you're currently in.
// A section counts as "current" when it crosses the middle band of the screen.
export function NavLinks({ items }: { items: Section[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    // "home" is watched too, so scrolling back to the top clears the highlight
    for (const id of ["home", ...items.map((i) => i.id)]) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [items]);

  return (
    <ul className="hidden gap-6 md:flex">
      {items.map((s) => {
        const isActive = active === s.id;
        return (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={isActive ? "true" : undefined}
              className={`relative font-mono text-xs uppercase tracking-widest transition-colors hover:text-glow ${
                isActive ? "text-glow" : "text-muted"
              }`}
            >
              {/* data-scramble-hover: decodes when the link is hovered (ScrollAnimations) */}
              <span data-scramble-hover>{s.label}</span>
              <span
                aria-hidden
                className={`absolute -bottom-2 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent transition-opacity ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
