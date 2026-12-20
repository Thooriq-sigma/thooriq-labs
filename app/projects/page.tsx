import ProjectCard from "@/components/project-card";
import { projects } from "@/lib/projects";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-24">
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">Projects</h1>
      <p className="font-mono text-sm text-accent">{"// projects"}</p>

      {projects.length === 0 ? (
        <p className="mt-4 text-muted">Belum ada proyek.</p>
      ) : (
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      )}
    </main>
  );
}