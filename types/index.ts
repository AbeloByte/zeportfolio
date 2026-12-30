
export type TechStack = "Next.js" | "TypeScript" | "Tailwind" | "React" | "Node.js / Express" | "MongoDB" | "JavaScript" | "HTML" | "CSS" | "Git" | "GitHub" | "Figma" | "Convex" | "Bootstrap";

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: TechStack[];  // An array of our allowed skills
  github?: string;    // Optional: leave out when the code isn't public
  demo?: string;      // Optional: not every project has a live link yet
  inProgress?: boolean; // Shows an "In progress" label next to the title
}

/** A site made for someone as a gift. */
export type GiftSite = Pick<Project, "title" | "description" | "image" | "demo">;

export interface Experience {
  id: number;
  dateRange: string;
  role: string;
  company: string;
  location: string;
  workType: "Remote" | "On-site" | "Hybrid";
  description: string;
  technologies: string[];
}

export interface Blog {
  title: string;
  description: string;
  date: string;
  imageUrl: string;
  slug: string;
  content?: string;  // Raw MDX content for rendering
}

export interface ContactLink {
  id: number;
  platform: string;
  label: string;
  url: string;
  icon: string;
}
