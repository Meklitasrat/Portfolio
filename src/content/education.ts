import type { EducationItem } from "./types";

// Newest first, like Strata.
export const education: EducationItem[] = [
  {
    school: "Addis Ababa University",
    program: "BSc in Software Engineering · College of Technology and Built Environment",
    period: "2022 – Jun 2026",
    location: "Addis Ababa",
    highlights: [
      "Graduated with the Class of 2026 at AAU's 76th Graduation Ceremony",
      "Final-year project: Awtar AI, an agentic recruiter built with my team and featured by the university",
      "Co-founded Thrive Club, a women-for-women community for female students in STEM",
    ],
    logo: { src: "/images/logos/aau.png", alt: "Addis Ababa University logo" },
    links: [{ label: "Watch my AAU interview", href: "https://lnkd.in/p/d7SiTZcW" }],
  },
  {
    school: "A2SV (Africa to Silicon Valley)",
    program: "G6 In-person Education Program",
    period: "Jan 2025 – Jun 2025",
    location: "Addis Ababa",
    highlights: [
      "Selected for Generation 6 of A2SV's in-person program, backed by Google",
      "Solved 400+ problems on LeetCode and Codeforces across 400+ hours of training",
      "Intensive training in data structures and algorithms alongside a cohort of driven engineers",
    ],
    logo: { src: "/images/logos/a2sv.png", alt: "A2SV logo" },
    links: [{ label: "a2sv.org", href: "https://a2sv.org" }],
  },
  {
    school: "Lideta Catholic Cathedral School",
    program: "Middle and High School · Grades 7–12",
    period: "2016 – 2022",
    location: "Addis Ababa",
    highlights: ["Completed grades 7 through 12 before joining Addis Ababa University"],
    logo: { src: "/images/logos/lccs.png", alt: "Lideta Catholic Cathedral School logo" },
  },
];
