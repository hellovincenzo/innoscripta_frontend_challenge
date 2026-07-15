import { PageLayout } from "@/layouts/page-layout"
import { SearchView } from "@/components/organisms"

export default function SearchPage() {
  return (
    <PageLayout
      title="Search"
      description="Find news across NewsAPI, The Guardian and The New York Times."
    >
      <SearchView />
    </PageLayout>
  )
}
