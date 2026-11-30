import type { Link } from "@/content/types";

// Outlined pills, same look as the hero's secondary button, so links read as clickable.
export function ExternalLinks({ links, className = "" }: { links: Link[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-accent px-4 py-2 font-mono text-xs uppercase tracking-widest text-glow transition-colors hover:bg-accent hover:text-on-accent"
          >
            {link.label}
            <span aria-hidden>↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
