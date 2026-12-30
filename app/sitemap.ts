import { absolute, paths } from "./seo";
import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: absolute(path) }));
}
