import { NextResponse } from "next/server";
import { Resend } from "resend";
import { STORE_CONFIG } from "@/config/store";

interface ContactRequestBody {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactRequestBody;
    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const subject = body.subject?.trim() || "";
    const message = body.message?.trim() || "";

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Vennligst fyll ut alle feltene." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Vennligst oppgi en gyldig e-postadresse." },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const emailFrom =
      process.env.EMAIL_FROM ||
      `${STORE_CONFIG.brandName} <${STORE_CONFIG.supportEmail}>`;
    const merchantEmail =
      process.env.ORDER_NOTIFY_EMAIL || STORE_CONFIG.supportEmail;

    if (resendKey && !resendKey.includes("your_api_key")) {
      const resend = new Resend(resendKey);
      await resend.emails.send({
        from: emailFrom,
        to: merchantEmail,
        replyTo: email,
        subject: `[Kontaktskjema] ${subject}`,
        text: `Ny henvendelse fra ${STORE_CONFIG.domain}\n\nNavn: ${name}\nE-post: ${email}\nEmne: ${subject}\n\nMelding:\n${message}`,
      });
    } else {
      console.info("[Contact Form - Resend not configured]", {
        name,
        email,
        subject,
        message,
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Kunne ikke sende meldingen. Prøv igjen senere." },
      { status: 500 }
    );
  }
}
