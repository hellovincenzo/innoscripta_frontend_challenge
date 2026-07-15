"use client"

import { useState } from "react"
import { Check, Share2 } from "lucide-react"

import { Button } from "@/components/ui/button"

type ShareButtonProps = {
  title: string
  url: string
}

/** Shares via the Web Share API when available, else copies the link. */
export function ShareButton({ title, url }: ShareButtonProps) {
  const [copied, setCopied] = useState(false)

  async function handleShare() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url })
        return
      } catch {
        // User dismissed the share sheet — nothing to do.
        return
      }
    }

    await navigator.clipboard?.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Button variant="outline" size="sm" onClick={handleShare}>
      {copied ? <Check /> : <Share2 />}
      {copied ? "Copied" : "Share"}
    </Button>
  )
}
