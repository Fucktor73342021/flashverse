import { type ReactNode } from "react";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  accentBorder?: string;
}

export default function FeatureCard({
  icon,
  title,
  description,
  accentBorder,
}: FeatureCardProps) {
  return (
    <div
      className="feature-card"
      style={{
        backgroundColor: "var(--surface)",
        borderRadius: 16,
        padding: "36px 32px",
        border: accentBorder
          ? `1px solid rgba(200, 169, 110, 0.08)`
          : "1px solid rgba(200, 169, 110, 0.08)",
        borderLeft: accentBorder
          ? `3px solid ${accentBorder}`
          : "1px solid rgba(200, 169, 110, 0.08)",
        transition:
          "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        cursor: "default",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.boxShadow = "0 16px 48px rgba(0,0,0,0.4)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Subtle gradient overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 100,
          height: 100,
          background:
            "radial-gradient(circle at top right, rgba(200,169,110,0.03) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ marginBottom: 20, position: "relative", zIndex: 1 }}>
        {icon}
      </div>
      <h3
        style={{
          fontFamily: '"DM Serif Display", serif',
          fontSize: 20,
          fontWeight: 400,
          color: "var(--white)",
          margin: "0 0 12px 0",
          position: "relative",
          zIndex: 1,
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontFamily: '"Geist", sans-serif',
          fontSize: 14,
          fontWeight: 300,
          color: "var(--parchment)",
          lineHeight: 1.6,
          margin: 0,
          position: "relative",
          zIndex: 1,
        }}
      >
        {description}
      </p>
    </div>
  );
}
