import { Container } from "@/components/common"

/** Global footer with attribution and the aggregated providers. */
export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border py-8 text-sm text-muted-foreground">
      <Container className="flex flex-col items-center justify-between gap-2 sm:flex-row">
        <p>© {new Date().getFullYear()} Arena. News aggregator demo.</p>
        <p>Aggregating NewsAPI, The Guardian and The New York Times.</p>
      </Container>
    </footer>
  )
}
