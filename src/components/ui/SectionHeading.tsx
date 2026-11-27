import { getSection, sections } from "@/content/sections";

// "02 / About" in small mono, then the themed title big.
export function SectionHeading({ id }: { id: string }) {
  const section = getSection(id);
  const depth = String(sections.indexOf(section) + 1).padStart(2, "0");

  return (
    <header className="mb-12">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
        {depth} / {section.label}
      </p>
      <h2 className="mt-3 font-display text-4xl font-bold text-fg sm:text-6xl">
        {section.title}
      </h2>
    </header>
  );
}
