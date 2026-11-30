import { SectionHeading } from "./SectionHeading";

// Shared wrapper so every section has the same width, spacing and anchor.
// fireTrail: the cursor leaves embers over this section (see FireTrail).
export function Section({
  id,
  fireTrail = false,
  children,
}: {
  id: string;
  fireTrail?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} data-fire-trail={fireTrail || undefined} className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 sm:py-32">
      <SectionHeading id={id} />
      {children}
    </section>
  );
}
