import { siteConfig } from "@/lib/seo"
import { cn } from "cn"
import Link from "next/link"
import type { SVGProps } from "react"

export function Logo({
  className,
  variant = "default",
  ...props
}: SVGProps<SVGSVGElement> & {
  variant?: "default" | "icon"
}) {
  if (variant === "icon") {
    return (
      <Link href="/">
        <LogoIcon className={className} {...props} />
      </Link>
    )
  }

  return (
    <Link href="/" className="flex items-center gap-1">
      <LogoIcon className={className} {...props} />
      <div className="text-lg hidden sm:inline font-medium">{siteConfig.name}</div>
    </Link>
  )
}

export function LogoIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      viewBox="0 0 256 256"
      className={cn("size-5", className)}
    >
      <path fill="none" d="M0 0h256v256H0z" />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="25"
        strokeLinecap="round"
        d="M208 128l-80 80M192 40L40 192"
      />
    </svg>
  )
}
