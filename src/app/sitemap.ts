import type { MetadataRoute } from "next";

const BASE_URL = "https://www.beershiva.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/academics",
    "/facility",
    "/message",
    "/toppers",
    "/disclosure",
    "/fees",
    "/contact-us",
    "/registeration",
    "/image-gallery",
    "/video-gallery",
    "/news-event",
    "/tc-verify",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
