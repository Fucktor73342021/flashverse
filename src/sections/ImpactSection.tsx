import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NetworkCanvas from "@/components/NetworkCanvas";

gsap.registerPlugin(ScrollTrigger);

function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
}: {
  target: number;
  suffix?: string;
  prefix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!ref.current) return;

    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start: "top 85%",
      onEnter: () => {
        if (hasAnimated.current) return;
        hasAnimated.current = true;

        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => {
            setCount(Math.floor(obj.val));
          },
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, [target]);

  return (
    <div ref={ref}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </div>
  );
}

const stats = [
  {
    value: 1000000,
    prefix: "",
    suffix: "+",
    label: "Lives Impacted by 2030",
  },
  { value: 50, prefix: "", suffix: "+", label: "Countries Targeted" },
  { value: 7, prefix: "", suffix: "", label: "Breakthrough Products" },
  { value: 500, prefix: "", suffix: "+", label: "Cities in India" },
];

export default function ImpactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const elements = sectionRef.current.querySelectorAll(".impact-animate");
    gsap.fromTo(
      elements,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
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
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <NetworkCanvas particleCount={50} />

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
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <div
            className="impact-animate"
            style={{
              fontFamily: '"Geist Mono", monospace',
              fontSize: 11,
              fontWeight: 400,
              letterSpacing: "0.25em",
              color: "var(--gold)",
              marginBottom: 20,
              textTransform: "uppercase",
              opacity: 0,
            }}
          >
            Our Impact
          </div>
          <h2
            className="impact-animate"
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontSize: "clamp(32px, 4vw, 48px)",
              fontWeight: 400,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              color: "var(--white)",
              margin: 0,
              opacity: 0,
            }}
          >
            Designed for <span style={{ color: "var(--gold)" }}>scale</span>
          </h2>
        </div>

        {/* Stats grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 40,
            marginBottom: 80,
          }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="impact-animate"
              style={{
                textAlign: "center",
                padding: "40px 24px",
                borderRadius: 16,
                backgroundColor: "rgba(37, 37, 37, 0.5)",
                border: "1px solid rgba(200, 169, 110, 0.08)",
                opacity: 0,
              }}
            >
              <div
                style={{
                  fontFamily: '"DM Serif Display", serif',
                  fontSize: "clamp(36px, 4vw, 56px)",
                  color: "var(--gold)",
                  lineHeight: 1,
                  marginBottom: 12,
                }}
              >
                <AnimatedCounter
                  target={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </div>
              <div
                style={{
                  fontFamily: '"Geist Mono", monospace',
                  fontSize: 11,
                  color: "var(--gold-muted)",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div
          className="impact-animate"
          style={{
            textAlign: "center",
            maxWidth: 700,
            margin: "0 auto",
            padding: "60px 40px",
            borderRadius: 20,
            border: "1px solid rgba(200, 169, 110, 0.1)",
            background:
              "linear-gradient(135deg, rgba(37,37,37,0.3) 0%, rgba(26,26,26,0.5) 100%)",
            position: "relative",
            opacity: 0,
          }}
        >
          {/* Decorative quote mark */}
          <div
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontSize: 120,
              color: "var(--gold)",
              opacity: 0.1,
              lineHeight: 0.5,
              position: "absolute",
              top: 20,
              left: 30,
            }}
          >
            &ldquo;
          </div>
          <p
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontSize: "clamp(20px, 2.5vw, 28px)",
              fontWeight: 400,
              color: "var(--white)",
              lineHeight: 1.5,
              margin: "0 0 24px 0",
              fontStyle: "italic",
            }}
          >
            The future is not something that happens to us. It is something we
            build, one line of code at a time.
          </p>
          <div
            style={{
              fontFamily: '"Geist Mono", monospace',
              fontSize: 12,
              color: "var(--gold-muted)",
              letterSpacing: "0.15em",
            }}
          >
            — FLASHVERSE LABS TEAM
          </div>
        </div>
      </div>
    </section>
  );
}
