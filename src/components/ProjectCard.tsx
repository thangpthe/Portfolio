import type { Project } from "../types";
import { useLanguage } from "../i18n/LanguageContext";

export function ProjectCard({ project }: { project: Project }) {
  const { t } = useLanguage();
  const isGithub = project.link.includes("github.com");
  return <article className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-slate-700/60 bg-slate-900/80 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-xl hover:shadow-black/20"><div className="aspect-video overflow-hidden bg-slate-950">{project.image && <img className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={project.image} alt={`${project.title} preview`} />}</div><div className="flex flex-1 flex-col p-5 sm:p-6"><h3 className="mb-2 text-xl font-bold tracking-tight text-slate-50">{project.title}</h3><p className="mb-5 text-sm leading-7 text-slate-400">{project.description}</p><div className="mb-6 flex flex-wrap gap-2">{project.tech.map((technology) => <span className="rounded-md border border-cyan-400/15 bg-cyan-400/5 px-2 py-1 font-mono text-[10px] text-cyan-200" key={technology}>{technology}</span>)}</div>{project.link && <a className="mt-auto w-fit text-xs font-bold text-slate-300 transition hover:text-cyan-300" href={project.link} target="_blank" rel="noreferrer">{isGithub ? t("github") : t("liveDemo")} ↗</a>}</div></article>;
}
