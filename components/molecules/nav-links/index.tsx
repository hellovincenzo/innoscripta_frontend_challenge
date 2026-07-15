"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { NAV_ITEMS } from "@/lib/navigation"
import { cn, focusRing } from "@/lib/utils"

type NavLinksProps = {
  orientation?: "horizontal" | "vertical"
  /** Called after a link is activated, e.g. to close a mobile drawer. */
  onNavigate?: () => void
}

function isActive(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname.startsWith(href)
}

/** Primary navigation list shared by the desktop navbar and mobile drawer. */
export function NavLinks({
  orientation = "horizontal",
  onNavigate,
}: NavLinksProps) {
  const pathname = usePathname()

  return (
    <ul
      className={cn(
        "flex gap-6 font-medium",
        orientation === "vertical" ? "flex-col text-lg" : "items-center text-sm"
      )}
    >
      {NAV_ITEMS.map((item) => {
        const active = isActive(pathname, item.href)
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "rounded-sm px-0.5 transition-colors hover:text-foreground",
                focusRing,
                active ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {item.label}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
