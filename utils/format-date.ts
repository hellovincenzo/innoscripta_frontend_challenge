const RELATIVE_THRESHOLD_MS = 24 * 60 * 60 * 1000

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

/**
 * Formats a publication date the way the feed shows it: a relative label for
 * the last day ("15 min ago", "3 h ago"), otherwise an absolute date.
 */
export function formatArticleDate(
  isoDate: string,
  now: number = Date.now()
): string {
  const timestamp = new Date(isoDate).getTime()
  if (Number.isNaN(timestamp)) {
    return ""
  }

  const diff = now - timestamp
  if (diff < 0 || diff >= RELATIVE_THRESHOLD_MS) {
    return dateFormatter.format(timestamp)
  }

  const minutes = Math.floor(diff / 60000)
  if (minutes < 1) {
    return "just now"
  }
  if (minutes < 60) {
    return `${minutes} min ago`
  }
  return `${Math.floor(minutes / 60)} h ago`
}
