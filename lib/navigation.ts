/** Single source of truth for the primary navigation destinations. */
export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Search", href: "/search" },
  { label: "Preferences", href: "/preferences" },
] as const

export type NavItem = (typeof NAV_ITEMS)[number]
