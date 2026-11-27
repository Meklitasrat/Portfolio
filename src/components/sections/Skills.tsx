import { skills } from "@/content/skills";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";

// Minerals. Phase 3 can turn each group into a crystal cluster.
export function Skills() {
  return (
    <Section id="skills">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(({ group, skills: items }) => (
          <div key={group} data-reveal className="rounded-2xl border border-line bg-surface p-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-glow">{group}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {items.map((skill) => (
                <Tag key={skill}>{skill}</Tag>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
