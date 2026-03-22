"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Home",     href: "/" },
  { label: "About",    href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work",     href: "/work" },
  { label: "Contact",  href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        height: 68, display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 var(--px)",
        background: scrolled ? "rgba(200,217,240,0.94)" : "rgba(200,217,240,0.65)",
        backdropFilter: "blur(18px)",
        borderBottom: scrolled ? "1px solid rgba(42,79,160,0.14)" : "1px solid transparent",
        transition: "background 0.4s, border-color 0.4s",
      }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none" }}>
          <span style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: "clamp(1.1rem,2.5vw,1.35rem)", letterSpacing: "-0.02em", color: "#1a2f6a" }}>
            EX<span style={{ color: "#3261c9" }}>O</span>VIO
          </span>
        </Link>

        {/* Desktop links */}
        <ul style={{ display: "flex", gap: "clamp(1.2rem,2.5vw,2.5rem)", listStyle: "none" }} className="nav-links">
          {links.map(l => {
            const active = pathname === l.href || (l.href !== "/" && pathname.startsWith(l.href));
            return (
              <li key={l.label}>
                <Link href={l.href} style={{
                  fontFamily: "var(--sans)", fontWeight: active ? 500 : 400,
                  fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase",
                  color: active ? "#1a2f6a" : "rgba(26,47,106,0.58)",
                  textDecoration: "none", transition: "color 0.2s",
                  borderBottom: active ? "1px solid #3261c9" : "1px solid transparent",
                  paddingBottom: "2px",
                }}>{l.label}</Link>
              </li>
            );
          })}
        </ul>

        {/* CTA */}
        <Link href="/contact" className="btn-primary nav-cta" style={{ fontSize: "0.72rem", padding: "9px 22px" }}>
          Start a Project
        </Link>

        {/* Hamburger */}
        <button onClick={() => setOpen(!open)} className="hamburger" aria-label="menu" style={{
          display: "none", background: "none", border: "none", cursor: "pointer",
          flexDirection: "column", gap: "5px", padding: "6px",
        }}>
          {[0,1,2].map(i => (
            <span key={i} style={{
              display: "block", width: 22, height: "1.5px", background: "#1a2f6a",
              transition: "transform 0.3s, opacity 0.3s",
              transform: open ? (i===0 ? "rotate(45deg) translate(4.5px,4.5px)" : i===2 ? "rotate(-45deg) translate(4.5px,-4.5px)" : "scaleX(0)") : "none",
              opacity: open && i===1 ? 0 : 1,
            }} />
          ))}
        </button>
      </nav>

      {/* Mobile overlay */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 99,
        background: "rgba(200,217,240,0.97)", backdropFilter: "blur(20px)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2rem",
        opacity: open ? 1 : 0, pointerEvents: open ? "all" : "none",
        transition: "opacity 0.35s",
      }}>
        {links.map(l => (
          <Link key={l.label} href={l.href} style={{
            fontFamily: "var(--display)", fontWeight: 700, fontSize: "clamp(1.6rem,5vw,2.4rem)",
            textTransform: "uppercase", color: pathname===l.href ? "#3261c9" : "#1a2f6a", textDecoration: "none",
          }}>{l.label}</Link>
        ))}
        <Link href="/contact" className="btn-primary" style={{ marginTop: "1rem" }}>
          Start a Project
        </Link>
      </div>

      <style>{`
        @media(max-width:860px){
          .nav-links,.nav-cta{display:none!important}
          .hamburger{display:flex!important}
        }
      `}</style>
    </>
  );
}
