"use client";
import Link from "next/link";

const milestones = [
  { year: "2026", label: "Founded in Gondia" },
  { year: "2026", label: "Launched Researchly.in" },
  { year: "2026", label: "Pan-India reach" },
  { year: "Today", label: "Solo · 200+ clients" },
];
const statsData = [
  ["200+", "Clients Served"],
  ["1", "Expert"],
  ["2026", "Founded"],
  ["98%", "Retention Rate"],
];

export default function Story() {
  return (
    <section
      id="story"
      style={{
        background:
          "linear-gradient(180deg,#b8ceec 0%,#c8d9f0 50%,#dceaf8 100%)",
        padding: "var(--section-py) var(--px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        className="blob"
        style={{
          width: "clamp(250px,45vw,600px)",
          height: "clamp(180px,35vw,450px)",
          opacity: 0.38,
          background: "#f4f8ff",
          top: "-8%",
          right: "-5%",
        }}
      />
      <div
        className="blob"
        style={{
          width: "clamp(160px,30vw,400px)",
          height: "clamp(120px,25vw,350px)",
          opacity: 0.22,
          background: "#3261c9",
          bottom: "-5%",
          left: "8%",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div className="section-label label-dark">
          <span className="label-text-dark">Our Story</span>
        </div>

        <div className="grid-2">
          {/* Left */}
          <div>
            <h2
              className="serif-heading"
              style={{
                fontSize: "clamp(2rem,5vw,4.5rem)",
                lineHeight: 1.05,
                color: "#1a2f6a",
                marginBottom: "clamp(1.2rem,2.5vw,2rem)",
              }}
            >
              Built on <em>precision,</em>
              <br />
              passion, and purpose.
            </h2>
            <p
              style={{
                fontFamily: "var(--sans)",
                fontWeight: 300,
                fontSize: "clamp(.88rem,1.2vw,1rem)",
                lineHeight: 1.85,
                color: "#1a2f6a",
                opacity: 0.75,
                marginBottom: "1.2rem",
              }}
            >
              Founded in Gondia, Exovio set out to deliver world-class creative
              and digital services to ambitious brands — with precision,
              passion, and purpose.
            </p>
            <p
              style={{
                fontFamily: "var(--sans)",
                fontWeight: 300,
                fontSize: "clamp(.88rem,1.2vw,1rem)",
                lineHeight: 1.85,
                color: "#1a2f6a",
                opacity: 0.65,
                marginBottom: "clamp(2rem,4vw,3.5rem)",
              }}
            >
              Strategy without creativity is just data. By building brands with
              narrative depth and designing digital products with intention, we
              shape futures worth building.
            </p>

            {/* Stats grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 1,
                background: "rgba(42,79,160,.12)",
                borderRadius: 4,
                overflow: "hidden",
              }}
            >
              {statsData.map(([n, l], i) => (
                <div
                  key={i}
                  style={{
                    padding: "clamp(16px,2.5vw,28px) clamp(14px,2vw,24px)",
                    background: "rgba(244,248,255,.55)",
                  }}
                >
                  <div
                    className="num"
                    style={{
                      fontSize: "clamp(1.5rem,3vw,2.2rem)",
                      color: "#1a2f6a",
                    }}
                  >
                    {n}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--sans)",
                      fontWeight: 300,
                      fontSize: ".65rem",
                      letterSpacing: ".15em",
                      textTransform: "uppercase",
                      color: "#2a4fa0",
                      marginTop: 4,
                    }}
                  >
                    {l}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "clamp(1.5rem,3vw,2.5rem)" }}>
              <Link href="/about" className="btn-outline">
                Full Story →
              </Link>
            </div>
          </div>

          {/* Right — timeline + quote */}
          <div style={{ paddingTop: "clamp(.5rem,2vw,1rem)" }}>
            <div
              style={{
                position: "relative",
                paddingLeft: "clamp(24px,4vw,36px)",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 8,
                  bottom: 8,
                  width: 1,
                  background:
                    "linear-gradient(to bottom,#2a4fa0,rgba(42,79,160,.08))",
                }}
              />
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "clamp(1.5rem,3vw,3rem)",
                }}
              >
                {milestones.map((m, i) => (
                  <div key={i} style={{ position: "relative" }}>
                    <div
                      style={{
                        position: "absolute",
                        left: "clamp(-29px,-4.5vw,-36px)",
                        top: 6,
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        background:
                          i === milestones.length - 1 ? "#2a4fa0" : "#c8d9f0",
                        border: "2px solid #2a4fa0",
                        boxShadow:
                          i === milestones.length - 1
                            ? "0 0 0 4px rgba(42,79,160,.2)"
                            : "none",
                      }}
                    />
                    <div
                      className="num"
                      style={{
                        fontSize: "clamp(.95rem,1.5vw,1.1rem)",
                        color: "#1a2f6a",
                      }}
                    >
                      {m.year}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--sans)",
                        fontWeight: 300,
                        fontSize: "clamp(.8rem,1.1vw,.9rem)",
                        color: "#2a4fa0",
                        opacity: 0.8,
                        marginTop: 2,
                      }}
                    >
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <blockquote
              style={{
                marginTop: "clamp(2rem,4vw,4rem)",
                padding:
                  "clamp(1.2rem,2.5vw,2rem) clamp(1.2rem,2.5vw,2rem) clamp(1.2rem,2.5vw,2rem) clamp(1.5rem,2.5vw,2.5rem)",
                borderLeft: "3px solid #3261c9",
                background: "rgba(50,97,201,.07)",
                borderRadius: "0 4px 4px 0",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--serif)",
                  fontStyle: "italic",
                  fontWeight: 300,
                  fontSize: "clamp(1rem,2vw,1.3rem)",
                  lineHeight: 1.65,
                  color: "#1a2f6a",
                }}
              >
                &ldquo;We believe great work is born from genuine partnership —
                not handoffs, but real collaboration at every stage.&rdquo;
              </p>
              <footer
                style={{
                  fontFamily: "var(--sans)",
                  fontWeight: 400,
                  fontSize: ".72rem",
                  letterSpacing: ".1em",
                  textTransform: "uppercase",
                  color: "#2a4fa0",
                  marginTop: ".8rem",
                  opacity: 0.7,
                }}
              >
                — Founders, Exovio
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
