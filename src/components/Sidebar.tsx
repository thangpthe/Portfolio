import { NAV_ITEMS } from "../data";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { LanguageToggle } from "./LanguageToggle";
import { useLanguage } from "../i18n/LanguageContext";

interface SidebarProps { activeSection: string; menuOpen: boolean; onNavClick: (id: string) => void; }

export function Sidebar({ activeSection, menuOpen, onNavClick }: SidebarProps) {
  const { t } = useLanguage();
  return <aside className={`fixed inset-x-0 top-0 z-40 hidden h-20 border-b border-slate-700/30 bg-[#070b13]/90 px-6 backdrop-blur-xl md:block ${menuOpen ? "max-md:top-16 max-md:block max-md:h-auto" : ""}`}>
    <div className="mx-auto flex h-full max-w-7xl items-center gap-8 max-md:flex-col max-md:items-stretch max-md:py-5">
      <button onClick={() => onNavClick("home")} className="shrink-0 text-left"><span className="block font-mono text-lg font-bold text-cyan-400">&lt;portfolio /&gt;</span><span className="block font-mono text-[10px] tracking-[.2em] text-slate-500">{t("developer")}</span></button>
      <div className="hidden items-center gap-3 xl:flex"><span className="text-sm font-semibold text-slate-100">Phung The Thang</span></div>
      <nav className="ml-auto flex items-center gap-1 max-md:ml-0 max-md:flex-col max-md:items-stretch" aria-label="Primary navigation">{NAV_ITEMS.map((item) => <button key={item.id} onClick={() => onNavClick(item.id)} className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${activeSection === item.id ? "bg-cyan-400/10 text-cyan-300" : "text-slate-400 hover:bg-slate-800/70 hover:text-slate-100"}`}><span className="mr-1.5 text-cyan-400/80" aria-hidden="true">{item.icon}</span>{t(`nav.${item.id}` as "nav.home")}</button>)}</nav>
      <div className="flex items-center gap-3"><a className="hidden text-lg text-slate-400 transition-colors hover:text-cyan-300 sm:block" aria-label="GitHub" href="https://github.com/thangpthe" target="_blank" rel="noreferrer"><FaGithub /></a><a className="hidden text-lg text-slate-400 transition-colors hover:text-cyan-300 sm:block" aria-label="LinkedIn" href="https://www.linkedin.com/in/thang-phung-the-4a4179277" target="_blank" rel="noreferrer"><FaLinkedin /></a><LanguageToggle /></div>
    </div>
  </aside>;
}
