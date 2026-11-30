import Image from "next/image";
import type { Logo } from "@/content/types";

// The organization's mark, cropped to fill a small circle (files in /public/images/logos are pre-cropped).
export function LogoMark({ logo }: { logo: Logo }) {
  if (!logo.src) {
    return (
      <span
        role="img"
        aria-label={logo.alt}
        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface font-display text-sm font-bold text-glow ring-2 ring-line"
      >
        {logo.initials}
      </span>
    );
  }

  return (
    <span className="relative block size-10 shrink-0 overflow-hidden rounded-full bg-white ring-2 ring-line">
      <Image src={logo.src} alt={logo.alt} fill sizes="40px" className="object-cover" />
    </span>
  );
}
