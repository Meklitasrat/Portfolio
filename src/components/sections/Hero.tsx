import { profile } from "@/content/profile";

// The Crater. Phase 3 puts the lava shader behind this (a <canvas>
// absolutely positioned under the text). For now: a CSS glow stand-in.
// The intro uses CSS (.hero-in in globals.css), not GSAP: it starts on first paint
// instead of waiting for JavaScript, which keeps the page feeling instant.
export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
    >
      {/* Placeholder glow where the lava lake will be */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-2/3"
        style={{
          background:
            "radial-gradient(ellipse at bottom, color-mix(in oklab, var(--accent) 33%, transparent) 0%, color-mix(in oklab, var(--glow) 8%, transparent) 35%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-4xl text-center">
        <p className="hero-in font-mono text-xs uppercase tracking-[0.4em] text-accent">
          {profile.location}
        </p>
        <h1 className="hero-in mt-6 [--delay:120ms] font-display text-5xl font-black leading-[0.95] text-fg sm:text-7xl md:text-8xl">
          {profile.name}
        </h1>
        <p className="hero-in mt-6 [--delay:320ms] font-display text-lg text-glow sm:text-2xl">{profile.title}</p>
        <p className="hero-in mx-auto mt-6 max-w-xl text-muted [--delay:440ms]">{profile.tagline}</p>

        <div className="hero-in mt-10 flex flex-wrap justify-center gap-4 [--delay:560ms]">
          <a
            href="#projects"
            className="rounded-full bg-accent px-6 py-3 font-mono text-sm uppercase tracking-widest text-on-accent transition-colors hover:bg-glow"
          >
            See my work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-line px-6 py-3 font-mono text-sm uppercase tracking-widest text-fg transition-colors hover:border-glow hover:text-glow"
          >
            Get in touch
          </a>
        </div>
      </div>

      {/* Scroll hint */}
      <a
        href="#about"
        aria-label="Scroll to About"
        className="hero-in absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 font-mono text-[10px] uppercase tracking-[0.4em] text-muted [--delay:900ms] hover:text-glow"
      >
        Descend
        <span className="relative h-10 w-px overflow-hidden bg-line">
          <span className="scroll-hint absolute inset-x-0 top-0 h-1/2 bg-accent" />
        </span>
      </a>
    </section>
  );
}
