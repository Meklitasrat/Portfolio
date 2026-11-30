import Image from "next/image";
import type { Logo } from "@/content/types";

// Logos sit on a white tile: most are made for light backgrounds and vanish on the dark theme.
export function LogoTile({ logo }: { logo: Logo }) {
  if (!logo.src) return null;
  return (
    <span className="relative inline-block h-12 w-24 shrink-0 overflow-hidden rounded-lg border border-line bg-white">
      <Image src={logo.src} alt={logo.alt} fill sizes="96px" className="object-contain p-1.5" />
    </span>
  );
}
