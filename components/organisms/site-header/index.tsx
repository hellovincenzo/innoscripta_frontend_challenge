import { Container, Logo, ThemeToggle } from "@/components/common"
import { NavLinks } from "@/components/molecules/nav-links"
import { MobileNav } from "@/components/organisms/mobile-nav"

/** Global top navigation shared by every page. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <MobileNav />
          <Logo />
        </div>

        <nav aria-label="Primary" className="hidden sm:block">
          <NavLinks />
        </nav>

        <ThemeToggle />
      </Container>
    </header>
  )
}
