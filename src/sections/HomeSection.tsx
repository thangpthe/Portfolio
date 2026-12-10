import { TypeWriter } from "../components/TypeWriter";
import { useLanguage } from "../i18n/LanguageContext";
import avatar from "../assets/avatar.jpg";

interface HomeSectionProps { onScrollTo: (id: string) => void; }
const TYPEWRITER_TEXTS = ["Full-Stack Developer", "ReactJS", "NodeJS", "MongoDB"];

export function HomeSection({ onScrollTo }: HomeSectionProps) {
  const { t } = useLanguage();
  return <section id="home" className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden px-4 py-20 sm:px-6 sm:py-24 lg:px-10 lg:py-28 xl:px-16">
    <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_70%_35%,rgba(0,217,245,.12),transparent_28%),linear-gradient(135deg,#070b13,#0d1422)]" />
    <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_.9fr] lg:gap-24">
      <div className="relative"><p className="mb-6 flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[.2em] text-cyan-300"><span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_0_5px_rgba(0,217,245,.12)]" />{t("available")}</p><h1 className="mb-6 max-w-4xl text-5xl font-extrabold leading-[.98] tracking-[-.07em] text-slate-50 sm:text-7xl lg:text-8xl">{t("hello")} <span className="block text-transparent [-webkit-text-stroke:1px_#00d9f5]">Phung The Thang.</span></h1><div className="mb-5 border-l-2 border-blue-400 pl-4 font-mono text-xl font-semibold text-cyan-300 sm:text-2xl"><TypeWriter texts={TYPEWRITER_TEXTS} /></div><p className="mb-8 max-w-2xl text-base leading-8 text-slate-400">{t("intro")}</p><div className="flex flex-wrap gap-3"><button className="rounded-lg bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-300" onClick={() => onScrollTo("projects")}>{t("viewProjects")} ↗</button><a className="rounded-lg border border-cyan-400/40 px-5 py-3 text-sm font-bold text-cyan-300 transition hover:-translate-y-0.5 hover:bg-cyan-400/10" href="#contact">{t("contactMe")}</a></div></div>
      <div className="relative flex min-h-80 items-center justify-center lg:min-h-[28rem]"><div className="absolute h-64 w-64 rounded-full border border-cyan-400/20 sm:h-80 sm:w-80" /><div className="absolute h-80 w-80 animate-[spin_18s_linear_infinite] rounded-full border border-dashed border-blue-400/15 sm:h-[26rem] sm:w-[26rem]" /><div className="group relative rounded-full bg-gradient-to-br from-cyan-300 via-blue-500 to-cyan-400 p-1 shadow-2xl shadow-cyan-400/20 transition duration-700 hover:scale-105 hover:rotate-2"><div className="absolute -inset-3 -z-10 rounded-full bg-cyan-400/10 blur-xl transition duration-700 group-hover:bg-cyan-400/25" /><img className="h-56 w-56 rounded-full object-cover transition duration-700 group-hover:scale-105 sm:h-72 sm:w-72" src={avatar} alt="Phung The Thang" /></div></div>
    </div>
  </section>;
}
