"use client"

import {
  CaretDownIcon,
  CheckIcon,
  CopyIcon,
  FileTextIcon,
  SparkleIcon,
} from "@phosphor-icons/react"
import { useEffect, useRef, useState } from "react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const AI_TOOLS = [
  {
    name: "v0",
    url: (prompt: string) =>
      `https://v0.dev/chat?${new URLSearchParams({ q: prompt })}`,
  },
  {
    name: "Cursor",
    url: (prompt: string) =>
      `https://cursor.com/link/prompt?${new URLSearchParams({ text: prompt })}`,
  },
  {
    name: "ChatGPT",
    url: (prompt: string) =>
      `https://chatgpt.com/?${new URLSearchParams({ prompt, hints: "search" })}`,
  },
  {
    name: "Claude",
    url: (prompt: string) =>
      `https://claude.ai/new?${new URLSearchParams({ q: prompt })}`,
  },
  {
    name: "Perplexity",
    url: (prompt: string) =>
      `https://www.perplexity.ai/search?${new URLSearchParams({ q: prompt })}`,
  },
  {
    name: "Gemini",
    url: (prompt: string) =>
      `https://gemini.google.com/app?${new URLSearchParams({ q: prompt })}`,
  },
  {
    name: "Grok",
    url: (prompt: string) =>
      `https://grok.com/?${new URLSearchParams({ q: prompt })}`,
  },
  {
    name: "Scira AI",
    url: (prompt: string) =>
      `https://scira.ai/?${new URLSearchParams({ q: prompt })}`,
  },
]

type CopyState = "idle" | "copying" | "copied" | "error"

export function PageActions({
  markdownUrl,
  pageUrl,
}: {
  markdownUrl: string
  pageUrl: string
}) {
  const [copyState, setCopyState] = useState<CopyState>("idle")
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(
    () => () => {
      if (resetTimer.current) clearTimeout(resetTimer.current)
    },
    []
  )

  const copyPage = async () => {
    setCopyState("copying")

    try {
      const markdown = fetch(markdownUrl).then(async (response) => {
        if (!response.ok) {
          throw new Error(`Failed to load Markdown: ${response.status}`)
        }

        return response.text()
      })

      await navigator.clipboard.write([
        new ClipboardItem({ "text/plain": markdown }),
      ])
      setCopyState("copied")
    } catch (error) {
      console.error("Failed to copy page Markdown", error)
      setCopyState("error")
    }

    if (resetTimer.current) clearTimeout(resetTimer.current)
    resetTimer.current = setTimeout(() => setCopyState("idle"), 2000)
  }

  const prompt = `Read ${pageUrl}, I want to ask questions about it.`

  return (
    <div className="inline-flex items-center">
      <Button
        variant="secondary"
        size="sm"
        className="dark:hover:muted gap-2 rounded-r-none border-r border-r-border/60 hover:bg-muted"
        onClick={copyPage}
        disabled={copyState === "copying"}
        aria-live="polite"
      >
        {copyState === "copied" ? <CheckIcon /> : <CopyIcon />}
        Copy Page
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label="More page actions"
          className={cn(
            buttonVariants({ variant: "secondary", size: "sm" }),
            "dark:hover:muted rounded-l-none border-l border-l-border/60 px-2 hover:bg-muted"
          )}
        >
          <CaretDownIcon />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-52">
          <DropdownMenuItem
            render={
              <a href={markdownUrl} target="_blank" rel="noreferrer noopener" />
            }
          >
            <FileTextIcon className="text-muted-foreground" />
            View as Markdown
          </DropdownMenuItem>
          {AI_TOOLS.map((tool) => (
            <DropdownMenuItem
              key={tool.name}
              render={
                <a
                  href={tool.url(prompt)}
                  target="_blank"
                  rel="noreferrer noopener"
                />
              }
            >
              <SparkleIcon className="text-muted-foreground" />
              Open in {tool.name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
