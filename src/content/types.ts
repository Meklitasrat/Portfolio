// Shapes for everything in src/content. Change a type here and
// TypeScript shows you every place that needs updating.

export type Link = {
  label: string;
  href: string;
};

export type Profile = {
  name: string;
  shortName: string;
  title: string;
  tagline: string;
  location: string;
  bio: string[];
  education: {
    degree: string;
    school: string;
    period: string;
  };
  links: Link[];
  email: string;
};

export type Project = {
  name: string;
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
  period?: string;
  links?: Link[];
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
};

export type SkillGroup = {
  group: string;
  skills: string[];
};

export type CommunityItem = {
  name: string;
  role: string;
  period: string;
  highlights: string[];
  stats?: { value: string; label: string }[];
};

// One entry per section: the themed heading shown on the site,
// the plain id used in the URL (#projects) and the nav.
export type Section = {
  id: string;
  title: string;
  label: string;
};
