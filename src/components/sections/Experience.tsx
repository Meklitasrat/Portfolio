import { experience } from "@/content/experience";
import { Section } from "@/components/ui/Section";
import { Timeline, TimelineItem } from "@/components/ui/Timeline";
import { ExternalLinks } from "@/components/ui/ExternalLinks";

// Strata. Newest on top, older roles deeper down.
// Phase 2 adds the scroll-driven descent through these layers.
export function Experience() {
  return (
    <Section id="experience">
      <Timeline>
        {experience.map((job) => (
          <TimelineItem
            key={`${job.company}-${job.role}`}
            period={job.period}
            logos={job.logo && [job.logo]}
            current={job.period.includes("Present")}
          >
            <h3 className="font-display text-xl font-bold text-fg sm:text-2xl">{job.company}</h3>
            <p className="mt-1 text-glow">
              {job.role} · <span className="text-muted">{job.location}</span>
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-accent">
              {job.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            {job.links && <ExternalLinks links={job.links} className="mt-6" />}
          </TimelineItem>
        ))}
      </Timeline>
    </Section>
  );
}
