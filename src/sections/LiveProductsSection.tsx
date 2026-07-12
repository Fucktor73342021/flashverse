import { useEffect, useRef } from "react";
import { Link } from "react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FeatureCard from "@/components/FeatureCard";

gsap.registerPlugin(ScrollTrigger);

// Leonardo-style SVG icons
function DeliveryIcon() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      stroke="var(--gold)"
      strokeWidth="1.2"
      strokeLinecap="round"
    >
      <ellipse cx="24" cy="28" rx="14" ry="8" />
      <path d="M10 28 L10 20 Q10 12 24 12 Q38 12 38 20 L38 28" />
      <line x1="24" y1="4" x2="24" y2="12" />
      <line x1="20" y1="6" x2="28" y2="6" />
      <path
        d="M18 32 L18 36 M24 34 L24 38 M30 32 L30 36"
        strokeDasharray="2 2"
      />
    </svg>
  );
}

function DoctorIcon() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      stroke="var(--gold)"
      strokeWidth="1.2"
      strokeLinecap="round"
    >
      <circle cx="24" cy="16" r="8" />
      <path d="M8 42 Q8 30 24 30 Q40 30 40 42" />
      <circle cx="38" cy="12" r="6" />
      <line x1="38" y1="9" x2="38" y2="15" />
      <line x1="35" y1="12" x2="41" y2="12" />
      <line x1="14" y1="18" x2="20" y2="18" strokeDasharray="1 2" />
    </svg>
  );
}

function LabIcon() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      stroke="var(--gold)"
      strokeWidth="1.2"
      strokeLinecap="round"
    >
      <path d="M16 6 L16 18 L8 40 Q8 44 12 44 L36 44 Q40 44 40 40 L32 18 L32 6" />
      <line x1="12" y1="6" x2="36" y2="6" />
      <line x1="20" y1="6" x2="20" y2="18" strokeDasharray="2 2" />
      <line x1="28" y1="6" x2="28" y2="18" strokeDasharray="2 2" />
      <path d="M14 34 Q24 38 34 34" />
    </svg>
  );
}

function BloodIcon() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      stroke="var(--gold)"
      strokeWidth="1.2"
      strokeLinecap="round"
    >
      <path d="M24 6 Q24 6 12 22 Q6 30 12 38 Q16 44 24 44 Q32 44 36 38 Q42 30 36 22 Q24 6 24 6Z" />
      <circle cx="24" cy="30" r="8" stroke="var(--error-red)" />
      <line x1="20" y1="30" x2="28" y2="30" stroke="var(--error-red)" />
      <line x1="24" y1="26" x2="24" y2="34" stroke="var(--error-red)" />
      <circle cx="38" cy="12" r="5" strokeDasharray="2 2" />
      <circle cx="10" cy="14" r="3" strokeDasharray="1 2" />
    </svg>
  );
}

const features = [
  {
    icon: <DeliveryIcon />,
    title: "10-Min Delivery",
    description:
      "Emergency medicines delivered to your doorstep in 10 minutes. Our hyperlocal network ensures life-saving drugs never arrive late.",
  },
  {
    icon: <DoctorIcon />,
    title: "Doctor Appointments",
    description:
      "Book consultations from home. See your exact appointment time — no more waiting rooms, no more uncertainty.",
  },
  {
    icon: <LabIcon />,
    title: "Lab Tests at Home",
    description:
      "Schedule diagnostic tests from your couch. Certified phlebotomists collect samples — results delivered digitally.",
  },
  {
    icon: <BloodIcon />,
    title: "Blood SOS",
    description:
      "Urgent blood need? Find compatible donors within 5km radius in real-time. Same blood group, immediate response.",
    accentBorder: "var(--error-red)",
  },
];

const appScreens = [
  {
    src: "/images/flashmed-delivery.jpg",
    label: "10-Min Medicine Delivery",
    color: "var(--gold)",
  },
  {
    src: "/images/flashmed-doctor.jpg",
    label: "Doctor Appointments",
    color: "var(--gold)",
  },
  {
    src: "/images/flashmed-lab.jpg",
    label: "Lab Tests at Home",
    color: "var(--gold)",
  },
  {
    src: "/images/flashmed-blood.jpg",
    label: "Blood SOS Emergency",
    color: "var(--error-red)",
  },
];

