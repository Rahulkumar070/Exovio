"use client";
import Link from "next/link";

type Service = {
  title: string;
  headline: string;
  desc: string;
  deliverables: string[];
  process: { step: string; title: string; desc: string }[];
} | null;

export default function ServiceClient({ slug, service: s }: { slug: string; service: Service }) {
  if (!s) {
    return (
      <div style={{ minHeight:"80vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:"1.5rem", padding:"var(--section-py) var(--px)", background:"linear-gradient(160deg,#dceaf8 0%,#c8d9f0 100%)" }}>
        <h1 className="serif-heading" style={{ fontSize:"3rem", color:"#1a2f6a" }}>Service not found</h1>
        <Link href="/services" className="btn-primary">← Back to Services</Link>
      </div>
    );
  }

  return (
    <>
      {/* Hero */}
      <section style={{ minHeight:"65vh", background:"linear-gradient(160deg,#2a4fa0 0%,#3261c9 60%,#2a4fa0 100%)", display:"flex", flexDirection:"column", justifyContent:"center", padding:"clamp(100px,14vw,160px) var(--px) clamp(60px,8vw,100px)", position:"relative", overflow:"hidden" }}>
        <div className="blob" style={{ width:"clamp(250px,50vw,650px)", height:"clamp(180px,38vw,480px)", opacity:.12, background:"#f4f8ff", top:"-10%", right:"-5%" }} />
        <div className="container" style={{ position:"relative", zIndex:2 }}>
          <Link href="/services" style={{ fontFamily:"var(--sans)", fontSize:".7rem", letterSpacing:".18em", textTransform:"uppercase", color:"rgba(200,217,240,.6)", textDecoration:"none", display:"inline-block", marginBottom:"2rem" }}>← Services</Link>
          <h1 className="serif-heading" style={{ fontSize:"clamp(3rem,8vw,7rem)", lineHeight:.92, color:"#f4f8ff", marginBottom:"1.5rem" }}>{s.headline}</h1>
          <p style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:"clamp(.9rem,1.5vw,1.1rem)", lineHeight:1.85, color:"rgba(200,217,240,.75)", maxWidth:560 }}>{s.desc}</p>
        </div>
      </section>

      {/* Process */}
      <section style={{ background:"linear-gradient(180deg,#dceaf8 0%,#c8d9f0 100%)", padding:"var(--section-py) var(--px)" }}>
        <div className="container">
          <div className="section-label label-dark"><span className="label-text-dark">Our Process</span></div>
          <h2 className="serif-heading" style={{ fontSize:"clamp(2rem,4vw,3.5rem)", color:"#1a2f6a", marginBottom:"clamp(2.5rem,5vw,4rem)" }}>How we work.</h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:1, background:"rgba(42,79,160,.1)", borderRadius:4, overflow:"hidden" }} className="process-grid">
            {s.process.map((p,i) => (
              <div key={i} style={{ padding:"clamp(24px,3.5vw,40px) clamp(18px,2.5vw,30px)", background:"rgba(244,248,255,.55)" }}>
                <span className="num" style={{ fontSize:".65rem", letterSpacing:".2em", color:"#2a4fa0", opacity:.55, display:"block", marginBottom:"1.2rem" }}>{p.step}</span>
                <h3 style={{ fontFamily:"var(--serif)", fontWeight:400, fontSize:"clamp(1.2rem,2vw,1.5rem)", color:"#1a2f6a", marginBottom:".8rem" }}>{p.title}</h3>
                <p style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:"clamp(.8rem,1.1vw,.88rem)", lineHeight:1.78, color:"#1a2f6a", opacity:.7 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section style={{ background:"linear-gradient(180deg,#c8d9f0 0%,#b8ceec 100%)", padding:"var(--section-py) var(--px)" }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems:"center" }}>
            <div>
              <div className="section-label label-dark"><span className="label-text-dark">Deliverables</span></div>
              <h2 className="serif-heading" style={{ fontSize:"clamp(2rem,4vw,3.5rem)", color:"#1a2f6a" }}>What you get.</h2>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"clamp(8px,1.5vw,14px)" }}>
              {s.deliverables.map((d,i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:10, padding:"clamp(10px,1.5vw,14px) clamp(12px,2vw,18px)", background:"rgba(244,248,255,.55)", borderRadius:3, border:"1px solid rgba(42,79,160,.1)" }}>
                  <div style={{ width:5, height:5, borderRadius:"50%", background:"#3261c9", flexShrink:0 }} />
                  <span style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:"clamp(.76rem,1vw,.84rem)", color:"#1a2f6a" }}>{d}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background:"linear-gradient(135deg,#2a4fa0 0%,#3261c9 100%)", padding:"clamp(48px,8vw,80px) var(--px)", textAlign:"center" }}>
        <div className="container">
          <h2 className="serif-heading" style={{ fontSize:"clamp(1.8rem,4vw,3.5rem)", color:"#f4f8ff", marginBottom:"1.5rem" }}>Ready to get started?</h2>
          <div style={{ display:"flex", gap:"1rem", justifyContent:"center", flexWrap:"wrap" }}>
            <Link href="/contact" className="btn-primary" style={{ background:"#f4f8ff", color:"#1a2f6a" }}>Start a Project</Link>
            <Link href="/services" className="btn-ghost-light">All Services →</Link>
          </div>
        </div>
      </section>

      <style>{`
        @media(max-width:768px){.process-grid{grid-template-columns:1fr 1fr!important}}
        @media(max-width:480px){.process-grid{grid-template-columns:1fr!important}}
      `}</style>
    </>
  );
}
