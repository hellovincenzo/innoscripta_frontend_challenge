# Arena — News Aggregator

A production-grade news aggregator that pulls articles from **NewsAPI**, **The Guardian**, and **The New York Times**, normalizes them into a single model, and presents them in one unified, responsive feed with search, filtering, personalization, and article detail views.

Built as a frontend-only application on **Next.js 16** (App Router) + **React 19**.

---

## Demo

<video src="docs/demo.mp4" controls muted width="800"></video>

▶ [Watch the demo](docs/demo.mp4) — a walkthrough of the feed, search, filters, article details, and preferences.

---

## Tech Stack

| Concern      | Choice                                                                 |
| ------------ | ---------------------------------------------------------------------- |
| Framework    | Next.js 16 (App Router, Turbopack) + React 19                          |
| Language     | TypeScript (strict, no `any`)                                          |
| Styling      | Tailwind CSS v4 + shadcn/ui (base-luma) on `@base-ui/react` primitives |
| Server state | TanStack Query v5                                                      |
| Client state | Zustand (with `persist` for preferences)                               |
| HTTP         | Axios (per-provider clients + normalized error interceptor)            |
| Testing      | Vitest + React Testing Library                                         |
| Quality      | ESLint, Prettier, Husky + lint-staged (pre-commit)                     |
| Container    | Docker (multi-stage, standalone output) + docker-compose               |

---

## Getting Started

### 1. Install

```bash
npm install
```

### 2. Configure API keys

Every provider needs a free API key. Copy the example env file and fill it in:

```bash
cp .env.example .env
```

```bash
# .env  (browser-exposed — required to fetch articles)
NEXT_PUBLIC_NEWSAPI_KEY=your_newsapi_key
NEXT_PUBLIC_GUARDIAN_KEY=your_guardian_key
NEXT_PUBLIC_NYT_KEY=your_nyt_key
```

Get keys from:

- NewsAPI — https://newsapi.org/register
- The Guardian — https://open-platform.theguardian.com/access/
- NYT — https://developer.nytimes.com/ (create an app and **enable the Article Search API**)

Providers degrade gracefully: if a key is missing or a provider fails, the feed still renders from the others.

### 3. Run

```bash
npm run dev        # http://localhost:3000
```

### 4. Build / start production

```bash
npm run build
npm run start
```

### With Docker

```bash
docker compose up --build   # serves on http://localhost:3000
```

Pass keys to the container via a `.env` file (already wired in `docker-compose.yml`).

---

## Scripts

| Script               | Purpose                              |
| -------------------- | ------------------------------------ |
| `npm run dev`        | Start the dev server                 |
| `npm run build`      | Production build (standalone output) |
| `npm run start`      | Serve the production build           |
| `npm run test`       | Run the full test suite once         |
| `npm run test:watch` | Run tests in watch mode              |
| `npm run typecheck`  | `tsc --noEmit`                       |
| `npm run lint`       | ESLint                               |
| `npm run format`     | Prettier write                       |

A Husky pre-commit hook runs `lint-staged` (ESLint + Prettier) on staged files.

---

## Features

### News Feed (`/`)

Unified home feed aggregated from all three providers, normalized to a common `Article` model and sorted newest-first. Composed of a **Hero** (lead + supporting stories), **Featured News**, **Latest Articles**, and a **Trending** list. Every card shows image, category, title, source, author, and a relative date. Loading shows skeletons; failures show a retry state; no results shows an empty state.

### Search (`/search`)

Keyword search across all providers with a **debounced** input (400 ms), loading skeletons, empty state, no-results state, and error handling. Results announce their count to screen readers.

### Filters (on the home feed)

Filter the feed by **source**, **category**, and **from-date**. Active filters show as removable pills with a **Clear filters** action. Filters drive the query automatically; selecting a source narrows which providers are queried.

### Article Details (`/article/[id]`)

Full detail view: hero image, metadata (source / author / date), description, a **Share** button (Web Share API with clipboard fallback), **Back** navigation, a link to the original article, and **Related Articles** (same category/source). Details resolve from the query cache populated during browsing; a cold deep-link shows a graceful "not available" fallback.

### Preferences (`/preferences`)

