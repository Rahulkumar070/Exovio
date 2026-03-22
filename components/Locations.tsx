"use client";
const offices = [
  { label:"Gondia", city:"Gondia, MH", role:"Headquarters" },
];

export default function Locations() {
  return (
    <section id="locations" style={{
      background:"linear-gradient(160deg,#3261c9 0%,#2a4fa0 65%,#3261c9 100%)",
      padding:"var(--section-py) var(--px)", position:"relative", overflow:"hidden",
    }}>
      <div className="blob" style={{ width:"clamp(250px,50vw,600px)", height:"clamp(180px,38vw,450px)", opacity:.17, background:"#f4f8ff", top:"-8%", right:"-4%" }} />
      <div style={{ position:"absolute", right:"clamp(-80px,-10vw,-120px)", top:"50%", transform:"translateY(-50%)", width:"clamp(200px,35vw,480px)", height:"clamp(200px,35vw,480px)", border:"1px solid rgba(244,248,255,.07)", borderRadius:"50%", pointerEvents:"none" }} />
      <div style={{ position:"absolute", right:"clamp(-20px,-3vw,-40px)", top:"50%", transform:"translateY(-50%)", width:"clamp(100px,20vw,280px)", height:"clamp(100px,20vw,280px)", border:"1px solid rgba(244,248,255,.07)", borderRadius:"50%", pointerEvents:"none" }} />

      <div className="container" style={{ position:"relative", zIndex:2 }}>
        <div className="section-label label-light"><span className="label-text-light">Where We Are</span></div>

        <div className="grid-2" style={{ alignItems:"start" }}>
          <div>
            <h2 className="serif-heading" style={{ fontSize:"clamp(2rem,5vw,4.5rem)", lineHeight:1.05, color:"#f4f8ff", marginBottom:"clamp(1rem,2vw,1.5rem)" }}>
              Local Roots.<br /><em>Global Thinking.</em>
            </h2>
            <p style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:"clamp(.88rem,1.2vw,1rem)", lineHeight:1.85, color:"rgba(200,217,240,.7)", marginBottom:"clamp(1.5rem,3vw,2.5rem)" }}>
              Since our founding, Exovio has proudly served clients across India and beyond —
              proof that great creative work knows no borders.
            </p>
            <div style={{ display:"inline-flex", alignItems:"center", gap:"clamp(10px,2vw,16px)", padding:"clamp(14px,2vw,20px) clamp(18px,2.5vw,28px)", background:"rgba(244,248,255,.1)", border:"1px solid rgba(244,248,255,.12)", borderRadius:4 }}>
              <span className="num" style={{ fontSize:"clamp(1.4rem,2.5vw,2rem)", color:"#f4f8ff" }}>2026</span>
              <span style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:"clamp(.72rem,1vw,.8rem)", color:"rgba(200,217,240,.65)", lineHeight:1.5 }}>First office<br />opened in Gondia</span>
            </div>
          </div>

          <div style={{ display:"flex", flexDirection:"column", gap:1, background:"rgba(244,248,255,.1)", borderRadius:4, overflow:"hidden" }}>
            {offices.map((o,i) => (
              <div key={i} style={{
                display:"flex", justifyContent:"space-between", alignItems:"center",
                padding:"clamp(14px,2vw,20px) clamp(18px,2.5vw,28px)",
                background:"rgba(244,248,255,.06)", transition:"background .2s", cursor:"default",
              }}
                onMouseEnter={e=>e.currentTarget.style.background="rgba(244,248,255,.15)"}
                onMouseLeave={e=>e.currentTarget.style.background="rgba(244,248,255,.06)"}
              >
                <div>
                  <div style={{ fontFamily:"var(--serif)", fontWeight:500, fontSize:"clamp(1rem,1.5vw,1.15rem)", color:"#f4f8ff" }}>{o.label}</div>
                  <div style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:"clamp(.7rem,.9vw,.78rem)", color:"rgba(200,217,240,.55)", marginTop:2 }}>{o.city}</div>
                </div>
                <span style={{ fontFamily:"var(--sans)", fontSize:".58rem", letterSpacing:".12em", textTransform:"uppercase", color:"rgba(200,217,240,.45)", padding:"3px 10px", border:"1px solid rgba(200,217,240,.14)", borderRadius:2 }}>{o.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
