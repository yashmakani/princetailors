import { absolute, live } from "./seo";
import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  if (!live) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/admin/" },
    sitemap: absolute("/sitemap.xml"),
  };
}
