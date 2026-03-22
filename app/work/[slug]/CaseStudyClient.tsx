"use client";
import Link from "next/link";
import type { Project } from "./page";

type OtherProject = { slug: string; name: string; cat: string; tags: string[] };

export default function CaseStudyClient({
  slug,
  project: p,
  otherProjects,
}: {
  slug: string;
  project: Project | null;
  otherProjects: OtherProject[];
}) {
  if (!p) {
    return (
      <div style={{ minHeight:"80vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:"1.5rem", padding:"var(--section-py) var(--px)", background:"linear-gradient(160deg,#dceaf8 0%,#c8d9f0 100%)" }}>
        <h1 className="serif-heading" style={{ fontSize:"3rem", color:"#1a2f6a" }}>Project not found</h1>
        <Link href="/work" className="btn-primary">← Back to Work</Link>
      </div>
    );
  }

  return (
    <>
      {/* Hero */}
      <section style={{ minHeight:"75vh", background:"linear-gradient(160deg,#dceaf8 0%,#c8d9f0 45%,#b8ceec 100%)", display:"flex", flexDirection:"column", justifyContent:"center", padding:"clamp(100px,14vw,160px) var(--px) clamp(60px,8vw,100px)", position:"relative", overflow:"hidden" }}>
        <div className="blob" style={{ width:"clamp(250px,50vw,650px)", height:"clamp(180px,38vw,480px)", opacity:.42, background:"#f4f8ff", top:"-10%", right:"-5%" }} />
        <div className="blob" style={{ width:"clamp(150px,30vw,450px)", height:"clamp(110px,24vw,350px)", opacity:.26, background:"#3261c9", bottom:"-8%", left:"-4%" }} />
        <div className="container" style={{ position:"relative", zIndex:2 }}>
          <Link href="/work" style={{ fontFamily:"var(--sans)", fontSize:".7rem", letterSpacing:".18em", textTransform:"uppercase", color:"rgba(26,47,106,.55)", textDecoration:"none", display:"inline-block", marginBottom:"2rem" }}>← All Work</Link>
          <div style={{ display:"flex", gap:8, marginBottom:"clamp(1rem,2vw,1.5rem)", flexWrap:"wrap" }}>
            {p.tags.map((t,i) => (
              <span key={i} style={{ fontFamily:"var(--sans)", fontSize:".6rem", letterSpacing:".1em", textTransform:"uppercase", color:"#2a4fa0", opacity:.75, padding:"4px 12px", border:"1px solid rgba(42,79,160,.25)", borderRadius:2 }}>{t}</span>
            ))}
            <span style={{ fontFamily:"var(--sans)", fontSize:".6rem", letterSpacing:".1em", textTransform:"uppercase", color:"rgba(26,47,106,.4)", padding:"4px 12px" }}>{p.year}</span>
          </div>
          <h1 className="serif-heading" style={{ fontSize:"clamp(2.2rem,6vw,6rem)", lineHeight:.95, color:"#1a2f6a", marginBottom:"clamp(1rem,2.5vw,2rem)", maxWidth:800 }}>{p.headline}</h1>
          <p style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:"clamp(.82rem,1vw,.9rem)", color:"#1a2f6a", opacity:.55, letterSpacing:".08em", textTransform:"uppercase" }}>{p.name} — {p.cat}</p>
        </div>
      </section>

      {/* Results bar */}
      <section style={{ background:"#2a4fa0", padding:"clamp(24px,4vw,40px) var(--px)" }}>
        <div className="container">
          <div style={{ display:"flex", justifyContent:"space-around", flexWrap:"wrap", gap:"clamp(20px,4vw,48px)" }}>
            {p.results.map(([n,l],i) => (
              <div key={i} style={{ textAlign:"center" }}>
                <div className="num" style={{ fontSize:"clamp(1.5rem,3vw,2.2rem)", color:"#f4f8ff" }}>{n}</div>
                <div style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:"clamp(.62rem,.85vw,.7rem)", letterSpacing:".12em", textTransform:"uppercase", color:"rgba(200,217,240,.65)", marginTop:5, maxWidth:180 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Body */}
      <section style={{ background:"linear-gradient(180deg,#dceaf8 0%,#c8d9f0 100%)", padding:"var(--section-py) var(--px)" }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems:"start" }}>
            {/* Left — narrative */}
            <div style={{ display:"flex", flexDirection:"column", gap:"clamp(2rem,4vw,3.5rem)" }}>
              {[
                { label:"The Challenge", body: p.challenge },
                { label:"Our Approach",  body: p.approach  },
                { label:"The Outcome",   body: p.outcome   },
              ].map((s,i) => (
                <div key={i}>
                  <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:"1rem" }}>
                    <div style={{ width:28, height:1, background:"#2a4fa0" }} />
                    <span style={{ fontFamily:"var(--sans)", fontSize:".68rem", letterSpacing:".18em", textTransform:"uppercase", color:"#2a4fa0" }}>{s.label}</span>
                  </div>
                  <p style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:"clamp(.88rem,1.2vw,1rem)", lineHeight:1.88, color:"#1a2f6a", opacity:.78 }}>{s.body}</p>
                </div>
              ))}
            </div>

            {/* Right — sidebar */}
            <div style={{ position:"sticky", top:100 }}>
              <div style={{ padding:"clamp(24px,3.5vw,40px)", background:"rgba(42,79,160,.07)", border:"1px solid rgba(42,79,160,.12)", borderRadius:4, marginBottom:"clamp(1.5rem,3vw,2.5rem)" }}>
                <h3 style={{ fontFamily:"var(--sans)", fontWeight:500, fontSize:".7rem", letterSpacing:".18em", textTransform:"uppercase", color:"#2a4fa0", marginBottom:"1.2rem" }}>Services Delivered</h3>
                <div style={{ display:"flex", flexDirection:"column", gap:".6rem" }}>
                  {p.services.map((s,i) => (
                    <div key={i} style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <div style={{ width:5, height:5, borderRadius:"50%", background:"#3261c9", flexShrink:0 }} />
                      <span style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:"clamp(.82rem,1vw,.88rem)", color:"#1a2f6a" }}>{s}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ padding:"clamp(24px,3.5vw,40px)", background:"linear-gradient(135deg,#2a4fa0,#3261c9)", borderRadius:4 }}>
                <h3 style={{ fontFamily:"var(--serif)", fontWeight:300, fontSize:"clamp(1.4rem,2.5vw,2rem)", color:"#f4f8ff", marginBottom:".8rem", lineHeight:1.2 }}>
                  Ready to build something like this?
                </h3>
                <p style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:"clamp(.8rem,1vw,.86rem)", color:"rgba(200,217,240,.72)", lineHeight:1.72, marginBottom:"1.5rem" }}>
                  Let&apos;s talk about what we can do for your business.
                </p>
                <Link href="/contact" className="btn-primary" style={{ background:"#f4f8ff", color:"#1a2f6a" }}>Start a Project</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* More work */}
      {otherProjects.length > 0 && (
        <section style={{ background:"linear-gradient(180deg,#c8d9f0 0%,#b8ceec 100%)", padding:"var(--section-py) var(--px)" }}>
          <div className="container">
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"clamp(2rem,4vw,3.5rem)", flexWrap:"wrap", gap:16 }}>
              <h2 className="serif-heading" style={{ fontSize:"clamp(1.8rem,4vw,3rem)", color:"#1a2f6a" }}>More Work</h2>
              <Link href="/work" className="btn-outline">View All →</Link>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:1, background:"rgba(42,79,160,.1)", borderRadius:4, overflow:"hidden" }} className="more-grid">
              {otherProjects.map((pr) => (
                <Link key={pr.slug} href={`/work/${pr.slug}`} style={{ textDecoration:"none" }}>
                  <div style={{ padding:"clamp(24px,3.5vw,36px) clamp(18px,2.5vw,28px)", background:"rgba(244,248,255,.5)", transition:"background .25s", height:"100%" }}
                    onMouseEnter={e => e.currentTarget.style.background="rgba(244,248,255,.88)"}
                    onMouseLeave={e => e.currentTarget.style.background="rgba(244,248,255,.5)"}
                  >
                    <span style={{ fontFamily:"var(--sans)", fontSize:".6rem", letterSpacing:".1em", textTransform:"uppercase", color:"#2a4fa0", opacity:.5, display:"block", marginBottom:".8rem" }}>{pr.cat}</span>
                    <h3 style={{ fontFamily:"var(--serif)", fontWeight:500, fontSize:"clamp(1.2rem,2vw,1.5rem)", color:"#1a2f6a", marginBottom:".5rem" }}>{pr.name}</h3>
                    <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginTop:".8rem" }}>
                      {pr.tags.map((t,j) => (
                        <span key={j} style={{ fontFamily:"var(--sans)", fontSize:".55rem", letterSpacing:".08em", textTransform:"uppercase", color:"#2a4fa0", opacity:.6, padding:"3px 8px", border:"1px solid rgba(42,79,160,.2)", borderRadius:2 }}>{t}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <style>{`@media(max-width:768px){.more-grid{grid-template-columns:1fr!important}}`}</style>
    </>
  );
}
