import type { Metadata } from "next"

const DEFAULT_SITE_URL = "https://shadcn-ui-starter.vercel.app"


export const siteConfig = {
  name: "shadcn-ui-starter",
  shortName: "shadcn/ui starter",
  tagline: "A production-ready shadcn/ui and Fumadocs starter by Akkal Dhami.",
  description:
    "Build beautiful documentation and component registries with shadcn-ui-starter by Akkal Dhami. Powered by Next.js, Tailwind CSS, shadcn/ui, and Fumadocs.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL).replace(
    /\/$/,
    ""
  ),
  locale: "en_US",
  github: "https://github.com/akkaldhami/shadcn-ui-starter",
  author: {
    name: "Akkal Dhami",
    url: "https://akkal.com.np",
  },
  keywords: [
    "shadcn",
    "shadcn/ui",
    "Next.js",
    "Fumadocs",
    "Tailwind CSS",
    "React",
    "TypeScript",
    "component registry",
    "documentation starter",
    "Akkal Dhami",
  ],
} as const

export function getSiteUrl(): string {
  return siteConfig.url
}

export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`
  return `${getSiteUrl()}${normalized}`
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${siteConfig.name} by ${siteConfig.author.name}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.shortName,
  manifest: "/manifest.webmanifest",
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.author.name, url: siteConfig.author.url }],
  creator: siteConfig.author.name,
  publisher: siteConfig.author.name,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: "/",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  other: {
    "msapplication-TileColor": "#000000",
  },
}

type PageMetadataInput = {
  title: string
  description?: string
  path: string
}

export function createDocsPageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const pageDescription = description ?? siteConfig.description
  const pageTitle = `${title} | ${siteConfig.name}`

  return {
    title,
    description: pageDescription,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "article",
      locale: siteConfig.locale,
      url: path,
      siteName: siteConfig.name,
      title: pageTitle,
      description: pageDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
    },
  }
}

export function formatSegmentLabel(segment: string): string {
  return segment
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
}

export function getDocsBreadcrumbs(url: string, title: string) {
  const segments = url
    .replace(/^\/docs\/?/, "")
    .split("/")
    .filter(Boolean)
  const items: { name: string; path: string }[] = [
    { name: siteConfig.name, path: "/docs" },
  ]

  let path = "/docs"
  for (let i = 0; i < segments.length - 1; i++) {
    path += `/${segments[i]}`
    items.push({ name: formatSegmentLabel(segments[i]), path })
  }

  items.push({ name: title, path: url })
  return items
}

export function createWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: getSiteUrl(),
    description: siteConfig.description,
    inLanguage: "en",
    publisher: {
      "@type": "Person",
      name: siteConfig.author.name,
      url: siteConfig.author.url,
    },
  }
}

export function createPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.author.name,
    url: siteConfig.author.url,
    sameAs: [siteConfig.github],
  }
}

export function createSoftwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.name,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web",
    description: siteConfig.description,
    url: absoluteUrl("/docs"),
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: {
      "@type": "Person",
      name: siteConfig.author.name,
      url: siteConfig.author.url,
    },
    codeRepository: siteConfig.github,
    programmingLanguage: ["TypeScript", "React", "HTML", "CSS"],
  }
}

export function createBreadcrumbJsonLd(
  crumbs: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  }
}

export function createTechArticleJsonLd({
  title,
  description,
  path,
}: PageMetadataInput) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: title,
    description: description ?? siteConfig.description,
    url: absoluteUrl(path),
    inLanguage: "en",
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: getSiteUrl(),
    },
    author: {
      "@type": "Person",
      name: siteConfig.author.name,
      url: siteConfig.author.url,
    },
    publisher: {
      "@type": "Person",
      name: siteConfig.author.name,
      url: siteConfig.author.url,
    },
    mainEntityOfPage: absoluteUrl(path),
  }
}
