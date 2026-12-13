import type { MetadataRoute } from "next";
import { getAppUrl } from "@/lib/payments/config";
import { templates } from "@/config/templates";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getAppUrl();
  const now = new Date();
  const staticRoutes = [
    "",
    "/plantillas",
    "/terminos",
    "/privacidad",
    "/reembolsos",
    "/reportar",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const demoRoutes = templates.map((t) => ({
    url: `${base}/demo/${t.id}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...demoRoutes];
}
