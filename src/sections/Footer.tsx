import { Link } from "react-router";
import NetworkCanvas from "@/components/NetworkCanvas";

export default function Footer() {
  const productLinks = [
    { name: "FlashMed", path: "/products/flashmed" },
    { name: "AI Plant Carer", path: "/products/ai-plant-carer" },
    { name: "NeuroLink Band", path: "/products/neurolink" },
    { name: "AquaGen Tower", path: "/products/aquagen" },
    { name: "BioSync Chip", path: "/products/biosync" },
    { name: "FlashGrid Drones", path: "/products/flashgrid" },
    { name: "SolarSkin Spray", path: "/products/solarskin" },
    { name: "FlashCompanion", path: "/products/flashcompanion" },
  ];

  return (
    <footer
      id="footer"
      style={{
        position: "relative",
        zIndex: 1,
        backgroundColor: "var(--near-black)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          height: 1,
          background:
            "linear-gradient(90deg, transparent 0%, var(--gold-muted) 30%, var(--gold) 50%, var(--gold-muted) 70%, transparent 100%)",
          opacity: 0.2,
        }}
      />

      <NetworkCanvas particleCount={40} />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: 1400,
          margin: "0 auto",
          padding: "120px 5vw 60px",
        }}
      >
        {/* Top CTA area */}
        <div
          style={{
            textAlign: "center",
            padding: "80px 40px",
            marginBottom: 100,
            borderRadius: 24,
            border: "1px solid rgba(200, 169, 110, 0.12)",
            background:
              "linear-gradient(135deg, rgba(37,37,37,0.4) 0%, rgba(26,26,26,0.6) 100%)",
          }}
        >
          <h3
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontSize: "clamp(28px, 3vw, 40px)",
              fontWeight: 400,
              color: "var(--white)",
              margin: "0 0 16px 0",
            }}
          >
            Build the future with us
          </h3>
          <p
            style={{
              fontFamily: '"Geist", sans-serif',
              fontSize: 16,
              fontWeight: 300,
              color: "var(--parchment)",
              margin: "0 0 32px 0",
              maxWidth: 450,
              marginLeft: "auto",
              marginRight: "auto",
              lineHeight: 1.6,
            }}
          >
            Join our team of engineers, researchers, and visionaries building
            the technologies of 2030.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
            <a
              href="mailto:contact@flashmed.in"
              style={{
                fontFamily: '"Geist", sans-serif',
                fontSize: 14,
                fontWeight: 400,
                backgroundColor: "var(--gold)",
                color: "var(--near-black)",
                padding: "14px 36px",
                borderRadius: 999,
                textDecoration: "none",
                transition: "all 0.3s ease",
                display: "inline-block",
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
              Contact Us
            </a>
            <a
              href="#"
              style={{
                fontFamily: '"Geist", sans-serif',
                fontSize: 14,
                fontWeight: 400,
                color: "var(--gold)",
                backgroundColor: "transparent",
                padding: "14px 36px",
                borderRadius: 999,
                border: "1px solid var(--gold-muted)",
                textDecoration: "none",
                transition: "all 0.3s ease",
                display: "inline-block",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--gold)";
                e.currentTarget.style.backgroundColor =
                  "rgba(200, 169, 110, 0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--gold-muted)";
                e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              View Careers
            </a>
          </div>
        </div>

        {/* Main footer grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1.5fr 1fr 1fr",
            gap: 48,
            marginBottom: 80,
          }}
        >
          {/* Brand */}
          <div>
            <div
              style={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: 28,
                fontWeight: 400,
                color: "var(--white)",
                marginBottom: 6,
              }}
            >
              FlashVerse Labs
            </div>
            <div
              style={{
                fontFamily: '"Geist", sans-serif',
                fontSize: 12,
                fontWeight: 400,
                color: "var(--gold-muted)",
                letterSpacing: "0.1em",
                marginBottom: 20,
              }}
            >
              PRIVATE LIMITED
            </div>
            <p
              style={{
                fontFamily: '"Geist", sans-serif',
                fontSize: 14,
                fontWeight: 300,
                color: "var(--parchment)",
                lineHeight: 1.7,
                maxWidth: 320,
                margin: "0 0 20px 0",
              }}
            >
              INNOVATE. CONNECT. EMPOWER.
              <br />
              Deep-tech innovation from India for the world.
            </p>
            <div
              style={{
                fontFamily: '"Geist", sans-serif',
                fontSize: 13,
                fontWeight: 300,
                color: "var(--parchment)",
                lineHeight: 1.8,
              }}
            >
              <div>New Dakbanglow Bus Stand, Murshidabad</div>
              <div>12 Dhuliyan, Murshidabad-742202</div>
              <div>West Bengal, India</div>
            </div>
            <div
              style={{
                marginTop: 16,
                fontFamily: '"Geist Mono", monospace',
                fontSize: 11,
                color: "var(--gold-muted)",
                lineHeight: 1.8,
              }}
            >
              <div>CIN: U73100WB2026PTC276243</div>
              <div>UDYAM: WB-13-0148760</div>
            </div>
          </div>

          {/* Products */}
          <div>
            <div
              style={{
                fontFamily: '"Geist Mono", monospace',
                fontSize: 11,
                fontWeight: 400,
                color: "var(--gold-muted)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: 24,
              }}
            >
              Products
            </div>
            {productLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  display: "block",
                  fontFamily: '"Geist", sans-serif',
                  fontSize: 13,
                  fontWeight: 300,
                  color: "var(--parchment)",
                  lineHeight: 2.4,
                  textDecoration: "none",
                  transition: "color 0.25s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--gold)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--parchment)")
                }
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Company */}
          <div>
            <div
              style={{
                fontFamily: '"Geist Mono", monospace',
                fontSize: 11,
                fontWeight: 400,
                color: "var(--gold-muted)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: 24,
              }}
            >
              Company
            </div>
            {["About", "Research", "Careers", "Press"].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  display: "block",
                  fontFamily: '"Geist", sans-serif',
                  fontSize: 13,
                  fontWeight: 300,
                  color: "var(--parchment)",
                  lineHeight: 2.4,
                  textDecoration: "none",
                  transition: "color 0.25s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--gold)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--parchment)")
                }
              >
                {link}
              </a>
            ))}
          </div>

          {/* Connect */}
          <div>
            <div
              style={{
                fontFamily: '"Geist Mono", monospace',
                fontSize: 11,
                fontWeight: 400,
                color: "var(--gold-muted)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: 24,
              }}
            >
              Connect
            </div>
            <a
              href="mailto:contact@flashmed.in"
              style={{
                display: "block",
                fontFamily: '"Geist Mono", monospace',
                fontSize: 13,
                fontWeight: 400,
                color: "var(--gold)",
                textDecoration: "none",
                marginBottom: 8,
                transition: "color 0.25s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--gold-bright)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--gold)")
              }
            >
              contact@flashmed.in
            </a>
            <a
              href="tel:+919242545884"
              style={{
                display: "block",
                fontFamily: '"Geist Mono", monospace',
                fontSize: 13,
                fontWeight: 400,
                color: "var(--parchment)",
                textDecoration: "none",
                marginBottom: 8,
                transition: "color 0.25s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--gold)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--parchment)")
              }
            >
              +91 92425 45884
            </a>
            <a
              href="https://www.flashmed.in"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "block",
                fontFamily: '"Geist Mono", monospace',
                fontSize: 13,
                fontWeight: 400,
                color: "var(--parchment)",
                textDecoration: "none",
                marginBottom: 20,
                transition: "color 0.25s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--gold)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--parchment)")
              }
            >
              www.flashmed.in
            </a>
            <div style={{ display: "flex", gap: 16, marginTop: 24 }}>
              {/* LinkedIn */}
              <a
                href="#"
                style={{
                  color: "var(--gold-muted)",
                  transition: "color 0.25s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--gold)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--gold-muted)")
                }
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              {/* Twitter/X */}
              <a
                href="#"
                style={{
                  color: "var(--gold-muted)",
                  transition: "color 0.25s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--gold)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--gold-muted)")
                }
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4l6.5 8L4 20h2l5.5-6.8L16 20h4l-6.8-8.4L20 4h-2l-5.3 6.6L8 4H4z" />
                </svg>
              </a>
              {/* Instagram */}
              <a
                href="#"
                style={{
                  color: "var(--gold-muted)",
                  transition: "color 0.25s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--gold)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--gold-muted)")
                }
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              {/* GitHub */}
              <a
                href="#"
                style={{
                  color: "var(--gold-muted)",
                  transition: "color 0.25s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--gold)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--gold-muted)")
                }
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 32,
            borderTop: "1px solid rgba(200, 169, 110, 0.08)",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div
            style={{
              fontFamily: '"Geist", sans-serif',
              fontSize: 12,
              color: "var(--gold-muted)",
            }}
          >
            &copy; 2026 FlashVerse Labs Pvt. Ltd. All rights reserved.
          </div>
          <div style={{ display: "flex", gap: 24 }}>
            {["Privacy Policy", "Terms of Service", "Cookies"].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  fontFamily: '"Geist", sans-serif',
                  fontSize: 12,
                  color: "var(--gold-muted)",
                  textDecoration: "none",
                  transition: "color 0.25s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--parchment)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--gold-muted)")
                }
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
