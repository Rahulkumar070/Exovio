"use client";
import { useState } from "react";

type FormState = {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
};
type Status = "idle" | "loading" | "success" | "error";

export default function CTA() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const ch = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorMsg("Please fill in name, email, and message.");
      return;
    }
    setErrorMsg("");
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setStatus("success");
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  const inp: React.CSSProperties = {
    width: "100%",
    padding: "clamp(10px,1.5vw,14px) clamp(12px,1.5vw,16px)",
    background: "rgba(200,217,240,.5)",
    border: "1px solid rgba(42,79,160,.2)",
    borderRadius: 2,
    fontFamily: "var(--sans)",
    fontWeight: 300,
    fontSize: "clamp(.82rem,1.1vw,.9rem)",
    color: "#1a2f6a",
    outline: "none",
    transition: "border-color .2s, background .2s",
  };
  const focus = (
    e: React.FocusEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    e.target.style.borderColor = "rgba(50,97,201,.55)";
    e.target.style.background = "rgba(244,248,255,.82)";
  };
  const blur = (
    e: React.FocusEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    e.target.style.borderColor = "rgba(42,79,160,.2)";
    e.target.style.background = "rgba(200,217,240,.5)";
  };

  return (
    <section
      id="contact"
      style={{
        background: "linear-gradient(180deg,#c8d9f0 0%,#dceaf8 100%)",
        padding: "var(--section-py) var(--px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        className="blob"
        style={{
          width: "clamp(220px,45vw,600px)",
          height: "clamp(160px,35vw,450px)",
          opacity: 0.45,
          background: "#f4f8ff",
          top: "-8%",
          right: "-4%",
        }}
      />
      <div
        className="blob"
        style={{
          width: "clamp(150px,30vw,400px)",
          height: "clamp(110px,24vw,350px)",
          opacity: 0.25,
          background: "#3261c9",
          bottom: "-6%",
          left: "12%",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div className="section-label label-dark">
          <span className="label-text-dark">Work With Us</span>
        </div>

        <div className="grid-2" style={{ alignItems: "start" }}>
          {/* Left */}
          <div>
            <h2
              className="serif-heading"
              style={{
                fontSize: "clamp(2.4rem,6vw,5rem)",
                lineHeight: 0.95,
                color: "#1a2f6a",
                marginBottom: "clamp(1rem,2vw,1.8rem)",
              }}
            >
              Think Big.
              <br />
              <em>Act Bold.</em>
            </h2>
            <p
              style={{
                fontFamily: "var(--sans)",
                fontWeight: 300,
                fontSize: "clamp(.88rem,1.2vw,1rem)",
                lineHeight: 1.85,
                color: "#1a2f6a",
                opacity: 0.72,
                marginBottom: "clamp(1.5rem,3vw,2.5rem)",
              }}
            >
              From launch campaigns to full rebrands — we help ambitious
              companies become category leaders. You will be guided, supported,
              and challenged through every phase.
            </p>
            {[
              "Discovery call within 24 hours",
              "No-commitment creative brief",
              "Dedicated lead from day one",
              "Global delivery, local insight",
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: "clamp(.6rem,1.2vw,.9rem)",
                }}
              >
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#3261c9",
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: "var(--sans)",
                    fontWeight: 300,
                    fontSize: "clamp(.84rem,1.1vw,.9rem)",
                    color: "#1a2f6a",
                    opacity: 0.72,
                  }}
                >
                  {item}
                </span>
              </div>
            ))}
            <div
              style={{
                marginTop: "clamp(1.5rem,3vw,2.5rem)",
                paddingTop: "clamp(1rem,2vw,2rem)",
                borderTop: "1px solid rgba(42,79,160,.14)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--sans)",
                  fontWeight: 300,
                  fontSize: ".78rem",
                  color: "#2a4fa0",
                  opacity: 0.7,
                  marginBottom: 6,
                }}
              >
                Or reach us directly
              </div>
              <a
                href="mailto:hello.exovio@gmail.com"
                style={{
                  fontFamily: "var(--serif)",
                  fontWeight: 500,
                  fontSize: "clamp(1.1rem,2vw,1.4rem)",
                  color: "#1a2f6a",
                  textDecoration: "none",
                  letterSpacing: "-.01em",
                }}
              >
                hello@exovio.com
              </a>
            </div>
          </div>

          {/* Form / Success / Error */}
          {status === "success" ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: "1rem",
                padding: "clamp(2rem,4vw,3rem) 0",
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  border: "2px solid #2a4fa0",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.3rem",
                  color: "#2a4fa0",
                }}
              >
                ✓
              </div>
              <h3
                style={{
                  fontFamily: "var(--serif)",
                  fontWeight: 400,
                  fontSize: "clamp(1.6rem,3vw,2.2rem)",
                  color: "#1a2f6a",
                }}
              >
                Message received.
              </h3>
              <p
                style={{
                  fontFamily: "var(--sans)",
                  fontWeight: 300,
                  fontSize: ".92rem",
                  color: "#1a2f6a",
                  opacity: 0.7,
                  lineHeight: 1.75,
                }}
              >
                Thank you, {form.name}. We&apos;ll be in touch within 24 hours.
              </p>
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "clamp(.7rem,1.5vw,1rem)",
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "clamp(.6rem,1.2vw,1rem)",
                }}
                className="form-2col"
              >
                <div>
                  <label
                    style={{
                      fontFamily: "var(--sans)",
                      fontSize: ".65rem",
                      letterSpacing: ".14em",
                      textTransform: "uppercase",
                      color: "#2a4fa0",
                      opacity: 0.75,
                      display: "block",
                      marginBottom: 5,
                    }}
                  >
                    Name *
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={ch}
                    placeholder="Your name"
                    style={inp}
                    onFocus={focus}
                    onBlur={blur}
                  />
                </div>
                <div>
                  <label
                    style={{
                      fontFamily: "var(--sans)",
                      fontSize: ".65rem",
                      letterSpacing: ".14em",
                      textTransform: "uppercase",
                      color: "#2a4fa0",
                      opacity: 0.75,
                      display: "block",
                      marginBottom: 5,
                    }}
                  >
                    Email *
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={ch}
                    placeholder="you@company.com"
                    style={inp}
                    onFocus={focus}
                    onBlur={blur}
                  />
                </div>
              </div>
              <div>
                <label
                  style={{
                    fontFamily: "var(--sans)",
                    fontSize: ".65rem",
                    letterSpacing: ".14em",
                    textTransform: "uppercase",
                    color: "#2a4fa0",
                    opacity: 0.75,
                    display: "block",
                    marginBottom: 5,
                  }}
                >
                  Company
                </label>
                <input
                  name="company"
                  value={form.company}
                  onChange={ch}
                  placeholder="Company name"
                  style={inp}
                  onFocus={focus}
                  onBlur={blur}
                />
              </div>
              <div>
                <label
                  style={{
                    fontFamily: "var(--sans)",
                    fontSize: ".65rem",
                    letterSpacing: ".14em",
                    textTransform: "uppercase",
                    color: "#2a4fa0",
                    opacity: 0.75,
                    display: "block",
                    marginBottom: 5,
                  }}
                >
                  Service
                </label>
                <select
                  name="service"
                  value={form.service}
                  onChange={ch}
                  style={{ ...inp, cursor: "pointer", appearance: "none" }}
                  onFocus={focus}
                  onBlur={blur}
                >
                  <option value="">Select a service...</option>
                  <option value="brand">Brand Strategy & Identity</option>
                  <option value="digital">Digital & Web Design</option>
                  <option value="growth">Growth & Performance</option>
                  <option value="production">Creative Production</option>
                  <option value="full">Full-Service Engagement</option>
                </select>
              </div>
              <div>
                <label
                  style={{
                    fontFamily: "var(--sans)",
                    fontSize: ".65rem",
                    letterSpacing: ".14em",
                    textTransform: "uppercase",
                    color: "#2a4fa0",
                    opacity: 0.75,
                    display: "block",
                    marginBottom: 5,
                  }}
                >
                  Message *
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={ch}
                  placeholder="Tell us about your project..."
                  rows={4}
                  style={{ ...inp, resize: "none" }}
                  onFocus={focus}
                  onBlur={blur}
                />
              </div>

              {/* Error message */}
              {(status === "error" || errorMsg) && (
                <p
                  style={{
                    fontFamily: "var(--sans)",
                    fontSize: ".8rem",
                    color: "#c0392b",
                    padding: "10px 14px",
                    background: "rgba(192,57,43,.08)",
                    borderRadius: 3,
                    border: "1px solid rgba(192,57,43,.2)",
                  }}
                >
                  {errorMsg}
                </p>
              )}

              <button
                onClick={handleSubmit}
                disabled={status === "loading"}
                className="btn-primary"
                style={{
                  alignSelf: "flex-start",
                  opacity: status === "loading" ? 0.7 : 1,
                  cursor: status === "loading" ? "not-allowed" : "pointer",
                }}
              >
                {status === "loading" ? "Sending…" : "Send Message →"}
              </button>
            </div>
          )}
        </div>
      </div>
      <style>{`@media(max-width:480px){.form-2col{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}
