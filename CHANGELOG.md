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

## 2026-12-19 — Review of the staged NotFoundPage; rendering a routed component in a test

- **Did:** reviewed the staged `NotFoundPage` (+ styles), the new `visual` prop of `PageHeader`, and the
  token renames (`--font-weight-h1` → `--font-weight-extrabold`, `--about-page-width` → `--page-width`; no
  old names left in `src`). Findings: typo in the test name; unstaged `main.tsx` drops `<StrictMode>`.
- **Options considered:** ways to give a component a router in a unit test: `<MemoryRouter>`
  (`initialEntries`), `createMemoryRouter` + `<RouterProvider>`, `createRoutesStub`. Reading:
  `docs/router.md` → _Hooks_ / _API Reference_, `docs/README.md` → RTL.
- **Decision & justification:** Unresolved (not student's call) — explanation step; the student picks the
  wrapper next.
- **Concepts explained:** why `useLocation` / `<Link>` throw outside a router (they read router context);
  in-memory history in tests vs browser history in the app.
- **TODO:** choose the test wrapper and make the test pass; fix the review findings.

## 2026-12-19 — Router wrapper in unit tests; review of Header and RootLayout

- **Did:** `NotFoundPage.test.tsx` now renders inside `<MemoryRouter>` and checks the
  shown wrong path via `initialEntries`. Staged: `Header` (`NavLink` nav), `RootLayout` (`Header` +
  `<main>` + `<Outlet />`), their tests, and `main.tsx` with a pathless layout route around the pages.
- **Options considered:** `<MemoryRouter>`, `createMemoryRouter` + `<RouterProvider>`,
  `createRoutesStub`; criterion: match the router mode chosen on 2026-12-18.
- **Decision & justification:** `<MemoryRouter>` — "because I use declarative mode".
- **Concepts explained:** `MemoryRouter` keeps history in an array in memory (no address bar, no
  `window.history`), so each test starts from a known URL and tests don't share state; `initialEntries` /
  `initialIndex`; `NavLink` sets `aria-current="page"` itself; a layout test should check the layout's own
  job, not repeat the child component's tests; StrictMode is a dev-only check (double render / effect
  re-run) that reveals missing effect cleanup.
- **Skills used:** /explain, /review
- **TODO:** RootLayout test names and the duplicated `aria-current` test; show the StrictMode lint error.

## 2026-12-19 — RootLayout tests fixed; StrictMode with the router; flaky tests

- **Did:** the student renamed the RootLayout tests and removed the duplicated `aria-current` test (it
  stays in `Header.test.tsx`). Confirmed the StrictMode lint error was the unused import. Added
  `src/utils/page-url.ts` (`PAGE_URL`) for the repeated paths.
- **Options considered:** — (review and explanation step)
- **Decision & justification:** Unresolved (not student's call) — no decision point; StrictMode
  placement explained as a fact (outermost wrapper).
- **Concepts explained:** `<StrictMode>` wraps the whole tree, router included; StrictMode checks run in
  dev only; a "flaky" test passes or fails without code changes (shared state, test order, timing,
  real network), and `MemoryRouter` per test is one way to avoid it.
- **Skills used:** /explain, /review
- **TODO:** decide whether to bring back `<StrictMode>`; `PAGE_URL.characters` hardcodes `page=1`, revisit
  when pagination is built.

## 2026-12-19 — StrictMode back; review of Header, RootLayout, PAGE_URL

- **Did:** the student restored `<StrictMode>` around `<BrowserRouter>` in `main.tsx` (already
  committed) and moved the repeated paths into `PAGE_URL` (`about`, `characters`, `charactersPage1`), used
  in `Header`, `NotFoundPage` and their tests. Review findings: `styles.main` has no `.main` rule in
  `RootLayout.module.css`; `PAGE_URL.characters` is not used yet; the `/characters/iu` link query in
  `Header.test.tsx` passes only because the logo says "Character" without "s"; `Header.test.tsx:19` is
  likely over the formatter's line width.
- **Options considered:** — (review step)
- **Decision & justification:** StrictMode — the student brought it back after the explanation; the
  lint error was the unused import. Flaky-test risks: the student named "real network" as the critical
  one for the character list test and will handle the rest while writing tests.
- **Concepts explained:** why a loose regex in `getByRole({ name })` can match the wrong element.
- **TODO:** testing strategy decision (unit vs E2E, how to mock the network) — next step.

## 2026-12-19 — Student's calls on review findings (CSS class, test queries, sizes)

- **Did:** the student wrapped `Header.test.tsx:19` for the formatter. Kept the regex queries in
  `Header.test.tsx`, kept `40px` / `14px` in `.link`.
- **Options considered:** for link queries: regex vs exact name; for sizes: token vs raw value.
- **Decision & justification:** different query styles — "different things are compared in different tests";
  raw sizes — "most sizes are one-off values, a designer won't make every spacing the same".
- **Concepts explained:** a spacing scale is a limited set of steps (the existing `--space-*`), not one value
  for everything.
- **TODO:** commit the staged work; next step — testing strategy decision (unit vs E2E, network mocking).

## 2026-12-19 — Raw sizes vs tokens; testing strategy introduced

- **Did:** the student committed the layout work (`4aba0ed`). Testing strategy concepts explained; options
  presented.
- **Options considered:** unit/RTL vs E2E split per feature (routing, pagination, detail, search, 404);
  network mocking level in unit tests: stub the global `fetch` (`vi.stubGlobal` / `vi.spyOn`), mock the
  app's own API module (`vi.mock`), or a request-interception library (extra dependency). Criteria: what
  each test proves, speed and stability, how close to real behavior, how much setup, coverage thresholds.
  Reading: `docs/README.md` → Vitest, React Testing Library, Playwright; `docs/TASK.md` → Features 8–9.
- **Decision & justification:** sizes — keeps raw values for one-off sizes: "a shared size token would
  change every other place that uses it; named tokens for every element would make the tokens file hard
  to read; this is my code, I'm trying what works for me". Testing strategy — Unresolved (not student's
  call) — options presented this turn, student's choice pending.
