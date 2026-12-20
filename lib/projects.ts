export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  status: "live" | "wip" | "idea";
  href?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    slug: "thooriq-labs",
    title: "THOORIQ LABS",
    description: "A portfolio website and an experimental lab.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    status: "wip",
    href: "https://thooriq-labs.vercel.app",
    repo: "https://github.com/Thooriq-sigma/thooriq-labs",
  },
];