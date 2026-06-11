import { useState } from "react";
import "./styles/global.css";

import { useActiveSection } from "./hooks/useActiveSection";
import { Sidebar } from "./components/Sidebar";
import { HomeSection } from "./sections/HomeSection";
import { AboutSection } from "./sections/AboutSection";
import { SkillsSection } from "./sections/SkillsSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { ContactSection } from "./sections/ContactSection";
import { Footer } from "./components/Footer";


// ─── Background Particles ─────────────────────────────────────────────────────
const PARTICLE_COUNT = 20;
const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  id: i,
  width: Math.random() * 3 + 1,
  height: Math.random() * 3 + 1,
  color: i % 3 === 0 ? "#00e5ff" : i % 3 === 1 ? "#7c3aed" : "#fff",
  top: Math.random() * 100,
  left: Math.random() * 100,
  opacity: Math.random() * 0.4 + 0.05,
  duration: Math.random() * 4 + 3,
  delay: Math.random() * 5,
}));

export default function App() {
  const activeSection = useActiveSection();
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        {particles.map((p) => (
          <div
            key={p.id}
            style={{
              position: "absolute",
              width: `${p.width}px`,
              height: `${p.height}px`,
              background: p.color,
              borderRadius: "50%",
              top: `${p.top}%`,
              left: `${p.left}%`,
              opacity: p.opacity,
              animation: `float ${p.duration}s ease-in-out infinite`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      <header
        className="mobile-header"
        style={{
          display: "none",
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 1000,
          background: "rgba(7,11,20,0.95)",
          backdropFilter: "blur(20px)",
          padding: "16px 24px",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span style={{ fontFamily: "'JetBrains Mono', monospace", color: "#00e5ff", fontWeight: 700, fontSize: "18px" }}>
          &lt;portfolio /&gt;
        </span>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", color: "#e2e8f0", cursor: "pointer", fontSize: "24px" }}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </header>

      <div style={{ display: "flex", minHeight: "100vh", position: "relative", zIndex: 1 }}>
        <Sidebar activeSection={activeSection} menuOpen={menuOpen} onNavClick={scrollTo} />

        <main className="main-content" style={{ marginLeft: "260px", flex: 1, minWidth: 0 }}>
          <HomeSection onScrollTo={scrollTo} />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ContactSection />
          <Footer onNavClick={scrollTo} />
        </main>
      </div>
    </>
  );
}