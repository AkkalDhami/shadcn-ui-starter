import { Metadata, Route } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { TableOfContents } from "@/components/docs/table-of-contents"
import { JsonLd } from "@/components/seo/json-ld"
import { Button } from "@/components/ui/button"
import {
  absoluteUrl,
  createBreadcrumbJsonLd,
  createTechArticleJsonLd,
  getDocsBreadcrumbs,
  createDocsPageMetadata,
} from "@/lib/seo"
import { source } from "@/lib/source"
import { mdxComponents } from "@/mdx-components"
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react/ssr"
import { findNeighbour } from "fumadocs-core/page-tree"
import { PageActions } from "@/components/docs/page-actions"

export const revalidate = false
export const dynamic = "force-static"
export const dynamicParams = false

type DocsPageProps = {
  params: Promise<{
    slug?: string[]
  }>
}

export function generateStaticParams() {
  return source.generateParams()
}

export async function generateMetadata({
  params,
}: DocsPageProps): Promise<Metadata> {
  const resolved = await params
  const page = getDocsPage(resolved.slug)

  if (!page) {
    return {}
  }

  return createDocsPageMetadata({
    title: page.data.title,
    description: page.data.description,
    path: page.url,
  })
}

function getDocsPage(slug?: string[]) {
  if (slug && slug.length > 0) {
    return source.getPage(slug)
  }

  // TODO: Remove this filter
  const defaultPage = source
    .getPages()
    .filter((page) => !page.url.startsWith("/docs/icons"))
    .sort((a, b) => a.url.localeCompare(b.url))[0]

  return (
    defaultPage ??
    source.getPages().sort((a, b) => a.url.localeCompare(b.url))[0] ??
    null
  )
}

export default async function Page(props: PageProps<"/docs/[[...slug]]">) {
  const params = await props.params
  const page = source.getPage(params.slug)

  if (!page) {
    notFound()
  }

  const doc = page.data
  const MDX = doc.body

  const breadcrumbs = getDocsBreadcrumbs(page.url, page.data.title)

  const isChangelog = params.slug?.[0] === "changelog"
  const neighbours = isChangelog
    ? { previous: null, next: null }
    : findNeighbour(source.pageTree, page.url)

  const contributors = doc.contributor
    ? Array.isArray(doc.contributor)
      ? doc.contributor
      : [doc.contributor]
    : []
  const markdownUrl = params.slug?.length
    ? `/api/docs/${params.slug.map(encodeURIComponent).join("/")}`
    : "/api/docs"

  return (
    <div
      data-slot="docs"
      className="flex min-w-0 scroll-mt-24 items-stretch px-4 pb-8 xl:w-full"
    >
      <JsonLd
        data={[
          createTechArticleJsonLd({
            title: page.data.title,
            description: page.data.description,
            path: page.url,
          }),
          createBreadcrumbJsonLd(breadcrumbs),
        ]}
      />
      <div className="flex w-full min-w-0 justify-between gap-12">
        <main className="w-full min-w-0 flex-1 space-y-6 pt-8">
          <div className="space-y-2">
            <div className="flex items-center justify-between md:items-start">
              <h1 className="scroll-m-24 text-3xl font-semibold tracking-tight sm:text-3xl">
                {doc.title}
              </h1>
              <div className="docs-nav flex items-center gap-2">
                <div className="hidden sm:block"></div>
                <div className="ml-auto flex gap-2">
                  <PageActions
                    markdownUrl={markdownUrl}
                    pageUrl={absoluteUrl(page.url)}
                  />
                  {neighbours.previous && (
                    <Button
                      variant="secondary"
                      size="icon-sm"
                      nativeButton={false}
                      className="extend-touch-target size-8 shadow-none md:size-9"
                      render={
                        <Link href={neighbours.previous.url as Route}>
                          <ArrowLeftIcon />
                          <span className="sr-only">Previous</span>
                        </Link>
                      }
                    ></Button>
                  )}
                  {neighbours.next && (
                    <Button
                      variant="secondary"
                      size="icon-sm"
                      nativeButton={false}
                      className="extend-touch-target size-8 shadow-none md:size-9"
                      render={
                        <Link href={neighbours.next.url as Route}>
                          <span className="sr-only">Next</span>
                          <ArrowRightIcon />
                        </Link>
                      }
                    ></Button>
                  )}
                </div>
              </div>
            </div>

            {doc.description && (
              <p className="text-base text-muted-foreground sm:text-balance md:max-w-[75%]">
                {doc.description}
              </p>
            )}
          </div>

          <div className="typeset typeset-docs min-w-0">
            <MDX components={mdxComponents} />
          </div>
          {contributors?.length > 0 && (
            <div className="border-t pt-6">
              <p className="text-sm tracking-wide text-muted-foreground uppercase">
                {contributors?.length > 1 ? "Contributors" : "Contributor"}
              </p>

              {contributors?.map((item, i) => (
                <div
                  key={`${item.avatar}-${i + 1}-${i}`}
                  className="mt-2 flex items-center gap-2"
                >
                  <img
                    height={32}
                    width={32}
                    src={item.avatar}
                    alt={item.name}
                    className="size-10 rounded-full border object-cover p-1"
                  />

                  <Link
                    href={item.url as Route}
                    target="_blank"
                    className="text-base font-medium underline-offset-2 hover:underline"
                  >
                    {item.name}
                  </Link>
                </div>
              ))}
            </div>
          )}

          <div className="flex w-full items-center justify-between gap-2 border-t pt-6">
            {neighbours.previous && (
              <Button
                variant="secondary"
                nativeButton={false}
                className="extend-touch-target"
                render={
                  <Link href={neighbours.previous.url as Route}>
                    <ArrowLeftIcon />
                    <span className="sr-only">Previous</span>
                    <span>{neighbours.previous.name}</span>
                  </Link>
                }
              ></Button>
            )}
            {neighbours.next && (
              <Button
                variant="secondary"
                nativeButton={false}
                className="extend-touch-target"
                render={
                  <Link href={neighbours.next.url as Route}>
                    <span>{neighbours.next.name}</span>
                    <ArrowRightIcon />
                    <span className="sr-only">Next</span>
                  </Link>
                }
              ></Button>
            )}
          </div>
        </main>

        {/* <div className="shrink-0"> */}
        <TableOfContents items={page.data.toc} />
        {/* </div> */}
      </div>
    </div>
  )
}
