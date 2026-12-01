import "server-only"

import fs from "node:fs/promises"
import path from "node:path"
import { ExamplesPaths } from "@/examples/__index__"

async function readOptionalSourceFile(
  filePath: string
): Promise<string | null> {
  try {
    const contents = await fs.readFile(filePath, "utf-8")
    return contents.trim()
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return null
    }
    throw error
  }
}

export interface RegistryFile {
  path: string
  content: string
  type: string
  target?: string
}

export interface RegistryItem {
  name: string
  type: string
  title: string
  description?: string
  files: RegistryFile[]
}

const PUBLIC_REGISTRY_ROOT = path.join(process.cwd(), "public", "r")

export async function getRegistryItem2(
  component: string
): Promise<RegistryItem | null> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SITE_URL}/r/${component}.json`,
    {
      // next: {
      //   revalidate: 3600,
      // },
    }
  )

  if (!response.ok) {
    return null
  }

  return response.json()
}

export async function getRegistryComponent(name: string) {
  const sourcePath = ExamplesPaths[name]

  if (!sourcePath) {
    return null
  }

  const filePath = path.join(process.cwd(), "src", "examples", sourcePath)

  try {
    const content = await fs.readFile(filePath, "utf8")

    return JSON.parse(content)
  } catch {
    return null
  }
}

export async function getReactComponentSource(name: string) {
  const sourcePath = ExamplesPaths[name]

  if (!sourcePath) {
    return null
  }

  return readOptionalSourceFile(
    path.join(process.cwd(), "src", "examples", sourcePath)
  )
}

export async function getRegistryItem(
  component: string
): Promise<RegistryItem> {
  const filePath = path.join(PUBLIC_REGISTRY_ROOT, `${component}.json`)

  const content = await fs.readFile(filePath, "utf8")

  return JSON.parse(content) as RegistryItem
}
