import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name:     string;
  email:    string;
  company?: string;
  budget?:  string;
  service?: string;
  message:  string;
}

const serviceMap: Record<string, string> = {
  brand:      "Brand Strategy & Identity",
  digital:    "Digital & Web Design",
  growth:     "Growth & Performance",
  production: "Creative Production",
  full:       "Full-Service Engagement",
  other:      "Not sure yet",
};

async function sendEmail(data: ContactPayload) {
  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  const TO_EMAIL       = process.env.NOTIFY_EMAIL;

  if (!RESEND_API_KEY || !TO_EMAIL) {
    throw new Error("Missing RESEND_API_KEY or NOTIFY_EMAIL in environment variables.");
  }

  const rows = [
    { label: "Name",    value: data.name },
    { label: "Email",   value: `<a href="mailto:${data.email}" style="color:#3261c9;">${data.email}</a>` },
    data.company ? { label: "Company", value: data.company } : null,
    data.service ? { label: "Service", value: serviceMap[data.service] ?? data.service } : null,
    data.budget  ? { label: "Budget",  value: data.budget  } : null,
  ]
    .filter(Boolean)
    .map(r => `
      <tr>
        <td style="padding:11px 0;border-bottom:1px solid rgba(42,79,160,.1);font-size:12px;font-weight:600;color:#2a4fa0;text-transform:uppercase;letter-spacing:.05em;width:120px;vertical-align:top;">${r!.label}</td>
        <td style="padding:11px 0;border-bottom:1px solid rgba(42,79,160,.1);font-size:14px;color:#1a2f6a;">${r!.value}</td>
      </tr>`)
    .join("");

  const html = `
    <!DOCTYPE html>
    <html>
    <body style="margin:0;padding:0;background:#f0f4fb;font-family:'Helvetica Neue',Arial,sans-serif;">
      <div style="max-width:580px;margin:40px auto;background:#ffffff;border-radius:8px;overflow:hidden;box-shadow:0 2px 12px rgba(42,79,160,.12);">

        <!-- Header -->
        <div style="background:linear-gradient(135deg,#2a4fa0 0%,#3261c9 100%);padding:32px 36px;">
          <div style="font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:rgba(200,217,240,.7);margin-bottom:8px;">Exovio Agency</div>
          <h1 style="margin:0;font-size:20px;font-weight:600;color:#f4f8ff;letter-spacing:-.3px;">New Enquiry Received</h1>
        </div>

        <!-- Body -->
        <div style="padding:32px 36px;background:#dceaf8;">
          <table style="width:100%;border-collapse:collapse;">
            ${rows}
          </table>

          <!-- Message -->
          <div style="margin-top:24px;">
            <div style="font-size:11px;font-weight:600;color:#2a4fa0;text-transform:uppercase;letter-spacing:.08em;margin-bottom:10px;">Message</div>
            <div style="background:rgba(244,248,255,.75);border:1px solid rgba(42,79,160,.12);border-radius:4px;padding:18px;font-size:14px;line-height:1.78;color:#1a2f6a;white-space:pre-wrap;">${data.message}</div>
          </div>

          <!-- Reply CTA -->
          <div style="margin-top:28px;text-align:center;">
            <a href="mailto:${data.email}?subject=Re: Your enquiry to Exovio"
               style="display:inline-block;background:#2a4fa0;color:#f4f8ff;text-decoration:none;padding:13px 32px;border-radius:3px;font-size:13px;font-weight:600;letter-spacing:.05em;">
              Reply to ${data.name} →
            </a>
          </div>
        </div>

        <!-- Footer -->
        <div style="padding:18px 36px;background:#c8d9f0;border-top:1px solid rgba(42,79,160,.1);">
          <p style="margin:0;font-size:11px;color:rgba(26,47,106,.5);text-align:center;">
            Submitted via exovio.com · ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })} IST
          </p>
        </div>

      </div>
    </body>
    </html>
  `;

  const res = await fetch("https://api.resend.com/emails", {
    method:  "POST",
    headers: {
      "Authorization": `Bearer ${RESEND_API_KEY}`,
      "Content-Type":  "application/json",
    },
    body: JSON.stringify({
      from:     "Exovio Contact <onboarding@resend.dev>",
      to:       [TO_EMAIL],
      reply_to: data.email,
      subject:  `New enquiry from ${data.name}${data.company ? ` — ${data.company}` : ""}`,
      html,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    console.error("Resend error:", err);
    throw new Error(`Resend failed: ${err}`);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as ContactPayload;

    // Validation
    if (!body.name?.trim() || !body.email?.trim() || !body.message?.trim()) {
      return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    await sendEmail(body);

    return NextResponse.json({ success: true }, { status: 200 });

  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
