"use server";

import { Resend } from "resend";

const DEFAULT_FROM = "Welth <onboarding@resend.dev>";

export async function sendEmail({ to, subject, react, idempotencyKey }) {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY is not configured");
  }
  if (!to || !subject || !react) {
    throw new Error("Email recipient, subject, and content are required");
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const { data, error } = await resend.emails.send(
    {
      from: process.env.EMAIL_FROM || DEFAULT_FROM,
      replyTo: process.env.EMAIL_REPLY_TO || undefined,
      to: Array.isArray(to) ? to : [to],
      subject,
      react,
    },
    idempotencyKey ? { idempotencyKey: idempotencyKey.slice(0, 256) } : undefined
  );

  if (error) {
    const message = error.message || "Resend rejected the email";
    console.error("Resend delivery failed:", {
      name: error.name,
      message,
      statusCode: error.statusCode,
    });
    throw new Error(`Email delivery failed: ${message}`);
  }

  if (!data?.id) {
    throw new Error("Resend did not return an email delivery ID");
  }

  return { id: data.id };
}
