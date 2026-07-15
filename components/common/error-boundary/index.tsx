"use client"

import { Component, type ErrorInfo, type ReactNode } from "react"

import { ErrorState } from "@/components/common/error-state"

type ErrorBoundaryProps = {
  children: ReactNode
  /** Custom fallback; receives a reset callback to retry rendering. */
  fallback?: (reset: () => void) => ReactNode
}

type ErrorBoundaryState = {
  hasError: boolean
}

/** Catches render errors in its subtree and shows a recoverable fallback. */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    // ponytail: console is the sink until a real error reporter exists.
    console.error("ErrorBoundary caught:", error, info.componentStack)
  }

  reset = (): void => {
    this.setState({ hasError: false })
  }

  render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children
    }

    return this.props.fallback ? (
      this.props.fallback(this.reset)
    ) : (
      <ErrorState onRetry={this.reset} />
    )
  }
}
