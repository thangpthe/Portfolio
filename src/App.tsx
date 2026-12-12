import { useActiveSection } from "./hooks/useActiveSection";
import { Sidebar } from "./components/Sidebar";
import { HomeSection } from "./sections/HomeSection";
import { AboutSection } from "./sections/AboutSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { ContactSection } from "./sections/ContactSection";
import { Footer } from "./components/Footer";
import { LanguageProvider, useLanguage } from "./i18n/LanguageContext";

function PortfolioApp() {
  const activeSection = useActiveSection();
  const { language } = useLanguage();
  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };

  return <div className={`${language === "vi" ? "font-vietnam" : "font-inter"} min-h-screen bg-[#070b13] text-slate-300`}>
    <Sidebar activeSection={activeSection} onNavClick={scrollTo} />
    <main className="pt-24"><HomeSection onScrollTo={scrollTo} /><AboutSection /><ProjectsSection /><ContactSection /><Footer onNavClick={scrollTo} /></main>
  </div>;
}

export default function App() { return <LanguageProvider><PortfolioApp /></LanguageProvider>; }
