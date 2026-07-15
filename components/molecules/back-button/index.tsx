"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"

import { Button } from "@/components/ui/button"

/** Returns to the previous page, falling back to the home feed. */
export function BackButton({ label = "Back" }: { label?: string }) {
  const router = useRouter()

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => router.back()}
      className="-ml-2"
    >
      <ArrowLeft />
      {label}
    </Button>
  )
}
