import { community } from "@/content/community";
import { Section } from "@/components/ui/Section";
import { Timeline, TimelineItem } from "@/components/ui/Timeline";
import { ExternalLinks } from "@/components/ui/ExternalLinks";
// Ignition: the things you lit up. Uses the rare sulfur accent for stats.
export function Community() {
  return (
    <Section id="community">
      <Timeline>
        {community.map((item) => (
          <TimelineItem
            key={item.name}
            period={item.period}
            logos={item.logos}
            current={item.period.includes("Present")}
          >
            <h3 className="font-display text-xl font-bold text-fg sm:text-2xl">{item.name}</h3>
            <p className="mt-1 text-glow">{item.role}</p>
            {item.summary && <p className="mt-4 text-muted">{item.summary}</p>}

            {item.stats && (
              <dl className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3">
                {item.stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse">
                    <dt className="mt-1 text-sm text-muted">{stat.label}</dt>
                    <dd className="font-display text-3xl font-bold text-sulfur">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <ul className="mt-6 list-disc space-y-2 pl-5 text-muted marker:text-accent">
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