Choose favorite **sources**, **categories**, and **authors** (free-text). Everything persists to **Local Storage** via Zustand's `persist` middleware (key `arena-preferences`), surviving reloads.

### Cross-cutting

- **Responsive** — mobile / tablet / desktop layouts, mobile slide-in nav drawer.
- **Accessible** — skip link, focusable landmarks, visible focus rings, semantic HTML (`<time>`, landmarks), ARIA live regions, reduced-motion support.
- **Dark mode** — toggle in the header, or press `d`. Theme persists.

---

## How to Test

### Automated tests

```bash
npm run test          # run everything once
npm run test:watch    # watch mode
```

The suite (Vitest + React Testing Library) covers all layers:

| Layer              | Examples                                                                                                                                                                                        |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **API / services** | provider mappers (NewsAPI, Guardian, NYT) normalize raw responses; `getAggregatedArticles` merges, sorts, and tolerates partial failures; `createProviderClient` error handling + key injection |
| **Hooks**          | `useArticles` (provider narrowing), `useSearch` (empty-keyword disable), `useArticleDetail` (cache lookup), `useDebounce`, `useCategories`, `useSources`, `useTheme`, `useHydrated`             |
| **State**          | filters and preferences Zustand stores                                                                                                                                                          |
| **Utils**          | `formatArticleDate`, `articleHref`                                                                                                                                                              |
| **Components**     | `ArticleCard`, `ArticleMeta`, `SearchBar`, `ToggleChip`, `ActiveFilters`, `ShareButton`, `ErrorBoundary`, `EmptyState`, `ErrorState`, `SkipLink`, `Badge`, `Card`, `Spinner`, and more          |

Run a single file:

```bash
npx vitest run services/aggregator.test.ts
```

Also gate quality with:

```bash
npm run typecheck && npm run lint
```

### Manual testing (per feature)

Set your `.env` keys, run `npm run dev`, then:

1. **Feed** — open `/`. Cards load from multiple sources. Kill your network to see the error/retry state.
2. **Filters** — pick a source, category, and from-date. The feed updates; pills appear; **Clear filters** resets it.
3. **Search** — go to `/search`, type a keyword. Note the debounce (no request per keystroke), then results, and the empty/no-results states.
4. **Article details** — click any card → `/article/[id]`. Try **Share** (copies the link if Web Share is unavailable) and **Back**. Check **Related Articles**.
5. **Preferences** — go to `/preferences`, select sources/categories, add authors. Reload the page — selections persist (Local Storage).
6. **Responsive** — resize from desktop to mobile; the nav collapses into a drawer.
7. **Accessibility** — press `Tab` from the top: the **Skip to content** link appears; focus rings are visible on links, chips, and buttons. Press `d` to toggle dark mode.

---

## Project Structure

```
app/                 # Next.js App Router: routes, layout, providers, error/loading
components/
├── ui/              # shadcn/base-ui primitives (Button, Card, Input, Dialog, …)
├── common/          # reusable atoms (Container, Tag, EmptyState, SkipLink, …)
├── molecules/       # composed pieces (ArticleCard, SearchBar, filters, …)
└── organisms/       # sections (Hero, HomeFeed, SearchResults, ArticleDetail, …)
hooks/               # data + UI hooks (useArticles, useSearch, useDebounce, …)
services/            # per-provider API clients, mappers, and the aggregator
store/               # Zustand stores (filters, preferences)
lib/                 # query client/keys, navigation, shared class constants
types/               # the normalized Article model
utils/               # pure helpers (date formatting)
layouts/             # AppShell, PageLayout
```

### Architecture notes

- **Normalization** — each provider owns its own Axios client and mapper, returning the shared `Article` model, so the UI never depends on a provider's shape.
- **Resilience** — the aggregator uses `Promise.allSettled`; a failing provider is reported but never blocks the others.
- **State split** — TanStack Query owns server state; Zustand holds only client state (filters, preferences, theme via next-themes).

### Known limitation

Article detail resolves from the client-side query cache (providers expose no get-by-id endpoint). It works while navigating in-app; a hard refresh or cold deep-link to `/article/[id]` shows a "not available" fallback with links back to the feed.
