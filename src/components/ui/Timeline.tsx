import type { Logo } from "@/content/types";
import { LogoMark } from "./LogoMark";

// A vertical line with a dot per entry.
// Desktop: dates and logos in a left column, line in the middle, content on the right.
// Mobile: line on the left, date and logos above each entry.
// On scroll (ScrollAnimations): the line fills with magma and each dot ignites.

export function Timeline({ children }: { children: React.ReactNode }) {
  return <ol>{children}</ol>;
}

export function TimelineItem({
  period,
  logos,
  current = false,
  children,
}: {
  period: string;
  logos?: Logo[];
  current?: boolean;
  children: React.ReactNode;
}) {
  const marks = logos && logos.length > 0 && (
    <div className="flex shrink-0 -space-x-2">
      {logos.map((logo) => (
        <LogoMark key={logo.src} logo={logo} />
      ))}
    </div>
  );

  return (
    <li data-timeline-item className="group md:grid md:grid-cols-[15rem_1fr] md:gap-8">
      <div data-reveal className="hidden items-start justify-end gap-3 md:flex">
        <p data-scramble className="pt-1 text-right font-mono text-xs uppercase tracking-widest text-accent">
          {period}
        </p>
        {marks}
      </div>

      <div className="relative pb-14 pl-10 group-last:pb-0">
        {/* The line runs from this dot down to the next one; none after the last entry */}
        <span aria-hidden className="absolute top-3 bottom-0 left-[7px] w-px bg-line group-last:hidden" />
        {/* Magma fill on top of the line, scaled from 0 to full height as you scroll */}
        <span
          aria-hidden
          data-timeline-fill
          className="absolute top-3 bottom-0 left-[7px] w-px origin-top bg-accent shadow-[0_0_8px_var(--accent)] group-last:hidden"
        />
        <span
          aria-hidden
          data-timeline-dot
          className={`absolute top-1 left-0 size-[15px] rounded-full border-2 border-accent ${
            current ? "bg-accent" : "bg-page"
          }`}
        />
        <div data-reveal>
          <div className="mb-3 flex items-center gap-3 md:hidden">
            {marks}
            <p className="font-mono text-xs uppercase tracking-widest text-accent">{period}</p>
          </div>
          {children}
        </div>
      </div>
    </li>
  );
}
