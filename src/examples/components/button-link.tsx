"use client"

import { Button } from "@/registry/button"

export default function ButtonLink() {
  return (
    <Button
      variant="link"
      nativeButton={false}
      render={
        <a
          href="https://github.com/akkaldhami/shadcn-ui-starter"
          target="_blank"
        >
          Link
        </a>
      }
    />
  )
}
