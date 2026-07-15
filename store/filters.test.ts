import { beforeEach, describe, expect, it } from "vitest"

import { selectArticleQuery, useFiltersStore } from "./filters"

describe("useFiltersStore", () => {
  beforeEach(() => {
    useFiltersStore.getState().reset()
  })

  it("updates individual filters", () => {
    useFiltersStore.getState().setCategory("sports")
    useFiltersStore.getState().setSource("guardian")
    expect(useFiltersStore.getState().category).toBe("sports")
    expect(useFiltersStore.getState().source).toBe("guardian")
  })

  it("reset restores the initial state", () => {
    const { setKeyword, setFromDate, reset } = useFiltersStore.getState()
    setKeyword("football")
    setFromDate("2026-01-01")
    reset()
    const state = useFiltersStore.getState()
    expect(state.keyword).toBe("")
    expect(state.fromDate).toBeNull()
  })
})

describe("selectArticleQuery", () => {
  it("maps filter state into an ArticleQuery, dropping empty values", () => {
    useFiltersStore.getState().setKeyword("  space  ")
    const query = selectArticleQuery(useFiltersStore.getState())
    expect(query).toEqual({
      keyword: "space",
      category: undefined,
      fromDate: undefined,
    })
  })

  it("omits the keyword when it is only whitespace", () => {
    useFiltersStore.getState().setKeyword("   ")
    expect(
      selectArticleQuery(useFiltersStore.getState()).keyword
    ).toBeUndefined()
  })
})
