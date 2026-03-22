"use client";
import Link from "next/link";
import { useState } from "react";

const projects = [
  { id:"01", slug:"researchly",  name:"Researchly",  cat:"Web & Digital",  year:"2026", tags:["AI Product","Web Dev"], desc:"AI-powered research assistant — search 200M+ academic papers, generate literature reviews, and chat with PDFs. Built and launched solo. Powered by Claude AI. Free to start, with UPI/card payments via Razorpay. Live at researchly.in." },
];

function ProjectCard({ p }: { p: typeof projects[0] }) {
  const [hov, setHov] = useState(false);
  return (
    <Link href={`/work/${p.slug}`} style={{ textDecoration:"none" }}>
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{ padding:"clamp(28px,4vw,48px) clamp(22px,3.5vw,40px)", background: hov ? "rgba(244,248,255,.88)" : "rgba(244,248,255,.55)", transition:"background .25s", height:"100%", display:"flex", flexDirection:"column" }}
      >
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"clamp(1.2rem,2.5vw,2rem)" }}>
          <span className="num" style={{ fontSize:".62rem", letterSpacing:".18em", color:"#2a4fa0", opacity:.5 }}>{p.id}</span>
          <span style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:".65rem", letterSpacing:".12em", color:"#2a4fa0", opacity:.5 }}>{p.year}</span>
        </div>
        <div style={{ flex:1 }}>
          <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:"clamp(.8rem,1.5vw,1.2rem)" }}>
            {p.tags.map((t,j) => (
              <span key={j} style={{ fontFamily:"var(--sans)", fontSize:".58rem", letterSpacing:".09em", textTransform:"uppercase", color:"#2a4fa0", opacity:.7, padding:"3px 10px", border:"1px solid rgba(42,79,160,.22)", borderRadius:2 }}>{t}</span>
            ))}
          </div>
          <h2 style={{ fontFamily:"var(--serif)", fontWeight:500, fontSize:"clamp(1.4rem,2.5vw,2rem)", color:"#1a2f6a", letterSpacing:"-.01em", marginBottom:".8rem" }}>{p.name}</h2>
          <p style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:"clamp(.8rem,1.1vw,.88rem)", lineHeight:1.78, color:"#1a2f6a", opacity:.68 }}>{p.desc}</p>
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:"clamp(1.2rem,2vw,2rem)", paddingTop:"clamp(1rem,1.5vw,1.5rem)", borderTop:"1px solid rgba(42,79,160,.12)" }}>
          <span style={{ fontFamily:"var(--sans)", fontSize:".65rem", letterSpacing:".1em", textTransform:"uppercase", color:"#2a4fa0", opacity:.55 }}>{p.cat}</span>
          <span style={{ fontFamily:"var(--sans)", fontSize:".75rem", color:"#2a4fa0", opacity:.6 }}>View →</span>
        </div>
      </div>
    </Link>
  );
}

export default function Work() {
  return (
    <>
      <section style={{ minHeight:"60vh", background:"linear-gradient(160deg,#dceaf8 0%,#c8d9f0 45%,#b8ceec 100%)", display:"flex", flexDirection:"column", justifyContent:"center", padding:"clamp(100px,14vw,160px) var(--px) clamp(60px,8vw,100px)", position:"relative", overflow:"hidden" }}>
        <div className="blob" style={{ width:"clamp(250px,50vw,650px)", height:"clamp(180px,38vw,480px)", opacity:.42, background:"#f4f8ff", top:"-10%", right:"-5%" }} />
        <div className="blob" style={{ width:"clamp(150px,30vw,450px)", height:"clamp(110px,24vw,350px)", opacity:.26, background:"#3261c9", bottom:"-8%", left:"-4%" }} />
        <div className="container" style={{ position:"relative", zIndex:2 }}>
          <div className="section-label label-dark"><span className="label-text-dark">Our Work</span></div>
          <h1 className="serif-heading" style={{ fontSize:"clamp(3rem,8vw,7.5rem)", lineHeight:.92, color:"#1a2f6a", marginBottom:"clamp(1.2rem,2.5vw,2rem)" }}>
            Work that<br /><em>speaks for itself.</em>
          </h1>
          <p style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:"clamp(.9rem,1.5vw,1.1rem)", lineHeight:1.85, color:"#1a2f6a", opacity:.72, maxWidth:500 }}>
            A selection of projects across brand, digital, growth, and production.
            Each one built with intention, executed with craft.
          </p>
        </div>
      </section>

      <section style={{ background:"linear-gradient(180deg,#c8d9f0 0%,#dceaf8 100%)", padding:"var(--section-py) var(--px)" }}>
        <div className="container">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:1, background:"rgba(42,79,160,.1)", borderRadius:4, overflow:"hidden" }} className="work-grid">
            {projects.map((p,i) => <ProjectCard key={i} p={p} />)}
          </div>
        </div>
      </section>

      <section style={{ background:"linear-gradient(135deg,#2a4fa0 0%,#3261c9 100%)", padding:"clamp(48px,8vw,80px) var(--px)", textAlign:"center" }}>
        <div className="container">
          <h2 className="serif-heading" style={{ fontSize:"clamp(1.8rem,4vw,3.5rem)", color:"#f4f8ff", marginBottom:"1.2rem" }}>Your project could be next.</h2>
          <p style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:"clamp(.88rem,1.2vw,1rem)", color:"rgba(200,217,240,.72)", marginBottom:"2rem" }}>Let&apos;s build something remarkable together.</p>
          <Link href="/contact" className="btn-primary" style={{ background:"#f4f8ff", color:"#1a2f6a" }}>Start a Project</Link>
        </div>
      </section>

      <style>{`@media(max-width:640px){.work-grid{grid-template-columns:1fr!important}}`}</style>
    </>
  );
}
