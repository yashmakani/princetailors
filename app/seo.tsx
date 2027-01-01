import type { Metadata } from "next";
import { contacts, services, pages } from "./site";
import copy from "./data/copy.json";

// Keep branch deployments out of search even when launch settings are inherited.
const staging = process.env.VERCEL_ENV === "preview";
const host = staging
  ? process.env.VERCEL_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const origin = new URL(
  process.env.SITE_URL || (host ? "https://" + host : "http://localhost:3000"),
);
export const live = !staging && process.env.PUBLIC_LAUNCH === "true";
if (
  live &&
  (!process.env.SITE_URL || origin.pathname !== "/" || origin.search || origin.hash ||
    origin.username || origin.password || origin.protocol !== "https:" ||
    origin.hostname.endsWith(".chatgpt.site") ||
    origin.hostname === "localhost")
)
  throw Error(
    "Set SITE_URL to the public HTTPS domain before enabling PUBLIC_LAUNCH",
  );
export const paths = ["/", ...[...services, ...pages].map(([, path]) => path)];
export const absolute = (path: string) => new URL(path, origin).href;
const name = "A. Prince Tailors";
const image = absolute("/images/shop/a-prince-tailors-shop-front.webp");
export function pageMeta(
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = absolute(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: name,
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: image,
          alt: "A. Prince Tailors storefront in Naranpura, Ahmedabad",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
export function Schema({ value }: { value: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...value,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
export function Business() {
  return (
    <Schema
      value={{
        "@type": "LocalBusiness",
        "@id": absolute("/#shop"),
        name,
        url: absolute("/"),
        image,
        foundingDate: "1987",
        areaServed: "Ahmedabad",
        address: {
          "@type": "PostalAddress",
          streetAddress: "2/30 Hariomnagar, Sola Road, Naranpura",
          addressLocality: "Ahmedabad",
          addressRegion: "Gujarat",
          postalCode: "380063",
          addressCountry: "IN",
        },
        openingHours: "Mo-Sa 09:00-21:00",
        hasMap: copy.contact.body[6],
        contactPoint: contacts.map(({ name, phone }) => ({
          "@type": "ContactPoint",
          name,
          telephone: "+91" + phone.replaceAll(" ", ""),
        })),
      }}
    />
  );
}
export function Breadcrumb({ path }: { path: string }) {
  const label = [...services, ...pages].find(([, href]) => href === path)?.[0];
  if (!label) throw Error("Unknown breadcrumb path: " + path);
  return (
    <Schema
      value={{
        "@type": "BreadcrumbList",
        itemListElement: [
          ["Home", "/"],
          ...(services.some(([, href]) => href === path)
            ? [["Collections", "/collections/"]]
            : []),
          [label, path],
        ].map(([name, url], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item: absolute(url),
        })),
      }}
    />
  );
}
