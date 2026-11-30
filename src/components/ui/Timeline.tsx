// A vertical line with a dot per entry.
// Desktop: dates in a left column, line in the middle, content on the right.
// Mobile: line on the left, date above each entry.
// On scroll (ScrollAnimations): the line fills with magma and each dot ignites.

export function Timeline({ children }: { children: React.ReactNode }) {
  return <ol>{children}</ol>;
}

export function TimelineItem({
  period,
  current = false,
  children,
}: {
  period: string;
  current?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li data-timeline-item className="group md:grid md:grid-cols-[11rem_1fr] md:gap-8">
      <p
        data-reveal
        data-scramble
        className="hidden pt-1 text-right font-mono text-xs uppercase tracking-widest text-accent md:block"
      >
        {period}
      </p>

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
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-accent md:hidden">
            {period}
          </p>
          {children}
        </div>
      </div>
    </li>
  );
}
