"use client";
import Link from "next/link";
import { useState } from "react";

const services = [
  { no:"01", slug:"brand-strategy",      title:"Brand Strategy & Identity", desc:"We build brands that mean something. From naming and positioning to identity systems that scale — the foundation on which category leaders are built.", tags:["Brand Naming","Visual Identity","Positioning","Brand Guidelines","Rebranding","Brand Architecture"] },
  { no:"02", slug:"web-design",          title:"Digital & Web Design",      desc:"Websites and digital products that perform as beautifully as they look. Every interaction intentional, every pixel purposeful — experiences that convert and endure.", tags:["UX/UI Design","Web Development","Motion Design","Design Systems","E-Commerce","CMS"] },
  { no:"03", slug:"growth",              title:"Growth & Performance",       desc:"Strategy that doesn't just look good — it works. We combine data intelligence with creative thinking to drive measurable growth across every digital channel.", tags:["SEO & SEM","Paid Media","Analytics","Content Strategy","Social Media","Email Marketing"] },
  { no:"04", slug:"creative-production", title:"Creative Production",        desc:"From concept to camera to cut. We produce content that captures attention and earns trust — video, photography, copywriting, and campaign creative.", tags:["Video Production","Photography","Copywriting","Campaign Creative","3D & Motion","Brand Films"] },
];

function ServiceRow({ s }: { s: typeof services[0] }) {
  const [hov, setHov] = useState(false);
  return (
    <Link href={`/services/${s.slug}`} style={{ textDecoration:"none" }}>
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{ padding:`clamp(32px,5vw,56px) clamp(${hov?"28px":"24px"},4vw,48px)`, background: hov ? "rgba(244,248,255,.85)" : "rgba(244,248,255,.55)", transition:"background .25s, padding-left .2s" }}
      >
        <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:"clamp(24px,4vw,60px)", flexWrap:"wrap" }}>
          <div style={{ flex:1, minWidth:240 }}>
            <span className="num" style={{ fontSize:".65rem", letterSpacing:".18em", color:"#2a4fa0", opacity:.55, display:"block", marginBottom:"1rem" }}>{s.no}</span>
            <h2 style={{ fontFamily:"var(--serif)", fontWeight:400, fontSize:"clamp(1.6rem,3vw,2.4rem)", color:"#1a2f6a", marginBottom:"1rem" }}>{s.title}</h2>
            <p style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:"clamp(.85rem,1.2vw,.95rem)", lineHeight:1.82, color:"#1a2f6a", opacity:.7, maxWidth:480 }}>{s.desc}</p>
          </div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:6, maxWidth:280, paddingTop:"clamp(32px,5vw,56px)" }}>
            {s.tags.map((t,j) => (
              <span key={j} style={{ fontFamily:"var(--sans)", fontSize:".6rem", letterSpacing:".09em", textTransform:"uppercase", color:"#2a4fa0", opacity:.7, padding:"4px 12px", border:"1px solid rgba(42,79,160,.22)", borderRadius:2 }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function Services() {
  return (
    <>
      <section style={{ minHeight:"60vh", background:"linear-gradient(160deg,#2a4fa0 0%,#3261c9 60%,#2a4fa0 100%)", display:"flex", flexDirection:"column", justifyContent:"center", padding:"clamp(100px,14vw,160px) var(--px) clamp(60px,8vw,100px)", position:"relative", overflow:"hidden" }}>
        <div className="blob" style={{ width:"clamp(250px,50vw,650px)", height:"clamp(180px,38vw,480px)", opacity:.13, background:"#f4f8ff", top:"-10%", right:"-5%" }} />
        <div className="container" style={{ position:"relative", zIndex:2 }}>
          <div className="section-label label-light"><span className="label-text-light">What We Do</span></div>
          <h1 className="serif-heading" style={{ fontSize:"clamp(3rem,8vw,7.5rem)", lineHeight:.92, color:"#f4f8ff", marginBottom:"clamp(1.2rem,2.5vw,2rem)" }}>
            Services built<br />for <em>ambition.</em>
          </h1>
          <p style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:"clamp(.9rem,1.5vw,1.1rem)", lineHeight:1.85, color:"rgba(200,217,240,.75)", maxWidth:520 }}>
            Four core disciplines. One unified approach. All designed to move your business forward.
          </p>
        </div>
      </section>

      <section style={{ background:"linear-gradient(180deg,#dceaf8 0%,#c8d9f0 100%)", padding:"var(--section-py) var(--px)" }}>
        <div className="container">
          <div style={{ display:"flex", flexDirection:"column", gap:1, background:"rgba(42,79,160,.1)", borderRadius:4, overflow:"hidden" }}>
            {services.map((s,i) => <ServiceRow key={i} s={s} />)}
          </div>
        </div>
      </section>

      <section style={{ background:"linear-gradient(135deg,#2a4fa0 0%,#3261c9 100%)", padding:"clamp(48px,8vw,80px) var(--px)", textAlign:"center" }}>
        <div className="container">
          <h2 className="serif-heading" style={{ fontSize:"clamp(1.8rem,4vw,3.5rem)", color:"#f4f8ff", marginBottom:"1.2rem" }}>Not sure where to start?</h2>
          <p style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:"clamp(.88rem,1.2vw,1rem)", color:"rgba(200,217,240,.75)", marginBottom:"2rem" }}>Let&apos;s talk. We&apos;ll figure out exactly what you need.</p>
          <Link href="/contact" className="btn-primary" style={{ background:"#f4f8ff", color:"#1a2f6a" }}>Start a Conversation</Link>
        </div>
      </section>
    </>
  );
}
