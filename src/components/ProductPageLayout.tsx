import { useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Product } from "@/data/products";
import NetworkCanvas from "./NetworkCanvas";

gsap.registerPlugin(ScrollTrigger);

interface ProductPageLayoutProps {
  product: Product;
}

export default function ProductPageLayout({ product }: ProductPageLayoutProps) {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    if (!contentRef.current) return;
    const elements = contentRef.current.querySelectorAll(".product-animate");
    gsap.fromTo(
      elements,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.08,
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
  }, [product.id]);

  return (
    <div style={{ position: "relative", zIndex: 1, backgroundColor: "var(--near-black)" }}>
      {/* Hero Banner */}
      <div
        ref={heroRef}
        style={{
          position: "relative",
          height: "70vh",
          minHeight: 500,
          overflow: "hidden",
        }}
      >
        <img
          src={product.heroImage}
          alt={product.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
        {/* Gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(15,15,15,0.3) 0%, rgba(15,15,15,0.6) 60%, var(--near-black) 100%)",
          }}
        />
        {/* Hero content */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "0 5vw 60px",
            maxWidth: 1400,
            margin: "0 auto",
          }}
        >
          {/* Breadcrumb */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 24,
            }}
          >
            <button
              onClick={() => navigate("/")}
              style={{
                fontFamily: '"Geist Mono", monospace',
                fontSize: 11,
                color: "var(--gold-muted)",
                background: "none",
                border: "none",
                cursor: "pointer",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                padding: 0,
                transition: "color 0.25s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--gold)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--gold-muted)")}
            >
              Home
            </button>
            <span style={{ color: "var(--gold-muted)", fontSize: 11 }}>/</span>
            <button
              onClick={() => navigate("/#research-pipeline")}
              style={{
                fontFamily: '"Geist Mono", monospace',
                fontSize: 11,
                color: "var(--gold-muted)",
                background: "none",
                border: "none",
                cursor: "pointer",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                padding: 0,
                transition: "color 0.25s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--gold)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--gold-muted)")}
            >
              Products
            </button>
            <span style={{ color: "var(--gold-muted)", fontSize: 11 }}>/</span>
            <span
              style={{
                fontFamily: '"Geist Mono", monospace',
                fontSize: 11,
                color: "var(--parchment)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              {product.name}
            </span>
          </div>

          {/* Tag */}
          <div
            style={{
              display: "inline-block",
              fontFamily: '"Geist Mono", monospace',
              fontSize: 10,
              fontWeight: 400,
              color: product.tagColor,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              border: `1px solid ${product.tagBorder}`,
              padding: "4px 12px",
              borderRadius: 4,
              marginBottom: 16,
              backdropFilter: "blur(8px)",
              backgroundColor: "rgba(0,0,0,0.3)",
            }}
          >
            {product.tag}
          </div>

          <h1
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontSize: "clamp(40px, 6vw, 72px)",
              fontWeight: 400,
              lineHeight: 1.0,
              letterSpacing: "-0.02em",
              color: "var(--white)",
              margin: "0 0 12px 0",
              textShadow: "0 4px 30px rgba(0,0,0,0.5)",
            }}
          >
            {product.name}
          </h1>
          <p
            style={{
              fontFamily: '"Geist", sans-serif',
              fontSize: "clamp(16px, 1.8vw, 22px)",
              fontWeight: 300,
              color: "var(--parchment)",
              maxWidth: 560,
              lineHeight: 1.6,
              margin: 0,
              textShadow: "0 2px 20px rgba(0,0,0,0.5)",
            }}
          >
            {product.tagline}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div
        ref={contentRef}
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "100px 5vw",
        }}
      >
        {/* Price + Status row */}
        <div
          className="product-animate"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: 80,
            flexWrap: "wrap",
            gap: 24,
            opacity: 0,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: '"Geist Mono", monospace',
                fontSize: 12,
                color: "var(--gold-muted)",
                letterSpacing: "0.1em",
                marginBottom: 8,
              }}
            >
              EST. {product.year} — {product.status}
            </div>
            <div
              style={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: "clamp(36px, 4vw, 48px)",
                color: product.color,
                lineHeight: 1,
              }}
            >
              {product.price}
            </div>
          </div>
          <p
            style={{
              fontFamily: '"Geist", sans-serif',
              fontSize: 18,
              fontWeight: 300,
              color: "var(--parchment)",
              maxWidth: 500,
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            {product.description}
          </p>
        </div>

        {/* Divider */}
        <div
          style={{
            height: 1,
            background:
              "linear-gradient(90deg, var(--gold-muted) 0%, transparent 100%)",
            opacity: 0.3,
            marginBottom: 80,
          }}
        />

        {/* Product Image + Long Description */}
        <div
          className="product-animate"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 64,
            alignItems: "center",
            marginBottom: 100,
            opacity: 0,
          }}
        >
          <div>
            <img
              src={product.productImage}
              alt={product.name}
              style={{
                width: "100%",
                borderRadius: 20,
                display: "block",
                boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
              }}
            />
          </div>
          <div>
            <h2
              style={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: "clamp(28px, 3vw, 36px)",
                fontWeight: 400,
                color: "var(--white)",
                margin: "0 0 24px 0",
                lineHeight: 1.2,
              }}
            >
              About the <span style={{ color: product.color }}>{product.name}</span>
            </h2>
            <p
              style={{
                fontFamily: '"Geist", sans-serif',
                fontSize: 16,
                fontWeight: 300,
                color: "var(--parchment)",
                lineHeight: 1.8,
                margin: "0 0 32px 0",
              }}
            >
              {product.longDescription}
            </p>
            {/* CTA */}
            <div style={{ display: "flex", gap: 16 }}>
              {product.id === "flashmed" ? (
                <a
                  href="https://play.google.com/store/apps/details?id=com.flashmed.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: '"Geist", sans-serif',
                    fontSize: 14,
                    fontWeight: 400,
                    backgroundColor: product.color,
                    color: "var(--near-black)",
                    padding: "14px 36px",
                    borderRadius: 999,
                    textDecoration: "none",
                    transition: "all 0.3s ease",
                    display: "inline-block",
                  }}
                >
                  Download Now
                </a>
              ) : (
                <button
                  style={{
                    fontFamily: '"Geist", sans-serif',
                    fontSize: 14,
                    fontWeight: 400,
                    backgroundColor: product.color,
                    color: "var(--near-black)",
                    padding: "14px 36px",
                    borderRadius: 999,
                    border: "none",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                >
                  Join Waitlist
                </button>
              )}
              <button
                onClick={() => navigate("/#research-pipeline")}
                style={{
                  fontFamily: '"Geist", sans-serif',
                  fontSize: 14,
                  fontWeight: 400,
                  color: "var(--parchment)",
                  backgroundColor: "transparent",
                  padding: "14px 36px",
                  borderRadius: 999,
                  border: "1px solid var(--gold-muted)",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                View All Products
              </button>
            </div>
          </div>
        </div>

        {/* Specs Section */}
        <div className="product-animate" style={{ marginBottom: 100, opacity: 0 }}>
          <div
            style={{
              fontFamily: '"Geist Mono", monospace',
              fontSize: 11,
              letterSpacing: "0.25em",
              color: "var(--gold)",
              textTransform: "uppercase",
              marginBottom: 32,
            }}
          >
            Technical Specifications
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 1,
              backgroundColor: "rgba(200, 169, 110, 0.08)",
              borderRadius: 16,
              overflow: "hidden",
            }}
          >
            {product.specs.map((spec) => (
              <div
                key={spec.label}
                style={{
                  padding: "28px 32px",
                  backgroundColor: "var(--surface)",
                }}
              >
                <div
                  style={{
                    fontFamily: '"Geist Mono", monospace',
                    fontSize: 11,
                    color: "var(--gold-muted)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: 8,
                  }}
                >
                  {spec.label}
                </div>
                <div
                  style={{
                    fontFamily: '"DM Serif Display", serif',
                    fontSize: 22,
                    color: "var(--white)",
                  }}
                >
                  {spec.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div className="product-animate" style={{ marginBottom: 100, opacity: 0 }}>
          <div
            style={{
              fontFamily: '"Geist Mono", monospace',
              fontSize: 11,
              letterSpacing: "0.25em",
              color: "var(--gold)",
              textTransform: "uppercase",
              marginBottom: 40,
            }}
          >
            Key Features
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 24,
            }}
          >
            {product.features.map((feature, i) => (
              <div
                key={i}
                style={{
                  padding: 36,
                  backgroundColor: "var(--surface)",
                  borderRadius: 16,
                  border: "1px solid rgba(200, 169, 110, 0.08)",
                  transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow =
                    "0 16px 48px rgba(0,0,0,0.3)";
                  e.currentTarget.style.borderColor = String(product.color).replace(")", ", 0.2)");
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.borderColor =
                    "rgba(200, 169, 110, 0.08)";
                }}
              >
                <div
                  style={{
                    fontFamily: '"DM Serif Display", serif',
                    fontSize: 22,
                    color: "var(--white)",
                    marginBottom: 12,
                  }}
                >
                  {feature.title}
                </div>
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
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Section */}
        <div className="product-animate" style={{ marginBottom: 100, opacity: 0 }}>
          <div
            style={{
              fontFamily: '"Geist Mono", monospace',
              fontSize: 11,
              letterSpacing: "0.25em",
              color: "var(--gold)",
              textTransform: "uppercase",
              marginBottom: 40,
            }}
          >
            Technology
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {product.techDetails.map((tech, i) => (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 2fr",
                  gap: 48,
                  padding: "32px 0",
                  borderTop: "1px solid rgba(200, 169, 110, 0.08)",
                  alignItems: "start",
                }}
              >
                <h3
                  style={{
                    fontFamily: '"DM Serif Display", serif',
                    fontSize: 22,
                    fontWeight: 400,
                    color: "var(--white)",
                    margin: 0,
                  }}
                >
                  {tech.title}
                </h3>
                <p
                  style={{
                    fontFamily: '"Geist", sans-serif',
                    fontSize: 15,
                    fontWeight: 300,
                    color: "var(--parchment)",
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {tech.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Use Cases Section */}
        <div
          className="product-animate"
          style={{
            marginBottom: 60,
            position: "relative",
            padding: 60,
            borderRadius: 24,
            background:
              "linear-gradient(135deg, rgba(37,37,37,0.6) 0%, rgba(26,26,26,0.8) 100%)",
            border: "1px solid rgba(200, 169, 110, 0.1)",
            overflow: "hidden",
            opacity: 0,
          }}
        >
          <NetworkCanvas particleCount={30} />
          <div style={{ position: "relative", zIndex: 2 }}>
            <div
              style={{
                fontFamily: '"Geist Mono", monospace',
                fontSize: 11,
                letterSpacing: "0.25em",
                color: "var(--gold)",
                textTransform: "uppercase",
                marginBottom: 40,
              }}
            >
              Use Cases
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 32,
              }}
            >
              {product.useCases.map((useCase, i) => (
                <div key={i}>
                  <h3
                    style={{
                      fontFamily: '"DM Serif Display", serif',
                      fontSize: 20,
                      fontWeight: 400,
                      color: "var(--white)",
                      margin: "0 0 12px 0",
                    }}
                  >
                    {useCase.title}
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
                    {useCase.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Next Product Navigation */}
      <div
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "0 5vw 80px",
        }}
      >
        <div
          style={{
            height: 1,
            background:
              "linear-gradient(90deg, transparent 0%, var(--gold-muted) 50%, transparent 100%)",
            opacity: 0.2,
            marginBottom: 40,
          }}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <button
            onClick={() => navigate("/#research-pipeline")}
            style={{
              fontFamily: '"Geist", sans-serif',
              fontSize: 14,
              fontWeight: 400,
              color: "var(--parchment)",
              backgroundColor: "transparent",
              border: "1px solid var(--gold-muted)",
              padding: "12px 28px",
              borderRadius: 999,
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
          >
            ← All Products
          </button>
          <span
            style={{
              fontFamily: '"Geist Mono", monospace',
              fontSize: 11,
              color: "var(--gold-muted)",
              letterSpacing: "0.15em",
            }}
          >
            FLASHVERSE LABS
          </span>
        </div>
      </div>
    </div>
  );
}
