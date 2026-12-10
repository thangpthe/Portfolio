import { useState } from "react";
import { useActiveSection } from "./hooks/useActiveSection";
import { Sidebar } from "./components/Sidebar";
import { LanguageToggle } from "./components/LanguageToggle";
import { HomeSection } from "./sections/HomeSection";
import { AboutSection } from "./sections/AboutSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { ContactSection } from "./sections/ContactSection";
import { Footer } from "./components/Footer";
import { LanguageProvider, useLanguage } from "./i18n/LanguageContext";

function PortfolioApp() {
  const activeSection = useActiveSection();
  const [menuOpen, setMenuOpen] = useState(false);
  const { language } = useLanguage();
  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };

  return <div className={`${language === "vi" ? "font-vietnam" : "font-inter"} min-h-screen bg-[#070b13] text-slate-300`}>
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-700/30 bg-[#070b13]/90 px-4 py-3 backdrop-blur-xl md:hidden">
      <div className="flex items-center justify-between"><span className="font-mono text-base font-bold text-cyan-400">&lt;portfolio /&gt;</span><div className="flex items-center gap-3"><LanguageToggle /><button className="rounded-lg p-2 text-2xl leading-none text-slate-100" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? "×" : "☰"}</button></div></div>
    </header>
    <Sidebar activeSection={activeSection} menuOpen={menuOpen} onNavClick={scrollTo} />
    <main className="pt-16 md:ml-0 md:pt-20 lg:ml-0"><HomeSection onScrollTo={scrollTo} /><AboutSection /><ProjectsSection /><ContactSection /><Footer onNavClick={scrollTo} /></main>
  </div>;
}

export default function App() { return <LanguageProvider><PortfolioApp /></LanguageProvider>; }
