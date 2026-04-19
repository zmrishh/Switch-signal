import React from "react";

export default function Timeline({ items }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
      <div
        style={{
          fontSize: "11px",
          fontWeight: 500,
          letterSpacing: "1px",
          color: "#52525b",
          textTransform: "uppercase",
          marginBottom: "20px",
        }}
      >
        Signal Timeline
      </div>

      <div style={{ position: "relative" }}>
        {/* Vertical line */}
        <div
          style={{
            position: "absolute",
            left: "19px",
            top: "8px",
            bottom: "8px",
            width: "1px",
            background: "linear-gradient(180deg, #22c55e33, #27272a)",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {items.map((item, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "16px",
                paddingBottom: i < items.length - 1 ? "24px" : "0",
                animation: `stagger-in 0.4s cubic-bezier(0.16,1,0.3,1) ${i * 0.12}s both`,
              }}
            >
              {/* Node */}
              <div
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  background: i === 0 ? "rgba(34,197,94,0.1)" : "#111113",
                  border: `1px solid ${i === 0 ? "rgba(34,197,94,0.4)" : "#27272a"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  fontSize: "16px",
                  zIndex: 1,
                  position: "relative",
                  boxShadow: i === 0 ? "0 0 12px rgba(34,197,94,0.15)" : "none",
                }}
              >
                {item.icon}
              </div>

              {/* Content */}
              <div style={{ paddingTop: "8px" }}>
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 600,
                    color: "#22c55e",
                    letterSpacing: "0.4px",
                    marginBottom: "2px",
                    textTransform: "uppercase",
                  }}
                >
                  {item.day}
                </div>
                <div
                  style={{
                    fontSize: "14px",
                    color: i === items.length - 1 ? "#a1a1aa" : "#fafafa",
                    fontWeight: i === items.length - 1 ? 400 : 500,
                  }}
                >
                  {item.event}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
