import { education } from "@/content/education";
import { Section } from "@/components/ui/Section";
import { Timeline, TimelineItem } from "@/components/ui/Timeline";
import { ExternalLinks } from "@/components/ui/ExternalLinks";

// Bedrock: the foundation everything else sits on.
export function Education() {
  return (
    <Section id="education">
      <Timeline>
        {education.map((item) => (
          <TimelineItem key={item.school} period={item.period} logos={item.logo && [item.logo]}>
            <h3 className="font-display text-xl font-bold text-fg sm:text-2xl">{item.school}</h3>
            <p className="mt-1 text-glow">
              {item.program} · <span className="text-muted">{item.location}</span>
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-accent">
              {item.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            {item.links && <ExternalLinks links={item.links} className="mt-6" />}
          </TimelineItem>
        ))}
      </Timeline>
    </Section>
  );
}
