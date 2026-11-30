import type { Experience } from "./types";

// Newest first. Each entry becomes one rock layer in the Strata section.
export const experience: Experience[] = [
  {
    company: "Infra Tech Software Services",
    role: "Junior Full Stack Developer",
    period: "Aug 2026 – Present",
    location: "Addis Ababa",
    highlights: [
      "Joined full time after my internship, working on major client projects",
      "Focus on the frontend, building the screens and flows people use every day",
      "Act as product owner: shape requirements, prioritize work and suggest new features",
      "Test features before release and work with the team from planning to delivery",
    ],
    logo: { src: "/images/logos/infratech.png", alt: "Infra Tech Software Services logo" },
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/company/infratech-softwareservices" }],
  },
  {
    company: "Afromile PLC (LinkUp Addis)",
    role: "Frontend Developer",
    period: "Apr 2026 – Present",
    location: "Addis Ababa",
    highlights: [
      "Lead the frontend of linkupaddis.com: articles, a flip-through digital magazine, podcasts, films and quizzes",
      "Built the subscription and payment flows, and analytics that show how readers engage with content",
      "Build the web app for LinkUp Socials, LinkUp's new social platform",
      "Support the LinkUp Socials backend and its deployment",
    ],
    logo: { src: "/images/logos/afromile.png", alt: "Afromile logo" },
    links: [
      { label: "linkupaddis.com", href: "https://www.linkupaddis.com/" },
      { label: "afromile.com", href: "https://www.afromile.com/" },
    ],
  },
  {
    company: "Infra Tech Software Services",
    role: "Full Stack Intern, AI Engineer",
    period: "Aug 2025 – Aug 2026",
    location: "Addis Ababa",
    highlights: [
      "Built a RAG system that lets students upload their own learning materials and get explanations based on them",
      "Integrated several AI models into a personalized learning platform",
      "Tested and tuned the AI features for accuracy, speed and a smooth experience",
    ],
    logo: { src: "/images/logos/infratech.png", alt: "Infra Tech Software Services logo" },
  },
  {
    company: "Perago Information Systems",
    role: "Full Stack Intern, Software Engineer",
    period: "Feb 2025 – Apr 2026",
    location: "Addis Ababa",
    highlights: [
      "Built features across the frontend and backend of an e-government procurement platform",
      "Fixed bugs and logic issues, making the platform more stable and easier to use",
      "Worked in an Agile team with senior developers, joining daily stand-ups and sprint planning",
      "Shipped work through code reviews and automated checks",
    ],
    logo: { src: "/images/logos/perago.png", alt: "Perago Information Systems logo" },
    links: [{ label: "peragosystems.com", href: "https://www.peragosystems.com" }],
  },
  {
    company: "Prodigy InfoTech",
    role: "Web Designer Intern",
    period: "Aug 2024",
    location: "Addis Ababa",
    highlights: [
      "Designed responsive web pages that work well across browsers",
      "Built reusable page helpers and pulled in live data from external APIs",
    ],
    logo: { src: "/images/logos/prodigy.svg", alt: "Prodigy InfoTech logo" },
    links: [{ label: "prodigyinfotech.dev", href: "https://prodigyinfotech.dev" }],
  },
];
