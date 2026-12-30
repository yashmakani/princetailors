"use server";
import { videoDimensions } from "./video.mjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import sharp from "sharp";
import { database, owner, configured } from "../database";
const text = (form: FormData, key: string) =>
  String(form.get(key) ?? "")
    .trim()
    .slice(0, 250);
export async function login(form: FormData) {
  if (!configured) redirect("/admin/");
  const { data } = await database().auth.signInWithPassword({
    email: text(form, "email"),
    password: String(form.get("password")),
  });
  const token = data.session?.access_token;
  if (!token || !(await owner(token))) redirect("/admin/?status=denied");
  (await cookies()).set("shop-session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: data.session!.expires_in,
  });
  redirect("/admin/");
}
export async function logout() {
  (await cookies()).delete({ name: "shop-session", path: "/admin" });
  redirect("/admin/");
}
async function prepare(file: File) {
  if (file.size > 20 * 1024 * 1024) throw Error();
  const raw = Buffer.from(await file.arrayBuffer());
  if (
    (file.type === "video/mp4" && raw.toString("ascii", 4, 8) === "ftyp") ||
    (file.type === "video/webm" &&
      raw.subarray(0, 4).toString("hex") === "1a45dfa3" &&
      raw.subarray(0, 128).includes("webm"))
  ) {
    return {
      bytes: raw,
      mime: file.type,
      ext: file.type.slice(6),
      ...(await videoDimensions(raw, file.type)),
      video: true,
    };
  }
  const image = sharp(raw, { limitInputPixels: 40000000 });
  if (!["jpeg", "png", "webp"].includes((await image.metadata()).format))
    throw Error();
  const { data, info } = await image
    .rotate()
    .resize(1800, 1800, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer({ resolveWithObject: true });
  return {
    bytes: data,
    mime: "image/webp",
    ext: "webp",
    width: info.width,
    height: info.height,
    video: false,
  };
}
async function save(form: FormData) {
  const db = await owner();
  if (!db) return "denied";
  const table = text(form, "table"),
    id = text(form, "id"),
    action = text(form, "action");
  if (!["categories", "types", "designs"].includes(table)) return "invalid";
  const records = db.from(table);
  const bucket = db.storage.from("designs");
  const old = id ? (await records.select().eq("id", id).single()).data : null;
  if (id && !old) return "missing";
  if (action === "toggle" && old) {
    const { error } = await records
      .update({ hidden: !old.hidden })
      .eq("id", id);
    return error ? "failed" : "saved";
  }
  if (action === "remove" && old) {
    const { error } = await records.delete().eq("id", id);
    if (error) return error.code === "23503" ? "inuse" : "failed";
    if (old.file && !old.file.startsWith("/images/")) {
      const result = await bucket.remove([old.file]);
      if (result.error) return "cleanup";
    }
    return "removed";
  }
  if (action !== "save") return "invalid";
  const values: Record<string, unknown> = { hidden: form.has("hidden") };
  let uploaded = "";
  if (table === "designs") {
    for (const field of [
      "title",
      "alt",
      "pattern",
      "colours",
      "combination",
      "garment",
      "category",
    ])
      values[field] = text(form, field);
    if (!old) values.code = crypto.randomUUID().toUpperCase();
    const file = form.get("media");
    if (file instanceof File && file.size) {
      const { bytes, ext, mime, width, height, video } = await prepare(file);
      uploaded = crypto.randomUUID() + "." + ext;
      const result = await bucket.upload(uploaded, bytes, {
        contentType: mime,
      });
      if (result.error) return "failed";
      Object.assign(values, {
        width,
        height,
        video,
        file: uploaded,
        temporary: false,
      });
    } else if (!old) return "invalid";
  } else values.name = text(form, "name");
  const result = await (
    id ? records.update(values).eq("id", id) : records.insert(values)
  )
    .select("id")
    .single();
  if (result.error) {
    if (uploaded && (await bucket.remove([uploaded])).error) return "cleanup";
    return result.error.code === "23505" ? "duplicate" : "failed";
  }
  if (
    uploaded &&
    old?.file &&
    !old.file.startsWith("/images/") &&
    (await bucket.remove([old.file])).error
  )
    return "cleanup";
  return "saved";
}
export async function mutate(form: FormData) {
  const status = await save(form).catch(() => "invalid");
  redirect(
    "/admin/?status=" +
      status +
      "&tab=" +
      encodeURIComponent(text(form, "table")),
  );
}
