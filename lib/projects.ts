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
    description: "Situs portofolio dan tempat eksperimen ini sendiri.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    status: "wip",
    href: "https://thooriq-labs.vercel.app",
    repo: "https://github.com/Thooriq-sigma/thooriq-labs",
  },
];