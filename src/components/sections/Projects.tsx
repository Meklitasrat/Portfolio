import { projects } from "@/content/projects";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";

// Eruptions. Phase 3 adds the 3D tilt + glow to each card.
export function Projects() {
  return (
    <Section id="projects">
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.name}
            data-reveal
            className="flex flex-col rounded-2xl border border-line bg-surface p-6 transition-[border-color,translate,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[0_12px_40px_-12px_var(--accent)]"
          >
            <h3 className="font-display text-2xl font-bold text-fg">{project.name}</h3>
            <p className="mt-1 font-mono text-xs uppercase tracking-widest text-glow">
              {project.role}
              {project.period && ` · ${project.period}`}
            </p>
            <p className="mt-4 text-muted">{project.summary}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted">
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-2 pt-6">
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
