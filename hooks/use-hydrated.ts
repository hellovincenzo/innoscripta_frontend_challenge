"use client"

import { useEffect, useState } from "react"

/**
 * True once the component has mounted on the client. Used to defer rendering of
 * persisted (localStorage) state so server and client markup match on first paint.
 */
export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false)
  // eslint-disable-next-line react-hooks/set-state-in-effect -- one-shot mount guard, no cascading renders
  useEffect(() => setHydrated(true), [])
  return hydrated
}
