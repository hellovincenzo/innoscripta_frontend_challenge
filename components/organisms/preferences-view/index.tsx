"use client"

import { useState } from "react"
import { Plus, X } from "lucide-react"

import { ToggleChip } from "@/components/molecules"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useCategories, useHydrated, useSources } from "@/hooks"
import { usePreferencesStore } from "@/store"

function Section({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  )
}

/** Preferences screen: pick favorite sources, categories and authors. */
export function PreferencesView() {
  const hydrated = useHydrated()
  const { data: sources = [] } = useSources()
  const { data: categories = [] } = useCategories()
  const {
    sources: favSources,
    categories: favCategories,
    authors: favAuthors,
    toggleSource,
    toggleCategory,
    toggleAuthor,
    reset,
  } = usePreferencesStore()

  return (
    <div className="flex w-full max-w-3xl flex-col gap-6">
      <Section
        title="Favorite sources"
        description="Prioritize the providers you trust most."
      >
        <div className="flex flex-wrap gap-2">
          {sources.map((source) => (
            <ToggleChip
              key={source.id}
              label={source.name}
              selected={hydrated && favSources.includes(source.id)}
              onToggle={() => toggleSource(source.id)}
            />
          ))}
        </div>
      </Section>

      <Section
        title="Favorite categories"
        description="Follow the topics you care about."
      >
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <ToggleChip
              key={category}
              label={category}
              selected={hydrated && favCategories.includes(category)}
              onToggle={() => toggleCategory(category)}
            />
          ))}
        </div>
      </Section>

      <Section
        title="Favorite authors"
        description="Add authors by name to follow their reporting."
      >
        <AuthorsField
          authors={hydrated ? favAuthors : []}
          onAdd={(name) => {
            if (!favAuthors.includes(name)) {
              toggleAuthor(name)
            }
          }}
          onRemove={toggleAuthor}
        />
      </Section>

      <div>
        <Button variant="outline" onClick={reset}>
          Reset preferences
        </Button>
      </div>
    </div>
  )
}

function AuthorsField({
  authors,
  onAdd,
  onRemove,
}: {
  authors: string[]
  onAdd: (name: string) => void
  onRemove: (name: string) => void
}) {
  const [value, setValue] = useState("")

  function submit(event: React.FormEvent) {
    event.preventDefault()
    const name = value.trim()
    if (name) {
      onAdd(name)
      setValue("")
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <form onSubmit={submit} className="flex gap-2">
        <Input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Author name"
          aria-label="Author name"
          className="max-w-xs"
        />
        <Button type="submit" size="sm" disabled={!value.trim()}>
          <Plus />
          Add
        </Button>
      </form>

      {authors.length > 0 ? (
        <ul className="flex flex-wrap gap-2">
          {authors.map((author) => (
            <li key={author}>
              <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-sm">
                {author}
                <button
                  type="button"
                  aria-label={`Remove ${author}`}
                  onClick={() => onRemove(author)}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">No authors added yet.</p>
      )}
    </div>
  )
}
