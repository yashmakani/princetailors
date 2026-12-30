import { smallRequest } from "../../smallRequest";
import { contacts } from "../../site";
import { database, configured } from "../../database";

export async function POST(request: Request) {
  const form = new URLSearchParams(
    (await smallRequest(request).catch(() => null)) || "",
  );
  const wear = String(form.get("wear") || "").trim();
  const person = contacts.find((c) => c.name === form.get("recipient"));
  if (!person || !wear || wear.length > 60)
    return new Response("Invalid selection", { status: 400 });
  if (configured) {
    const { error } = await database()
      .rpc("record_wear_enquiry", { wear, contact_name: person.name })
      .abortSignal(AbortSignal.timeout(3500));
    if (error) console.warn("Enquiry tracking unavailable", error.code);
  }
  if (form.get("track") === "1") return new Response(null, { status: 204 });
  const text = `Hello ${person.name}, I’m interested in custom tailoring for ${wear}. Could you advise on fabric, colour and stitching options?`;
  return Response.redirect(
    "https://wa.me/91" +
      person.phone.replaceAll(" ", "") +
      "?text=" +
      encodeURIComponent(text),
    303,
  );
}
