import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const timelineEvents = [
  {
    year: "2026 Q2",
    title: "FlashMed 2.0",
    description:
      "Major platform expansion: AI symptom checker, telemedicine video calls, and pharmacy network reaching 500+ cities across India.",
    status: "In Development",
    color: "var(--gold)",
  },
  {
    year: "2026 Q4",
    title: "AI Plant Carer Launch",
    description:
      "Global rollout of the $45 smart gardening device. Partnerships with agricultural ministries for large-scale crop deployment.",
    status: "Production Ready",
    color: "var(--plant-green)",
  },
  {
    year: "2027 Q2",
    title: "NeuroLink Band Release",
    description:
      "First consumer brain-computer interface. FDA approval for focus enhancement and stress management applications.",
    status: "Clinical Trials",
    color: "var(--gold)",
  },
  {
    year: "2027 Q4",
    title: "AquaGen + BioSync",
    description:
      "Dual launch: atmospheric water harvesting for drought regions and subdermal health monitoring chips. Pilot programs in 10 countries.",
    status: "R&D Phase",
    color: "#6ec8d8",
  },
  {
    year: "2028 Q3",
    title: "FlashGrid Network",
    description:
      "Autonomous drone delivery network operational in 50 Indian cities. 10-minute delivery for emergency medical supplies.",
    status: "Partner Program",
    color: "var(--gold)",
  },
  {
    year: "2029 Q2",
    title: "SolarSkin Global",
    description:
      "Spray-on solar coating available worldwide. Target: 10 million square meters of surface converted to solar generation.",
    status: "Patent Pending",
    color: "#d8c86e",
  },
  {
    year: "2030",
    title: "FlashCompanion",
    description:
      "Humanoid AI companion robots for elderly care and home management. The culmination of a decade of AI and robotics research.",
    status: "Concept Phase",
    color: "var(--gold-muted)",
  },
];

export default function VisionTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const eventsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!eventsRef.current) return;
    const events = eventsRef.current.querySelectorAll(".timeline-event");
    events.forEach((event, i) => {
      gsap.fromTo(
        event,
        { opacity: 0, x: i % 2 === 0 ? -40 : 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: event,
            start: "top 85%",
          },
        }
      );
    });

    // Animate the timeline line
    const line = eventsRef.current.querySelector(".timeline-line");
    if (line) {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: eventsRef.current,
            start: "top 70%",
            end: "bottom 50%",
            scrub: 1,
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="vision-timeline"
      ref={sectionRef}
      style={{
        position: "relative",
        zIndex: 1,
        backgroundColor: "var(--near-black)",
      }}
    >
      {/* Gold accent line */}
      <div
        style={{
          height: 1,
          background:
            "linear-gradient(90deg, transparent 0%, var(--gold-muted) 30%, var(--gold) 50%, var(--gold-muted) 70%, transparent 100%)",
          opacity: 0.2,
        }}
      />

      <div
        style={{
          maxWidth: 1000,
          margin: "0 auto",
          padding: "160px 5vw",
        }}
      >
        {/* Section header */}
        <div style={{ textAlign: "center", marginBottom: 100 }}>
          <div
            style={{
              fontFamily: '"Geist Mono", monospace',
              fontSize: 11,
              fontWeight: 400,
              letterSpacing: "0.25em",
              color: "var(--gold)",
              marginBottom: 20,
              textTransform: "uppercase",
            }}
          >
            Roadmap
          </div>
          <h2
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontSize: "clamp(40px, 5vw, 64px)",
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: "var(--white)",
              margin: 0,
            }}
          >
            Vision <span style={{ color: "var(--gold)" }}>2030</span>
          </h2>
          <p
            style={{
              fontFamily: '"Geist", sans-serif',
              fontSize: 18,
              fontWeight: 300,
              color: "var(--parchment)",
              marginTop: 20,
              maxWidth: 500,
              margin: "20px auto 0",
              lineHeight: 1.7,
            }}
          >
            Our phased approach to building the technologies that will define
            the next decade.
          </p>
        </div>

        {/* Timeline */}
        <div
          ref={eventsRef}
          style={{ position: "relative", padding: "0 20px" }}
        >
          {/* Center line */}
          <div
            className="timeline-line"
            style={{
              position: "absolute",
              left: "50%",
              top: 0,
              bottom: 0,
              width: 1,
              background:
                "linear-gradient(to bottom, transparent 0%, var(--gold-muted) 10%, var(--gold-muted) 90%, transparent 100%)",
              transformOrigin: "top",
            }}
          />

          {/* Events */}
          {timelineEvents.map((event, i) => (
            <div
              key={event.year}
              className="timeline-event"
              style={{
                display: "flex",
                justifyContent: i % 2 === 0 ? "flex-start" : "flex-end",
                marginBottom: i === timelineEvents.length - 1 ? 0 : 60,
                position: "relative",
                opacity: 0,
              }}
            >
              {/* Dot on the line */}
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: 24,
                  transform: "translateX(-50%)",
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  backgroundColor: event.color,
                  boxShadow: `0 0 20px ${String(event.color).replace(")", ", 0.4)")}`,
                  zIndex: 2,
                }}
              />

              {/* Content card */}
              <div
                style={{
                  width: "calc(50% - 50px)",
                  padding: 32,
                  borderRadius: 16,
                  backgroundColor: "var(--surface)",
                  border: "1px solid rgba(200, 169, 110, 0.08)",
                  position: "relative",
                }}
              >
                {/* Arrow pointing to center */}
                <div
                  style={{
                    position: "absolute",
                    top: 20,
                    [i % 2 === 0 ? "right" : "left"]: -8,
                    width: 0,
                    height: 0,
                    borderTop: "8px solid transparent",
                    borderBottom: "8px solid transparent",
                    [i % 2 === 0
                      ? "borderLeft"
                      : "borderRight"]: `8px solid var(--surface)`,
                  }}
                />

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    marginBottom: 12,
                  }}
                >
                  <span
                    style={{
                      fontFamily: '"Geist Mono", monospace',
                      fontSize: 13,
                      fontWeight: 400,
                      color: event.color,
                      letterSpacing: "0.05em",
                    }}
                  >
                    {event.year}
                  </span>
                  <span
                    style={{
                      fontFamily: '"Geist Mono", monospace',
                      fontSize: 9,
                      color: event.color,
                      border: `1px solid ${String(event.color).replace(")", ", 0.3)")}`,
                      padding: "2px 8px",
                      borderRadius: 4,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {event.status}
                  </span>
                </div>
                <h3
                  style={{
                    fontFamily: '"DM Serif Display", serif',
                    fontSize: 22,
                    fontWeight: 400,
                    color: "var(--white)",
                    margin: "0 0 10px 0",
                  }}
                >
                  {event.title}
                </h3>
                <p
                  style={{
                    fontFamily: '"Geist", sans-serif',
                    fontSize: 14,
                    fontWeight: 300,
                    color: "var(--parchment)",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {event.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
