import { siteConfig } from "@/lib/seo";
import Link from "next/link"


export function Footer() {
  return (
    <footer className="bg-background">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center gap-1 px-4 py-5 text-sm text-muted-foreground sm:flex-row">
        © {new Date().getFullYear()} · Built by
        <Link
          href={siteConfig.author.url}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          {siteConfig.author.name}
        </Link>
        {" ·"} The source code is available on
        <Link
          href={siteConfig.github}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          GitHub
        </Link>
      </div>
    </footer>
  )
}
