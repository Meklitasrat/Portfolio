import { projects } from "@/content/projects";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";
import { ExternalLinks } from "@/components/ui/ExternalLinks";

// Eruptions. Phase 3 adds the 3D tilt + glow to each card.
// Each card is a subgrid spanning 4 rows (title, summary, link, stack),
// so those rows line up across cards in the same row.
export function Projects() {
  return (
    <Section id="projects">
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.name}
            data-reveal
            className="row-span-4 grid grid-rows-subgrid gap-y-0 rounded-2xl border border-line bg-surface p-6 transition-[border-color,translate,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[0_12px_40px_-12px_var(--accent)]"
          >
            <div>
              <h3 className="font-display text-2xl font-bold text-fg">{project.name}</h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-widest text-glow">{project.role}</p>
            </div>
            <p className="mt-4 text-muted">{project.summary}</p>
            <div className="mt-6">
              {project.links ? (
                <ExternalLinks links={project.links} />
              ) : (
                <span className="inline-flex rounded-full border border-dashed border-line px-4 py-2 font-mono text-xs uppercase tracking-widest text-muted">
                  Not public yet
                </span>
              )}
            </div>
            <div className="mt-6 flex flex-wrap content-start gap-2">
              {project.stack.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
