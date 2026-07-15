"use client"

import { useState } from "react"

import { SearchBar } from "@/components/molecules"
import { SearchResults } from "@/components/organisms/search-results"
import { useDebounce } from "@/hooks"

/** Search screen: owns the query input and debounces it before fetching. */
export function SearchView() {
  const [keyword, setKeyword] = useState("")
  const debouncedKeyword = useDebounce(keyword, 400)

  return (
    <div className="flex flex-col gap-8">
      <SearchBar value={keyword} onChange={setKeyword} className="max-w-xl" />
      <SearchResults keyword={debouncedKeyword} />
    </div>
  )
}
