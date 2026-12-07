import { Resend } from "resend";
import { NextRequest } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  if (!process.env.RESEND_API_KEY) {
    return Response.json({ error: "Email service not configured" }, { status: 500 });
  }

  const body = await req.json();
  const { fullName, company, industry, email, challenge } = body;

  if (!fullName || !email || !challenge) {
    return Response.json({ error: "Missing required fields" }, { status: 400 });
  }

  const { error } = await resend.emails.send({
    from: "Website Enquiry <onboarding@resend.dev>",
    to: "janees@firstnationsdigital.co",
    replyTo: email,
    subject: `New enquiry from ${fullName}${company ? ` — ${company}` : ""}`,
    text: [
      `Name:      ${fullName}`,
      `Company:   ${company || "—"}`,
      `Industry:  ${industry || "—"}`,
      `Email:     ${email}`,
      ``,
      `Challenge / concern:`,
      challenge,
    ].join("\n"),
  });

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json({ ok: true });
}
