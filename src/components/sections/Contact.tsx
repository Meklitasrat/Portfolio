import { profile } from "@/content/profile";
import { Section } from "@/components/ui/Section";

// Send a Flare. Phase 3 adds a flare that launches when the button is clicked.
export function Contact() {
  return (
    <Section id="contact" fireTrail>
      <div data-reveal className="rounded-3xl border border-line bg-surface p-8 text-center sm:p-16">
        <p className="mx-auto max-w-xl text-lg text-muted">
          Open to full stack and AI engineering roles, collaborations and community events.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block rounded-full bg-accent px-8 py-4 font-mono text-sm uppercase tracking-widest text-on-accent transition-colors hover:bg-glow"
        >
          {profile.email}
        </a>
        <ul className="mt-10 flex flex-wrap justify-center gap-6">
          {profile.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-glow"
              >
                {link.label} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-16 text-center font-mono text-xs text-muted/60">
        © <Year /> {profile.name}
      </p>
    </Section>
  );
}

// Next 16 (Cache Components) won't prerender `new Date()` unless we say how.
// "use cache" = compute it at build time and reuse it; each deploy refreshes it.
async function Year() {
  "use cache";
  return new Date().getFullYear();
}
