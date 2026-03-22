"use client";
import Link from "next/link";

const values = [
  { no:"01", title:"Precision",   desc:"Every word, every pixel, every strategy is deliberate. We don't do average." },
  { no:"02", title:"Partnership", desc:"We are an extension of your team — not an agency you hire, but a partner who builds with you." },
  { no:"03", title:"Ambition",    desc:"We work with brands that want to lead their category, not just compete in it." },
  { no:"04", title:"Craft",       desc:"We obsess over the details that most people never notice — because they add up to everything." },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section style={{ minHeight:"80vh", background:"linear-gradient(160deg,#dceaf8 0%,#c8d9f0 45%,#b8ceec 100%)", display:"flex", flexDirection:"column", justifyContent:"center", padding:"clamp(100px,14vw,160px) var(--px) clamp(60px,8vw,100px)", position:"relative", overflow:"hidden" }}>
        <div className="blob" style={{ width:"clamp(250px,50vw,650px)", height:"clamp(180px,38vw,480px)", opacity:.42, background:"#f4f8ff", top:"-10%", right:"-5%" }} />
        <div className="blob" style={{ width:"clamp(150px,30vw,450px)", height:"clamp(110px,24vw,350px)", opacity:.28, background:"#3261c9", bottom:"-8%", left:"-4%" }} />
        <div className="container" style={{ position:"relative", zIndex:2 }}>
          <div className="section-label label-dark"><span className="label-text-dark">About Exovio</span></div>
          <h1 className="serif-heading" style={{ fontSize:"clamp(3rem,8vw,7.5rem)", lineHeight:.92, color:"#1a2f6a", marginBottom:"clamp(1.5rem,3vw,2.5rem)" }}>
            We make<br />brands <em>matter.</em>
          </h1>
          <p style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:"clamp(.9rem,1.5vw,1.1rem)", lineHeight:1.85, color:"#1a2f6a", opacity:.72, maxWidth:520 }}>
            Founded in 2026 in Gondia, Exovio is a full-service creative and digital agency built
            for ambitious brands. We combine strategic rigour with creative boldness to build
            brands that endure — and businesses that lead.
          </p>
        </div>
      </section>

      {/* Values */}
      <section style={{ background:"linear-gradient(180deg,#b8ceec 0%,#c8d9f0 100%)", padding:"var(--section-py) var(--px)" }}>
        <div className="container">
          <div className="section-label label-dark"><span className="label-text-dark">Our Values</span></div>
          <h2 className="serif-heading" style={{ fontSize:"clamp(2rem,4.5vw,3.8rem)", color:"#1a2f6a", marginBottom:"clamp(2.5rem,5vw,4.5rem)" }}>What we stand for.</h2>
          <div className="grid-4" style={{ background:"rgba(42,79,160,.1)", borderRadius:4, overflow:"hidden" }}>
            {values.map((v,i) => (
              <div key={i} style={{ padding:"clamp(24px,3.5vw,40px) clamp(18px,2.5vw,32px)", background:"rgba(244,248,255,.5)" }}>
                <span className="num" style={{ fontSize:".68rem", letterSpacing:".2em", color:"#2a4fa0", opacity:.6, display:"block", marginBottom:"1.2rem" }}>{v.no}</span>
                <h3 style={{ fontFamily:"var(--serif)", fontWeight:400, fontSize:"clamp(1.3rem,2vw,1.7rem)", color:"#1a2f6a", marginBottom:".8rem" }}>{v.title}</h3>
                <p style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:"clamp(.82rem,1.1vw,.88rem)", lineHeight:1.78, color:"#1a2f6a", opacity:.7 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section style={{ background:"linear-gradient(135deg,#2a4fa0 0%,#3261c9 100%)", padding:"clamp(48px,8vw,80px) var(--px)", textAlign:"center" }}>
        <div className="container">
          <h2 className="serif-heading" style={{ fontSize:"clamp(1.8rem,4vw,3.5rem)", color:"#f4f8ff", marginBottom:"1.5rem" }}>
            Ready to build something <em>unforgettable?</em>
          </h2>
          <div style={{ display:"flex", gap:"1rem", justifyContent:"center", flexWrap:"wrap" }}>
            <Link href="/contact" className="btn-primary" style={{ background:"#f4f8ff", color:"#1a2f6a" }}>Start a Project</Link>
            <Link href="/work" className="btn-ghost-light">See Our Work →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
