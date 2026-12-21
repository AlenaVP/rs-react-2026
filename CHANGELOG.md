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

## 2026-12-21 — parsePositiveInt; useCharacters hook (review)

- **Did:** the student committed `parsePositiveInt` with unit tests (`43cd126`) and staged the
  `useCharacters` hook and the `AsyncState<T>` type. The hook aborts the previous request on a new page or
  search and stores page and search next to the result, so an old result shows as loading, not as data.
- **Options considered:** for values such as `?page=007`, `1e2`, `0x10` (which `Number()` accepts):
  accept them, or treat them as invalid. Criteria: one link per page for sharing; extra code and tests.
  Reading: `docs/router.md` → Basic Routing.
- **Decision & justification:** accept and normalize — the Characters page will redirect with `replace`
  (`?page=007` → `?page=7`) — `replace` "so that Back does not return to `?page=007`".
- **Concepts explained:** `Number()` also parses exponent, hex, a leading `+`, whitespace and huge values
  (with lost precision).
- **Skills used:** /review
- **TODO:** —

## 2026-12-21 — useCharacters tests (review)

- **Did:** the student staged `use-characters.test.ts` (5 tests, green) and removed the unused
  `RequestStatus` type. The coach withdrew an earlier wrong finding ("a 404 reaches the UI as a server
  error"): `getCharacters` already turns a 404 into `EMPTY_PAGE` before the hook sees it. Review findings:
  the hook tests mock the global `fetch`, so they re-check `getCharacters` (the 404 test duplicates the API
  test); the abort test does not cover a late answer for the old page; both responses in it use the same
  fixture.
- **Options considered:** — (review step)
- **Decision & justification:** Unresolved (not student's call) — review step; the mocking level for hook
  tests is asked, answer pending.
- **Concepts explained:** —
- **Skills used:** /review
- **TODO:** student decides the mocking level for the hook tests and which finding to tackle first.

## 2026-12-21 — useCharacters: API module mocked; late answers ignored

- **Did:** the student committed `2a162f5` (hook) and `4b25e82`: hook tests now replace the API module
  (`vi.mock`), a `deferred()` test helper controls when an answer arrives, a race test (page 1 answers
  after page 2 is shown) and a page 2 fixture; the hook now ignores an answer or error that arrives after
  its request was aborted. 5 tests green, lint clean. Review findings: `isAbortError` is now redundant next
  to `signal.aborted`; the late-error path and a search change are not tested; "page or id" in a hook
  comment; the commit message is cut off ("reques"). The coach's earlier wording "mock by what is under
  test" was imprecise: what is meant is choosing the mock level by the test target.
- **Options considered:** mocking level for hook tests: own API module or global `fetch`.
- **Decision & justification:** the hook is tested with the API module mocked — "mock the dependencies,
  which ideally are tested on their own level"; the hook "puts the fetch result into state, following
  page and search", so the tests check loading, success with data and error with a message.
- **Concepts explained:** a deferred promise lets a test decide the order in which answers arrive.
- **Skills used:** /review
- **TODO:** student picks which finding to tackle.

## 2026-12-21 — useCharacters review closed; moving on to the Characters page

- **Did:** the student committed `d454f3c` (commit message fixed) and `b3347eb`: `isAbortError` removed as
  dead code, tests for a late error and for a search change, hook comments corrected. `pnpm test`: 51
  passed, lint clean. The student pointed out that the review rounds took two days without progress on the
  Characters page; the coach agreed that suggestion-level findings and extra questions were too many and
  that one earlier finding was wrong. From now on reviews report bugs only, unless the student asks for
  more.
- **Options considered:** — (review step)
- **Decision & justification:** `isAbortError` removed — "AbortError appears only after our
  `controller.abort()`, so `signal.aborted` is already true".
- **Concepts explained:** — (the student explained that `abort()` sets `signal.aborted` and dispatches the
  `abort` event synchronously).
- **Skills used:** /review
- **TODO:** the Characters page — no new decision blocks it (router, mode, URL schema and testing strategy
  are logged).

## 2026-12-21 — Loader and Message components (review)

- **Did:** the student staged `Loader` (`<output>` = status role, spinner hidden from screen readers) and
  `Message` (neutral / error tone, error announced as `alert`, optional text and action) with RTL tests.
  4 tests green, lint and types clean, all CSS variables defined. No bugs found.
- **Options considered:** — (review step)
- **Decision & justification:** Unresolved (not student's call) — review step, no decision required.
- **Concepts explained:** —
- **TODO:** commit; use the components on the Characters page.

## 2026-12-21 — CharacterCard and CharacterList components (review)

- **Did:** the student committed `b6b3c24` (Loader, Message) and staged `CharacterCard` (a link with
  image, name, status dot and species; `aria-current` on the selected card) and `CharacterList` (a grid of
  cards; the link for each card comes from `getLink`, the selection from `selectedId`) with RTL tests.
  11 component tests green, lint and types clean, all CSS variables defined. No bugs found.
- **Options considered:** — (review step)
- **Decision & justification:** Unresolved (not student's call) — review step, no decision required.
- **Concepts explained:** —
- **TODO:** commit; wire the list into the Characters page.

## 2026-12-21 — Characters page: list, URL normalization, empty and error states (review)

- **Did:** the student committed `980f98f` (CharacterCard, CharacterList) and staged the Characters page:
  page and search read from the URL, a non-canonical `page` replaced with `<Navigate replace>` (`abc`,
  `0`, missing → 1, `007` → 7), loader / list / "no match" / "page doesn't exist" / error states, card
  links keep page and search, count and "page X of Y" line; page tests through `AppRoutes` in a
  `MemoryRouter`; `mockFetchAlways` helper; `LocationDisplay` changed from `<output>` to `<div>`. 68 tests
  green, lint and types clean. Bug found: with a search, an out-of-range page (`?page=99&search=rick`,
  API answers 404) shows "No characters match “rick”" and offers to clear the search, although Rick
  exists.
- **Options considered:** — (review step)
- **Decision & justification:** Unresolved (not student's call) — review step. The page tests mock the
  global `fetch`, while the logged plan (2026-12-21) was to mock the API module; asked whether the plan
  changed.
- **Concepts explained:** —
- **TODO:** fix the out-of-range-with-search message.

## 2026-12-21 — Characters page: empty result told apart by page number

- **Did:** the student committed `cb3e9a0` (the Characters page) and staged the fix for the earlier bug:
  an empty page 1 means "nothing matches" (with "Clear search" when there is a search), an empty later
  page means "page doesn't exist", and "Go to page 1" keeps the search. Two new page tests. 70 tests
  green, lint and types clean. No bugs found.
- **Options considered:** mocking level for page tests: own API module or global `fetch`.
- **Decision & justification:** page tests mock the global `fetch`, a deliberate change from the earlier
  plan — "hook tests mock the API module (module level); page tests are integration tests through
  `AppRoutes`, so the network is mocked at the boundary, in `fetch`".
- **Concepts explained:** —
- **TODO:** commit.

## 2026-12-21 — Pagination component (review)

- **Did:** the student committed `78414a3` (empty-result fix) and wrote `Pagination` (Prev / Next
  buttons, "Page X / Y", Prev disabled on the first page, Next on the last, `onPageChange` with the new
  page number) with RTL tests; not staged yet, not wired into the page. 4 tests green, lint and types
  clean, all CSS variables defined. No bugs found.
- **Options considered:** — (review step)
- **Decision & justification:** Unresolved (not student's call) — review step, no decision required.
- **Concepts explained:** —
- **TODO:** stage and commit; connect pagination to the URL on the Characters page.

## 2026-12-21 — Pagination connected to the URL

- **Did:** the student staged `Pagination` and connected it to the Characters page: Prev / Next change
  only `page` in the query through `setSearchParams` (the search and an open detail stay; each page is a
  history entry); pagination shows only after the data loads; the heading block moved into
  `CharactersToolbar`; a page test for "Next keeps the search and requests page 2". 75 tests green, lint
  and types clean. No bugs found.
- **Options considered:** — (review step)
- **Decision & justification:** an open detail stays open when the page changes — the student's comment
  in the code: "only the query changes, so open details stay open; each page is a history entry".
- **Concepts explained:** —
- **TODO:** commit.

## 2026-12-21 — End of session: what is done, what is next

- **Did:** the student committed `24b6869` (pagination synced to the `page` param). This session the
  Characters list became working end to end: `parsePositiveInt`, the `useCharacters` hook (abort, late
  answers ignored), Loader, Message, CharacterCard, CharacterList, Pagination, the Characters page with URL
  normalization and empty / error states. 75 tests green, lint and types clean.
- **Options considered:** —
- **Decision & justification:** decision points status —
  - Router choice: React Router (logged 2026-12-18).
  - React Router mode: declarative (logged 2026-12-18).
  - URL schema: item in the path, page and search in the query (logged 2026-12-18).
  - Testing strategy and mocking levels: logged 2026-12-21 (API module tests → `fetch`; hook tests → API
    module; page tests through `AppRoutes` → `fetch`).
  - E2E scope & structure (Playwright): Unresolved (not student's call) — not reached.
- **Concepts explained:** —
- **TODO (next session):**
  - Feature 4, master-detail: the `:characterId` child route rendered in the `<Outlet />`, detail loading
    with a loader, a close control; no item selected on first load.
  - Feature 5, search: a search control; a new search resets `page` to 1 and updates the URL.
  - Feature 9, E2E: decide scope and spec structure; journeys for paginating, opening and closing a
    detail, searching (the 404 spec exists).
  - Feature 8: check coverage against the thresholds (`pnpm test` with coverage).

## 2026-12-21 — Search bar (review)

- **Did:** the student staged the search: `SearchBar` (a `<search>` form with a hidden label, submits the
  trimmed value, `initialValue` + `key={search}` so the field resets when the URL search changes) with RTL
  tests, and the `useCharactersParams` hook (reads `page` / `search` from the URL; `setPage`;
  `setSearch` sets `page=1` and removes an empty `search`); the Characters page uses both. Three page
  tests for search. 81 tests green, lint, format and types clean. Mismatch found: `setSearch` changes only
  the query, and the hook comment says the open detail stays, but the decision logged 2026-12-18 is
  "close the detail on a new search". Not visible yet, because the `:characterId` route does not exist.
- **Options considered:** — (review step)
- **Decision & justification:** Unresolved (not student's call) — review step, no decision required.
- **Concepts explained:** —
- **TODO:** make `setSearch` match the logged decision (or revisit the decision), then commit.

## 2026-12-21 — New search closes the detail (re-review)

- **Did:** the student changed `setSearch` to `useNavigate` with the pathname `PATH.characters` and a new
  query (`page=1`, plus `search` when not empty), so a new search leaves the detail path; the hook
  comment now matches the decision of 2026-12-18. 81 tests green, lint, format and types clean. No bugs
  found.
- **Options considered:** — (review step)
- **Decision & justification:** Unresolved (not student's call) — review step, no decision required.
- **Concepts explained:** —
- **TODO:** commit.

## 2026-12-21 — E2E specs for pagination and search (review)

- **Did:** the student committed `37ac920` (search in the URL) and `7aea64a` (a new search closes the
  detail), then staged E2E work: `e2e/mock-api.ts` (a fake API through `page.route`: 45 generated
  characters, paging by 20, name filter, 404 like the real API), `pagination.spec.ts` (Next, reload,
  Back), `search.spec.ts` (search from page 2 resets to page 1 and survives reload; no-match state and
  "Clear search"); the 404 spec now uses the mock too. `pnpm e2e`: 4 passed; lint, format and types clean
  (e2e files type-check too). No bugs found.
- **Options considered:** E2E scope & structure — journeys to cover; network: real API or mocked with
  `page.route`; locators inline or in a page-object helper. Reading: `docs/README.md` → Playwright.
- **Decision & justification:**
  - Network: mocked with `page.route` and a fake set of 45 characters (3 pages, the same 404s as the real
    API) — "tests don't depend on an external service; the downside is that the real API isn't checked,
    but its contract and 404s are covered by the API-layer unit tests."
  - Locators: role locators inline in the specs, no page objects — "one list screen and a few simple
    journeys; page objects pay off with many pages and repeated actions. `getByRole` checks what the
    user sees and accessibility too; only the repeated mock is shared, in `mock-api.ts`."
- **Concepts explained:** —
- **TODO:** commit; the detail journey once master-detail exists.

## 2026-12-21 — useCharacter hook (review)

- **Did:** the student committed `82a0915` (E2E specs for pagination and search) and wrote the
  `useCharacter` hook for the detail view, not staged yet: an invalid id (`null`) is `not-found` without a
  request; an API 404 becomes `not-found`, other errors a user message; a new id aborts the old request,
  and a late answer or error for an old id is ignored. Hook tests mock the API module, as logged for the
  testing strategy. 7 tests green, lint, format and types clean. No bugs found.
- **Options considered:** — (review step)
- **Decision & justification:** Unresolved (not student's call) — review step, no decision required.
- **Concepts explained:** —
- **TODO:** stage and commit; the `:characterId` child route and the detail component.

## 2026-12-21 — CharacterDetails component (review)

- **Did:** the student committed `afa2f96` (`useCharacter` hook) and staged `CharacterDetails`: image
  with the name as `alt`, `h2` name, status badge, and a `dl` of facts (species, type with a dash when
  empty, gender, origin, location, number of episodes) with RTL tests. 3 tests green, lint, format and
  types clean, all CSS variables defined. No bugs found.
- **Options considered:** — (review step)
- **Decision & justification:** Unresolved (not student's call) — review step, no decision required.
- **Concepts explained:** —
- **TODO:** commit; the `:characterId` child route that loads the character and shows the details.

## 2026-12-21 — Master-detail: the :characterId child route (review)

- **Did:** the student committed `591515c` (`CharacterDetails`) and staged `CharacterDetailsPage` as the
  `:characterId` child route of `/characters`, shown in the list's `Outlet` as an `aside` panel: loader
  while loading, "Character not found" for an unknown or invalid id (no request for an invalid one),
  an error message for other failures, and a close link that keeps page and search. Page tests through
  `AppRoutes`: open from a card (the card gets `aria-current`), loader, close, the detail stays open on
  Next, not found, invalid id, error. Matches the route tree and URL schema logged 2026-12-18. 98 unit
  tests and 4 E2E green, lint, format and types clean, all CSS variables defined. No bugs found.
- **Options considered:** — (review step)
- **Decision & justification:** Unresolved (not student's call) — review step, no decision required.
- **Concepts explained:** —
- **TODO:** commit; E2E journey for opening and closing a detail; coverage check.

## 2026-12-21 — E2E spec for the detail view (review)

- **Did:** the student committed `76e928c` (details in a nested route) and staged `e2e/details.spec.ts`:
  open a detail from a card and close it, a direct link and a reload, an unknown id. `pnpm e2e`: 7
  passed; lint and format clean. Bug found in the test: "closes them, keeping the page" starts on page 1,
  so it would also pass if closing dropped the query — `/characters` is normalized to `?page=1`. The unit
  test with `page=2&search=rick` does cover the behavior.
- **Options considered:** — (review step)
- **Decision & justification:** Unresolved (not student's call) — review step, no decision required.
- **Concepts explained:** —
- **TODO:** start the close test on a page other than 1 (or rename it); commit; coverage check.

## 2026-12-21 — Coverage check

- **Did:** the student committed `6c00220` (E2E details spec; the close test renamed to "opens details next
  to the list and closes them", so its name no longer claims more than it checks) and ran coverage:
  statements 99.41%, branches 100%, functions 98.3%, lines 99.41% — above the thresholds (80 / 50 / 50 /
  80), the coverage run passes. Uncovered: `App.tsx` (the `BrowserRouter` wrapper, exercised by E2E); type-only
  files show 0 because they have no runtime code. No bugs found.
- **Options considered:** — (review step)
- **Decision & justification:** Unresolved (not student's call) — review step, no decision required.
- **Concepts explained:** —
- **TODO:** —

## 2026-12-21 — Deploy and final summary

- **Did:** the student deployed the app to GitHub Pages: https://alenavp.github.io/rs-react-2026/routing/.
  Checked: the deployed bundle is the latest build (search, details panel, 404 page are in it); deep
  links (`/characters?page=2`, `/characters/1?page=1`, `/about`, an unknown path) are served the app
  through the Pages 404 fallback, so they open in the SPA. Final state of the branch: 98 unit tests, 7
  E2E specs (pagination, search, details, 404), coverage 99.41% statements, lint, format and types
  clean. All features of the task are done: router with a nested layout, URL-synced pagination,
  master-detail through `Outlet`, search in the URL, About, 404, unit and E2E tests, deploy.
- **Options considered:** —
- **Decision & justification:** decision points status —
  - Router choice: React Router (logged 2026-12-18).
  - React Router mode: declarative (logged 2026-12-18).
  - URL schema: item in the path, page and search in the query; a new search closes the detail (logged
    2026-12-18).
  - Testing strategy and mocking levels: logged 2026-12-21.
  - E2E scope & structure: mocked API through `page.route`, inline role locators, one spec per journey
    (logged 2026-12-21).
- **Concepts explained:** —
- **TODO:** commit `CHANGELOG.md`.