- **Concepts explained:** testing strategy; RTL (render in jsdom, query like a user by role/text); E2E
  (whole built app in a real browser, user journeys); Playwright (runner + browser automation, locators,
  auto-waiting); global `fetch` (the browser/Node function the app calls, which a test can replace).
- **Skills used:** /explain
- **TODO:** student picks the unit/E2E split and the network mocking level, with a one-line reason.

## 2026-12-19 — Naming the paths object; levels of network mocking

- **Did:** explanations only; no code changed.
- **Options considered:** network mocking levels: own API module (`vi.mock`), global
  `fetch` (`vi.stubGlobal`), request-interception library (e.g. MSW); criteria: how much of the real
  code runs, setup cost, coupling to URLs/response shape, extra dependency.
- **Decision & justification:** Unresolved (not student's call) — naming and mocking level still open;
  the student concluded that every feature can be tested at several levels depending on what is
  checked, and that only user journeys need the real browser with the whole app.
- **Concepts explained:** the request chain (component → API function → `fetch` → network → server) and
  that the mocking level decides where the chain is cut; MSW as an example of interception; unit vs
  integration (RTL with several components + router) vs E2E; `vi.mock` (replace a module's exports for a
  test file, hoisted) and `vi.stubGlobal` (replace a global, undo with `vi.unstubAllGlobals`).
- **Skills used:** /explain
- **TODO:** student picks the mocking level and the unit/E2E split.

## 2026-12-19 — Testing strategy: too early to choose; mocking basics

- **Did:** explanations only; no code changed.
- **Options considered:** decide the mocking level and the unit/E2E split now, or defer until the first
  data-loading code (API function + list page) exists.
- **Decision & justification:** Unresolved (not student's call) — the student has not written network
  tests or pagination yet, so the criteria could not be applied; the coach offered to defer, student's
  answer pending.
- **Concepts explained:** the three features are separate (pagination, detail view, search), not
  "search details"; an ES module is a file with `export`, imported by any other file; a `vi.mock` factory
  is a function that returns the fake module's exports; `vi.fn()` returns `undefined` by default but is
  configurable (`mockResolvedValue`) and records its calls; MSW (handlers per URL, network-level
  interception in Node via `setupServer`).
- **Skills used:** /explain
- **TODO:** student decides whether to defer the testing strategy; next — the first data-loading step.

## 2026-12-20 — Testing strategy deferred; routes extracted; pre-push review

- **Did:** the student committed `8deffda`: routes moved into `AppRoutes` (pathless `RootLayout` route,
  index route redirecting to `/characters?page=1` with `<Navigate replace>`, `CharactersPage` stub with an
  `<Outlet />`, `*` → 404), `App` now renders `<BrowserRouter basename={BASE_URL}>`, the paths object is
  now in `src/routes/path.ts`, `LocationDisplay` test helper, `AppRoutes` tests, the starter `App.test.tsx`
  removed and the example E2E spec updated. Review findings: `'keeps the header on every page'` checks one
  path only; `CHANGELOG.md`, `CharactersPage.tsx` and `CharactersPage.module.css` are not committed, so they
  will not be pushed.
- **Options considered:** testing strategy — decide now or defer.
- **Decision & justification:** Testing strategy (mocking level, unit/E2E split): Deferred by student —
  "until the next session".
- **Concepts explained:** —
- **Skills used:** /review
- **TODO:** commit or keep local the uncommitted files before pushing.

## 2026-12-20 — End of session: open decision points

- **Did:** session wrap-up.
- **Options considered:** —
- **Decision & justification:** decision points status —
  - Router choice: React Router (logged 2026-12-18).
  - React Router mode: declarative (logged 2026-12-18).
  - URL schema: item in the path, page and search in the query (logged 2026-12-18).
  - Testing strategy: Deferred by student — revisit next session.
  - E2E scope & structure (Playwright): Unresolved (not student's call) — not reached.
- **TODO (next session):** testing strategy; data loading for the character list; pagination.

## 2026-12-20 — Testing strategy: reading did not help; criteria turned into questions about the app

- **Did:** explanations only; no code changed. The student read the Vitest, RTL and Playwright intro
  pages and the Vitest mocking guide, and found them unhelpful for choosing a strategy.
- **Options considered:** unit/RTL vs E2E split per feature; network mocking level (own API module, global
  `fetch`, request-interception library). Criteria restated as questions about this app: which real code
  must run in the test (e.g. the function that builds the URL from `page` and `search`); can the check be
  made on one page in jsdom, or does it need several pages and a real browser.
- **Decision & justification:** Unresolved (not student's call) — criteria restated this turn, student's
  answer pending.
- **Concepts explained:** intro pages describe tools, not strategy; a strategy comes from questions about
  one's own features.
- **TODO:** student answers the two questions (what the list test must prove; which journeys need a
  browser).

## 2026-12-20 — 404 E2E spec, API types and API layer

- **Did:** the student committed `276afba` — `e2e/not-found.spec.ts`: one user-journey test (direct load of
  an unknown URL → 404 inside the layout with the wrong path shown → "Back to characters" →
  `/characters?page=1` with the list heading); `pnpm e2e` green. Committed `4f24fc7` — character and API
  response types (`rick-and-morty-contract.ts`, `RequestStatus`). Staged the API layer: `getJson` (fetch +
  `ApiError` on a non-OK status), `buildCharactersUrl`, `getCharacters` (404 → empty page),
  `getCharacter`, error helpers. Review findings: `as T` trusts the response shape without a check; a 404
  for an out-of-range page and for "no match" both become the same empty page; `getCharacter` takes a
  number while the route param is a string (an invalid id may reach the API); user-facing text in the API
  layer; `buildCharactersUrl` is a pure function testable without any mocking.
- **Options considered:** — (review step)
- **Decision & justification:** Unresolved (not student's call) — review step, no decision required.
- **Concepts explained:** a direct `page.goto` reaches the server first, so the 404 journey also proves the
  server returns the app for unknown paths; jsdom as the DOM in unit tests; an example of a testing
  strategy on a non-task app.
- **Skills used:** /review
- **TODO:** student picks which API finding to tackle first.

## 2026-12-21 — Testing strategy; API client tests

- **Did:** the student committed the API client (`fee8a7e`) and wrote its unit tests (not committed yet):
  `buildCharactersUrl` without mocks; `getJson`, `getCharacters`, `getCharacter` with `fetch` replaced via
  `vi.spyOn(globalThis, 'fetch')` (`src/test/mock-fetch.ts`, JSON fixtures in `src/test/fixtures.ts`);
  `vi.restoreAllMocks()` after each test in `vitest.setup.ts`. `pnpm test`: 36 passed. Answers to the API
  review: an invalid id (`abc`, `0`, `2.5`) is rejected on the detail page before any request; an
  out-of-range page shows "not found" too; `as T` accepted for this task; user-facing error texts belong to
  the UI.
- **Options considered:** unit (no mocks) / RTL (mocked dependency) / E2E per part of the app; network
  mocking level: own API module (`vi.mock`), global `fetch`, request-interception library. Criteria: the
  cheapest level that proves what is needed; how much real code runs. Example given on a non-task app (a
  bank transfer form).
- **Decision & justification:** testing strategy — pure functions such as `buildCharactersUrl`: unit, no
  mocks — "input in, string out, quick to check edge cases"; search component: RTL with the submit
  function replaced by `vi.fn` — "check how the field reacts to the user; only that it called the submit
  with the right data"; "enter → submit → result → Back → previous state from browser history": E2E, 1–2
  tests — "a path across several screens with real navigation". API client tests mock the global `fetch`.
- **Concepts explained:** why APIs change (versioning, field renames, a proxy returning an HTML error page);
  a regression test guards code against future edits, not only today's mistakes; `AbortSignal` also stops
  an older response from overwriting a newer one when page or search changes quickly.
- **Skills used:** /review
- **TODO:** commit the tests.

## 2026-12-21 — End of session: mocking level by test target; open decision points

- **Did:** the student committed the API client tests (`0717475`).
- **Options considered:** network mocking level: own API module (`vi.mock`), global `fetch`,
  request-interception library.
- **Decision & justification:** mock by what is under test — API module tests replace the global `fetch`:
  "I test the API module itself, I need to check how it works"; Characters page tests will replace the API
  module: "check that the (mocked) data is displayed correctly on the page". Decision points status —
  router, mode, URL schema and testing strategy are logged; E2E scope & structure (which journeys, page
  object vs inline selectors): Unresolved (not student's call) — not reached.
- **Concepts explained:** —
- **TODO (next session):** the character list page: data loading, loading/error states, pagination.
