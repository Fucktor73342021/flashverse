import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function HeroSection() {
  const contentRef = useRef<HTMLDivElement>(null);
  const decorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;
    const els = contentRef.current.querySelectorAll(".hero-animate");
    gsap.fromTo(
      els,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
        delay: 0.3,
      }
    );

    // Decorative elements
    if (decorRef.current) {
      const decors = decorRef.current.querySelectorAll(".decor-line");
      gsap.fromTo(
        decors,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.5,
          stagger: 0.3,
          ease: "power3.out",
          delay: 0.8,
        }
      );
    }
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        zIndex: 1,
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        padding: "0 5vw",
        overflow: "hidden",
      }}
    >
      {/* Decorative vertical lines */}
      <div
        ref={decorRef}
        style={{
          position: "absolute",
          right: "8vw",
          top: 0,
          bottom: 0,
          display: "flex",
          gap: 40,
          pointerEvents: "none",
        }}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="decor-line"
            style={{
              width: 1,
              height: "100%",
              background: `linear-gradient(to bottom, transparent 0%, rgba(200,169,110,${0.05 + i * 0.04}) 30%, rgba(200,169,110,${0.1 + i * 0.05}) 70%, transparent 100%)`,
              transformOrigin: "top",
            }}
          />
        ))}
      </div>

      <div
        ref={contentRef}
        style={{
          maxWidth: 640,
          position: "relative",
        }}
      >
        {/* Label */}
        <div
          className="hero-animate"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 32,
            opacity: 0,
          }}
        >
          <div
            style={{
              width: 48,
              height: 1,
              backgroundColor: "var(--gold-muted)",
            }}
          />
          <span
            style={{
              fontFamily: '"Geist Mono", monospace',
              fontSize: 11,
              fontWeight: 400,
              letterSpacing: "0.25em",
              color: "var(--gold-muted)",
              textTransform: "uppercase",
            }}
          >
            FlashVerse Labs — India
          </span>
        </div>

        {/* Main headline */}
        <h1
          className="hero-animate"
          style={{
            fontFamily: '"DM Serif Display", serif',
            fontSize: "clamp(48px, 7vw, 84px)",
            fontWeight: 400,
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
            color: "var(--white)",
            margin: 0,
            textShadow: "0 4px 40px rgba(0,0,0,0.5)",
            opacity: 0,
          }}
        >
          We Engineer
          <br />
          <span style={{ color: "var(--gold)" }}>Tomorrow</span>
        </h1>

        {/* Subheadline */}
        <p
          className="hero-animate"
          style={{
            fontFamily: '"Geist", sans-serif',
            fontSize: "clamp(16px, 1.5vw, 20px)",
            fontWeight: 300,
            lineHeight: 1.8,
            color: "var(--parchment)",
            maxWidth: 480,
            marginTop: 32,
            marginBottom: 48,
            textShadow: "0 2px 20px rgba(15, 15, 15, 0.8)",
            opacity: 0,
          }}
        >
          From life-saving healthcare to AI-powered agriculture, we build
          breakthrough technologies that reshape how humanity lives, heals, and
          grows.
        </p>

        {/* CTA row */}
        <div
          className="hero-animate"
          style={{
            display: "flex",
            gap: 20,
            alignItems: "center",
            opacity: 0,
          }}
        >
          <button
            onClick={() => {
              const el = document.getElementById("live-products");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            style={{
              fontFamily: '"Geist", sans-serif',
              fontSize: 14,
              fontWeight: 400,
              backgroundColor: "var(--gold)",
              color: "var(--near-black)",
              padding: "16px 40px",
              borderRadius: 999,
              border: "none",
              cursor: "pointer",
              transition: "all 0.3s ease",
              letterSpacing: "0.02em",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--gold-bright)";
              e.currentTarget.style.boxShadow =
                "0 0 40px rgba(224, 201, 152, 0.4)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "var(--gold)";
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Explore Our Work
          </button>
          <button
            onClick={() => {
              const el = document.getElementById("research-pipeline");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            style={{
              fontFamily: '"Geist", sans-serif',
              fontSize: 14,
              fontWeight: 400,
              color: "var(--gold)",
              backgroundColor: "transparent",
              padding: "16px 40px",
              borderRadius: 999,
              border: "1px solid var(--gold-muted)",
              cursor: "pointer",
              transition: "all 0.3s ease",
              letterSpacing: "0.02em",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--gold)";
              e.currentTarget.style.backgroundColor = "rgba(200,169,110,0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--gold-muted)";
              e.currentTarget.style.backgroundColor = "transparent";
            }}
          >
            Research Pipeline
          </button>
        </div>

        {/* Stats row */}
        <div
          className="hero-animate"
          style={{
            display: "flex",
            gap: 48,
            marginTop: 80,
            opacity: 0,
          }}
        >
          {[
            { value: "1M+", label: "Lives Touched" },
            { value: "50+", label: "Cities" },
            { value: "7", label: "Products" },
          ].map((stat) => (
            <div key={stat.label}>
              <div
                style={{
                  fontFamily: '"DM Serif Display", serif',
                  fontSize: 36,
                  color: "var(--gold)",
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: '"Geist", sans-serif',
                  fontSize: 12,
                  color: "var(--gold-muted)",
                  marginTop: 8,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          animation: "pulse 2s ease-in-out infinite",
        }}
      >
        <span
          style={{
            fontFamily: '"Geist Mono", monospace',
            fontSize: 10,
            letterSpacing: "0.15em",
            color: "var(--gold-muted)",
            textTransform: "uppercase",
          }}
        >
          Scroll
        </span>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--gold-muted)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </section>
  );
}
