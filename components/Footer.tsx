"use client";
import Link from "next/link";

const cols = {
  Services: [
    { label: "Brand Strategy", href: "/services/brand-strategy" },
    { label: "Web Design", href: "/services/web-design" },
    { label: "Growth", href: "/services/growth" },
    { label: "Creative Production", href: "/services/creative-production" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Work", href: "/work" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "/contact" },
  ],
  Connect: [
    { label: "LinkedIn", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "Twitter / X", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer
      style={{
        background: "linear-gradient(180deg,#2a4fa0 0%,#1e3a80 100%)",
        padding: "clamp(48px,8vw,80px) var(--px) clamp(24px,4vw,40px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        className="blob"
        style={{
          width: "clamp(200px,40vw,500px)",
          height: "clamp(150px,30vw,400px)",
          opacity: 0.13,
          background: "#c8d9f0",
          top: "-8%",
          right: "-4%",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.6fr repeat(3,1fr)",
            gap: "clamp(24px,4vw,60px)",
            marginBottom: "clamp(2.5rem,5vw,4rem)",
          }}
          className="footer-grid"
        >
          <div>
            <Link href="/" style={{ textDecoration: "none" }}>
              <div
                style={{
                  fontFamily: "var(--display)",
                  fontWeight: 800,
                  fontSize: "clamp(1.2rem,2vw,1.6rem)",
                  letterSpacing: "-.02em",
                  color: "#f4f8ff",
                  marginBottom: "1.2rem",
                }}
              >
                EX<span style={{ color: "#c8d9f0" }}>O</span>VIO
              </div>
            </Link>
            <p
              style={{
                fontFamily: "var(--sans)",
                fontWeight: 300,
                fontSize: "clamp(.78rem,1vw,.85rem)",
                lineHeight: 1.75,
                color: "rgba(200,217,240,.52)",
                marginBottom: "1.3rem",
              }}
            >
              Full-service creative & digital agency.
              <br />
              Making ambitious brands unforgettable.
            </p>
            <a
              href="hello.exovio@gmail.com"
              style={{
                fontFamily: "var(--sans)",
                fontSize: ".8rem",
                color: "rgba(200,217,240,.58)",
                textDecoration: "none",
                transition: "color .2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#f4f8ff")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(200,217,240,.58)")
              }
            >
              hello.exovio@gmail.com
            </a>
          </div>
          {Object.entries(cols).map(([h, items]) => (
            <div key={h}>
              <h4
                style={{
                  fontFamily: "var(--sans)",
                  fontWeight: 500,
                  fontSize: ".65rem",
                  letterSpacing: ".2em",
                  textTransform: "uppercase",
                  color: "rgba(200,217,240,.38)",
                  marginBottom: "1.1rem",
                }}
              >
                {h}
              </h4>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: ".52rem",
                }}
              >
                {items.map((it) => (
                  <li key={it.label}>
                    <Link
                      href={it.href}
                      style={{
                        fontFamily: "var(--sans)",
                        fontWeight: 300,
                        fontSize: "clamp(.78rem,.95vw,.84rem)",
                        color: "rgba(200,217,240,.52)",
                        textDecoration: "none",
                        transition: "color .2s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.color = "#f4f8ff")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.color = "rgba(200,217,240,.52)")
                      }
                    >
                      {it.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="divider-light"
          style={{ marginBottom: "clamp(1.2rem,2vw,2rem)" }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <span
            style={{
              fontFamily: "var(--sans)",
              fontWeight: 300,
              fontSize: ".72rem",
              color: "rgba(200,217,240,.32)",
            }}
          >
            © {new Date().getFullYear()} Exovio. All rights reserved.
          </span>
          <span
            style={{
              fontFamily: "var(--sans)",
              fontWeight: 300,
              fontSize: ".72rem",
              color: "rgba(200,217,240,.26)",
              fontStyle: "italic",
            }}
          >
            Crafted with intention. Built to endure.
          </span>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){.footer-grid{grid-template-columns:1fr 1fr!important;gap:28px!important}}
        @media(max-width:480px){.footer-grid{grid-template-columns:1fr!important}}
      `}</style>
    </footer>
  );
}
