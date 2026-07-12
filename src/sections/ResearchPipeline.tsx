import { useEffect, useRef } from "react";
import { Link } from "react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: "ai-plant-carer",
    name: "AI Plant Carer",
    price: "$45",
    tag: "COMING SOON",
    tagColor: "var(--plant-green)",
    tagBorder: "var(--plant-green-muted)",
    description:
      "A compact AI-powered device that monitors and nurtures up to 20 plants or 20,000 crops. Analyzes plant hormones, delivers precise nutrients, water, and calibrated sunlight — maximizing natural growth. In testing, it rescued a dying plant back to full health.",
    specs: ["20 Plants", "20,000 Crops", "Hormone Analysis"],
    image: "/images/plant-carer-device.jpg",
    year: "2026",
    featured: true,
  },
  {
    id: "neurolink",
    name: "NeuroLink Band",
    price: "$199",
    tag: "PROTOTYPE",
    tagColor: "var(--gold)",
    tagBorder: "var(--gold-muted)",
    description:
      "A non-invasive brain-computer interface wearable that enhances cognitive focus, reduces stress through neural feedback, and enables thought-controlled device interaction. 8-hour battery, medical-grade sensors.",
    specs: ["BCI Interface", "8hr Battery", "Medical Grade"],
    image: "/images/neurolink.jpg",
    year: "2026",
    featured: false,
  },
  {
    id: "water-harvester",
    name: "AquaGen Tower",
    price: "$299",
    tag: "R&D PHASE",
    tagColor: "#6ec8d8",
    tagBorder: "#4a8a96",
    description:
      "Atmospheric water harvester that produces 50 liters of pure drinking water per day from ambient air. AI-powered humidity optimization and solar integration. Designed for drought-prone and off-grid regions.",
    specs: ["50L / Day", "Solar Integrated", "99.9% Pure"],
    image: "/images/water-harvester.jpg",
    year: "2027",
    featured: false,
  },
  {
    id: "biosync",
    name: "BioSync Chip",
    price: "$99",
    tag: "CLINICAL TRIALS",
    tagColor: "#d86ec8",
    tagBorder: "#964a8a",
    description:
      "A subdermal micro-chip for continuous real-time health monitoring — glucose, hydration, vitals, and early disease markers. Painless implant, 5-year lifespan, smartphone integration through FlashMed.",
    specs: ["5yr Lifespan", "14 Vitals", "FlashMed Sync"],
    image: "/images/biosync.jpg",
    year: "2027",
    featured: false,
  },
  {
    id: "drone-grid",
    name: "FlashGrid Drones",
    price: "Custom",
    tag: "PARTNER PROGRAM",
    tagColor: "#c8a96e",
    tagBorder: "#8a7a5a",
    description:
      "Autonomous hexagonal drone mesh network for ultra-fast last-mile delivery, emergency supply drops, and urban surveillance. Swarm intelligence enables 100+ drones to operate collision-free in shared airspace.",
    specs: ["Swarm AI", "100+ Fleet", "10km Range"],
    image: "/images/drone-grid.jpg",
    year: "2028",
    featured: false,
  },
  {
    id: "solar-skin",
    name: "SolarSkin Spray",
    price: "$149",
    tag: "PATENT PENDING",
    tagColor: "#d8c86e",
    tagBorder: "#968a4a",
    description:
      "Nano-particle spray coating that turns any surface into a high-efficiency solar panel. 22% conversion efficiency on walls, vehicles, and rooftops. One application lasts 10 years with self-cleaning properties.",
    specs: ["22% Efficiency", "10yr Life", "Any Surface"],
    image: "/images/solar-skin.jpg",
    year: "2028",
    featured: false,
  },
  {
    id: "ai-companion",
    name: "FlashCompanion",
    price: "$2,499",
    tag: "CONCEPT PHASE",
    tagColor: "var(--gold-muted)",
    tagBorder: "var(--surface-light)",
    description:
      "A humanoid AI companion robot for elderly care, child assistance, and home management. Natural language understanding, emotional intelligence, and physical dexterity for household tasks. The future of home assistance.",
    specs: ["Humanoid", "Emotional AI", "Home Management"],
    image: "/images/ai-companion.jpg",
    year: "2029",
    featured: false,
  },
];

