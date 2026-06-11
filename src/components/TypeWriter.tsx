import { useState, useEffect } from "react";

interface TypeWriterProps {
  texts: string[];
}

export function TypeWriter({ texts }: TypeWriterProps) {
  const [display, setDisplay] = useState("");
  const [idx, setIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[idx % texts.length];
    const speed = deleting ? 50 : 100;
    const timer = setTimeout(() => {
      if (!deleting) {
        setDisplay(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1500);
        } else {
          setCharIdx((c) => c + 1);
        }
      } else {
        setDisplay(current.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setIdx((i) => i + 1);
          setCharIdx(0);
        } else {
          setCharIdx((c) => c - 1);
        }
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [charIdx, deleting, idx, texts]);

  return (
    <span style={{ color: "#00e5ff" }}>
      {display}
      <span
        style={{
          display: "inline-block",
          width: "2px",
          height: "1em",
          background: "#00e5ff",
          marginLeft: "2px",
          animation: "blink 1s step-end infinite",
          verticalAlign: "middle",
        }}
      />
    </span>
  );
}
