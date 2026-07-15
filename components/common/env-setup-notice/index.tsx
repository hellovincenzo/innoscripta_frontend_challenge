import { KeyRound } from "lucide-react"

import { cn } from "@/lib/utils"

const ENV_TEMPLATE = `NEXT_PUBLIC_NEWSAPI_KEY=your_newsapi_key
NEXT_PUBLIC_GUARDIAN_KEY=your_guardian_key
NEXT_PUBLIC_NYT_KEY=your_nyt_key`

/** Shown when no provider API keys are configured, guiding first-time setup. */
export function EnvSetupNotice({ className }: { className?: string }) {
  return (
    <div
      role="status"
      className={cn(
        "mx-auto flex max-w-xl flex-col items-center gap-4 rounded-lg border border-border bg-card p-8 text-center",
        className
      )}
    >
      <KeyRound className="size-8 text-muted-foreground" aria-hidden />
      <div className="space-y-1">
        <p className="font-heading text-xl uppercase">API keys required</p>
        <p className="text-sm text-muted-foreground">
          No news provider keys are configured. Create a{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-foreground">
            .env
          </code>{" "}
          file in the project root with at least one key, then restart the dev
          server.
        </p>
      </div>

      <pre className="w-full overflow-x-auto rounded-md bg-muted p-3 text-left text-xs">
        <code>{ENV_TEMPLATE}</code>
      </pre>

      <p className="text-xs text-muted-foreground">
        Get free keys from NewsAPI, The Guardian and the New York Times
        developer portals. See the README for details.
      </p>
    </div>
  )
}
