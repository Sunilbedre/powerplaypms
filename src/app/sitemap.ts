import type { MetadataRoute } from "next";
import { getServices } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.powerplaypfs.in";
  const services = await getServices();

  const staticRoutes = [
    "",
    "/about-us",
    "/leadership",
    "/industries",
    "/why-powerplay",
    "/contact-us",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  for (const svc of services) {
    entries.push({
      url: `${baseUrl}/services/${svc.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }

  return entries;
}
