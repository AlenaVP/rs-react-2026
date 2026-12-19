# Decision log — Character Catalog (Task 2)

## 2026-12-17 — Start: pull the latest template changes into `routing`

- **Did:** before starting the task, pulled the latest state of the `routing` branch from the
  `rs-react-setup` template (15 files changed: coaching skills docs and `vite.config.ts`). A first try
  with `git remote add template` + `git fetch template` downloaded the whole template history; it was
  rolled back with `git remote remove template`. The final approach fetches only the latest snapshot of
  one branch, without adding a remote:

  ```bash
  git switch routing
  git fetch --depth=1 https://github.com/rolling-scopes-school/rs-react-setup.git routing
  git diff --stat routing FETCH_HEAD    # what changed; empty output = nothing to update
  git merge FETCH_HEAD --allow-unrelated-histories -X theirs
  git push origin routing
  ```

  For the next task, replace `routing` with that task's branch name (in the `switch`, `fetch`, `diff`
  and `push` commands).

- **Options considered:** (1) add the template as a permanent remote and merge `template/routing`;
  (2) fetch a single branch with `--depth=1` by URL and merge `FETCH_HEAD`.
- **Decision & justification:** option 2 — the student wanted only the latest changes, not the whole
  template history in Git Graph.
- **Concepts explained:** `fetch` vs `pull`; a commit is a snapshot of the whole project, so the last
  commit already contains all earlier changes (11 and 13 Dec); shallow fetch (`--depth=1`) and the
  `.git/shallow` mark; `FETCH_HEAD`; unrelated histories and `--allow-unrelated-histories`; `-X theirs`
  is safe here because the base branch has no own work.
- **TODO:** `pnpm install`.

## 2026-12-17 — Concepts before the router decision: router, nested layout, `Outlet`

