import { useRef, useEffect, useState } from "react";
import { SKILLS } from "../data";
import { SkillBar } from "../components/SkillBar";


export function SkillsSection() {
  const skillsRef = useRef<HTMLDivElement>(null);
  const [skillsVisible, setSkillsVisible] = useState(false);


  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setSkillsVisible(true),
      { threshold: 0.1 }
    );
    if (skillsRef.current) obs.observe(skillsRef.current);
    return () => obs.disconnect();
  }, []);


  return (
    <section id="skills" className="section" ref={skillsRef}>
      <div className="container">
        <div className="section-title">Skills &amp; Experience</div>
        <div className="section-divider" />

        {/* Animated stats */}
        {/* <div className="grid-3" style={{ marginBottom: "56px" }}>
          {SKILL_STATS.map((s) => (
            <div
              key={s.label}
              style={{
                textAlign: "center",
                padding: "32px 24px",
                borderRadius: "16px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <div style={{ fontSize: "32px", marginBottom: "8px" }}>{s.icon}</div>
              <div
                style={{
                  fontSize: "36px",
                  fontWeight: 800,
                  color: "#00e5ff",
                  fontFamily: "'JetBrains Mono', monospace",
                  marginBottom: "6px",
                }}
              >
                {s.value}
              </div>
              <div style={{ fontSize: "13px", color: "#64748b" }}>{s.label}</div>
            </div>
          ))}
        </div> */}

        {/* Skill bars */}
        <div className="grid-2">
          <div>
            <h4 style={{ fontSize: "14px", letterSpacing: "0.1em", color: "#475569", marginBottom: "24px" }}>
              TECHNICAL SKILLS
            </h4>
            {SKILLS.slice(0, 4).map((s) => (
              <SkillBar key={s.name} skill={s} visible={skillsVisible} />
            ))}
          </div>
          <div>
            <h4 style={{ fontSize: "14px", letterSpacing: "0.1em", color: "#475569", marginBottom: "24px" }}>
              OTHER SKILLS
            </h4>
            {SKILLS.slice(4).map((s) => (
              <SkillBar key={s.name} skill={s} visible={skillsVisible} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
