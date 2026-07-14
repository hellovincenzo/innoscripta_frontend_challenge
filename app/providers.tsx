"use client"

import { useState } from "react"
import { QueryClientProvider } from "@tanstack/react-query"

import { ThemeProvider } from "@/components/theme-provider"
import { createQueryClient } from "@/lib/query-client"

/**
 * Composes the global client-side providers. Kept as a single client boundary
 * so the root layout can stay a server component.
 */
export function AppProviders({ children }: { children: React.ReactNode }) {
  // ponytail: one client per browser session; lazy-init avoids re-creating it on render.
  const [queryClient] = useState(createQueryClient)

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>{children}</ThemeProvider>
    </QueryClientProvider>
  )
}
