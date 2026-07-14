import Link from "next/link"

import { cn } from "@/lib/utils"

type LogoProps = {
  href?: string
  className?: string
}

/** Wordmark that links back to the home feed. */
export function Logo({ href = "/", className }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label="Arena home"
      className={cn(
        "inline-flex items-center gap-2 font-heading text-2xl tracking-tight uppercase",
        className
      )}
    >
      <span
        aria-hidden
        className="grid size-7 place-items-center rounded-sm bg-primary text-sm text-primary-foreground"
      >
        A
      </span>
      Arena
    </Link>
  )
}
