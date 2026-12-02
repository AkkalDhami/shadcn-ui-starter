import { PackageManager } from "@/types"
import { create } from "zustand"
import { persist } from "zustand/middleware"

interface ConfigState {
  packageManager: PackageManager
  setPackageManager: (packageManager: PackageManager) => void
}

export const useConfig = create<ConfigState>()(
  persist(
    (set) => ({
      packageManager: "npm",
      setPackageManager: (packageManager) => set({ packageManager }),
    }),
    {
      name: "shadcn-ui-starter-docs-preferences",
    }
  )
)
