import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";

// Генерируется при сборке: статический экспорт для GitHub Pages.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl(), changeFrequency: "monthly", priority: 1 }];
}
