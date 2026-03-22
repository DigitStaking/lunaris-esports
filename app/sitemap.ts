import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://lunarisesports.com";

  return [
    { url: `${baseUrl}`, lastModified: new Date() },
    { url: `${baseUrl}/about`, lastModified: new Date() },
    { url: `${baseUrl}/partners`, lastModified: new Date() },
    { url: `${baseUrl}/brand`, lastModified: new Date() },
    { url: `${baseUrl}/teams`, lastModified: new Date() },
    { url: `${baseUrl}/matches`, lastModified: new Date() },
    { url: `${baseUrl}/achievements`, lastModified: new Date() },
    { url: `${baseUrl}/creators`, lastModified: new Date() },
    { url: `${baseUrl}/contact`, lastModified: new Date() },
  ];
}