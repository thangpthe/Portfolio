import { NAV_ITEMS } from "../data";
import { FaGithub, FaLinkedin } from "react-icons/fa";
interface SidebarProps {
  activeSection: string;
  menuOpen: boolean;
  onNavClick: (id: string) => void;
}

const SOCIAL_LINKS = [
  {
    icon: <FaGithub />,
    color: "#e2e8f0",
    url: "https://github.com/thangpthe",
  },
  {
    icon: <FaLinkedin />,
    color: "#0A66C2",
    url: "https://www.linkedin.com/in/thang-phung-the-4a4179277",
  },
];

export function Sidebar({ activeSection, menuOpen, onNavClick }: SidebarProps) {
  return (
    <aside
      className={`sidebar ${menuOpen ? "open" : ""}`}
      style={{
        width: "260px",
        flexShrink: 0,
        position: "fixed",
        top: 0,
        left: 0,
        height: "100vh",
        background: "rgba(10,14,28,0.95)",
        backdropFilter: "blur(20px)",
        borderRight: "1px solid rgba(255,255,255,0.06)",
        display: "flex",
        flexDirection: "column",
        padding: "32px 20px",
        zIndex: 100,
        overflowY: "auto",
      }}
    >
      {/* Logo */}
      <div style={{ marginBottom: "40px", padding: "0 8px" }}>
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "16px",
            color: "#00e5ff",
            fontWeight: 700,
            marginBottom: "4px",
          }}
        >
          &lt;portfolio /&gt;
        </div>
        <div
          style={{ fontSize: "11px", color: "#475569", letterSpacing: "0.1em" }}
        >
          DEVELOPER
        </div>
      </div>

      {/* Avatar */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginBottom: "36px",
        }}
      >
        <div
          style={{
            width: "90px",
            height: "90px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #00e5ff, #7c3aed)",
            padding: "3px",
            animation: "pulse-ring 2.5s ease-in-out infinite",
            marginBottom: "14px",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              background: "#0f172a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "36px",
            }}
          >
            👨‍💻
          </div>
        </div>
        <div
          style={{
            fontWeight: 700,
            fontSize: "16px",
            color: "#f1f5f9",
            marginBottom: "4px",
          }}
        >
          Phung The Thang
        </div>
        <div
          style={{
            fontSize: "12px",
            color: "#00e5ff",
            fontFamily: "'JetBrains Mono', monospace",
            background: "rgba(0,229,255,0.1)",
            padding: "3px 10px",
            borderRadius: "99px",
            border: "1px solid rgba(0,229,255,0.2)",
          }}
        >
          Full-Stack Developer
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1 }}>
        <div
          style={{
            fontSize: "10px",
            letterSpacing: "0.12em",
            color: "#334155",
            padding: "0 8px",
            marginBottom: "8px",
          }}
        >
          NAVIGATION
        </div>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavClick(item.id)}
            className={`nav-link ${activeSection === item.id ? "active" : ""}`}
          >
            <span
              className="nav-icon"
              style={{ fontSize: "16px", width: "20px", textAlign: "center" }}
            >
              {item.icon}
            </span>
            {item.label}
          </button>
        ))}
      </nav>

      {/* Social Links */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.05)",
          paddingTop: "20px",
          marginTop: "20px",
        }}
      >
        <div
          style={{
            fontSize: "10px",
            letterSpacing: "0.12em",
            color: "#fff",
            padding: "0 8px",
            marginBottom: "12px",
          }}
        >
          SOCIAL
        </div>
        <div style={{ display: "flex", gap: "8px", padding: "0 8px" }}>
          {SOCIAL_LINKS.map((s, index) => (
            <a
              key={index}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "8px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: s.color,
                fontSize: "18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all 0.2s",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
