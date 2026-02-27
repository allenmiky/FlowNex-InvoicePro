import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://example.com";
  const routes = ["/", "/pricing", "/blog", "/login", "/signup"];
  const templatePages = [
    "/invoice-template/fiverr",
    "/invoice-template/upwork",
    "/invoice-template/website-development",
    "/invoice-template/video-editing"
  ];

  return [...routes, ...templatePages].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "/" ? 1 : 0.7
  }));
}
