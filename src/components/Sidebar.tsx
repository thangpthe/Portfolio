import { NAV_ITEMS } from "../data";
import type { IconType } from "react-icons";
import { LuCode, LuFolderKanban, LuHouse, LuMail, LuUserRound } from "react-icons/lu";
import { LanguageToggle } from "./LanguageToggle";
import { useLanguage } from "../i18n/LanguageContext";

const NAV_ICONS: Record<string, IconType> = {
  home: LuHouse,
  about: LuUserRound,
  skills: LuCode,
  projects: LuFolderKanban,
  contact: LuMail,
};

interface SidebarProps {
  activeSection: string;
  onNavClick: (id: string) => void;
}

export function Sidebar({ activeSection, onNavClick }: SidebarProps) {
  const { t } = useLanguage();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-700/50 bg-[#070b13]/90 px-4 py-3 shadow-xl shadow-black/10 backdrop-blur-xl sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-7xl items-center gap-4">
        <button className="shrink-0 text-left" type="button" onClick={() => onNavClick("home")} aria-label="Go to home">
          <div className="font-mono text-base font-bold text-cyan-300">&lt;portfolio /&gt;</div>
          <div className="hidden font-mono text-[9px] font-semibold uppercase tracking-[.18em] text-slate-500 sm:block">{t("developer")}</div>
        </button>

        <nav className="flex min-w-0 flex-1 items-center justify-start gap-1 overflow-x-auto py-1 md:justify-center" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <button key={item.id} onClick={() => onNavClick(item.id)} className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition sm:px-4 sm:text-sm ${activeSection === item.id ? "bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/15" : "text-slate-400 hover:bg-slate-800/80 hover:text-slate-100"}`}>
              {(() => { const Icon = NAV_ICONS[item.id]; return <Icon aria-hidden="true" size={16} strokeWidth={1.8} />; })()}
              <span>{t(`nav.${item.id}` as "nav.home")}</span>
            </button>
          ))}
        </nav>

        <div className="shrink-0">
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}
