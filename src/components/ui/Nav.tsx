import { profile } from "@/content/profile";
import { sections } from "@/content/sections";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { NavShell } from "./NavShell";
import { ThemeToggle } from "./ThemeToggle";

// Fixed top bar. Desktop: section links. Phones/tablets: a menu button.
// The magma line along the bottom is the depth gauge: it fills as you scroll
// down (animated in ScrollAnimations).
export function Nav() {
  const links = sections.slice(1);

  return (
    <NavShell>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#home" className="font-display text-sm font-bold tracking-wider text-fg">
          {profile.shortName.toUpperCase()}
          <span className="text-accent">.</span>
        </a>
        <div className="flex items-center gap-3 md:gap-6">
          <NavLinks items={links} />
          <ThemeToggle />
          <MobileMenu items={links} />
        </div>
      </div>
      <span
        aria-hidden
        data-scroll-progress
        className="absolute inset-x-0 -bottom-px h-0.5 bg-linear-to-r from-accent via-accent to-glow shadow-[0_0_10px_var(--accent)]"
      />
    </NavShell>
  );
}
