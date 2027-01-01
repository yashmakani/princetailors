import { smallRequest } from "../../smallRequest";
import { configured, database } from "../../database";
export async function POST(req: Request) {
  const fail = (message: string) => Response.json({ message }, { status: 400 });
  if (!req.headers.get("content-type")?.startsWith("application/json"))
    return fail("Invalid request.");
  const body = await smallRequest(req)
    .then((raw) => JSON.parse(raw || "null"))
    .catch(() => null);
  const field = (key: string) =>
    typeof body?.[key] === "string" ? body[key].trim() : "";
  const person = field("person"),
    phone = field("phone")
      .replace(/[ ()-]/g, "")
      .replace(/^(\+91|91)(?=\d{10}$)/, ""),
    item = field("item"),
    needed = field("needed"),
    note = field("note");
  if (
    field("website") ||
    person.length < 2 ||
    person.length > 80 ||
    !item ||
    item.length > 60 ||
    note.length > 600
  )
    return fail("Check your name and garment details.");
  if (!/^[6-9]\d{9}$/.test(phone))
    return fail("Enter a 10-digit Indian mobile number.");
  if (
    !/^\d{4}-\d\d-\d\d$/.test(needed) ||
    needed <
      new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Kolkata" }) ||
    isNaN(Date.parse(needed)) ||
    new Date(needed).toISOString().slice(0, 10) !== needed
  )
    return fail("Choose today or a future date.");
  if (configured) {
    const { data, error } = await database().rpc("request_booking", {
      person,
      phone,
      item,
      needed,
      note: note || null,
      ref: null,
    }).abortSignal(AbortSignal.timeout(8000));
    if (error) console.error("Booking service unavailable", error.code);
    if (data === "saved") return Response.json({ saved: true });
    if (data === "wait")
      return fail(
        "Please wait before trying again. For urgent requests, call the showroom.",
      );
  }
  return fail(
    "We couldn’t save your request. Please call or WhatsApp the showroom.",
  );
}
