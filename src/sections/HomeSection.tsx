import { TypeWriter } from "../components/TypeWriter";

interface HomeSectionProps {
  onScrollTo: (id: string) => void;
}

const TYPEWRITER_TEXTS = [
  "Full-Stack Developer",
  "ReactJS",
  "NodeJS",
  "MongoDB",
];

const STATS = [
  { value: "6 tháng", label: "Kinh nghiệm" },
  { value: "3", label: "Projects hoàn thành" },
];

export function HomeSection({ onScrollTo }: HomeSectionProps) {
  return (
    <section
      id="home"
      className="section"
      style={{
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(0,229,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="container" style={{ position: "relative", animation: "fadeInUp 0.8s ease forwards" }}>
        {/* Available badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "6px 16px",
            borderRadius: "99px",
            background: "rgba(0,229,255,0.08)",
            border: "1px solid rgba(0,229,255,0.2)",
            fontSize: "12px",
            color: "#00e5ff",
            fontFamily: "'JetBrains Mono', monospace",
            marginBottom: "28px",
            letterSpacing: "0.05em",
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "#00e5ff",
              animation: "blink 1s infinite",
            }}
          />
          AVAILABLE FOR WORK
        </div>

        {/* Heading */}
        <h1
          style={{
            fontSize: "clamp(36px, 7vw, 72px)",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            marginBottom: "16px",
            color:"#fff"
          }}
        >
          Xin chào, tôi là{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #00e5ff, #7c3aed, #00e5ff)",
              backgroundSize: "200% 200%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation: "gradient-shift 3s ease infinite",
            }}
          >
            Dev
          </span>
        </h1>

        {/* Typewriter */}
        <div
          style={{
            fontSize: "clamp(18px, 3vw, 28px)",
            fontWeight: 400,
            marginBottom: "24px",
            color: "#94a3b8",
            height: "40px",
          }}
        >
          <TypeWriter texts={TYPEWRITER_TEXTS} />
        </div>

        {/* Description */}
        <p
          style={{
            fontSize: "16px",
            color: "#64748b",
            maxWidth: "520px",
            lineHeight: 1.8,
            marginBottom: "40px",
          }}
        >
          Tôi xây dựng các ứng dụng web hiện đại với ReactJS, NextJS và NodeJS.
        </p>

        {/* CTA Buttons */}

        {/* Stats */}
        <div style={{ display: "flex", gap: "40px", marginTop: "64px", flexWrap: "wrap" }}>
          {STATS.map((s) => (
            <div key={s.label}>
              <div
                style={{
                  fontSize: "32px",
                  fontWeight: 800,
                  color: "#00e5ff",
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: "-0.02em",
                }}
              >
                {s.value}
              </div>
              <div style={{ fontSize: "13px", color: "#475569", marginTop: "2px" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
