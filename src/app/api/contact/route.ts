import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Honeypot check
    if (body.website) {
      return NextResponse.json({ success: true });
    }

    const {
      name,
      email,
      telegram,
      company,
      work_type,
      event_name,
      dates,
      location,
      description,
      attendees,
      venue_type,
      same_day,
      equipment,
      delivery_method,
      vips,
      platforms,
      budget,
    } = body;

    const isEventCoverage = work_type === "Event Coverage";

    const emailBody = `
New inquiry from weavingweb3.xyz

──────────────────────
YOUR DETAILS
──────────────────────
Name: ${name || "—"}
Email: ${email || "—"}
Telegram: ${telegram || "—"}
Company: ${company || "—"}

──────────────────────
THE BRIEF
──────────────────────
Type of work: ${work_type || "—"}
Event/Project: ${event_name || "—"}
Date(s): ${dates || "—"}
Location: ${location || "—"}
Description: ${description || "—"}
${
  isEventCoverage
    ? `
──────────────────────
EVENT SPECIFICS
──────────────────────
Expected attendees: ${attendees || "—"}
Venue type: ${venue_type || "—"}
Same-day delivery: ${same_day || "—"}
Audio/lighting needed: ${equipment || "—"}
Delivery method: ${delivery_method || "—"}
VIPs/sponsors: ${vips || "—"}
Platforms: ${Array.isArray(platforms) ? platforms.join(", ") : "—"}
Budget: ${budget || "—"}
`
    : ""
}
──────────────────────
Sent from weavingweb3.xyz contact form
    `.trim();

    await resend.emails.send({
      from: "Weaving Web 3 <noreply@weavingweb3.xyz>",
      to: "stanislawoliver@gmail.com",
      replyTo: email,
      subject: `New inquiry: ${work_type || "General"} — ${name || "Unknown"}`,
      text: emailBody,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    );
  }
}
