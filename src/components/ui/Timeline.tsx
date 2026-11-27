// A vertical line with a dot per entry.
// Desktop: dates in a left column, line in the middle, content on the right.
// Mobile: line on the left, date above each entry.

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
    <li className="group md:grid md:grid-cols-[11rem_1fr] md:gap-8">
      <p className="hidden pt-1 text-right font-mono text-xs uppercase tracking-widest text-accent md:block">
        {period}
      </p>

      {/* The line: runs from this dot down to the next one; hidden after the last entry */}
      <div className="relative pb-14 pl-10 before:absolute before:top-3 before:bottom-0 before:left-[7px] before:w-px before:bg-line group-last:pb-0 group-last:before:hidden">
        <span
          aria-hidden
          className={`absolute top-1 left-0 size-[15px] rounded-full border-2 border-accent ${
            current ? "bg-accent shadow-[0_0_14px_var(--accent)]" : "bg-page"
          }`}
        />
        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-accent md:hidden">
          {period}
        </p>
        {children}
      </div>
    </li>
  );
}
