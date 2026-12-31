"use server";

import { Resend } from "resend";

export type SendState = { status: "idle" | "sent" | "invalid" | "failed" };

const text = (form: FormData, key: string) => {
  const value = form.get(key);
  return typeof value === "string" ? value.trim() : "";
};

export async function sendMessage(_previous: SendState, form: FormData): Promise<SendState> {
  // People never see this field, so anything in it came from a bot.
  if (text(form, "website")) return { status: "sent" };

  const reason = text(form, "reason");
  const name = text(form, "name");
  const email = text(form, "email");
  const note = text(form, "note");

  const valid =
    (reason === "project" || reason === "hi") &&
    name.length > 0 &&
    name.length <= 100 &&
    email.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    note.length > 0 &&
    note.length <= 5000;
  if (!valid) return { status: "invalid" };

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    console.error("RESEND_API_KEY, CONTACT_TO and CONTACT_FROM must be set");
    return { status: "failed" };
  }

  const sender = name.replace(/\s+/g, " ");
  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    from: CONTACT_FROM,
    to: CONTACT_TO,
    replyTo: email,
    subject: reason === "project" ? `Community project from ${sender}` : `${sender} says hi`,
    text: `${note}\n\n${sender}\n${email}`,
  });
  if (error) {
    console.error("Could not send contact email", error);
    return { status: "failed" };
  }
  return { status: "sent" };
}
