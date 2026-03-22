"use client";
import { useState } from "react";
import Link from "next/link";

const projects = [
  { id:"01", slug:"researchly",  name:"Researchly",  cat:"Web & Digital",  tags:["AI Product","Web Dev"], desc:"AI-powered research assistant — search 200M+ academic papers, generate literature reviews, and chat with PDFs. Built and launched solo. Live at researchly.in." },
];

function ProjectRow({ p, index }: { p: typeof projects[0]; index: number }) {
  const [hov, setHov] = useState(false);
  const isLast = index === projects.length - 1;

  return (
    <Link
      href={`/work/${p.slug}`}
      style={{ textDecoration: "none", display: "block" }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      {/* Desktop row */}
      <div
        className="work-row-desktop"
        style={{
          display: "grid",
          gridTemplateColumns: "56px 1fr auto 150px",
          alignItems: "center",
          gap: "clamp(16px,3vw,40px)",
          padding: "clamp(20px,2.5vw,28px) clamp(12px,2vw,20px)",
          borderTop: "1px solid rgba(42,79,160,.13)",
          borderBottom: isLast ? "1px solid rgba(42,79,160,.13)" : "none",
          background: hov ? "rgba(42,79,160,.06)" : "transparent",
          borderRadius: hov ? 4 : 0,
          transition: "background .25s",
        }}
      >
        <span
          className="num"
          style={{ fontSize: ".62rem", letterSpacing: ".15em", color: "#2a4fa0", opacity: .5 }}
        >
          {p.id}
        </span>

        <div>
          <h3
            style={{
              fontFamily: "var(--serif)", fontWeight: 500,
              fontSize: "clamp(1.1rem,2.2vw,1.6rem)", color: "#1a2f6a",
              letterSpacing: hov ? ".01em" : "-.01em", transition: "letter-spacing .3s",
            }}
          >
            {p.name}
          </h3>
          <p
            style={{
              fontFamily: "var(--sans)", fontWeight: 300,
              fontSize: "clamp(.76rem,1.1vw,.84rem)", color: "#1a2f6a",
              opacity: hov ? .65 : 0,
              maxHeight: hov ? "80px" : "0",
              overflow: "hidden",
              marginTop: hov ? 6 : 0,
              transition: "opacity .3s, max-height .3s, margin .3s",
              lineHeight: 1.65, maxWidth: 420,
            }}
          >
            {p.desc}
          </p>
        </div>

        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "flex-end" }}>
          {p.tags.map((t, j) => (
            <span
              key={j}
              style={{
                fontFamily: "var(--sans)", fontSize: ".56rem",
                letterSpacing: ".09em", textTransform: "uppercase",
                color: "#2a4fa0", opacity: .68,
                padding: "3px 10px",
                border: "1px solid rgba(42,79,160,.2)", borderRadius: 2,
                whiteSpace: "nowrap",
              }}
            >
              {t}
            </span>
          ))}
        </div>

        <span
          style={{
            fontFamily: "var(--sans)", fontSize: ".66rem",
            letterSpacing: ".08em", color: "#2a4fa0", opacity: .45,
            textTransform: "uppercase", textAlign: "right",
          }}
        >
          {p.cat}
        </span>
      </div>

      {/* Mobile card */}
      <div
        className="work-row-mobile"
        style={{
          display: "none",
          padding: "20px 16px",
          borderTop: "1px solid rgba(42,79,160,.13)",
          borderBottom: isLast ? "1px solid rgba(42,79,160,.13)" : "none",
          background: hov ? "rgba(42,79,160,.06)" : "transparent",
          transition: "background .25s",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
          <span
            className="num"
            style={{ fontSize: ".6rem", letterSpacing: ".15em", color: "#2a4fa0", opacity: .5 }}
          >
            {p.id}
          </span>
          <span
            style={{
              fontFamily: "var(--sans)", fontSize: ".58rem",
              letterSpacing: ".08em", textTransform: "uppercase",
              color: "#2a4fa0", opacity: .45,
            }}
          >
            {p.cat}
          </span>
        </div>

        <h3
          style={{
            fontFamily: "var(--serif)", fontWeight: 500,
            fontSize: "1.25rem", color: "#1a2f6a",
            letterSpacing: "-.01em", marginBottom: 8,
          }}
        >
          {p.name}
        </h3>

        <p
          style={{
            fontFamily: "var(--sans)", fontWeight: 300,
            fontSize: ".82rem", color: "#1a2f6a", opacity: .65,
            lineHeight: 1.65, marginBottom: 12,
          }}
        >
          {p.desc}
        </p>

        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {p.tags.map((t, j) => (
              <span
                key={j}
                style={{
                  fontFamily: "var(--sans)", fontSize: ".56rem",
                  letterSpacing: ".09em", textTransform: "uppercase",
                  color: "#2a4fa0", opacity: .68,
                  padding: "3px 10px",
                  border: "1px solid rgba(42,79,160,.2)", borderRadius: 2,
                }}
              >
                {t}
              </span>
            ))}
          </div>
          <span style={{ fontFamily: "var(--sans)", fontSize: ".78rem", color: "#2a4fa0", opacity: .55 }}>→</span>
        </div>
      </div>
    </Link>
  );
}

export default function Work() {
  return (
    <section
      id="work"
      style={{
        background: "linear-gradient(180deg,#dceaf8 0%,#c8d9f0 100%)",
        padding: "var(--section-py) var(--px)",
        position: "relative", overflow: "hidden",
      }}
    >
      <div
        className="blob"
        style={{ width: "clamp(200px,40vw,500px)", height: "clamp(150px,32vw,400px)", opacity: .45, background: "#f4f8ff", bottom: "-8%", right: "-4%" }}
      />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        {/* Header */}
        <div
          style={{
            display: "flex", alignItems: "flex-end", justifyContent: "space-between",
            marginBottom: "clamp(2rem,4vw,4rem)", flexWrap: "wrap",
            gap: "clamp(16px,2vw,24px)",
          }}
        >
          <div>
            <div className="section-label label-dark">
              <span className="label-text-dark">Selected Work</span>
            </div>
            <h2
              className="serif-heading"
              style={{ fontSize: "clamp(2rem,5vw,4.5rem)", lineHeight: 1.05, color: "#1a2f6a" }}
            >
              Work that<br /><em>speaks for itself.</em>
            </h2>
          </div>
          <Link href="/work" className="btn-primary">View All Work →</Link>
        </div>

        {/* Project list */}
        <div>
          {projects.map((p, i) => (
            <ProjectRow key={i} p={p} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        /* ── Mobile: hide table row, show card ── */
        @media (max-width: 640px) {
          .work-row-desktop { display: none !important; }
          .work-row-mobile  { display: block !important; }
        }

        /* ── Tablet: collapse last two columns ── */
        @media (min-width: 641px) and (max-width: 900px) {
          .work-row-desktop {
            grid-template-columns: 44px 1fr auto !important;
          }
          .work-row-desktop > span:last-child {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
