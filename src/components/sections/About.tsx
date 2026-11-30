import Image from "next/image";
import { profile } from "@/content/profile";
import { Section } from "@/components/ui/Section";

export function About() {
  return (
    <Section id="about" fireTrail>
      <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
        <div data-reveal className="relative self-start">
          {/* Molten ring circling the frame (.lava-ring in globals.css), plus a blurred copy as its glow */}
          <div aria-hidden className="lava-ring absolute -inset-1 rounded-[20px] opacity-60 blur-xl" />
          <div aria-hidden className="lava-ring absolute -inset-0.5 rounded-[18px]" />

          {/* data-fire-emitter: embers rise off the frame's edges while it's on screen (FireTrail) */}
          <div data-fire-emitter className="relative aspect-4/5 overflow-hidden rounded-2xl bg-page">
            {/* Dark mode: slightly dimmer and punchier so the white studio wall doesn't glare */}
            <Image
              src="/images/meklit.webp"
              alt={`Portrait of ${profile.name}`}
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover transition-[filter] duration-300 dark:brightness-[0.82] dark:contrast-[1.1] dark:saturate-[0.95]"
            />
            {/* Dark mode: warm magma tint, so the white wall reads as firelight */}
            <div
              aria-hidden
              className="absolute inset-0 opacity-0 mix-blend-multiply transition-opacity duration-300 bg-linear-to-t from-accent/40 to-glow/20 dark:opacity-100"
            />
            {/* Dark mode: fade the bottom edge into the page */}
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-1/3 opacity-0 transition-opacity duration-300 bg-linear-to-t from-page/80 to-transparent dark:opacity-100"
            />
          </div>
        </div>

        <div className="space-y-6 text-lg leading-relaxed text-muted">
          {profile.bio.map((paragraph) => (
            <p key={paragraph.slice(0, 20)} data-reveal>
              {paragraph}
            </p>
          ))}
          <div data-reveal className="border-l-2 border-accent pl-4 text-base">
            <p className="text-fg">{profile.education.degree}</p>
            <p>
              {profile.education.school} · {profile.education.period}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
