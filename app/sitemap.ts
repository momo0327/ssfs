import type { MetadataRoute } from "next";
import { nyheter } from "@/content/nyheter";
import { webbplats } from "@/content/forening";

export default function sitemap(): MetadataRoute.Sitemap {
  const bas = webbplats.url.replace(/\/$/, "");
  const nu = new Date();

  const sidor: MetadataRoute.Sitemap = [
    { url: `${bas}/`, lastModified: nu, changeFrequency: "weekly", priority: 1 },
    { url: `${bas}/om-oss`, lastModified: nu, changeFrequency: "monthly", priority: 0.8 },
    { url: `${bas}/verksamhet`, lastModified: nu, changeFrequency: "monthly", priority: 0.8 },
    { url: `${bas}/nyheter`, lastModified: nu, changeFrequency: "weekly", priority: 0.8 },
    { url: `${bas}/bli-medlem`, lastModified: nu, changeFrequency: "monthly", priority: 0.9 },
    { url: `${bas}/kontakt`, lastModified: nu, changeFrequency: "yearly", priority: 0.7 },
    { url: `${bas}/integritetspolicy`, lastModified: nu, changeFrequency: "yearly", priority: 0.2 },
  ];

  const artiklar: MetadataRoute.Sitemap = nyheter.map((n) => ({
    url: `${bas}/nyheter/${n.slug}`,
    lastModified: new Date(n.datum),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...sidor, ...artiklar];
}
