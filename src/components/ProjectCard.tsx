import { useState } from "react";
import type { Project } from "../types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "rgba(0,229,255,0.06)" : "rgba(255,255,255,0.03)",
        border: `1px solid ${hovered ? "rgba(0,229,255,0.3)" : "rgba(255,255,255,0.08)"}`,
        borderRadius: "16px",
        padding: "28px",
        transition: "all 0.3s ease",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        cursor: "pointer",
        boxShadow: hovered
          ? "0 20px 60px rgba(0,229,255,0.1)"
          : "0 4px 20px rgba(0,0,0,0.2)",
      }}
    >
      <div
  style={{
    height: "180px",
    borderRadius: "12px",
    overflow: "hidden",
    marginBottom: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "rgba(255,255,255,0.03)",
  }}
>
  {project.image ? (
    <img
      src={project.image}
      alt={project.title}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />
  ) : (
    <div
      style={{
        fontSize: "48px",
        color: "#00e5ff",
      }}
    >
      🚀
    </div>
  )}
</div>
      <h3
        style={{
          fontSize: "18px",
          fontWeight: 700,
          color: "#f1f5f9",
          marginBottom: "10px",
          fontFamily: "'Space Grotesk', sans-serif",
        }}
      >
        {project.title}
      </h3>
      <p
        style={{
          fontSize: "13.5px",
          color: "#94a3b8",
          lineHeight: 1.7,
          marginBottom: "20px",
        }}
      >
        {project.description}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {project.tech.map((t) => (
          <span
            key={t}
            style={{
              fontSize: "11px",
              padding: "4px 10px",
              borderRadius: "99px",
              background: "rgba(0,229,255,0.1)",
              color: "#00e5ff",
              border: "1px solid rgba(0,229,255,0.2)",
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 600,
              letterSpacing: "0.03em",
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
