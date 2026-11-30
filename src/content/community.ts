import type { CommunityItem } from "./types";

export const community: CommunityItem[] = [
  {
    name: "Ethiopian SpaceXAI Community",
    role: "Organizer · Event Host · MC",
    period: "Jun 2025 – Present",
    summary:
      "Formerly the Cursor Community, Ethiopia. A home for Ethiopian builders working with AI tools, from first-time programmers to senior engineers.",
    stats: [
      { value: "120+", label: "participants at the first Cursor Hackathon in Africa" },
      { value: "300+", label: "participants at the biggest hackathon in Ethiopia" },
      { value: "60+", label: "teams" },
    ],
    highlights: [
      "Organize hackathons end to end: co-organized the first Cursor Hackathon in Africa, taking 21 teams through coding, pitching and judging",
      "Host and MC community events on stage and keep the room energized",
      "Co-hosted Café Cursor meetups in Addis Ababa and Adama, bringing together programmers from beginners to senior engineers",
      "Worked with sponsors and partners including ALX Ethiopia and MInT (Ministry of Innovation and Technology), managed logistics and led live interviews",
    ],
    logos: [{ src: "/images/logos/spacexai.png", alt: "SpaceXAI logo" }],
  },
  {
    name: "New Bright Community Development Center (NBCDC)",
    role: "Volunteer Coding Instructor · with Camara Education",
    period: "Present",
    summary:
      "NBCDC is an Addis Ababa NGO supporting vulnerable children, youth and women through education and skills programs. I volunteer in its coding program, run in partnership with Camara Education.",
    highlights: [
      "Teach beginner-friendly coding lessons to young girls taking their first steps in tech",
      "Introduce programming fundamentals through hands-on exercises and small projects",
      "Encourage more girls to see software as a path they belong in",
    ],
    logos: [
      { src: "/images/logos/nbcdc.png", alt: "New Bright Community Development Center logo" },
      { src: "/images/logos/camara.png", alt: "Camara Education logo" },
    ],
    links: [
      { label: "newbrightet.org", href: "https://newbrightet.org/" },
      { label: "Camara Education", href: "https://camara.org/" },
    ],
  },
  {
    name: "Thrive Club, Women for Women",
    role: "Co-founder · Mentor · Community Growth and Events Director",
    period: "Sep 2025 – Present",
    summary:
      "A women-for-women club at Addis Ababa University (CTBE) supporting junior female students in STEM.",
    stats: [{ value: "35+", label: "active members" }],
    highlights: [
      "Lead weekly technical training sessions as a mentor and guide trainees through hands-on activities",
      "Maintain the club's open learning resources for the 2025/26 cohort",
      "Lead community engagement on Telegram and social platforms",
    ],
    logos: [{ src: "/images/logos/thrive.png", alt: "Thrive Club logo" }],
    links: [
      { label: "Session recap", href: "https://lnkd.in/p/ev9FukmN" },
      { label: "Learning resources", href: "https://github.com/Meklitasrat/Thrive-Community-Resources" },
    ],
  },
];
