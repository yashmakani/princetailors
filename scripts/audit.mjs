// Run against a local build with node scripts/audit.mjs http://localhost:3000
import assert from "node:assert/strict";
const base = process.argv[2] || "http://localhost:3000";
async function read(path) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, path);
  return response.text();
}
const sitemap = await read("/sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const paths = urls.map((url) => new URL(url).pathname);
assert.equal(new Set(paths).size, 13);
const robots = await read("/robots.txt");
const preview = /Disallow: \/\s*$/.test(robots);
if (!preview)
  assert(robots.includes("Sitemap: " + new URL("/sitemap.xml", urls[0]).href));
const fragments = new Map();
const links = [];
const assets = new Set();
const servicePaths = new Set();
const directoryPaths = new Set();
const unique = [new Set(), new Set(), new Set()];
for (const [i, path] of paths.entries()) {
  const html = await read(path);
  fragments.set(path, new Set([...html.matchAll(/ id="([^"]+)"/g)].map(m => m[1])));
  for (const [, href] of html.matchAll(/<a\b[^>]* href="([/#][^"]*)"/g))
    links.push(new URL(href, new URL(path, base)));
  for (const [, src] of html.matchAll(/<img\b[^>]* src="(\/[^"]+)"/g)) {
    const url = new URL(src.replaceAll("&amp;", "&"), base);
    const asset = url.searchParams.get("url") || url.pathname;
    if (asset.startsWith("/images/")) assets.add(asset);
  }
  const tags = [...html.matchAll(/<(?:meta|link) [^>]+>/g)].map((m) => m[0]);
  const value = (name, attr = "content") =>
    tags
      .find((t) => t.includes('="' + name + '"'))
      ?.match(new RegExp(attr + '="([^"]+)"'))?.[1];
  assert.equal(value("canonical", "href"), urls[i], path);
  assert.equal(value("og:url"), urls[i]);
  assert.equal(value("robots").includes("noindex"), preview);
  assert(value("og:image") && value("og:title") && value("og:description"));
  const headings = [...html.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gs)];
  assert.equal(headings.length, 1, path);
  const fields = [
    html.match(/<title>(.*?)<\/title>/)?.[1],
    value("description"),
    headings[0][1].replace(/<[^>]+>/g, "").trim(),
  ];
  fields.forEach((f, i) => {
    assert(f && !unique[i].has(f), path + " missing or duplicated field " + i);
    unique[i].add(f);
  });
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g))
    assert(/ alt="[^"]+"/.test(tag), tag);
  for (const [, href] of html.matchAll(/<a\b[^>]* href="(\/[^"]*)"/g))
    assert(paths.includes(new URL(href, base).pathname), href);
  const schemas = [
    ...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs),
  ].map((m) => JSON.parse(m[1]));
  const types = schemas.map((s) => s["@type"]);
  if (path === "/collections/") {
    const list = schemas.find((s) => s["@type"] === "ItemList");
    for (const entry of list.itemListElement) directoryPaths.add(entry.url);
  }
  if (types.includes("Service")) {
    const crumbs = schemas.find(
      (s) => s["@type"] === "BreadcrumbList",
    ).itemListElement;
    assert.deepEqual(
      crumbs.map((c) => new URL(c.item).pathname),
      ["/", "/collections/", path],
    );
    servicePaths.add(urls[i]);
    for (const id of ["styles", "shades", "showroom", "photos", "faq"])
      assert(html.includes('id="' + id + '"'), path + " missing " + id);
  }
  assert(
    types.includes("LocalBusiness") &&
      (path === "/" || types.includes("BreadcrumbList")),
    path,
  );
  console.log("OK", path);
}
assert.equal(servicePaths.size, 6);
assert.deepEqual(directoryPaths, servicePaths);
const admin = await fetch(new URL("/admin/", base));
assert.equal(admin.status, 200);
assert.match(admin.headers.get("x-robots-tag") || "", /noindex/);
assert.match(
  admin.headers.get("content-security-policy") || "",
  /frame-ancestors/,
);
assert.match(await admin.text(), /Admin sign in/);
assert.equal((await fetch(new URL("/admin/setup/", base))).status, 403);
for (const path of ["/contact/request/", "/gallery/enquire/"]) {
  const invalid = await fetch(new URL(path, base), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: " ".repeat(9000),
  });
  assert.equal(invalid.status, 400);
}
console.log("OK public request limits and admin access");

for (const { pathname, hash } of links) {
  if (hash) assert(fragments.get(pathname)?.has(decodeURIComponent(hash.slice(1))), pathname + hash);
}
const files = [...assets];
for (let i = 0; i < files.length; i += 6) {
  await Promise.all(files.slice(i, i + 6).map(async path => {
    const r = await fetch(new URL(path, base), { method: "HEAD", redirect: "manual" });
    assert.equal(r.status, 200, path);
    assert.match(r.headers.get("content-type") || "", /^image\//, path);
  }));
}
assert.equal((await fetch(new URL("/unknown-page/", base))).status, 404);
const redirect = await fetch(new URL("/gallery", base), { redirect: "manual" });
assert.equal(redirect.status, 308);
assert.equal(new URL(redirect.headers.get("location"), base).pathname, "/gallery/");
console.log("OK anchors, redirects, 404 and", assets.size, "local images");

// Exercise redirection without contacting WhatsApp or recording a live enquiry.
if (["127.0.0.1", "localhost"].includes(new URL(base).hostname) && process.env.TEST_OFFLINE === "1") {
  for (const recipient of ["Alpesh", "Ketan"]) {
    const result = await fetch(new URL("/gallery/enquire/", base), {
      method: "POST", redirect: "manual",
      body: new URLSearchParams({ wear: "Suit", recipient }),
    });
    assert.equal(result.status, 303);
    const target = new URL(result.headers.get("location"));
    assert.equal(target.origin, "https://wa.me");
    assert(target.searchParams.get("text").includes(recipient));
  }
  const trap = await fetch(new URL("/contact/request/", base), {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ website: "spam" }),
  });
  assert.equal(trap.status, 400);
  assert.match((await trap.json()).message, /garment/);
}
