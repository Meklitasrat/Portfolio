import Image from "next/image";
import { interview } from "@/content/interview";
import { Section } from "@/components/ui/Section";
import { ExternalLinks } from "@/components/ui/ExternalLinks";
import { LogoTile } from "@/components/ui/LogoTile";

// Tremors: the signal that traveled beyond the crater.
export function Interview() {
  return (
    <Section id="interview">
      <article
        data-reveal
        className="grid gap-8 rounded-2xl border border-line bg-surface p-6 transition-[border-color,box-shadow] duration-300 hover:border-accent hover:shadow-[0_12px_40px_-12px_var(--accent)] sm:p-8 md:grid-cols-[3fr_2fr] md:items-center"
      >
        <a
          href={interview.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Watch the interview on ${interview.publisher}'s LinkedIn`}
          className="group relative block aspect-video overflow-hidden rounded-xl bg-page"
        >
          <Image
            src={interview.thumbnail}
            alt={`${interview.publisher} interview video`}
            fill
            sizes="(min-width: 768px) 60vw, 100vw"
            className="object-cover transition-[scale,filter] duration-500 group-hover:scale-105 dark:brightness-[0.85]"
          />
          <div
            aria-hidden
            className="absolute inset-0 opacity-0 mix-blend-multiply transition-opacity duration-300 bg-linear-to-t from-accent/40 to-glow/10 dark:opacity-100"
          />
        </a>

        <div>
          <div className="flex items-center gap-3">
            {interview.logo && <LogoTile logo={interview.logo} />}
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              {interview.publisher} · {interview.date}
            </p>
          </div>
          <h3 className="mt-3 font-display text-2xl font-bold text-fg sm:text-3xl">{interview.title}</h3>
          <p className="mt-4 text-muted">{interview.summary}</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted marker:text-accent">
            {interview.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <ExternalLinks links={[{ label: "Watch on LinkedIn", href: interview.href }]} className="mt-6" />
        </div>
      </article>
    </Section>
  );
}
