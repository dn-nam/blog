import { Resend } from "resend";
import { secretMatches } from "@/lib/secret";

type Message = { id: string; reason: string; name: string; email: string; note: string };

const fields = ["id", "reason", "name", "email", "note"] as const;

function readMessage(payload: unknown): Message | null {
  const record = (payload as { record?: Record<string, unknown> } | null)?.record;
  if (!record || !fields.every((field) => typeof record[field] === "string")) return null;
  return record as Message;
}

// Called by the database trigger each time a note is saved.
export async function POST(request: Request) {
  if (!secretMatches(request.headers.get("x-webhook-secret"), process.env.CONTACT_WEBHOOK_SECRET)) {
    return new Response("Unauthorized", { status: 401 });
  }

  const message = readMessage(await request.json().catch(() => null));
  if (!message) return new Response("Bad request", { status: 400 });

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    console.error("RESEND_API_KEY, CONTACT_TO and CONTACT_FROM must be set");
    return new Response("Email is not set up", { status: 500 });
  }

  const name = message.name.replace(/\s+/g, " ");
  const { error } = await new Resend(RESEND_API_KEY).emails.send(
    {
      from: CONTACT_FROM,
      to: CONTACT_TO,
      replyTo: message.email,
      subject: message.reason === "project" ? `Community project from ${name}` : `${name} says hi`,
      text: `${message.note}\n\n${name}\n${message.email}`,
    },
    { idempotencyKey: `contact-message/${message.id}` },
  );
  if (error) {
    console.error("Could not send contact email", message.id, error);
    return new Response("Email failed", { status: 502 });
  }
  return new Response("OK");
}