export default function LiveProductsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Feature cards entrance
    if (gridRef.current) {
      const cards = gridRef.current.querySelectorAll(".feature-card");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
          },
        }
      );
    }

    // Gallery phones entrance
    if (galleryRef.current) {
      const phones = galleryRef.current.querySelectorAll(".phone-mockup");
      gsap.fromTo(
        phones,
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: galleryRef.current,
            start: "top 75%",
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="live-products"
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
          maxWidth: 1400,
          margin: "0 auto",
          padding: "160px 5vw",
        }}
      >
        {/* Section header */}
        <div
          style={{
            marginBottom: 80,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: 32,
          }}
        >
          <div>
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
              Live Product
            </div>
            <Link
              to="/products/flashmed"
              style={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: "clamp(40px, 5vw, 64px)",
                fontWeight: 400,
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                color: "var(--white)",
                margin: 0,
                textDecoration: "none",
                display: "inline-block",
                transition: "color 0.3s ease",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--gold)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--white)")}
            >
              FlashMed
            </Link>
            <p
              style={{
                fontFamily: '"Geist", sans-serif',
                fontSize: "clamp(18px, 1.8vw, 24px)",
                fontWeight: 300,
                color: "var(--parchment)",
                margin: "16px 0 0 0",
                maxWidth: 500,
              }}
            >
              Healthcare in your hands. India's fastest medical response
              platform.
            </p>
          </div>

          <div style={{ display: "flex", gap: 40 }}>
            {[
              { value: "10", unit: "min", desc: "Delivery" },
              { value: "5", unit: "km", desc: "Donor Radius" },
            ].map((stat) => (
              <div key={stat.desc} style={{ textAlign: "center" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                  <span
                    style={{
                      fontFamily: '"DM Serif Display", serif',
                      fontSize: 48,
                      color: "var(--gold)",
                      lineHeight: 1,
                    }}
                  >
                    {stat.value}
                  </span>
                  <span
                    style={{
                      fontFamily: '"Geist", sans-serif',
                      fontSize: 14,
                      color: "var(--gold-muted)",
                    }}
                  >
                    {stat.unit}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: '"Geist Mono", monospace',
                    fontSize: 10,
                    color: "var(--gold-muted)",
                    marginTop: 4,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                >
                  {stat.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Feature Grid */}
        <div
          ref={gridRef}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 24,
            marginBottom: 120,
          }}
        >
          {features.map((f, i) => (
            <FeatureCard key={i} {...f} />
          ))}
        </div>

        {/* App Showcase Gallery */}
        <div style={{ marginBottom: 40 }}>
          <div
            style={{
              fontFamily: '"Geist Mono", monospace',
              fontSize: 11,
              fontWeight: 400,
              letterSpacing: "0.25em",
              color: "var(--gold-muted)",
              marginBottom: 32,
              textTransform: "uppercase",
            }}
          >
            App Screenshots
          </div>
        </div>

        <div
          ref={galleryRef}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 24,
          }}
        >
          {appScreens.map((screen, i) => (
            <div
              key={i}
              className="phone-mockup"
              style={{
                position: "relative",
                borderRadius: 20,
                overflow: "hidden",
                border: `1px solid rgba(200, 169, 110, 0.12)`,
                backgroundColor: "var(--surface)",
                padding: "12px 12px 0 12px",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
                e.currentTarget.style.boxShadow = `0 24px 60px rgba(0,0,0,0.5), 0 0 40px ${String(screen.color).replace(")", ", 0.1)")}`;
                e.currentTarget.style.borderColor = String(screen.color).replace(")", ", 0.3)");
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.borderColor = "rgba(200, 169, 110, 0.12)";
              }}
            >
              {/* Phone notch */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginBottom: 8,
                }}
              >
                <div
                  style={{
                    width: 60,
                    height: 4,
                    backgroundColor: "var(--surface-light)",
                    borderRadius: 2,
                  }}
                />
              </div>
              <img
                src={screen.src}
                alt={screen.label}
                style={{
                  width: "100%",
                  aspectRatio: "9/16",
                  objectFit: "cover",
                  borderRadius: "12px 12px 0 0",
                  display: "block",
                }}
              />
              {/* Label bar */}
              <div
                style={{
                  padding: "16px 8px",
                  textAlign: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: '"Geist", sans-serif',
                    fontSize: 13,
                    fontWeight: 400,
                    color: "var(--parchment)",
                  }}
                >
                  {screen.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Download CTA */}
        <div
          style={{
            marginTop: 80,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              padding: "24px 40px",
              borderRadius: 16,
              border: "1px solid rgba(200, 169, 110, 0.15)",
              backgroundColor: "rgba(37, 37, 37, 0.5)",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: '"Geist", sans-serif',
                  fontSize: 14,
                  color: "var(--parchment)",
                  marginBottom: 4,
                }}
              >
                Available on Play Store
              </div>
              <div
                style={{
                  fontFamily: '"DM Serif Display", serif',
                  fontSize: 20,
                  color: "var(--white)",
                }}
              >
                Download FlashMed
              </div>
            </div>
            <Link
              to="/products/flashmed"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontFamily: '"Geist", sans-serif',
                fontSize: 13,
                fontWeight: 400,
                color: "var(--near-black)",
                backgroundColor: "var(--gold)",
                padding: "12px 28px",
                borderRadius: 999,
                textDecoration: "none",
                transition: "all 0.3s ease",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "var(--gold-bright)";
                e.currentTarget.style.boxShadow =
                  "0 0 30px rgba(224, 201, 152, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "var(--gold)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M3 20.5V3.5C3 2.91 3.34 2.39 3.84 2.15L13.69 12L3.84 21.85C3.34 21.6 3 21.09 3 20.5ZM16.81 15.12L6.05 21.34L14.54 12.85L16.81 15.12ZM20.16 10.81C20.5 11.08 20.75 11.5 20.75 12C20.75 12.5 20.53 12.9 20.18 13.18L17.89 14.5L15.39 12L17.89 9.5L20.16 10.81ZM6.05 2.66L16.81 8.88L14.54 11.15L6.05 2.66Z" />
              </svg>
              Learn More
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #live-products .feature-grid {
            grid-template-columns: 1fr !important;
          }
          #live-products .gallery-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
