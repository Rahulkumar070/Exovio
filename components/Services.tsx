"use client";
import { useState } from "react";
import Link from "next/link";

const services = [
  { no:"01", slug:"brand-strategy", title:"Brand Strategy\n& Identity", desc:"We build brands that mean something. From naming and positioning to visual identity systems that scale — the foundation on which category leaders are built.", tags:["Brand Naming","Visual Identity","Positioning","Brand Guidelines","Rebranding"] },
  { no:"02", slug:"web-design",     title:"Digital &\nWeb Design",    desc:"We design digital products and websites that perform as beautifully as they look. Every interaction intentional, every pixel purposeful.", tags:["UX/UI Design","Web Dev","Motion Design","Design Systems","E-Commerce"] },
  { no:"03", slug:"growth",         title:"Growth &\nPerformance",    desc:"Strategy that doesn't just look good — it works. We combine data intelligence with creative thinking to drive measurable growth across every channel.", tags:["SEO & SEM","Paid Media","Analytics","Content Strategy","Social"] },
  { no:"04", slug:"creative-production", title:"Creative\nProduction", desc:"From concept to camera to cut. We produce content that captures attention and earns trust — video, photography, copywriting, and campaign creative.", tags:["Video Production","Photography","Copywriting","Campaign Creative","3D & Motion"] },
];

export default function Services() {
  const [hovered, setHovered] = useState<number|null>(null);

  return (
    <section id="services" style={{
      background:"linear-gradient(160deg,#2a4fa0 0%,#3261c9 55%,#2a4fa0 100%)",
      padding:"var(--section-py) var(--px)", position:"relative", overflow:"hidden",
    }}>
      <div className="blob" style={{ width:"clamp(250px,50vw,700px)", height:"clamp(180px,38vw,500px)", opacity:.12, background:"#f4f8ff", top:"-10%", right:"-5%" }} />
      <div className="blob" style={{ width:"clamp(150px,30vw,400px)", height:"clamp(120px,25vw,350px)", opacity:.1, background:"#c8d9f0", bottom:"-5%", left:"18%" }} />

      <div className="container" style={{ position:"relative", zIndex:2 }}>
        <div className="section-label label-light"><span className="label-text-light">Our Services</span></div>

        {/* header */}
        <div className="grid-2" style={{ marginBottom:"clamp(2.5rem,5vw,5rem)", alignItems:"end" }}>
          <h2 className="serif-heading" style={{ fontSize:"clamp(2rem,4.5vw,4rem)", lineHeight:1.05, color:"#f4f8ff" }}>
            Your Vision<br /><em>Shapes</em><br />the Work
          </h2>
          <div>
            <p style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:"clamp(.88rem,1.2vw,1rem)", lineHeight:1.85, color:"rgba(200,217,240,.72)", maxWidth:500 }}>
              We take time to understand more than your brief — your market, competitors, values, and real ambition.
              The result is work that reflects who you are and keeps you ahead.
            </p>
            <div style={{ marginTop:"clamp(1.2rem,2.5vw,2rem)" }}>
              <Link href="/services" className="btn-ghost-light">View All Services →</Link>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="grid-4" style={{ background:"rgba(244,248,255,.1)", borderRadius:4, overflow:"hidden" }}>
          {services.map((s,i) => (
            <Link key={i} href={`/services/${s.slug}`} style={{ textDecoration:"none" }}
              onMouseEnter={()=>setHovered(i)} onMouseLeave={()=>setHovered(null)}
            >
              <div style={{
                padding:"clamp(24px,3.5vw,40px) clamp(18px,2.5vw,32px) clamp(20px,3vw,36px)",
                background: hovered===i ? "rgba(244,248,255,.18)" : "rgba(244,248,255,.07)",
                transition:"background .3s", height:"100%", display:"flex", flexDirection:"column",
              }}>
                <span style={{ fontFamily:"var(--sans)", fontSize:".62rem", letterSpacing:".2em", color:"rgba(200,217,240,.5)", display:"block", marginBottom:"1.2rem" }}>{s.no}</span>
                <div style={{ width: hovered===i ? 44 : 26, height:1, background: hovered===i ? "#f4f8ff" : "rgba(200,217,240,.3)", marginBottom:"1.2rem", transition:"width .3s" }} />
                <h3 style={{ fontFamily:"var(--serif)", fontWeight:400, fontSize:"clamp(1.2rem,2vw,1.6rem)", lineHeight:1.15, color:"#f4f8ff", whiteSpace:"pre-line", marginBottom:"1rem", flex:1 }}>{s.title}</h3>
                <p style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:"clamp(.78rem,1.1vw,.85rem)", lineHeight:1.75, color:"rgba(200,217,240,.6)", marginBottom:"1.5rem", opacity: hovered===i ? 1 : .7, transition:"opacity .3s" }}>{s.desc}</p>
                <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
                  {s.tags.map((t,j) => (
                    <span key={j} style={{ fontFamily:"var(--sans)", fontSize:".58rem", letterSpacing:".09em", textTransform:"uppercase", color:"rgba(200,217,240,.48)", padding:"3px 9px", border:"1px solid rgba(200,217,240,.16)", borderRadius:2 }}>{t}</span>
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
