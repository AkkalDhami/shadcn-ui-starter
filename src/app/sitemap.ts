import type { MetadataRoute } from "next"

import { absoluteUrl } from "@/lib/seo"
import { source } from "@/lib/source"

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/docs"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/docs/components"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/docs/cli"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/docs/changelog"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ]

  for (const page of source.getPages()) {
    if (entries.some((entry) => entry.url === absoluteUrl(page.url))) {
      continue
    }

    entries.push({
      url: absoluteUrl(page.url),
      changeFrequency: "monthly",
      priority: page.url === "/docs" ? 0.9 : 0.7,
    })
  }

  return entries
}
