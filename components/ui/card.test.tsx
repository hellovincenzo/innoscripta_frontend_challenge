import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Card, CardContent, CardHeader, CardTitle } from "./card"

describe("Card", () => {
  it("renders its composed sections", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Match report</CardTitle>
        </CardHeader>
        <CardContent>Final score 2:1</CardContent>
      </Card>
    )

    expect(
      screen.getByRole("heading", { name: "Match report" })
    ).toBeInTheDocument()
    expect(screen.getByText("Final score 2:1")).toBeInTheDocument()
  })
})
