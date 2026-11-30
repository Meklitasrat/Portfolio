import { station } from "@/content/station";
import { LiveClock } from "@/components/ui/LiveClock";

/*
  "Volcano monitoring station" readouts in the hero's four corners. Desktop only.
  Purely decorative (aria-hidden); the real content is the hero text.
  data-scramble: each line decodes through code characters as it appears (ScrollAnimations).
*/

// A jagged seismograph line, generated once at build time (deterministic).
function seismicPath(width: number, height: number) {
  let seed = 7;
  const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const mid = height / 2;
  let d = `M0 ${mid}`;
  for (let x = 3; x < width; x += 3) {
    const spike = random() < 0.1 ? (random() - 0.5) * height * 0.95 : (random() - 0.5) * height * 0.25;
    d += ` L${x} ${(mid + spike).toFixed(1)}`;
  }
  return `${d} L${width} ${mid}`; // end at the middle so two copies join seamlessly
}
const TRACE = seismicPath(200, 36);

function Corner({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <div className={`hero-in absolute [--delay:1000ms] ${className}`}>
      {children}
    </div>
  );
}

function Bracket({ className }: { className: string }) {
  return <span className={`absolute size-3 border-accent/70 ${className}`} />;
}

export function HeroHud() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-8 top-24 bottom-8 z-10 hidden font-mono text-[10px] uppercase tracking-[0.25em] text-muted lg:block"
    >
      {/* Corner brackets framing the "screen" */}
      <Bracket className="top-0 left-0 border-t border-l" />
      <Bracket className="top-0 right-0 border-t border-r" />
      <Bracket className="bottom-0 left-0 border-b border-l" />
      <Bracket className="right-0 bottom-0 border-r border-b" />

      <Corner className="top-5 left-6 space-y-1.5">
        <p className="flex items-center gap-2 text-accent">
          <span className="size-1.5 rounded-full bg-accent motion-safe:animate-pulse" />
          <span data-scramble>Live · {station.id}</span>
        </p>
        <p data-scramble className="text-fg">
          {station.volcano} · {station.region}
        </p>
        <p data-scramble>{station.coordinates}</p>
      </Corner>

      <Corner className="top-5 right-6 space-y-1.5 text-right">
        <p data-scramble>Local time · {station.city}</p>
        <p className="text-base tracking-[0.15em] text-fg">
          <LiveClock timeZone={station.timeZone} /> <span className="text-accent">{station.timeZoneLabel}</span>
        </p>
      </Corner>

      <Corner className="bottom-5 left-6 w-44 space-y-1.5">
        <p className="flex justify-between">
          <span data-scramble>Lava lake</span>
          <span className="text-glow">{station.lavaTemp}</span>
        </p>
        <p className="flex justify-between">
          <span data-scramble>Elevation</span>
          <span className="text-fg">{station.elevation}</span>
        </p>
        {/* heat gauge */}
        <div className="h-0.5 w-full overflow-hidden bg-line">
          <div className="heat-gauge h-full w-full origin-left bg-linear-to-r from-accent to-glow" />
        </div>
      </Corner>

      <Corner className="right-6 bottom-5 w-44 space-y-1.5 text-right">
        <p data-scramble>Seismic activity</p>
        {/* Two copies of the trace side by side, sliding left forever */}
        <div className="h-9 overflow-hidden">
          <svg viewBox="0 0 400 36" className="seismo-track h-9 w-[352px]" preserveAspectRatio="none">
            <path d={TRACE} fill="none" stroke="var(--accent)" strokeWidth="1.2" />
            <path d={TRACE} transform="translate(200 0)" fill="none" stroke="var(--accent)" strokeWidth="1.2" />
          </svg>
        </div>
        <p>
          Status · <span className="text-accent">{station.status}</span>
        </p>
      </Corner>
    </div>
  );
}
