import Link from "next/link";

export default function NotFound() {
  return (
    <section style={{
      minHeight:"100vh", background:"linear-gradient(160deg,#dceaf8 0%,#c8d9f0 45%,#b8ceec 100%)",
      display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
      padding:"var(--section-py) var(--px)", textAlign:"center", position:"relative", overflow:"hidden",
    }}>
      <div className="blob" style={{ width:"60vw", height:"50vw", maxWidth:700, maxHeight:500, opacity:.4, background:"#f4f8ff", top:"-10%", right:"-5%" }} />
      <div className="blob" style={{ width:"40vw", height:"35vw", maxWidth:500, maxHeight:400, opacity:.25, background:"#3261c9", bottom:"-8%", left:"-4%" }} />

      <div style={{ position:"relative", zIndex:2 }}>
        <div className="num" style={{ fontSize:"clamp(5rem,15vw,12rem)", color:"rgba(42,79,160,.18)", lineHeight:1, display:"block" }}>404</div>
        <h1 className="serif-heading" style={{ fontSize:"clamp(2rem,5vw,4rem)", color:"#1a2f6a", marginTop:"-1rem", marginBottom:"1rem" }}>
          Page not found.
        </h1>
        <p style={{ fontFamily:"var(--sans)", fontWeight:300, fontSize:"clamp(.88rem,1.2vw,1rem)", color:"#1a2f6a", opacity:.65, lineHeight:1.8, maxWidth:380, margin:"0 auto 2rem" }}>
          The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back on track.
        </p>
        <div style={{ display:"flex", gap:"1rem", justifyContent:"center", flexWrap:"wrap" }}>
          <Link href="/" className="btn-primary">Back to Home</Link>
          <Link href="/contact" className="btn-outline">Contact Us</Link>
        </div>
      </div>
    </section>
  );
}
