import nodemailer from "nodemailer";
import { NextRequest, NextResponse } from "next/server";

const EMAIL_TO = process.env.CONTACT_EMAIL;
const SMTP_HOST = process.env.SMTP_HOST;
const SMTP_PORT = Number(process.env.SMTP_PORT || "587");
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;

if (!EMAIL_TO || !SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
  console.warn("Missing email environment variables for contact API.");
}

export async function POST(request: NextRequest) {
  if (!EMAIL_TO) {
    return NextResponse.json({ error: "Contact email is not configured." }, { status: 500 });
  }

  const body = await request.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, emailOrPhone, message } = body as {
    name?: string;
    emailOrPhone?: string;
    message?: string;
  };

  if (!name || !emailOrPhone || !message) {
    return NextResponse.json({ error: "Name, email/phone, and message are required." }, { status: 400 });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_PORT === 465,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: SMTP_USER,
      to: EMAIL_TO,
      subject: `Portfolio contact from ${name}`,
      text: `Name: ${name}\nContact: ${emailOrPhone}\n\nMessage:\n${message}`,
      html: `<p><strong>Name:</strong> ${name}</p><p><strong>Contact:</strong> ${emailOrPhone}</p><p><strong>Message:</strong><br/>${message.replace(/\n/g, "<br/>")}</p>`,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact API error", error);
    return NextResponse.json({ error: "Unable to send email. Please try again later." }, { status: 500 });
  }
}
