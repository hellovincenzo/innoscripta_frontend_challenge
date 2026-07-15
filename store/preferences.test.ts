import { beforeEach, describe, expect, it } from "vitest"

import { usePreferencesStore } from "./preferences"

describe("usePreferencesStore", () => {
  beforeEach(() => {
    usePreferencesStore.getState().reset()
  })

  it("adds a source on first toggle and removes it on second", () => {
    const { toggleSource } = usePreferencesStore.getState()

    toggleSource("guardian")
    expect(usePreferencesStore.getState().sources).toEqual(["guardian"])

    toggleSource("guardian")
    expect(usePreferencesStore.getState().sources).toEqual([])
  })

  it("keeps preference categories independent", () => {
    const { toggleSource, toggleCategory } = usePreferencesStore.getState()

    toggleSource("nyt")
    toggleCategory("sports")

    const state = usePreferencesStore.getState()
    expect(state.sources).toEqual(["nyt"])
    expect(state.categories).toEqual(["sports"])
  })
})
