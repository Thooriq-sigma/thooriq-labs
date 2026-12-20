import type { Project } from "@/lib/projects";

const statusLabel: Record<Project["status"], string> = {
  live: "Live",
  wip: "In progress",
  idea: "Idea",
};

export default function ProjectCard({ project }: { project: Project }) {
  const { title, description, tags, status, href, repo } = project;

  return (
    <article className="flex flex-col rounded-lg border border-line bg-surface/60 p-5 transition-colors hover:border-accent/50">
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        <span className="shrink-0 font-mono text-xs text-accent">
          {statusLabel[status]}
        </span>
      </div>

      <p className="mt-2 flex-1 text-sm text-muted">{description}</p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li
            key={tag}
            className="rounded border border-line px-2 py-0.5 font-mono text-xs text-muted"
          >
            {tag}
          </li>
        ))}
      </ul>

      {(href || repo) && (
        <div className="mt-4 flex gap-4 font-mono text-xs">
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-fg transition-colors hover:text-accent"
            >
              Demo ↗
            </a>
          )}
          {repo && (
            <a
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-fg"
            >
              Repo ↗
            </a>
          )}
        </div>
      )}
    </article>
  );
}