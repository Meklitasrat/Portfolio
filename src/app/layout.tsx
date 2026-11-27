import type { Metadata } from "next";
import { Geist, Geist_Mono, Unbounded } from "next/font/google";
import { profile } from "@/content/profile";
import { headInitScript } from "@/lib/theme";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import "./globals.css";

// Body text
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Labels, numbers, the depth gauge
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Big headings
const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.title}`,
  description: profile.tagline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the head script adds classes (theme, motion-ok) to <html> before React loads
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${unbounded.variable} antialiased`}
    >
      <head>
        {/* Applies the saved theme + motion preference while the HTML is still loading, before
            anything is painted (no flash). A plain server-rendered <script>: next/script's
            beforeInteractive runs too late for this. */}
        <script dangerouslySetInnerHTML={{ __html: headInitScript }} />
      </head>
      <body className="min-h-screen font-sans">
        {/* Ambient magma glow behind everything: keeps a hint of red on every section */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 90% 45% at 50% 105%, color-mix(in oklab, var(--accent) 16%, transparent), transparent 70%), radial-gradient(ellipse 60% 30% at 50% -5%, color-mix(in oklab, var(--accent) 7%, transparent), transparent 70%)",
          }}
        />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
