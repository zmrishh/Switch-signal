import React, { useEffect, useRef, useState } from "react";

function CircleProgress({ score }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const [displayed, setDisplayed] = useState(0);
  const [offset, setOffset] = useState(circumference);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const target = circumference - (score / 100) * circumference;
      setOffset(target);

      // Count up animation
      let start = 0;
      const step = () => {
        start += 2;
        setDisplayed(Math.min(start, score));
        if (start < score) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, 300);
    return () => clearTimeout(timeout);
  }, [score, circumference]);

  const color = score >= 80 ? "#22c55e" : score >= 60 ? "#eab308" : "#71717a";
  const glowColor =
    score >= 80
      ? "rgba(34,197,94,0.25)"
      : score >= 60
      ? "rgba(234,179,8,0.25)"
      : "rgba(113,113,122,0.15)";

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "136px",
        height: "136px",
      }}
    >
      {/* Glow behind */}
      <div
        style={{
          position: "absolute",
          inset: "16px",
          borderRadius: "50%",
          background: glowColor,
          filter: "blur(16px)",
        }}
      />
      <svg width="136" height="136" style={{ position: "absolute", transform: "rotate(-90deg)" }}>
        {/* Track */}
        <circle
          cx="68"
          cy="68"
          r={radius}
          fill="none"
          stroke="#1c1c1f"
          strokeWidth="8"
        />
        {/* Progress */}
        <circle
          cx="68"
          cy="68"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1.5s cubic-bezier(0.16,1,0.3,1)" }}
        />
      </svg>
      {/* Score text */}
      <div style={{ position: "relative", textAlign: "center" }}>
        <div
          style={{
            fontSize: "36px",
            fontWeight: 800,
            letterSpacing: "-2px",
            color: color,
            lineHeight: 1,
          }}
        >
          {displayed}
          <span style={{ fontSize: "18px", fontWeight: 500 }}>%</span>
        </div>
      </div>
    </div>
  );
}

export default function ScoreDisplay({ score, label }) {
  const color = score >= 80 ? "#22c55e" : score >= 60 ? "#eab308" : "#71717a";
  const labelBg =
    score >= 80
      ? "rgba(34,197,94,0.08)"
      : score >= 60
      ? "rgba(234,179,8,0.08)"
      : "rgba(113,113,122,0.08)";
  const labelBorder =
    score >= 80
      ? "rgba(34,197,94,0.25)"
      : score >= 60
      ? "rgba(234,179,8,0.25)"
      : "rgba(113,113,122,0.25)";

  return (
    <div
      className="animate-scale-in"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "16px",
      }}
    >
      <span
        style={{
          fontSize: "11px",
          fontWeight: 500,
          letterSpacing: "1px",
          color: "#52525b",
          textTransform: "uppercase",
        }}
      >
        Switch Probability
      </span>

      <CircleProgress score={score} />

      {/* Label badge */}
      <div
        style={{
          background: labelBg,
          border: `1px solid ${labelBorder}`,
          borderRadius: "20px",
          padding: "6px 16px",
        }}
      >
        <span
          style={{
            fontSize: "13px",
            fontWeight: 600,
            color: color,
            letterSpacing: "0.2px",
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
