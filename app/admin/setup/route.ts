import { owner } from "../../database";
import { readFile } from "node:fs/promises";
export async function GET() {
  if (!(await owner()))
    return new Response("Sign in at /admin/ first.", { status: 403 });
  return new Response(await readFile("supabase/bookings.sql", "utf8"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
