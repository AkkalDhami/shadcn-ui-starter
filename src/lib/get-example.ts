import { ExamplesIndex } from "@/examples/__index__"

export function getExample(name: string) {
  return ExamplesIndex[name]
}
