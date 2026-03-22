"use client";
import { useState } from "react";
import Link from "next/link";

type FormState = {
  name: string;
  email: string;
  company: string;
  budget: string;
  service: string;
  message: string;
};
type Status = "idle" | "loading" | "success" | "error";

const offices = [
  {
    city: "Pune",
    address: "Koregaon Park, Pune 411001",
    role: "Headquarters",
    email: "pune@exovio.com",
  },
  {
    city: "Mumbai",
    address: "Bandra West, Mumbai 400050",
    role: "Creative Studio",
    email: "mumbai@exovio.com",
  },
  {
    city: "Bangalore",
    address: "Indiranagar, Bangalore 560038",
    role: "Tech & Growth",
    email: "blr@exovio.com",
  },
];

const budgetLabels: Record<string, string> = {
  "under-10": "Under ₹10L",
  "10-25": "₹10L – ₹25L",
  "25-50": "₹25L – ₹50L",
  "50-100": "₹50L – ₹1Cr",
  "over-100": "₹1Cr+",
};

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    company: "",
    budget: "",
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
      // Include budget label in payload for readability in notifications
      const payload = {
        ...form,
        budget: form.budget ? (budgetLabels[form.budget] ?? form.budget) : "",
      };
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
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
    padding: "13px 16px",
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
    <>
      {/* Hero */}
      <section
        style={{
          minHeight: "55vh",
          background:
            "linear-gradient(160deg,#dceaf8 0%,#c8d9f0 45%,#b8ceec 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "clamp(100px,14vw,160px) var(--px) clamp(48px,7vw,80px)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          className="blob"
          style={{
            width: "clamp(250px,50vw,650px)",
            height: "clamp(180px,38vw,480px)",
            opacity: 0.42,
            background: "#f4f8ff",
            top: "-10%",
            right: "-5%",
          }}
        />
        <div
          className="blob"
          style={{
            width: "clamp(150px,30vw,450px)",
            height: "clamp(110px,24vw,350px)",
            opacity: 0.26,
            background: "#3261c9",
            bottom: "-8%",
            left: "-4%",
          }}
        />
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div className="section-label label-dark">
            <span className="label-text-dark">Contact</span>
          </div>
          <h1
            className="serif-heading"
            style={{
              fontSize: "clamp(3rem,8vw,7.5rem)",
              lineHeight: 0.92,
              color: "#1a2f6a",
              marginBottom: "clamp(1rem,2vw,1.5rem)",
            }}
          >
            Think Big.
            <br />
            <em>Act Bold.</em>
          </h1>
          <p
            style={{
              fontFamily: "var(--sans)",
              fontWeight: 300,
              fontSize: "clamp(.9rem,1.5vw,1.1rem)",
              lineHeight: 1.85,
              color: "#1a2f6a",
              opacity: 0.7,
              maxWidth: 480,
            }}
          >
            Whether you have a clear brief or just a bold ambition — we&apos;d
            love to hear from you. Every great project starts with a
            conversation.
          </p>
        </div>
      </section>

      {/* Form section */}
      <section
        style={{
          background: "linear-gradient(180deg,#c8d9f0 0%,#dceaf8 100%)",
          padding: "var(--section-py) var(--px)",
        }}
      >
        <div className="container">
          <div className="grid-2" style={{ alignItems: "start" }}>
            {/* Left — info */}
            <div>
              <h2
                className="serif-heading"
                style={{
                  fontSize: "clamp(1.8rem,3.5vw,3rem)",
                  color: "#1a2f6a",
                  marginBottom: "clamp(1.5rem,3vw,2.5rem)",
                }}
              >
                Let&apos;s build something
                <br />
                <em>remarkable.</em>
              </h2>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: ".8rem",
                  marginBottom: "clamp(2rem,4vw,3.5rem)",
                }}
              >
                {[
                  "Discovery call within 24 hours",
                  "No-commitment creative brief",
                  "Dedicated account lead from day one",
                  "Transparent pricing, no surprises",
                  "Global delivery, local insight",
                ].map((item, i) => (
                  <div
                    key={i}
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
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
                        fontSize: "clamp(.84rem,1.1vw,.92rem)",
                        color: "#1a2f6a",
                        opacity: 0.74,
                      }}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "clamp(16px,2.5vw,24px)",
                  paddingTop: "clamp(1.5rem,3vw,2.5rem)",
                  borderTop: "1px solid rgba(42,79,160,.14)",
                }}
              >
                {[
                  { label: "General", email: "hello.exovio@gmail.com" },
                  { label: "New Business", email: "projects@exovio.com" },
                  { label: "Careers", email: "careers@exovio.com" },
                ].map((c, i) => (
                  <div key={i}>
                    <div
                      style={{
                        fontFamily: "var(--sans)",
                        fontWeight: 400,
                        fontSize: ".65rem",
                        letterSpacing: ".18em",
                        textTransform: "uppercase",
                        color: "#2a4fa0",
                        opacity: 0.7,
                        marginBottom: 4,
                      }}
                    >
                      {c.label}
                    </div>
                    <a
                      href={`mailto:${c.email}`}
                      style={{
                        fontFamily: "var(--serif)",
                        fontWeight: 500,
                        fontSize: "clamp(1.1rem,2vw,1.35rem)",
                        color: "#1a2f6a",
                        textDecoration: "none",
                      }}
                    >
                      {c.email}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Form / Success */}
            {status === "success" ? (
              <div
                style={{
                  padding: "clamp(32px,5vw,56px)",
                  background: "rgba(42,79,160,.06)",
                  border: "1px solid rgba(42,79,160,.1)",
                  borderRadius: 4,
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.2rem",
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
                  className="serif-heading"
                  style={{
                    fontSize: "clamp(1.8rem,3vw,2.5rem)",
                    color: "#1a2f6a",
                  }}
                >
                  Message received.
                </h3>
                <p
                  style={{
                    fontFamily: "var(--sans)",
                    fontWeight: 300,
                    fontSize: "clamp(.84rem,1.1vw,.92rem)",
                    color: "#1a2f6a",
                    opacity: 0.7,
                    lineHeight: 1.8,
                  }}
                >
                  Thank you, {form.name}. We&apos;ve received your message and
                  will be in touch within 24 hours to schedule your discovery
                  call.
                </p>
                <button
                  onClick={() => {
                    setStatus("idle");
                    setForm({
                      name: "",
                      email: "",
                      company: "",
                      budget: "",
                      service: "",
                      message: "",
                    });
                  }}
                  style={{
                    fontFamily: "var(--sans)",
                    fontWeight: 400,
                    fontSize: ".75rem",
                    letterSpacing: ".1em",
                    textTransform: "uppercase",
                    color: "#2a4fa0",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    opacity: 0.65,
                    alignSelf: "flex-start",
                    padding: 0,
                  }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <div
                style={{
                  padding: "clamp(28px,4.5vw,48px)",
                  background: "rgba(42,79,160,.06)",
                  border: "1px solid rgba(42,79,160,.1)",
                  borderRadius: 4,
                }}
              >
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
                          fontSize: ".62rem",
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
                          fontSize: ".62rem",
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
                          fontSize: ".62rem",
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
                          fontSize: ".62rem",
                          letterSpacing: ".14em",
                          textTransform: "uppercase",
                          color: "#2a4fa0",
                          opacity: 0.75,
                          display: "block",
                          marginBottom: 5,
                        }}
                      >
                        Budget Range
                      </label>
                      <select
                        name="budget"
                        value={form.budget}
                        onChange={ch}
                        style={{
                          ...inp,
                          cursor: "pointer",
                          appearance: "none",
                        }}
                        onFocus={focus}
                        onBlur={blur}
                      >
                        <option value="">Select range...</option>
                        <option value="under-10">Under ₹10L</option>
                        <option value="10-25">₹10L – ₹25L</option>
                        <option value="25-50">₹25L – ₹50L</option>
                        <option value="50-100">₹50L – ₹1Cr</option>
                        <option value="over-100">₹1Cr+</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label
                      style={{
                        fontFamily: "var(--sans)",
                        fontSize: ".62rem",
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
                      <option value="">What do you need?</option>
                      <option value="brand">Brand Strategy & Identity</option>
                      <option value="digital">Digital & Web Design</option>
                      <option value="growth">Growth & Performance</option>
                      <option value="production">Creative Production</option>
                      <option value="full">Full-Service Engagement</option>
                      <option value="other">Not sure yet</option>
                    </select>
                  </div>
                  <div>
                    <label
                      style={{
                        fontFamily: "var(--sans)",
                        fontSize: ".62rem",
                        letterSpacing: ".14em",
                        textTransform: "uppercase",
                        color: "#2a4fa0",
                        opacity: 0.75,
                        display: "block",
                        marginBottom: 5,
                      }}
                    >
                      Tell us about your project *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={ch}
                      placeholder="Share your goals, challenges, and anything else we should know..."
                      rows={5}
                      style={{ ...inp, resize: "none" }}
                      onFocus={focus}
                      onBlur={blur}
                    />
                  </div>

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
                      marginTop: 4,
                      opacity: status === "loading" ? 0.7 : 1,
                      cursor: status === "loading" ? "not-allowed" : "pointer",
                    }}
                  >
                    {status === "loading" ? "Sending…" : "Send Message →"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Offices */}
      <section
        style={{
          background:
            "linear-gradient(160deg,#2a4fa0 0%,#3261c9 60%,#2a4fa0 100%)",
          padding: "var(--section-py) var(--px)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          className="blob"
          style={{
            width: "clamp(200px,40vw,550px)",
            height: "clamp(150px,30vw,420px)",
            opacity: 0.12,
            background: "#f4f8ff",
            top: "-8%",
            right: "-4%",
          }}
        />
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div className="section-label label-light">
            <span className="label-text-light">Our Offices</span>
          </div>
          <h2
            className="serif-heading"
            style={{
              fontSize: "clamp(1.8rem,4vw,3.5rem)",
              color: "#f4f8ff",
              marginBottom: "clamp(2rem,4vw,4rem)",
            }}
          >
            Find us everywhere
            <br />
            <em>that matters.</em>
          </h2>
          <div className="grid-3">
            {offices.map((o, i) => (
              <div
                key={i}
                style={{
                  padding: "clamp(24px,3.5vw,36px)",
                  background: "rgba(244,248,255,.08)",
                  border: "1px solid rgba(244,248,255,.1)",
                  borderRadius: 4,
                  transition: "background .25s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "rgba(244,248,255,.16)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "rgba(244,248,255,.08)")
                }
              >
                <div
                  style={{
                    fontFamily: "var(--sans)",
                    fontWeight: 400,
                    fontSize: ".65rem",
                    letterSpacing: ".18em",
                    textTransform: "uppercase",
                    color: "rgba(200,217,240,.5)",
                    marginBottom: ".8rem",
                  }}
                >
                  {o.role}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--serif)",
                    fontWeight: 500,
                    fontSize: "clamp(1.2rem,2vw,1.5rem)",
                    color: "#f4f8ff",
                    marginBottom: ".4rem",
                  }}
                >
                  {o.city}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--sans)",
                    fontWeight: 300,
                    fontSize: "clamp(.78rem,1vw,.85rem)",
                    color: "rgba(200,217,240,.6)",
                    lineHeight: 1.6,
                    marginBottom: "1.2rem",
                  }}
                >
                  {o.address}
                </p>
                <a
                  href={`mailto:${o.email}`}
                  style={{
                    fontFamily: "var(--sans)",
                    fontWeight: 300,
                    fontSize: "clamp(.78rem,1vw,.82rem)",
                    color: "rgba(200,217,240,.7)",
                    textDecoration: "none",
                    transition: "color .2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#f4f8ff")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "rgba(200,217,240,.7)")
                  }
                >
                  {o.email}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`@media(max-width:480px){.form-2col{grid-template-columns:1fr!important}}`}</style>
    </>
  );
}
