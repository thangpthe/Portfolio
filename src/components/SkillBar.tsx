import { useState, useEffect } from "react";
import type { Skill } from "../types";

interface SkillBarProps {
  skill: Skill;
  visible: boolean;
}

export function SkillBar({ skill, visible }: SkillBarProps) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (visible) {
      const t = setTimeout(() => setWidth(skill.level), 200);
      return () => clearTimeout(t);
    }
  }, [visible, skill.level]);

  return (
    <div style={{ marginBottom: "20px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "8px",
          fontSize: "14px",
          color: "#cbd5e1",
          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        <span>{skill.name}</span>
        <span style={{ color: skill.color, fontWeight: 700 }}>{width}%</span>
      </div>
      <div
        style={{
          height: "6px",
          background: "rgba(255,255,255,0.08)",
          borderRadius: "99px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${width}%`,
            background: `linear-gradient(90deg, ${skill.color}88, ${skill.color})`,
            borderRadius: "99px",
            transition: "width 1s cubic-bezier(0.4,0,0.2,1)",
            boxShadow: `0 0 12px ${skill.color}66`,
          }}
        />
      </div>
    </div>
  );
}
