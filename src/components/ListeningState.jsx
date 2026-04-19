import React from "react";

// Animated waveform bars
function WaveformBars() {
  const delays = [0, 0.15, 0.3, 0.15, 0.0, 0.22, 0.08];
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "4px",
        height: "36px",
      }}
    >
      {delays.map((delay, i) => (
        <div
          key={i}
          style={{
            width: "3px",
            height: "100%",
            borderRadius: "2px",
            background: "#22c55e",
            transformOrigin: "center",
            animation: `waveform ${0.8 + Math.random() * 0.4}s ease-in-out ${delay}s infinite alternate`,
          }}
        />
      ))}
    </div>
  );
}

// Orbiting ring indicator
function ScanIndicator() {
  return (
    <div
      style={{
        position: "relative",
        width: "64px",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Outermost ring */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          border: "1px solid rgba(34,197,94,0.2)",
          animation: "pulse-ring 3s ease-in-out infinite",
        }}
      />
      {/* Middle ring */}
      <div
        style={{
          position: "absolute",
          inset: "10px",
          borderRadius: "50%",
          border: "1px solid rgba(34,197,94,0.35)",
          animation: "pulse-ring 3s ease-in-out 0.5s infinite",
        }}
      />
      {/* Core dot */}
      <div
        style={{
          width: "16px",
          height: "16px",
          borderRadius: "50%",
          background: "#22c55e",
          boxShadow: "0 0 16px rgba(34,197,94,0.8), 0 0 32px rgba(34,197,94,0.3)",
        }}
        className="animate-pulse-dot"
      />
    </div>
  );
}

export default function ListeningState() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        padding: "96px 24px 48px",
        gap: "0",
      }}
    >
      {/* Top badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          background: "rgba(34,197,94,0.06)",
          border: "1px solid rgba(34,197,94,0.2)",
          borderRadius: "20px",
          padding: "6px 14px",
          marginBottom: "48px",
        }}
        className="animate-fade-in"
      >
        <div
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: "#22c55e",
            boxShadow: "0 0 8px #22c55e",
          }}
          className="animate-pulse-dot"
        />
        <span
          style={{
            fontSize: "11px",
            fontWeight: 500,
            letterSpacing: "1.2px",
            color: "#22c55e",
            textTransform: "uppercase",
          }}
        >
          System Active
        </span>
      </div>

      {/* Main indicator */}
      <ScanIndicator />

      {/* Title */}
      <div style={{ marginTop: "40px", textAlign: "center" }}>
        <h1
          style={{
            fontSize: "clamp(32px, 5vw, 52px)",
            fontWeight: 700,
            letterSpacing: "-1.5px",
            color: "#fafafa",
            margin: "0 0 16px",
            lineHeight: 1.1,
          }}
          className="animate-fade-in"
        >
          SwitchSignal
        </h1>
        <p
          style={{
            fontSize: "16px",
            color: "#52525b",
            margin: 0,
            fontWeight: 400,
            lineHeight: 1.6,
            maxWidth: "360px",
          }}
          className="animate-fade-in"
        >
          Monitoring real‑time operational signals across companies
        </p>
      </div>

      {/* Waveform */}
      <div style={{ marginTop: "56px", opacity: 0.6 }}>
        <WaveformBars />
      </div>

      {/* Data stream ticker */}
      <div
        style={{
          marginTop: "48px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          alignItems: "center",
        }}
      >
        {[
          "Scanning LinkedIn job postings…",
          "Monitoring vendor churn signals…",
          "Analyzing hiring patterns…",
        ].map((text, i) => (
          <div
            key={i}
            style={{
              fontSize: "11px",
              color: "#3f3f46",
              fontFamily: "monospace",
              animation: `fade-in 0.5s ease ${i * 0.4}s both`,
              letterSpacing: "0.3px",
            }}
          >
            <span style={{ color: "#22c55e", marginRight: "8px" }}>›</span>
            {text}
          </div>
        ))}
      </div>
    </div>
  );
}
