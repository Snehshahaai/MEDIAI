import type { MetadataRoute } from "next";

const STATIC_ROUTES = [
  "/",
  "/dashboard",
  "/pathology",
  "/pharmacology",
  "/microbiology",
  "/interactive",
  "/practicals",
  "/clinical-cases",
  "/examinations",
  "/revision",
  "/ai-tutor",
  "/resources",
  "/about",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const now = new Date();
  return STATIC_ROUTES.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
