import { Resend } from "resend";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const body = await req.json();
    const {
      firstName,
      lastName,
      phone,
      email,
      address,
      serviceType,
      timeline,
      additionalInfo,
    } = body;

    const submittedAt = new Date().toLocaleString("en-US", {
      timeZone: "America/Phoenix",
      dateStyle: "full",
      timeStyle: "short",
    });

    const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;color:#16211C;">
  <div style="background:#8A461F;border-radius:12px 12px 0 0;padding:24px 32px;">
    <h1 style="color:#fff;margin:0;font-size:20px;font-weight:900;">
      ● Courtwell — New Quote Request
    </h1>
  </div>
  <div style="background:#F5F1EB;border:1px solid #E8E2D8;border-top:none;border-radius:0 0 12px 12px;padding:32px;">
    <table style="width:100%;border-collapse:collapse;">
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid #E8E2D8;font-weight:700;width:40%;">Name</td>
        <td style="padding:10px 0;border-bottom:1px solid #E8E2D8;">${firstName} ${lastName}</td>
      </tr>
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid #E8E2D8;font-weight:700;">Phone</td>
        <td style="padding:10px 0;border-bottom:1px solid #E8E2D8;"><strong style="color:#8A461F;">${phone}</strong></td>
      </tr>
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid #E8E2D8;font-weight:700;">Email</td>
        <td style="padding:10px 0;border-bottom:1px solid #E8E2D8;">${email}</td>
      </tr>
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid #E8E2D8;font-weight:700;">Property Address</td>
        <td style="padding:10px 0;border-bottom:1px solid #E8E2D8;">${address}</td>
      </tr>
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid #E8E2D8;font-weight:700;">Service Interested In</td>
        <td style="padding:10px 0;border-bottom:1px solid #E8E2D8;">${serviceType || "—"}</td>
      </tr>
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid #E8E2D8;font-weight:700;">Timeline</td>
        <td style="padding:10px 0;border-bottom:1px solid #E8E2D8;">${timeline || "—"}</td>
      </tr>
      <tr>
        <td style="padding:10px 0;font-weight:700;">Additional Info</td>
        <td style="padding:10px 0;">${additionalInfo || "—"}</td>
      </tr>
    </table>
    <p style="margin:24px 0 0;font-size:12px;color:#7A7062;">Submitted ${submittedAt} AZ time via courtwell.com</p>
  </div>
</body>
</html>`;

    await resend.emails.send({
      from: "Courtwell <onboarding@resend.dev>",
      to: ["aaronbcllc@outlook.com"],
      subject: `New Quote Request — ${serviceType || "Backyard"} (${firstName} ${lastName}) · ${address}`,
      html,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Quote email error:", err);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
