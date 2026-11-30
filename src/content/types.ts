// Shapes for everything in src/content. Change a type here and
// TypeScript shows you every place that needs updating.

export type Link = {
  label: string;
  href: string;
};

// Paths are under /public, e.g. "/images/logos/perago.webp".
// No src: the circle shows `initials` instead (for places without a usable logo).
export type Logo = {
  src?: string;
  initials?: string;
  alt: string;
};

export type Stat = { value: string; label: string };

export type Profile = {
  name: string;
  shortName: string;
  title: string;
  tagline: string;
  location: string;
  lead: string;
  // Wrap a phrase in **double asterisks** to highlight it.
  bio: string[];
  facts: Stat[];
  links: Link[];
  email: string;
};

export type EducationItem = {
  school: string;
  program: string;
  period: string;
  location: string;
  highlights: string[];
  logo?: Logo;
  links?: Link[];
};

export type Project = {
  name: string;
  role: string;
  summary: string;
  stack: string[];
  links?: Link[];
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  logo?: Logo;
  links?: Link[];
};

export type SkillGroup = {
  group: string;
  skills: string[];
};

export type CommunityItem = {
  name: string;
  role: string;
  period: string;
  summary?: string;
  highlights: string[];
  stats?: { value: string; label: string }[];
  links?: Link[];
  logos?: Logo[];
};

export type Interview = {
  title: string;
  publisher: string;
  date: string;
  summary: string;
  highlights: string[];
  thumbnail: string;
  href: string;
  logo?: Logo;
};

// One entry per section: the themed heading shown on the site,
// the plain id used in the URL (#projects) and the nav.
export type Section = {
  id: string;
  title: string;
  label: string;
};
