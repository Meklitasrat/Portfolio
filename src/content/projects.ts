import type { Project } from "./types";

export const projects: Project[] = [
  {
    name: "Awtar AI",
    role: "Full Stack Developer",
    summary:
      "An agentic recruiter that analyzes candidates, matches them to roles and verifies them with AI agents.",
    highlights: [
      "Automated candidate analysis, intelligent matching and agent-driven verification workflows",
      "Dynamic trust framework that scores candidate reliability from verification outcomes",
      "Scalable backend services for AI workflows, user management and recruitment data",
    ],
    stack: ["AI Agents", "Full Stack"],
  },
  {
    name: "Sourcepin",
    role: "Full Stack Developer",
    summary:
      "A multi-tenant e-government procurement (eGP) platform designed for deployment across multiple countries.",
    highlights: [
      "Backend features with Hono.js, PostgreSQL, Drizzle ORM and Zod validation",
      "Shared backend utilities and functional libraries used across teams",
      "Reusable frontend components with Next.js, Mantine UI and Zod",
    ],
    stack: ["Hono.js", "PostgreSQL", "Drizzle ORM", "Zod", "Next.js", "Mantine UI"],
  },
  {
    name: "Efoyta",
    role: "Full Stack Developer",
    summary:
      "A doctor's appointment booking system with portals for patients, doctors, lab technicians and admins.",
    highlights: [
      "Doctor search, scheduling, medical record sharing and lab result management",
      "Secure backend with Node.js (Express), MySQL and JWT authentication",
      "Responsive frontend with React (Vite) and Tailwind CSS",
    ],
    stack: ["Node.js", "Express", "MySQL", "JWT", "React", "Tailwind CSS"],
    period: "Feb – May 2024",
  },
];
