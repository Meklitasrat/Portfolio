import { profile } from "@/content/profile";
import { LavaBackground } from "@/components/three/LavaBackground";
import { HeroHud } from "./HeroHud";

// The Crater: a live lava lake (WebGL, lazy-loaded) behind the hero text.
// data-fire-trail: the cursor leaves embers here (FireTrail).
// The intro uses CSS (.hero-in in globals.css), not GSAP: it starts on first paint
// instead of waiting for JavaScript, which keeps the page feeling instant.
export function Hero() {
  return (
    <section
      id="home"
      data-fire-trail
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
    >
      <LavaBackground />
      <HeroHud />

      <div className="relative z-10 max-w-4xl text-center">
        {/* Soft shadow of page color behind the text, so it stays readable over the lava */}
        <div
          aria-hidden
          className="absolute -inset-x-16 -inset-y-12 -z-10"
          style={{ background: "radial-gradient(closest-side, color-mix(in oklab, var(--page) 75%, transparent), transparent)" }}
        />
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
