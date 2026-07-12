import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CanvasRaster from "@/components/CanvasRaster";

gsap.registerPlugin(ScrollTrigger);

export default function UpcomingSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    const elements = contentRef.current.querySelectorAll(".upcoming-animate");
    gsap.fromTo(
      elements,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 80%",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      id="upcoming"
      ref={sectionRef}
      style={{
        position: "relative",
        zIndex: 1,
        backgroundColor: "var(--near-black)",
      }}
    >
      <div
        ref={contentRef}
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "120px 5vw",
        }}
      >
        {/* Section header */}
        <div style={{ marginBottom: 64, textAlign: "center" }}>
          <div
            className="upcoming-animate"
            style={{
              fontFamily: '"Geist Mono", monospace',
              fontSize: 11,
              fontWeight: 400,
              letterSpacing: "0.2em",
              color: "var(--gold-muted)",
              marginBottom: 16,
              textTransform: "uppercase",
              opacity: 0,
            }}
          >
            RESEARCH &amp; DEVELOPMENT
          </div>
          <h2
            className="upcoming-animate"
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontSize: "clamp(36px, 4.5vw, 60px)",
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: "var(--white)",
              margin: 0,
              opacity: 0,
            }}
          >
            What is Coming Next
          </h2>
        </div>

        {/* Canvas Raster Typography Effect */}
        <div className="upcoming-animate" style={{ marginBottom: 80, opacity: 0 }}>
          <CanvasRaster />
        </div>

        {/* AI Plant Carer Product Teaser */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 64,
            alignItems: "center",
          }}
        >
          {/* Product Image */}
          <div className="upcoming-animate" style={{ opacity: 0 }}>
            <img
              src="/images/plant-carer-device.jpg"
              alt="AI Plant Carer Device"
              style={{
                width: "100%",
                borderRadius: 16,
                display: "block",
              }}
            />
          </div>

          {/* Product Info */}
          <div>
            <div
              className="upcoming-animate"
              style={{
                display: "inline-block",
                fontFamily: '"Geist Mono", monospace',
                fontSize: 11,
                fontWeight: 400,
                color: "var(--plant-green)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                border: "1px solid var(--plant-green-muted)",
                padding: "4px 12px",
                borderRadius: 4,
                marginBottom: 20,
                opacity: 0,
              }}
            >
              COMING SOON
            </div>

            <h3
              className="upcoming-animate"
              style={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: "clamp(28px, 3vw, 40px)",
                fontWeight: 400,
                lineHeight: 1.1,
                letterSpacing: "-0.01em",
                color: "var(--white)",
                margin: "0 0 12px 0",
                opacity: 0,
              }}
            >
              AI Plant Carer
            </h3>

            <div
              className="upcoming-animate"
              style={{
                fontFamily: '"Geist", sans-serif',
                fontSize: 36,
                fontWeight: 400,
                color: "var(--gold)",
                marginBottom: 20,
                opacity: 0,
              }}
            >
              $45
            </div>

            <p
              className="upcoming-animate"
              style={{
                fontFamily: '"Geist", sans-serif',
                fontSize: 18,
                fontWeight: 300,
                color: "var(--parchment)",
                lineHeight: 1.7,
                maxWidth: 520,
                margin: "0 0 28px 0",
                opacity: 0,
              }}
            >
              A compact AI-powered device that monitors and nurtures up to 20
              plants or 20,000 crops. Analyzes plant hormones, delivers precise
              nutrients, water, and calibrated sunlight — maximizing natural
              growth. In testing, it rescued a dying plant back to full health.
            </p>

            {/* Specs */}
            <div
              className="upcoming-animate"
              style={{
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
                marginBottom: 32,
                opacity: 0,
              }}
            >
              {["20 Plants", "20,000 Crops", "Hormone Analysis"].map(
                (spec) => (
                  <div
                    key={spec}
                    style={{
                      fontFamily: '"Geist Mono", monospace',
                      fontSize: 14,
                      color: "var(--plant-green-muted)",
                      border: "1px solid var(--plant-green-muted)",
                      padding: "8px 16px",
                      borderRadius: 6,
                    }}
                  >
                    {spec}
                  </div>
                )
              )}
            </div>

            {/* CTA */}
            <button
              className="upcoming-animate"
              style={{
                fontFamily: '"Geist", sans-serif',
                fontSize: 14,
                fontWeight: 400,
                color: "var(--gold)",
                backgroundColor: "transparent",
                border: "1px solid var(--gold)",
                padding: "14px 36px",
                borderRadius: 999,
                cursor: "pointer",
                transition:
                  "background-color 0.3s ease, color 0.3s ease",
                opacity: 0,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "var(--gold)";
                e.currentTarget.style.color = "var(--near-black)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = "var(--gold)";
              }}
            >
              Join Waitlist
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #upcoming .product-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
