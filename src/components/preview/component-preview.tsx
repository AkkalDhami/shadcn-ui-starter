import { highlightCode } from "@/lib/highlight-code"
import { getReactComponentSource } from "@/lib/registry"
import { ReactPreview } from "./react-preview"
import { ComponentSource, trimCode } from "@/components/docs/component-source"
import { getExample } from "@/lib/get-example"
import { createElement } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "cn"

interface ComponentPreviewProps {
  name: string
  className?: string
}

export async function ComponentPreview({
  name,
  className,
}: ComponentPreviewProps) {
    const source = await getReactComponentSource(name)


    if (!source) {
      return (
        <p className="mt-6 text-sm text-muted-foreground">
          Component{" "}
          <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm text-foreground">
            {name}
          </code>{" "}
          not found in registry.
        </p>
      )
    }

    const refactoredSource = source
      ?.replaceAll("@/registry/react/", "@/components/nepui/")
      ?.replaceAll("export default function", "export function")


    const highlightedCode = await highlightCode(
      trimCode(refactoredSource),
      "tsx"
    )

    const ExampleComponent = getExample(name)

    return (
      <>
        <Tabs defaultValue="preview" className="mt-4 gap-0">
          <TabsList className="bg-transparent" variant="line">
            <TabsTrigger value="preview" className={"text-base"}>
              Preview
            </TabsTrigger>
            <TabsTrigger value="code" className={"text-base"}>
              Code
            </TabsTrigger>
          </TabsList>
          <TabsContent value="preview">
            <ReactPreview className={cn("mt-6 min-h-100", className)}>
              {createElement(ExampleComponent)}
            </ReactPreview>
          </TabsContent>
          <TabsContent value="code">
            <ComponentSource
              name={name}
              code={refactoredSource}
              highlightedCode={highlightedCode}
              language="tsx"
              title={`${name}.tsx`}
              className={"mt-6"}
            />
          </TabsContent>
        </Tabs>
      </>
    )
}

