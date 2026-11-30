import type { Section } from "./types";

// The descent, top to bottom. `title` is the themed heading on the site;
// `id` and `label` stay plain so URLs (#projects) and the nav are obvious.
export const sections: Section[] = [
  { id: "home", title: "Crater", label: "Home" },
  { id: "about", title: "Magma Chamber", label: "About" },
  { id: "projects", title: "Eruptions", label: "Projects" },
  { id: "experience", title: "Strata", label: "Experience" },
  { id: "skills", title: "Minerals", label: "Skills" },
  { id: "community", title: "Ignition", label: "Community" },
  { id: "interview", title: "Tremors", label: "Interview" },
  { id: "education", title: "Bedrock", label: "Education" },
  { id: "contact", title: "Send a Flare", label: "Contact" },
];

export function getSection(id: string): Section {
  const section = sections.find((s) => s.id === id);
  if (!section) throw new Error(`Unknown section: ${id}`);
  return section;
}
