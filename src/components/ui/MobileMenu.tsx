"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Section } from "@/content/types";
import { getLenis } from "@/lib/lenis";

// Menu button + full-screen menu for phones and small tablets (hidden from md up).
// The menu is portaled to <body>: the nav's backdrop blur would otherwise trap
// a fixed-position child inside the nav's own box.
export function MobileMenu({ items }: { items: Section[] }) {
  const [open, setOpen] = useState(false);
  const firstLink = useRef<HTMLAnchorElement>(null);

  // While open: freeze the page behind, close on Escape, focus the first link
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.style.overflow = "hidden";
    getLenis()?.stop();
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = "";
      getLenis()?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="relative grid size-9 place-items-center rounded-full border border-line text-fg lg:hidden"
      >
        {/* Two bars that turn into an X */}
        <span
          className={`absolute h-px w-4 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-0.75"}`}
        />
        <span
          className={`absolute h-px w-4 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-0.75"}`}
        />
      </button>

      {open &&
        createPortal(
          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            // z-45: above the page and fire trail (z-40), below the nav (z-50) so the X stays visible
            className="fixed inset-0 z-45 flex flex-col justify-center bg-page/95 px-8 backdrop-blur-xl lg:hidden"
          >
            {/* glow at the bottom, like the crater */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
              style={{
                background:
                  "radial-gradient(ellipse at bottom, color-mix(in oklab, var(--accent) 25%, transparent), transparent 70%)",
              }}
            />
            <ul className="relative space-y-6">
              {items.map((s, i) => (
                <li key={s.id} className="menu-item-in" style={{ animationDelay: `${i * 50}ms` }}>
                  <a
                    ref={i === 0 ? firstLink : undefined}
                    href={`#${s.id}`}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4"
                  >
                    <span className="font-mono text-xs text-accent">{String(i + 2).padStart(2, "0")}</span>
                    <span className="font-display text-3xl font-bold text-fg transition-colors group-hover:text-glow">
                      {s.label}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted">{s.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>,
          document.body,
        )}
    </>
  );
}
