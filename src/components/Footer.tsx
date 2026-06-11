import { NAV_ITEMS } from "../data";
import { FaGithub, FaLinkedin } from "react-icons/fa";

interface FooterProps {
  onNavClick: (id: string) => void;
}

const SOCIAL_LINKS = [
  { icon: <FaGithub />, label: "GitHub", url: "https://github.com/thangpthe" },
  { icon: <FaLinkedin />, label: "LinkedIn", url: "https://www.linkedin.com/in/thang-phung-the-4a4179277" },
];

export function Footer({ onNavClick }: FooterProps) {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(10,14,28,0.95)",
        padding: "48px 32px 32px",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Top row */}
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "18px",
                color: "#00e5ff",
                fontWeight: 700,
                marginBottom: "10px",
              }}
            >
              &lt;portfolio /&gt;
            </div>
            <p style={{ color: "#475569", fontSize: "13px", lineHeight: 1.7, maxWidth: "220px" }}>
              Full-Stack Developer đam mê xây dựng sản phẩm đẹp và trải nghiệm tốt.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <div
              style={{
                fontSize: "10px",
                letterSpacing: "0.12em",
                color: "#334155",
                marginBottom: "16px",
              }}
            >
              NAVIGATION
            </div>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onNavClick(item.id)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#64748b",
                      fontSize: "14px",
                      cursor: "pointer",
                      padding: 0,
                      fontFamily: "'Space Grotesk', sans-serif",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#00e5ff")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#64748b")}
                  >
                    {item.icon} {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <div
              style={{
                fontSize: "10px",
                letterSpacing: "0.12em",
                color: "#334155",
                marginBottom: "16px",
              }}
            >
              SOCIAL
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                    color: "#64748b",
                    fontSize: "14px",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#00e5ff")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#64748b")}
                >
                  <span style={{ fontSize: "18px" }}>{s.icon}</span>
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider + copyright */}
        <div
          style={{
            marginTop: "40px",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255,255,255,0.05)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <span style={{ color: "#334155", fontSize: "13px" }}>
            Made with ❤ by{" "}
            <span style={{ color: "#00e5ff" }}>@thethang</span>
          </span>
          <span style={{ color: "#334155", fontSize: "13px" }}>
            © {new Date().getFullYear()} Phung The Thang
          </span>
        </div>
      </div>
    </footer>
  );
}