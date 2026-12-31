import { secretMatches } from "@/lib/secret";
import { getSupabase } from "@/lib/supabase";

// Free Supabase projects pause when idle. A daily query keeps the form working.
export async function GET(request: Request) {
  const expected = process.env.CRON_SECRET && `Bearer ${process.env.CRON_SECRET}`;
  if (!secretMatches(request.headers.get("authorization"), expected)) {
    return new Response("Unauthorized", { status: 401 });
  }
  const { error } = await getSupabase().from("contact_messages").select("id").limit(1);
  if (error) {
    console.error("Keepalive query failed", error);
    return new Response("Database unavailable", { status: 502 });
  }
  return new Response("OK");
}
