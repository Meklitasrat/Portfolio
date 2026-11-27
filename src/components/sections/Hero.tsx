import { profile } from "@/content/profile";

// The Crater. Phase 3 puts the lava shader behind this (a <canvas>
// absolutely positioned under the text). For now: a CSS glow stand-in.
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
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-accent">
          {profile.location}
        </p>
        <h1 className="mt-6 font-display text-5xl font-black leading-[0.95] text-fg sm:text-7xl md:text-8xl">
          {profile.name}
        </h1>
        <p className="mt-6 font-display text-lg text-glow sm:text-2xl">{profile.title}</p>
        <p className="mx-auto mt-6 max-w-xl text-muted">{profile.tagline}</p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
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
    </section>
  );
}
