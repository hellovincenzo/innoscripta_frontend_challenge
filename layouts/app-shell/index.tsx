import { SkipLink } from "@/components/common"
import { SiteFooter, SiteHeader } from "@/components/organisms"

/** Wraps every page with the shared header, main region and footer. */
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col overflow-x-hidden">
      <SkipLink />
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}
