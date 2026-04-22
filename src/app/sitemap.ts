import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.ripik.ai";
  return [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/ripik-ai-agents/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/ripik-computer-vision-system/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/about-us/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/why-us/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/success-stories-2/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact-us/`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/partner/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/ai-in-steel-industry/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/ai-platform-for-cement/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/power/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
  ];
}
