import React from "react";

export default function EmailDraft({ email }) {
  return (
    <div
      className="animate-fade-slide-up"
      style={{
        background: "linear-gradient(145deg, #0e0e10, #111113)",
        border: "1px solid #27272a",
        borderRadius: "16px",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Top accent bar */}
      <div
        style={{
          height: "2px",
          background: "linear-gradient(90deg, #6366f1, #22c55e)",
        }}
      />

      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px 24px 0",
          marginBottom: "20px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              background: "rgba(99,102,241,0.1)",
              border: "1px solid rgba(99,102,241,0.25)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "15px",
            }}
          >
            ✉️
          </div>
          <div>
            <div
              style={{
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "0.8px",
                color: "#6366f1",
                textTransform: "uppercase",
              }}
            >
              Action Engine
            </div>
            <div style={{ fontSize: "11px", color: "#3f3f46" }}>
              AI‑generated outbound
            </div>
          </div>
        </div>

        {/* Auto tag */}
        <div
          style={{
            fontSize: "10px",
            fontWeight: 500,
            color: "#52525b",
            background: "#18181b",
            border: "1px solid #27272a",
            borderRadius: "4px",
            padding: "3px 8px",
            letterSpacing: "0.5px",
          }}
        >
          AUTO‑DRAFTED
        </div>
      </div>

      {/* Email content */}
      <div style={{ padding: "0 24px 24px" }}>
        {/* Email header fields */}
        <div
          style={{
            background: "#0d0d0f",
            border: "1px solid #1c1c1f",
            borderRadius: "10px",
            padding: "16px",
            marginBottom: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              paddingBottom: "10px",
              borderBottom: "1px solid #1c1c1f",
              marginBottom: "10px",
            }}
          >
            <span style={{ fontSize: "11px", color: "#3f3f46", width: "40px", flexShrink: 0 }}>
              To:
            </span>
            <span style={{ fontSize: "13px", color: "#71717a" }}>
              decision‑maker@acmecorp.com
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontSize: "11px", color: "#3f3f46", width: "40px", flexShrink: 0 }}>
              Sub:
            </span>
            <span
              style={{
                fontSize: "13px",
                color: "#d4d4d8",
                fontWeight: 500,
              }}
            >
              {email.subject}
            </span>
          </div>
        </div>

        {/* Body */}
        <div
          style={{
            background: "#0d0d0f",
            border: "1px solid #1c1c1f",
            borderRadius: "10px",
            padding: "20px",
            marginBottom: "20px",
          }}
        >
          <p
            style={{
              fontSize: "14px",
              lineHeight: 1.8,
              color: "#a1a1aa",
              margin: 0,
              whiteSpace: "pre-line",
            }}
          >
            {email.body}
          </p>
        </div>

        {/* CTA */}
        <button
          style={{
            width: "100%",
            padding: "14px 24px",
            background: "linear-gradient(135deg, #6366f1, #7c3aed)",
            border: "none",
            borderRadius: "10px",
            color: "#fff",
            fontSize: "14px",
            fontWeight: 600,
            letterSpacing: "0.2px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            transition: "opacity 0.15s, transform 0.15s",
            fontFamily: "inherit",
            boxShadow: "0 4px 24px rgba(99,102,241,0.35)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = "0.9";
            e.currentTarget.style.transform = "translateY(-1px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = "1";
            e.currentTarget.style.transform = "translateY(0)";
          }}
          onClick={() => alert("🚀 Email queued for your sales team!")}
        >
          <span>↗</span> Send to Sales Team
        </button>

        {/* Footer note */}
        <p
          style={{
            fontSize: "11px",
            color: "#3f3f46",
            textAlign: "center",
            margin: "12px 0 0",
          }}
        >
          Personalization tokens will be resolved before sending
        </p>
      </div>
    </div>
  );
}
