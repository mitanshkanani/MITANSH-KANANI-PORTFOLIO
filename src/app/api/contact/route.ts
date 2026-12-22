import { NextResponse } from "next/server";
import { Resend } from "resend";
import { site } from "@/content/site";
import { checkMessage } from "@/lib/contact";

/**
 * POST /api/contact: emails a contact form message through Resend.
 * Needs RESEND_API_KEY in the environment (.env.local when developing).
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const { message, errors, valid } = checkMessage(body && typeof body === "object" ? body : {});
  if (!valid) return NextResponse.json({ error: Object.values(errors)[0] }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY || process.env.RESENDAPIKEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is missing, so the form can't send. Add it to .env.local.");
    return failed();
  }

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: "Mitansh Portfolio <onboarding@resend.dev>",
      to: site.email,
      replyTo: message.email,
      subject: `New Contact Message from ${message.name.replace(/\s+/g, " ")}`,
      text: `${message.message}\n\n${message.name}\n${message.email}\n\nSent from the portfolio contact form.`,
    });
    if (!error) return NextResponse.json({ ok: true });
    console.error("[contact] Resend refused the message:", error);
  } catch (error) {
    console.error("[contact] Sending failed:", error);
  }
  return failed();
}

function failed() {
  return NextResponse.json({ error: `Your message wasn't sent. Email me at ${site.email} instead.` }, { status: 500 });
}
