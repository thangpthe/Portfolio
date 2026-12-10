import { PROJECTS } from "../data";
import { ProjectCard } from "../components/ProjectCard";
import { useLanguage } from "../i18n/LanguageContext";

export function ProjectsSection() {
  const { t, language } = useLanguage();
  const descriptions = language === "en" ? ["An e-commerce management system for clothing.", "A friendly hotel booking application.", "A social networking application inspired by Threads.", "A platform for reviewing services and products."] : PROJECTS.map((project) => project.description);
  return <section id="projects" className="bg-[#0d1422] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24 xl:px-16"><div className="mx-auto w-full max-w-7xl"><div className="mb-10 max-w-3xl border-l-2 border-cyan-400 pl-5"><h2 className="text-4xl font-bold leading-tight tracking-tight text-slate-50 sm:text-6xl">{t("nav.projects")}</h2></div><div className="grid gap-5 md:grid-cols-2">{PROJECTS.map((project, index) => <ProjectCard key={project.title} project={{ ...project, description: descriptions[index] }} />)}</div></div></section>;
}
