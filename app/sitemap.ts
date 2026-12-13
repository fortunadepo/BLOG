import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";
import { getAllStories } from "@/lib/stories";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const stories = await getAllStories();
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  const latestStoryDate = stories.reduce((latest, story) => {
    const time = Date.parse(story.publishedAt);
    return time > latest ? time : latest;
  }, 0);
  const collectionModified = latestStoryDate > 0 ? new Date(latestStoryDate) : undefined;

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: collectionModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/opowiadania`,
      lastModified: collectionModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/top`,
      lastModified: collectionModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const storyRoutes: MetadataRoute.Sitemap = stories.map((story) => ({
    url: `${baseUrl}/opowiadania/${story.slug}`,
    lastModified: new Date(story.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...storyRoutes];
}
