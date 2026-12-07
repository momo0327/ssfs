import type { MetadataRoute } from "next";
import { webbplats } from "@/content/forening";

export default function robots(): MetadataRoute.Robots {
  const bas = webbplats.url.replace(/\/$/, "");
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: `${bas}/sitemap.xml`,
  };
}
