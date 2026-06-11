import { PROJECTS } from "../data";
import { ProjectCard } from "../components/ProjectCard";

export function ProjectsSection() {
  return (
    <section id="projects" className="section" style={{ background: "rgba(255,255,255,0.01)" }}>
      <div className="container">
        <div className="section-title">Projects</div>
        <div className="section-divider" />
        <div className="grid-2">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
