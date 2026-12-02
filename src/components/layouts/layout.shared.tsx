import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared"
import { siteConfig } from "@/lib/seo"

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: siteConfig.name,
    },
  }
}
