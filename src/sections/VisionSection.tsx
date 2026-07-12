import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NetworkCanvas from "@/components/NetworkCanvas";

gsap.registerPlugin(ScrollTrigger);

export default function VisionSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const elements = sectionRef.current.querySelectorAll(".vision-animate");
    gsap.fromTo(
      elements,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        zIndex: 1,
        backgroundColor: "var(--black)",
        overflow: "hidden",
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <NetworkCanvas particleCount={60} />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: 1200,
          margin: "0 auto",
          padding: "160px 5vw",
          width: "100%",
        }}
      >
        {/* Decorative top border */}
        <div
          className="vision-animate"
          style={{
            width: 80,
            height: 2,
            backgroundColor: "var(--gold)",
            marginBottom: 40,
            opacity: 0,
          }}
        />

        <div
          className="vision-animate"
          style={{
            fontFamily: '"Geist Mono", monospace',
            fontSize: 11,
            fontWeight: 400,
            letterSpacing: "0.25em",
            color: "var(--gold-muted)",
            marginBottom: 24,
            textTransform: "uppercase",
            opacity: 0,
          }}
        >
          Our Vision
        </div>

        <h2
          className="vision-animate"
          style={{
            fontFamily: '"DM Serif Display", serif',
            fontSize: "clamp(32px, 5vw, 56px)",
            fontWeight: 400,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            color: "var(--white)",
            margin: "0 0 40px 0",
            maxWidth: 800,
            opacity: 0,
          }}
        >
          Technology should solve{" "}
          <span style={{ color: "var(--gold)" }}>real problems</span> for real
          people.
        </h2>

        <p
          className="vision-animate"
          style={{
            fontFamily: '"Geist", sans-serif',
            fontSize: "clamp(16px, 1.4vw, 20px)",
            fontWeight: 300,
            lineHeight: 1.8,
            color: "var(--parchment)",
            maxWidth: 640,
            marginBottom: 60,
            opacity: 0,
          }}
        >
          Founded in India, FlashVerse Labs is a deep-tech company building
          products at the intersection of AI, healthcare, robotics, and
          sustainability. We don't chase trends — we identify the problems that
          will matter most in 2030 and build the solutions today.
        </p>

        {/* Value pillars */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 40,
          }}
        >
          {[
            {
              num: "01",
              title: "Impact First",
              desc: "Every product we build must measurably improve lives. No exceptions.",
            },
            {
              num: "02",
              title: "Future-Proof",
              desc: "We design for 2030, not 2026. Our technologies scale with time.",
            },
            {
              num: "03",
              title: "Open Innovation",
              desc: "We share knowledge, collaborate openly, and push humanity forward together.",
            },
          ].map((pillar) => (
            <div
              key={pillar.num}
              className="vision-animate"
              style={{
                padding: "32px 0",
                borderTop: "1px solid rgba(200, 169, 110, 0.15)",
                opacity: 0,
              }}
            >
              <div
                style={{
                  fontFamily: '"Geist Mono", monospace',
                  fontSize: 11,
                  color: "var(--gold)",
                  letterSpacing: "0.15em",
                  marginBottom: 16,
                }}
              >
                {pillar.num}
              </div>
              <h3
                style={{
                  fontFamily: '"DM Serif Display", serif',
                  fontSize: 24,
                  fontWeight: 400,
                  color: "var(--white)",
                  margin: "0 0 12px 0",
                }}
              >
                {pillar.title}
              </h3>
              <p
                style={{
                  fontFamily: '"Geist", sans-serif',
                  fontSize: 15,
                  fontWeight: 300,
                  color: "var(--parchment)",
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
