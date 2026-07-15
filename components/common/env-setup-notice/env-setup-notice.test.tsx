import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { EnvSetupNotice } from "./index"

describe("EnvSetupNotice", () => {
  it("explains that keys are required and how to configure them", () => {
    render(<EnvSetupNotice />)
    expect(screen.getByText("API keys required")).toBeInTheDocument()
    expect(screen.getByText(/NEXT_PUBLIC_NEWSAPI_KEY/)).toBeInTheDocument()
  })
})