export default function ResearchPipeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current) return;
    const cards = cardsRef.current.querySelectorAll(".product-card");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 80%",
        },
      }
    );
  }, []);

  return (
    <section
      id="research-pipeline"
      ref={sectionRef}
      style={{
        position: "relative",
        zIndex: 1,
        backgroundColor: "var(--black)",
        overflow: "hidden",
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
        <div style={{ marginBottom: 100 }}>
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
            Research Pipeline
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
            Products for{" "}
            <span style={{ color: "var(--gold)" }}>2026 — 2030</span>
          </h2>
          <p
            style={{
              fontFamily: '"Geist", sans-serif',
              fontSize: "clamp(16px, 1.4vw, 20px)",
              fontWeight: 300,
              color: "var(--parchment)",
              marginTop: 24,
              maxWidth: 600,
              lineHeight: 1.7,
            }}
          >
            Seven breakthrough technologies designed to redefine healthcare,
            agriculture, energy, and daily life by the decade's end.
          </p>
        </div>

        {/* Featured product (AI Plant Carer) */}
        <Link
          to={`/products/${products[0].id}`}
          className="product-card"
          style={{
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr",
            gap: 64,
            alignItems: "center",
            marginBottom: 80,
            padding: 48,
            borderRadius: 24,
            background:
              "linear-gradient(135deg, rgba(37,37,37,0.8) 0%, rgba(26,26,26,0.9) 100%)",
            border: "1px solid rgba(200, 169, 110, 0.12)",
            position: "relative",
            overflow: "hidden",
            textDecoration: "none",
            color: "inherit",
            cursor: "pointer",
            transition: "all 0.4s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "rgba(200, 169, 110, 0.25)";
            e.currentTarget.style.transform = "translateY(-4px)";
            e.currentTarget.style.boxShadow = "0 20px 50px rgba(0,0,0,0.4)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "rgba(200, 169, 110, 0.12)";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          {/* Glow effect */}
          <div
            style={{
              position: "absolute",
              top: -100,
              right: -100,
              width: 400,
              height: 400,
              background:
                "radial-gradient(circle, rgba(109,179,63,0.08) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />

          <div style={{ position: "relative", zIndex: 1 }}>
            <img
              src={products[0].image}
              alt={products[0].name}
              style={{
                width: "100%",
                borderRadius: 16,
                display: "block",
              }}
            />
          </div>
          <div style={{ position: "relative", zIndex: 1 }}>
            <div
              style={{
                display: "inline-block",
                fontFamily: '"Geist Mono", monospace',
                fontSize: 10,
                fontWeight: 400,
                color: products[0].tagColor,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                border: `1px solid ${products[0].tagBorder}`,
                padding: "5px 14px",
                borderRadius: 4,
                marginBottom: 20,
              }}
            >
              {products[0].tag}
            </div>
            <div
              style={{
                fontFamily: '"Geist Mono", monospace',
                fontSize: 12,
                color: "var(--gold-muted)",
                letterSpacing: "0.1em",
                marginBottom: 8,
              }}
            >
              EST. {products[0].year}
            </div>
            <h3
              style={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: "clamp(28px, 3vw, 40px)",
                fontWeight: 400,
                color: "var(--white)",
                margin: "0 0 8px 0",
              }}
            >
              {products[0].name}
            </h3>
            <div
              style={{
                fontFamily: '"Geist", sans-serif',
                fontSize: 32,
                fontWeight: 400,
                color: "var(--gold)",
                marginBottom: 20,
              }}
            >
              {products[0].price}
            </div>
            <p
              style={{
                fontFamily: '"Geist", sans-serif',
                fontSize: 16,
                fontWeight: 300,
                color: "var(--parchment)",
                lineHeight: 1.7,
                marginBottom: 28,
              }}
            >
              {products[0].description}
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {products[0].specs.map((spec) => (
                <span
                  key={spec}
                  style={{
                    fontFamily: '"Geist Mono", monospace',
                    fontSize: 12,
                    color: products[0].tagColor,
                    border: `1px solid ${products[0].tagBorder}`,
                    padding: "6px 14px",
                    borderRadius: 6,
                  }}
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>
        </Link>

        {/* Other products grid */}
        <div
          ref={cardsRef}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 24,
          }}
        >
          {products.slice(1).map((product) => (
            <Link
              to={`/products/${product.id}`}
              key={product.id}
              className="product-card"
              style={{
                borderRadius: 20,
                overflow: "hidden",
                backgroundColor: "var(--surface)",
                border: "1px solid rgba(200, 169, 110, 0.08)",
                transition:
                  "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                cursor: "pointer",
                textDecoration: "none",
                color: "inherit",
                display: "block",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow =
                  "0 20px 50px rgba(0,0,0,0.4)";
                e.currentTarget.style.borderColor =
                  "rgba(200, 169, 110, 0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.borderColor =
                  "rgba(200, 169, 110, 0.08)";
              }}
            >
              {/* Image */}
              <div style={{ position: "relative", overflow: "hidden" }}>
                <img
                  src={product.image}
                  alt={product.name}
                  style={{
                    width: "100%",
                    aspectRatio: "3/2",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.6s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.05)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                />
                {/* Year badge */}
                <div
                  style={{
                    position: "absolute",
                    top: 16,
                    left: 16,
                    fontFamily: '"Geist Mono", monospace',
                    fontSize: 11,
                    color: "var(--white)",
                    backgroundColor: "rgba(0,0,0,0.6)",
                    backdropFilter: "blur(8px)",
                    padding: "4px 10px",
                    borderRadius: 4,
                    letterSpacing: "0.05em",
                  }}
                >
                  {product.year}
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: 28 }}>
                <div
                  style={{
                    display: "inline-block",
                    fontFamily: '"Geist Mono", monospace',
                    fontSize: 9,
                    fontWeight: 400,
                    color: product.tagColor,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    border: `1px solid ${product.tagBorder}`,
                    padding: "3px 10px",
                    borderRadius: 4,
                    marginBottom: 14,
                  }}
                >
                  {product.tag}
                </div>
                <h3
                  style={{
                    fontFamily: '"DM Serif Display", serif',
                    fontSize: 24,
                    fontWeight: 400,
                    color: "var(--white)",
                    margin: "0 0 4px 0",
                  }}
                >
                  {product.name}
                </h3>
                <div
                  style={{
                    fontFamily: '"Geist", sans-serif',
                    fontSize: 20,
                    fontWeight: 400,
                    color: "var(--gold)",
                    marginBottom: 12,
                  }}
                >
                  {product.price}
                </div>
                <p
                  style={{
                    fontFamily: '"Geist", sans-serif',
                    fontSize: 14,
                    fontWeight: 300,
                    color: "var(--parchment)",
                    lineHeight: 1.6,
                    margin: "0 0 20px 0",
                  }}
                >
                  {product.description}
                </p>
                <div
                  style={{ display: "flex", gap: 8, flexWrap: "wrap" }}
                >
                  {product.specs.map((spec) => (
                    <span
                      key={spec}
                      style={{
                        fontFamily: '"Geist Mono", monospace',
                        fontSize: 11,
                        color: product.tagColor,
                        border: `1px solid ${product.tagBorder}`,
                        padding: "4px 10px",
                        borderRadius: 4,
                      }}
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
