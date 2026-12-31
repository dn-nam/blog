"use server";

import { getSupabase } from "@/lib/supabase";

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

  try {
    const { error } = await getSupabase()
      .from("contact_messages")
      .insert({ reason, name, email, note });
    if (error) throw error;
    return { status: "sent" };
  } catch (error) {
    console.error("Could not save contact message", error);
    return { status: "failed" };
  }
}
