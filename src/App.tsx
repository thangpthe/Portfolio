import { useState } from "react";
import "./styles/global.css";

import { useActiveSection } from "./hooks/useActiveSection";
import { Sidebar } from "./components/Sidebar";
import { HomeSection } from "./sections/HomeSection";
import { AboutSection } from "./sections/AboutSection";
import { SkillsSection } from "./sections/SkillsSection";
import { ProjectsSection } from "./sections/ProjectsSection";

const CONTACT_INFO = [
  { icon: "📧", label: "Email", value: "phungthethang1607@gmail.com" },
  { icon: "📱", label: "Phone", value: "0347826929" },
  { icon: "📍", label: "Location", value: "Hà Nội, Việt Nam" },
];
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

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const activeSection = useActiveSection();
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      {/* Background Particles */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          overflow: "hidden",
        }}
      >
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

      {/* Mobile Header */}
      <header
        className="mobile-header"
        style={{
          display: "none",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          background: "rgba(7,11,20,0.95)",
          backdropFilter: "blur(20px)",
          padding: "16px 24px",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            color: "#00e5ff",
            fontWeight: 700,
            fontSize: "18px",
          }}
        >
          &lt;portfolio /&gt;
        </span>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: "none",
            border: "none",
            color: "#e2e8f0",
            cursor: "pointer",
            fontSize: "24px",
          }}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </header>

      {/* Layout */}
      <div
        style={{
          display: "flex",
          minHeight: "100vh",
          position: "relative",
          zIndex: 1,
        }}
      >
        <Sidebar
          activeSection={activeSection}
          menuOpen={menuOpen}
          onNavClick={scrollTo}
        />

        <main
          className="main-content"
          style={{ marginLeft: "260px", flex: 1, minWidth: 0 }}
        >
          <HomeSection onScrollTo={scrollTo} />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />

          {/* Footer */}
          <footer
            style={{
              borderTop: "1px solid rgba(255,255,255,0.05)",
              padding: "80px 32px 32px",
              background: "rgba(255,255,255,0.02)",
            }}
          >
            <div
              style={{
                maxWidth: "1200px",
                margin: "0 auto",
              }}
            >
              <h2
                style={{
                  textAlign: "center",
                  marginBottom: "50px",
                  color: "#f8fafc",
                  fontSize: "32px",
                }}
              >
                Contact Me
              </h2>

              <div className="footer-contact-grid">
                {/* Contact Info */}
                <div>
                  <p
                    style={{
                      color: "#94a3b8",
                      lineHeight: 1.8,
                      marginBottom: "32px",
                    }}
                  >
                    Hãy liên hệ với tôi, tôi sẽ phản hồi trong vòng 24h.
                  </p>

                  {CONTACT_INFO.map((c) => (
                    <div
                      key={c.label}
                      style={{
                        display: "flex",
                        gap: "16px",
                        marginBottom: "16px",
                        padding: "16px",
                        borderRadius: "12px",
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      <span>{c.icon}</span>

                      <div>
                        <div
                          style={{
                            color: "#64748b",
                            fontSize: "12px",
                          }}
                        >
                          {c.label}
                        </div>

                        <div
                          style={{
                            color: "#f8fafc",
                          }}
                        >
                          {c.value}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Form */}
                <div
                  style={{
                    padding: "28px",
                    borderRadius: "16px",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <input placeholder="Họ và tên" className="footer-input" />

                  <input placeholder="Email" className="footer-input" />

                  <textarea
                    rows={5}
                    placeholder="Nội dung tin nhắn..."
                    className="footer-input"
                    style={{
                      resize: "vertical",
                    }}
                  />

                  <button
                    className="btn-primary"
                    style={{
                      width: "100%",
                      justifyContent: "center",
                    }}
                  >
                    Gửi tin nhắn
                  </button>
                </div>
              </div>

              <div
                style={{
                  marginTop: "60px",
                  paddingTop: "24px",
                  borderTop: "1px solid rgba(255,255,255,0.05)",
                  textAlign: "center",
                  color: "#64748b",
                }}
              >
                Made with ❤ by @thethang · {new Date().getFullYear()}
              </div>
            </div>
          </footer>
        </main>
      </div>
    </>
  );
}
