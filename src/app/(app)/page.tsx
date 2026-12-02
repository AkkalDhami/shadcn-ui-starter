import Link from "next/link"
import type { Route } from "next"
import { ArrowRightIcon } from "@phosphor-icons/react/ssr"

import { Container } from "@/components/shared/container"
import { LogoIcon } from "@/components/shared/logo"
import { Heading } from "@/components/ui/heading"
import { buttonVariants } from "@/components/ui/button"
import { siteConfig } from "@/lib/seo"
import { Footer } from "@/components/layouts/footer"

export default function Page() {
  return (
    <Container className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-6">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
        <LogoIcon className="size-14 text-foreground sm:size-20" />

        <div className="space-y-5">
          <p className="text-sm font-medium text-muted-foreground">
            shadcn/ui + fumadocs starter
          </p>
          <Heading
            as="h1"
            className="ml-0 text-5xl font-medium tracking-tight text-balance sm:text-6xl"
          >
            Build your next component registry with{" "}
            <span className="text-muted-foreground">shadcn-ui-starter</span>
          </Heading>
          <p className="mx-auto max-w-2xl text-base text-pretty text-muted-foreground sm:text-lg">
            {siteConfig.tagline} Production-ready documentation, accessible
            components, and shadcn-compatible registries in one focused starter.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href={"/docs" as Route}
            className={buttonVariants({ variant: "default" })}
          >
            Get started
            <ArrowRightIcon aria-hidden />
          </Link>
          <Link
            href={"/docs/components" as Route}
            className={buttonVariants({ variant: "outline" })}
          >
            Browse components
          </Link>
        </div>
        <Footer />
      </div>
    </Container>
  )
}
