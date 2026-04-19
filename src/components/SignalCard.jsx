import React from "react";

export default function SignalCard({ signal, onClick, isExpanded }) {
  return (
    <div
      onClick={onClick}
      className="animate-fade-slide-up"
      style={{
        width: "100%",
        maxWidth: "680px",
        background: "#111113",
        border: "1px solid #27272a",
        borderRadius: "16px",
        padding: "24px",
        cursor: "pointer",
        transition: "border-color 0.2s ease, transform 0.15s ease",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "#3f3f46";
        e.currentTarget.style.transform = "translateY(-1px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "#27272a";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {/* Subtle gradient overlay top */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(34,197,94,0.4), transparent)",
        }}
      />

      {/* Header row */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          marginBottom: "18px",
        }}
      >
        {/* Signal badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "7px",
            background: "rgba(34,197,94,0.08)",
            border: "1px solid rgba(34,197,94,0.25)",
            borderRadius: "20px",
            padding: "4px 12px",
          }}
        >
          <span style={{ fontSize: "10px" }}>⚡</span>
          <span
            style={{
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.8px",
              color: "#22c55e",
              textTransform: "uppercase",
            }}
          >
            Signal Detected
          </span>
        </div>

        {/* Timestamp */}
        <span style={{ fontSize: "11px", color: "#3f3f46" }}>
          Just now
        </span>
      </div>

      {/* Company */}
      <div style={{ marginBottom: "12px" }}>
        <h2
          style={{
            fontSize: "22px",
            fontWeight: 700,
            letterSpacing: "-0.5px",
            color: "#fafafa",
            margin: "0 0 4px",
          }}
        >
          {signal.company}
        </h2>
        <p
          style={{
            fontSize: "14px",
            color: "#a1a1aa",
            margin: 0,
            lineHeight: 1.5,
          }}
        >
          {signal.event}
        </p>
      </div>

      {/* Meta row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          paddingTop: "16px",
          borderTop: "1px solid #1c1c1f",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ fontSize: "11px", color: "#3f3f46" }}>Previous</span>
          <span
            style={{
              fontSize: "11px",
              fontWeight: 500,
              color: "#71717a",
              background: "#18181b",
              border: "1px solid #27272a",
              borderRadius: "6px",
              padding: "2px 8px",
            }}
          >
            {signal.previous_stack}
          </span>
        </div>

        <div style={{ display: "flex", gap: "6px" }}>
          {signal.signals.map((s, i) => (
            <div
              key={i}
              style={{
                fontSize: "10px",
                color: "#52525b",
                background: "#18181b",
                border: "1px solid #1c1c1f",
                borderRadius: "4px",
                padding: "2px 7px",
              }}
            >
              {i === 0 ? "Job Post" : "Churn Signal"}
            </div>
          ))}
        </div>

        {/* Expand indicator */}
        <div style={{ marginLeft: "auto" }}>
          <span
            style={{
              fontSize: "11px",
              color: "#3f3f46",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              transition: "color 0.2s",
            }}
          >
            {isExpanded ? "↑ Collapse" : "↓ Expand"}
          </span>
        </div>
      </div>
    </div>
  );
}
