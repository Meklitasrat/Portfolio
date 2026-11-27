import { profile } from "@/content/profile";
import { sections } from "@/content/sections";
import { ThemeToggle } from "./ThemeToggle";

// Fixed top bar. Phase 2 turns this into the "depth gauge"
// that highlights the section you're in.
export function Nav() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-page/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#home" className="font-display text-sm font-bold tracking-wider text-fg">
          {profile.shortName.toUpperCase()}
          <span className="text-accent">.</span>
        </a>
        <div className="flex items-center gap-6">
          <ul className="hidden gap-6 md:flex">
            {sections.slice(1).map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-glow"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
