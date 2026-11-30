import type { Project } from "./types";

// Projects with a live link come first.
export const projects: Project[] = [
  {
    name: "LinkUp Addis",
    role: "Frontend Developer",
    summary:
      "Addis Ababa's media platform: articles, a flip-through digital magazine, podcasts, films and quizzes, with paid subscriptions.",
    stack: ["Next.js", "TypeScript", "Mantine UI", "TanStack Query", "Firebase", "PWA"],
    links: [{ label: "Visit linkupaddis.com", href: "https://www.linkupaddis.com/" }],
  },
  {
    name: "Awtar AI",
    role: "Full Stack Developer",
    summary:
      "An agentic recruiter that screens candidates, matches them to roles and verifies them with AI agents. Our final-year project.",
    stack: ["AI Agents", "MCP", "Python", "Go", "PostgreSQL", "Next.js"],
    links: [{ label: "Visit live app", href: "https://awtar-ai.vercel.app" }],
  },
  {
    name: "Efoyta",
    role: "Full Stack Developer",
    summary:
      "A doctor's appointment booking system with portals for patients, doctors, lab technicians and admins.",
    stack: ["React", "Node.js", "Express", "MySQL", "JWT", "Tailwind CSS"],
    links: [{ label: "Visit live app", href: "https://efoyta.vercel.app" }],
  },
  {
    name: "LinkUp Socials",
    role: "Frontend Developer · Backend Support",
    summary:
      "LinkUp's social platform for publishing blogs, notes, podcasts and polls. I lead the frontend and support the backend and deployment.",
    stack: ["React", "TypeScript", "TanStack Query", "Zustand", "NestJS", "Docker"],
  },
  {
    name: "Sourcepin",
    role: "Full Stack Developer · Perago",
    summary:
      "A multi-tenant e-government procurement platform built to run across multiple countries.",
    stack: ["Hono.js", "PostgreSQL", "Drizzle ORM", "Zod", "Next.js", "Mantine UI"],
  },
];