- **Did:** explanations only, no code. Gave a short overview of the app to build (from `docs/TASK.md`).
- **Options considered:** — (no decision at this step)
- **Decision & justification:** Unresolved (not student's call) — concept step; the router choice is the
  next decision.
- **Concepts explained:** what a client-side router is (URL → component, navigation without a page
  reload); a nested layout (parent route with shared UI, child routes inside it); `Outlet` as the
  placeholder for the matched child route; routes outside the layout; index routes.
- **Skills used:** /explain
- **TODO:** student explains the concepts back; choose React Router vs TanStack Router.

## 2026-12-18 — Router choice: React Router

- **Did:** decision only, no code yet. The student explained back: a route inside the layout is shown
  with the shared header, a route next to it is shown without it.
- **Options considered:** React Router vs TanStack Router. Criteria: how nested layouts / `Outlet`,
  path params and search params are described; where data loading lives; learning cost; how the
  router pairs with later state/query choices (mentioned without steering). Reading: `docs/router.md`
  (Getting Started, API Reference), TanStack Router docs linked in `docs/TASK.md`.
- **Decision & justification:** React Router — "it should help me better understand how a router
  works, and from the description it looks similar to the Angular router."
- **Concepts explained:** —
- **TODO:** choose the URL schema for page, search and the selected item.

## 2026-12-18 — React Router mode: declarative

- **Did:** decision only, no code yet.
- **Options considered:** data mode (route objects with loaders/actions, `RouterProvider`) vs
  declarative mode (`BrowserRouter` + `<Routes>`/`<Route>`, data fetched in components). Criteria: app
  size, where loading/error states are handled, testability. Reading: `docs/router.md` (Getting
  Started, Basic Routing — declarative installation, API Reference — Router Provider / Browser Router).
- **Decision & justification:** declarative — "it looks like it lets me better understand how the
  router works, and it is simpler."
- **Concepts explained:** —
- **TODO:** data loading, loading and error states are handled in components (consequence of this
  mode) — plan where.

## 2026-12-18 — URL schema: item in the path, page and search in the query

- **Did:** decision only, no code yet. Example URLs from the student:
  `/characters/7?page=3&search=anna` (detail open) and `/characters?page=3&search=anna` (detail closed).
- **Options considered:** (1) everything in the query (`?page=2&search=x&details=42`); (2) item in the
  path, page and search in the query (`/items/42?page=2&search=x`); (3) page and item in the path
  (`/items/2/42?search=x`); (4) own variant. Criteria: is the selected item a route with a param nested
  in the list and shown via `Outlet`; what closing the detail does to page/search; resetting the page on
  a new search; back/forward and shared links; `useParams` vs `useSearchParams`. Reading:
  `docs/router.md` (Basic Routing — URL values; Hooks — useParams, useSearchParams).
- **Decision & justification:** option 2 — "the selected item becomes a route with a param nested in
  the list and shown via `Outlet`; the detail opens on the catalog page that already has `search=anna`
  and `page=3`, and the list must look exactly as it did when the user clicked the item."
- **Concepts explained:** why a new search resets the page to 1; carrying the query string when
  closing the detail; history entries for back/forward; shareable links; `useParams` and
  `useSearchParams` (values are strings, setter replaces the whole query, push vs replace).
- **Skills used:** /explain
- **TODO:** decide whether a new search also closes the open detail; sketch the route tree and
  components.

## 2026-12-18 — New search closes the detail; route tree sketch

- **Did:** the student installed `react-router` (commit `chore(deps): add react-router`), built the
  About page (commit `feat: add About page`) and started a `NotFoundPage` stub. Sketched the route
  tree: `BrowserRouter` with `basename` → `RootLayout` (header + `Outlet`) with children: index →
  `Navigate` to `/characters?page=1` (replace); `characters` → `CharactersPage` (list + `Outlet`) with
  child `:characterId` → `CharacterDetails`; `about` → `AboutPage`; `*` → `NotFoundPage`. Reviewed the
  sketch.
- **Options considered:** on a new search: keep the open detail or close it. Criteria: does the open
  item still belong to the new results; does the URL keep matching what is visible.
- **Decision & justification:** close the detail on a new search — "new results arrive, and
  `/characters?page=1&search=bob` no longer matches `/characters/7?page=3&search=anna`."
- **Concepts explained:** review findings: `basename` depends on Vite `base` and does not replace the
  SPA fallback on the host; `/characters` without `?page`; a non-existent or invalid `:characterId`
  matches the detail route, not `*`; the detail as a child keeps the list mounted.
- **Skills used:** /review
- **TODO:** student picks which review finding to tackle first; then components, data loading,
  loading/error states.

## 2026-12-19 — Review: design tokens, global styles, About page styles

- **Did:** the student clarified that the route tree above is pseudocode (findings 1–3 of the previous
  review apply when the real code is written) and fixed the `not-found-page` folder typo. The student
  committed design tokens + global styles (`13453bc`) and About page styles (`48b14b9`); reviewed both
  commits.
- **Options considered:** — (review, no decision at this step)
- **Decision & justification:** Unresolved (not student's call) — review step, no decision required.
- **Concepts explained:** review findings: `toDisplayUrl` regex `http(s)` does not match `http://`;
  `outline: none` + `box-shadow` focus ring disappears in forced-colors mode; double spacing from
  `gap` + `margin-left`; a declaration with no effect (`border-radius: inherit` on `.label`); hardcoded
  px next to existing tokens; render-blocking font `@import` chain.
- **Skills used:** /review
- **TODO:** student picks which findings to fix; unit test for the About page.

## 2026-12-19 — Review fixes for the About page styles

- **Did:** the student amended the styles commit (now `10c4570`): removed the double spacing
  (`.authorText` margin), the no-op `border-radius: inherit`, and replaced `240px` with
  `var(--card-min-width)`. The regex fix in `LinkCard.tsx` is not in the code yet; `AboutPage.tsx` still
  references the removed `styles.authorText` class.
- **Options considered:** for the remaining findings: fix now or leave out of scope.
- **Decision & justification:** focus ring in forced-colors mode and font `preconnect` — left out by the
  student as not required for a routing task; hardcoded `64px` kept — "using `--header-height` there
  would not be justified" (a token is reused by meaning, not by value).
- **Concepts explained:** in a regex `?` applies to the single preceding item (a character, a group
  `(...)` or a class `[...]`); parentheses only group, they do not make anything optional; who uses
  forced-colors / contrast themes and why `outline: none` hides focus there.
- **TODO:** fix the regex in `LinkCard.tsx:5`.

## 2026-12-19 — End of session: checks and open decision points

- **Did:** the student fixed the regex in `LinkCard.tsx:5` (`/^https?:\/\//u`) and chose to keep
  `className={styles.authorText}` in `AboutPage.tsx` (harmless: renders no class). The three About
  commits were rewritten again; current hashes: `241d69b` (About page), `76ab28c` (tokens + global
  styles), `9b1ca65` (About page styles). Checks on the working tree: `pnpm lint` — clean,
  `pnpm format` — clean, `tsc --noEmit` — clean, `pnpm test` — clean.
- **Options considered:** — (session wrap-up)
- **Decision & justification:** decision points status —
  - Router choice: React Router (logged 2026-12-18).
  - React Router mode: declarative (logged 2026-12-18).
  - URL schema: item in the path, page and search in the query (logged 2026-12-18).
  - Testing strategy (unit/RTL vs E2E, network mocking): Unresolved (not student's call) — not reached
    this session.
  - E2E scope & structure (Playwright): Unresolved (not student's call) — not reached this session.
- **TODO (next session):** components, data loading, loading/error states; `NotFoundPage` stub;
  unit test for the About page; push `routing_alenavp`.
