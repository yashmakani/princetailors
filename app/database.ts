import { referencePhotos } from "./references";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import type { Catalog } from "./catalog";
// Read the pair at runtime so a changed project does not reuse a build-time key.
const env = process.env;
const url = env.SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL;
const key =
  env.SUPABASE_PUBLISHABLE_KEY || env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
export const configured = Boolean(url && key);
export function database(token?: string) {
  if (!url || !key) throw Error("Missing Supabase configuration");
  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    global: {
      headers: token ? { Authorization: "Bearer " + token } : {},
      fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }),
    },
  });
}
export async function owner(token?: string) {
  const jwt = token ?? (await cookies()).get("shop-session")?.value;
  if (!configured || !jwt) return null;
  const db = database(jwt);
  const { data, error } = await db.rpc("is_shop_owner");
  return !error && data === true ? db : null;
}
export async function catalog(db = database()): Promise<Catalog> {
  const [cats, types, items] = await Promise.all([
    db.from("categories").select().order("name"),
    db.from("types").select().order("name"),
    db
      .from("designs")
      .select("id,code,title,category,garment,alt,colours,pattern,combination,video,hidden,width,height,temporary,file")
      .order("created_at", { ascending: false })
      .order("code"),
  ]);
  if (cats.error || types.error || items.error)
    throw Error("Catalog unavailable");
  const files = items.data
    .map((d) => d.file)
    .filter((path) => !path.startsWith("/images/"));
  const links = new Map<string, string>();
  for (let i = 0; i < files.length; i += 100) {
    const { data, error } = await db.storage
      .from("designs")
      .createSignedUrls(files.slice(i, i + 100), 3600);
    if (error) throw Error("Storage unavailable");
    for (const f of data)
      if (f.path && f.signedUrl) links.set(f.path, f.signedUrl);
  }
  return {
    categories: cats.data,
    types: types.data,
    designs: items.data.map(({ file, ...item }) => ({
      ...item,
      src: file.startsWith("/images/") ? file : links.get(file) || "",
    })),
  };
}

import { cache } from "react";
import photos from "./data/photos.json";
export const published = cache(async () => {
  if (!configured) return null;
  return catalog();
});
export async function pictures() {
  const library = await published();
  return [
    ...referencePhotos(library),
    ...(library ? library.designs.filter((p) => p.src && !p.video) : photos),
  ];
}
