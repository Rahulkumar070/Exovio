"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";

const stats = [
  ["200+", "Clients"],
  ["1", "Expert"],
  ["2026", "Founded"],
  ["1", "Office"],
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fn = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty(
        "--mx",
        `${((e.clientX - r.left) / r.width) * 100}%`,
      );
      el.style.setProperty(
        "--my",
        `${((e.clientY - r.top) / r.height) * 100}%`,
      );
    };
    el.addEventListener("mousemove", fn);
    return () => el.removeEventListener("mousemove", fn);
  }, []);

  return (
    <section
      ref={ref}
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(160deg,#dceaf8 0%,#c8d9f0 45%,#b8ceec 100%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "clamp(100px,14vw,160px) var(--px) clamp(60px,8vw,100px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        className="blob"
        style={{
          width: "clamp(300px,55vw,700px)",
          height: "clamp(200px,40vw,500px)",
          opacity: 0.4,
          background: "#f4f8ff",
          top: "-15%",
          right: "-8%",
        }}
      />
      <div
        className="blob"
        style={{
          width: "clamp(200px,40vw,500px)",
          height: "clamp(150px,30vw,400px)",
          opacity: 0.3,
          background: "#3261c9",
          bottom: "-10%",
          left: "-6%",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(circle clamp(200px,35vw,500px) at var(--mx,50%) var(--my,50%), rgba(244,248,255,.28), transparent 70%)",
        }}
      />

      {/* Eyebrow */}
      <div
        className="section-label label-dark"
        style={{
          marginBottom: "clamp(1.5rem,3vw,2.5rem)",
          position: "relative",
          zIndex: 2,
        }}
      >
        <span className="label-text-dark">Full-Service Creative Agency</span>
      </div>

      {/* Heading */}
      <h1
        style={{
          fontFamily: "var(--serif)",
          fontWeight: 300,
          lineHeight: 0.92,
          fontSize: "clamp(3rem,9.5vw,9rem)",
          letterSpacing: "-0.03em",
          color: "#1a2f6a",
          position: "relative",
          zIndex: 2,
          marginBottom: "clamp(1.5rem,4vw,3rem)",
        }}
      >
        Create <em>Boldly.</em>
        <br />
        Grow <em>Endlessly.</em>
      </h1>

      {/* Bottom row */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: "clamp(24px,4vw,48px)",
          flexWrap: "wrap",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div style={{ maxWidth: 460 }}>
          <p
            style={{
              fontFamily: "var(--sans)",
              fontWeight: 300,
              fontSize: "clamp(.9rem,1.5vw,1.05rem)",
              lineHeight: 1.82,
              color: "#1a2f6a",
              opacity: 0.74,
              marginBottom: "clamp(1.5rem,3vw,2.5rem)",
            }}
          >
            We craft strategies, brands, and digital experiences that move
            people. From identity to execution, we help ambitious businesses
            become unforgettable.
          </p>
          <div
            style={{
              display: "flex",
              gap: "clamp(.6rem,1.5vw,1rem)",
              flexWrap: "wrap",
            }}
          >
            <Link href="/contact" className="btn-primary">
              Start a Project
            </Link>
            <Link href="/about" className="btn-outline">
              Our Story
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {stats.map(([n, l], i) => (
            <div
              key={i}
              style={{
                padding: "clamp(16px,2vw,24px) clamp(20px,3vw,36px)",
                borderLeft: i > 0 ? "1px solid rgba(42,79,160,.18)" : "none",
              }}
            >
              <div
                className="num"
                style={{
                  fontSize: "clamp(1.6rem,3.5vw,2.4rem)",
                  color: "#1a2f6a",
                }}
              >
                {n}
              </div>
              <div
                style={{
                  fontFamily: "var(--sans)",
                  fontWeight: 300,
                  fontSize: "clamp(.6rem,.9vw,.7rem)",
                  letterSpacing: ".15em",
                  textTransform: "uppercase",
                  color: "#2a4fa0",
                  opacity: 0.7,
                  marginTop: 4,
                }}
              >
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "clamp(20px,4vw,36px)",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          opacity: 0.38,
        }}
      >
        <span
          style={{
            fontFamily: "var(--sans)",
            fontSize: ".6rem",
            letterSpacing: ".2em",
            textTransform: "uppercase",
            color: "#2a4fa0",
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: 1,
            height: "clamp(24px,4vw,40px)",
            background: "linear-gradient(to bottom,#2a4fa0,transparent)",
          }}
        />
      </div>

      <style>{`@media(max-width:600px){section h1{line-height:1!important}}`}</style>
    </section>
  );
}
