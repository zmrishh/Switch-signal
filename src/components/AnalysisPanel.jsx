import React from "react";
import ScoreDisplay from "./ScoreDisplay.jsx";
import Timeline from "./Timeline.jsx";
import EmailDraft from "./EmailDraft.jsx";

export default function AnalysisPanel({ signal }) {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: "680px",
        animation: "fade-slide-up 0.6s cubic-bezier(0.16,1,0.3,1) 0.1s both",
      }}
    >
      {/* ── Row 1: Score + AI Reasoning ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "auto 1fr",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        {/* Score card */}
        <div
          style={{
            background: "#111113",
            border: "1px solid #27272a",
            borderRadius: "16px",
            padding: "28px 24px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minWidth: "180px",
          }}
        >
          <ScoreDisplay score={signal.score} label={signal.label} />
        </div>

        {/* AI Reasoning card */}
        <div
          style={{
            background: "#111113",
            border: "1px solid #27272a",
            borderRadius: "16px",
            padding: "24px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "16px",
            }}
          >
            <div
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#6366f1",
                boxShadow: "0 0 8px #6366f1",
              }}
            />
            <span
              style={{
                fontSize: "11px",
                fontWeight: 500,
                letterSpacing: "1px",
                color: "#52525b",
                textTransform: "uppercase",
              }}
            >
              AI Reasoning
            </span>
          </div>

          {/* Signals list */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "16px" }}>
            {signal.signals.map((s, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  background: "#0d0d0f",
                  border: "1px solid #1c1c1f",
                  borderRadius: "8px",
                  padding: "8px 12px",
                }}
              >
                <span style={{ color: "#22c55e", fontSize: "12px" }}>✓</span>
                <span style={{ fontSize: "13px", color: "#a1a1aa" }}>{s}</span>
              </div>
            ))}
          </div>

          {/* Reasoning text */}
          <div
            style={{
              background: "rgba(99,102,241,0.04)",
              border: "1px solid rgba(99,102,241,0.12)",
              borderRadius: "10px",
              padding: "14px",
              flex: 1,
            }}
          >
            <p
              style={{
                fontSize: "13px",
                lineHeight: 1.7,
                color: "#71717a",
                margin: 0,
                fontStyle: "italic",
              }}
            >
              "{signal.reasoning}"
            </p>
          </div>
        </div>
      </div>

      {/* ── Row 2: Timeline ── */}
      <div
        style={{
          background: "#111113",
          border: "1px solid #27272a",
          borderRadius: "16px",
          padding: "24px",
          marginBottom: "20px",
        }}
      >
        <Timeline items={signal.timeline} />
      </div>

      {/* ── Row 3: Email Draft ── */}
      <EmailDraft email={signal.email} />
    </div>
  );
}
