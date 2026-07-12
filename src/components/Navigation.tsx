import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinkStyle = (isActive: boolean): React.CSSProperties => ({
    fontFamily: '"Geist", sans-serif',
    fontSize: 12,
    fontWeight: 400,
    color: isActive ? "var(--gold)" : "var(--parchment)",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    background: "none",
    border: "none",
    cursor: "pointer",
    transition: "color 0.25s ease",
    padding: 0,
    textDecoration: "none",
  });

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 w-full z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? "rgba(15, 15, 15, 0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(200, 169, 110, 0.06)"
          : "1px solid transparent",
      }}
    >
      <div
        className="flex items-center justify-between"
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "18px 5vw",
        }}
      >
        <Link
          to="/"
          className="flex items-center gap-3"
          style={{ textDecoration: "none" }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              backgroundColor: "var(--gold)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--near-black)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
          </div>
          <span
            style={{
              fontFamily: '"Geist", sans-serif',
              fontSize: 15,
              fontWeight: 400,
              color: "var(--white)",
              letterSpacing: "0.02em",
            }}
          >
            FlashVerse Labs
          </span>
        </Link>

        <div className="flex items-center gap-8">
          {isHome ? (
            <>
              <button
                onClick={() => scrollTo("live-products")}
                style={navLinkStyle(false)}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--gold)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--parchment)")
                }
              >
                Products
              </button>
              <button
                onClick={() => scrollTo("research-pipeline")}
                style={navLinkStyle(false)}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--gold)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--parchment)")
                }
              >
                Research
              </button>
              <button
                onClick={() => scrollTo("vision-timeline")}
                style={navLinkStyle(false)}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--gold)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--parchment)")
                }
              >
                Vision
              </button>
            </>
          ) : (
            <>
              <Link
                to="/"
                style={navLinkStyle(false)}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--gold)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--parchment)")
                }
              >
                Home
              </Link>
              <Link
                to="/#research-pipeline"
                style={navLinkStyle(false)}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--gold)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--parchment)")
                }
              >
                Products
              </Link>
            </>
          )}
          <Link
            to="/"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                scrollTo("footer");
              }
            }}
            style={navLinkStyle(false)}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "var(--gold)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "var(--parchment)")
            }
          >
            Contact
          </Link>
          <Link
            to="/"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                scrollTo("footer");
              }
            }}
            style={{
              fontFamily: '"Geist", sans-serif',
              fontSize: 12,
              fontWeight: 400,
              color: "var(--near-black)",
              backgroundColor: "var(--gold)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              border: "none",
              cursor: "pointer",
              transition: "all 0.3s ease",
              padding: "10px 24px",
              borderRadius: 999,
              textDecoration: "none",
              display: "inline-block",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--gold-bright)";
              e.currentTarget.style.boxShadow =
                "0 0 20px rgba(224, 201, 152, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "var(--gold)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </nav>
  );
}
