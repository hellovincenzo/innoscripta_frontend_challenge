import { PageLayout } from "@/layouts/page-layout"
import { PreferencesView } from "@/components/organisms"

export default function PreferencesPage() {
  return (
    <PageLayout
      title="Preferences"
      description="Personalize your feed. Choices are saved in your browser."
    >
      <PreferencesView />
    </PageLayout>
  )
}
