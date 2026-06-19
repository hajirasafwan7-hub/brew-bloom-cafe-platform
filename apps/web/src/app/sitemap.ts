import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/seo/metadata";

const routes = [
  "",
  "/login",
  "/menu",
  "/cart",
  "/order",
  "/orders",
  "/reservations",
  "/bloom",
  "/mood-board",
  "/about",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
