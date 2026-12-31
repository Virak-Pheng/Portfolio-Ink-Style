"use server";

import { Resend } from "resend";
import { contactSchema, type ContactResult } from "@/lib/contact-schema";

export async function sendContactMessage(input: unknown): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success || parsed.data.website) return "failed";

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) return "unconfigured";

  const { name, email, subject, message } = parsed.data;
  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    });
    if (!error) return "sent";
    console.error("Contact email rejected:", error.name);
  } catch (error) {
    console.error("Contact email failed:", error instanceof Error ? error.name : "unknown error");
  }
  return "failed";
}
