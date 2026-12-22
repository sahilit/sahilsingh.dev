import type { MetadataRoute } from "next";
import { projects } from "./constants/projects";
import { siteUrl } from "./constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    ...projects.map(({ slug }) => ({ url: `${siteUrl}/projects/${slug}` })),
  ];
}
