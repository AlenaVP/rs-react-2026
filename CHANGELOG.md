# Decision log — Mini-shop (Task 3)

## 2026-12-24 — Work plan

- **Did:** Drafted a work plan, which the student approved: setup → decisions before code → small implementation steps → unit and E2E tests → deploy and PR into `state-management`.
- **Options considered:** For each decision point, gave the options, the criteria and the reading in `docs/`: state library, store shape, Context vs store, cart persistence, router, product source, unit-test strategy, E2E scope.
- **Decision & justification:** Student approved the plan. The individual decisions are still ahead.
- **Concepts explained:** Workflow: decision and justification first, code after. Decisions 2 and 4 depend on the library choice.
- **TODO:** Decision 1 — Redux Toolkit or Zustand.

## 2026-12-24 — Background: app scope, state, state libraries

- **Did:** Explained what the Mini-shop has to do, what "state" means in it, what Redux Toolkit and Zustand are and how they differ mechanically, and that TanStack Query works with any router.
- **Options considered:** Redux Toolkit vs Zustand. Pointed to the criteria in `docs/state-management.md` → _Questions to weigh_ and the _Theory_ links for both paths.
- **Decision & justification:** Unresolved (not student's call) — this step was background; the choice is the next step.
- **Concepts explained:** Global vs local state, store, selectors and selective subscriptions, immutable updates (Immer in RTK, `set` in Zustand), persistence middleware.
- **Skills used:** /explain
- **TODO:** Student picks a library with a one-line justification.

## 2026-12-24 — Decision 1: state library

- **Did:** Chose the state library. Student explained a selector in their own words: "it takes from the store only the part the component needs".
- **Options considered:** Redux Toolkit vs Zustand. Criteria: structure vs boilerplate, selective subscriptions, immutability model, persistence middleware, resetting the store between tests, pairing with Task 4 (RTK Query / TanStack Query). Reading: `docs/state-management.md` → _Theory_, _Questions to weigh_.
- **Decision & justification:** Zustand — "it looks simpler: less boilerplate, built-in `persist` for `localStorage`, and the docs describe a reset pattern for tests".
- **Concepts explained:** Why an interactive UI needs state at all; local state + prop drilling vs Context vs a store.
- **TODO:** Install `zustand`. Decision 2 — store shape.

## 2026-12-25 — Decision 2: store shape (draft, reviewed)

- **Did:** Student drafted the cart store: `cart.products: { id, title, price, image, quantity }[]` and the actions `addProduct`, `decreaseProductQuantity`, `removeProduct`, `clearCart`. Totals and item count are derived, not stored. Reviewed the draft.
- **Options considered:** Server data vs client state; a cart item as `id + quantity` vs a copy of the product; stored vs derived totals; which selectors components need. Reading: Zustand _Updating state_ and _TypeScript Guide_ (from `docs/state-management.md`).
- **Decision & justification:** Partly made — "totals and count are computed from the cart". Still open: the item shape (the student wants prices to follow the server, but the draft stores a copy of the price) and where the product list lives.
- **Concepts explained:** Feature 4 cart summary; why a Zustand selector that returns a new object re-renders on every store change (fixed with `useShallow`).
- **Skills used:** /review
- **TODO:** Settle the item shape and where the products live, then log the final shape.

## 2026-12-25 — Decision 2: store shape (final)

- **Did:** Settled the cart store: `cartItems: { id, title, price, image, quantity }[]` with the actions `addItem`, `removeItem`, `changeQuantity`. Totals and item count are derived. The product list is not kept in the store: it lives in route data. The cart summary is a floating widget at the bottom of the screen, not tied to the header.
- **Options considered:** A copy of the product vs `id + quantity`; products in a component, in the store, or in route data.
- **Decision & justification:** A copy of the product — "a real shop would need prices to follow the server, but in this task the API prices never change". Products in route data (reason not given yet).
- **Concepts explained:** Price snapshot vs looking items up by id; route data needs a router with loaders; the floating summary has to sit in a layout outside the routes to survive navigation.
- **Skills used:** /review
- **TODO:** Decision 5 (router) comes first, because route data depends on it. Then Decision 3 — Context vs store.

## 2026-12-25 — Decision 5: router; why products are not in the store

- **Did:** Logged the router choice for the routing the student had already set up in earlier commits: `createBrowserRouter` in `App.tsx`, `routes.tsx` (products, cart, 404), and `RootLayout` with the header. Code-reviewed the uncommitted layout and routes.
- **Options considered:** React Router / TanStack Router / no router. Criteria: what "persists across navigation" needs, loaders for route data, setup cost vs prior experience, fit with the rest of the stack. Reading: `docs/router.md`.
- **Decision & justification:** React Router — "I already know it from the Routing task, and it has loaders (data mode)". Products live in route data: "products are server data: the original is on the server, only the catalog needs them, and they can be fetched again, so a loader loads them. The cart exists only on the client and is read and changed in different places, so it lives in the store. A cart item keeps its own copy of title, price and image, so it doesn't depend on the product list."
- **Concepts explained:** What changes once a loader exists: `useNavigation().state` becomes `'loading'`, a thrown loader error needs an `ErrorBoundary`, and a `BrowserRouter` deploy needs an SPA fallback plus Vite `base`.
- **Skills used:** /code-review
- **TODO:** Fix the review findings in `RootLayout` and `routes.tsx` when the products loader is added. Handle the SPA fallback at deploy time. Decision 3 — Context vs store.

## 2026-12-25 — Decision 3: Context vs store (Feature 6 rationale)

- **Did:** Decided where the theme and the cart live. Student scheduled code-review findings 1–2 for the loader step and the SPA fallback for after the first push.
- **Options considered:** Context or store for the theme and for the cart. Criteria: how often the value changes, how many components read it, Context has no selective subscription. Reading: `docs/context-api.md` → _Understanding Context API_.
- **Decision & justification:** Theme in Context, cart in the store — "The theme changes rarely, and only the Header with the toggle reads it through Context: the other components get their colours from CSS variables. So Context is enough for it. Cart actions happen often, and several components read the cart, each needing its own part. With Context, every consumer would re-render on each change. With a store, a component subscribes through a selector and re-renders only when its selected value changes."
- **Concepts explained:** —
- **TODO:** Decision 4 (cart persistence) and Decision 6 (product source).

## 2026-12-26 — Decision 4: cart persistence; Decision 6: product source

- **Did:** Chose how the cart is saved and where the products come from.
- **Options considered:** Persistence: Zustand `persist` middleware / a `store.subscribe` sync / a custom hook syncing to `localStorage`. Criteria: where the sync logic lives, rehydration on load, resetting saved state between tests. Reading: Zustand _persist_ docs. Product source: FakeStore API / a local `products.json`. Criteria: API down or rate-limited, showing loading and error states, mocking in unit and E2E tests.
- **Decision & justification:** `persist` middleware — "the logic stays inside the store, less code; it was one of my reasons for choosing Zustand". FakeStore API — "if the API is down or rate-limited, an error message is shown, which is more natural behaviour for a real app".
- **Concepts explained:** Rehydration.
- **TODO:** —

## 2026-12-26 — Code review of the branch

- **Did:** Reviewed the whole branch against `state-management`. Unit tests pass (20/20), statement coverage is 87.5%, `pnpm lint` and `pnpm format` are clean. Nothing breaks today. Confirmed findings: no `ErrorBoundary` on the routes and `RootLayout` unmounting the page while loading (both already planned for the loader step); the dark theme does not override `--color-success` and `--color-image-bg`, so success text has low contrast on the dark surface; a relative Vite `base` (`'./'`) would break `basename` in `App.tsx`, so the deploy needs an absolute `base`.
- **Options considered:** —
- **Decision & justification:** —
- **Skills used:** /code-review
- **TODO:** Dark values for `--color-success` and `--color-image-bg`. An absolute `base` at deploy time.

## 2026-12-26 — End of session: decision status

- **Did:** Reconciled the decision points against the log.
- **Options considered:** —
- **Decision & justification:** Made: state library (Zustand), store shape, Context vs store, cart persistence (`persist`), router (React Router), product source (FakeStore API). Unit-test strategy and E2E scope: Unresolved (not student's call) — not reached this session, even though the student already has layout/routing unit tests and `e2e/navigation.spec.ts`.
- **Concepts explained:** —
- **TODO:** Next session: install `zustand`, write the cart store, add the products loader with its review fixes, then decide the unit-test strategy and E2E scope.

## 2026-12-26 — Code review: API layer (staged)

- **Did:** Reviewed the staged API layer: `getJson` with an abort signal, `ApiError` + `toUserMessage`, `getProducts` for FakeStore, the `Product` type, test fixtures, `fetch` mock helpers, and `vi.restoreAllMocks()` after each test. No bugs found. Unit tests pass (29/29); lint, format and type check are clean.
- **Options considered:** —
- **Decision & justification:** —
- **Skills used:** /code-review
- **TODO:** Products loader with its planned review fixes (`ErrorBoundary`, layout during loading).

## 2026-12-26 — Code review: `formatPrice`; `zustand` installed

- **Did:** Reviewed the staged `formatPrice` (a shared `Intl.NumberFormat` for USD) and its table test, and the unstaged `zustand@5.1.1` install. No bugs found. Unit tests pass (34/34); lint, format and type check are clean. Student explained why mocks are restored after each test: "the next test would get the fetch mock from the previous test".
- **Options considered:** —
- **Decision & justification:** —
- **Concepts explained:** Without `restoreAllMocks`, `vi.spyOn` on an already-spied `fetch` returns the same spy, so call history and unused `mockResolvedValueOnce` responses carry over into the next test.
- **Skills used:** /code-review
- **TODO:** Cart store (shape already decided: `cartItems` + `addItem`, `removeItem`, `changeQuantity`, with `persist`).

## 2026-12-27 — Cart store with `persist` (code review)

- **Did:** Student wrote the cart store: `items` with `addItem` (adding a product already in the cart raises its quantity by 1), `removeItem`, `changeQuantity` (never below 1), and the selectors `selectCount` and `selectTotal` (summed in cents). `persist` saves only `items` under `mini-shop:cart-storage`. A custom `merge` keeps only valid items (`isCartItem`), so broken saved data gives an empty cart. Tests cover the actions, the selectors, saving, restoring and broken saved data. The store is reset between tests with `getInitialState()`. Reviewed staged, unstaged and untracked files: no bugs found. Unit tests pass (45/45); lint, format and type check are clean.
- **Options considered:** Unit-test strategy: testing the store directly (actions and selectors through `getState()`) vs through components. Reading: `docs/README.md` → Vitest / RTL links.
- **Decision & justification:** Store tested directly, the view through components — "testing the store, we test only what is in it — the logic. UI components are responsible for the view, so we test it by testing the UI components."
- **Concepts explained:** —
- **Skills used:** /code-review
- **TODO:** —

**2026-12-27 — Note:** the cart state field is named `items` in the code. Decision 2 (final) calls it `cartItems`. The shape is the same; only the name changed.

## 2026-12-27 — Products loader, product card, loading and error states (code review)

- **Did:** Student added `productsLoader` (passes `request.signal` to `getProducts`), the product grid on `ProductsPage`, and `ProductCard` (title, price, "Add to cart", an "In cart" badge read through a boolean selector). The products route got `ErrorBoundary: ProductsError` with "Try again" (`useRevalidator`) and a `hydrateFallbackElement` loader. `RootLayout` now shows its loader only when navigating to another address and keeps the page when the same address reloads. This closes the earlier review findings on the missing `ErrorBoundary` and on the layout unmounting the page while loading. Reviewed staged, unstaged and untracked files: no bugs found. One accessibility finding: the button's `aria-label` "Add Backpack to cart" does not contain its visible text "Add to cart" (WCAG 2.5.3, Label in Name). Unit tests pass (50/50); lint, format and type check are clean.
- **Options considered:** —
- **Decision & justification:** —
- **Concepts explained:** —
- **Skills used:** /code-review
- **TODO:** Make the button's accessible name contain "Add to cart".

## 2026-12-28 — E2E: products API stub (code review)

- **Did:** Student added `e2e/mock-api.ts`: `mockProductsApi` answers the FakeStore products request with `page.route` and the unit-test fixtures. It runs in `beforeEach` in `navigation.spec.ts`, and the root-URL test now also checks that a product card appears. Reviewed: no bugs found. E2E pass (3/3) against the production build; lint and format are clean.
- **Options considered:** E2E network: stub with `page.route` vs the real API. Criteria: CI reliability, what the spec proves. E2E scope: which journeys to cover, keeping `localStorage` clean per test, page-object helper vs inline selectors. Reading: `docs/README.md` → Playwright links.
- **Decision & justification:** Stub with `page.route` — "I test how the navigation works, not how the real FakeStore works". Journeys: add a product ("In cart" on the card, "1 item" and the total in the summary); change the quantity (2 after "+", the total grows); the cart survives Products → Cart → Products; the cart survives `page.reload()`; the theme toggle changes `data-theme` and survives navigation.
- **Concepts explained:** —
- **Skills used:** /code-review
- **TODO:** Spec structure (page-object helper vs inline selectors) is still open.

## 2026-12-28 — Cart summary (code review)

- **Did:** Student added `CartSummary`: item count ("1 item" / "N items", announced through `aria-live`), the total, and a "View cart" link that is hidden on the cart page. It reads `selectCount` and `selectTotal` separately and sits in `RootLayout` after `main`, so it stays across navigation. It sticks to the bottom of the screen, and its empty part lets clicks through. The product card button's `aria-label` was removed, so its accessible name is now its visible text "Add to cart"; this closes the WCAG 2.5.3 finding. Reviewed staged and unstaged files: no bugs found. Unit tests pass (52/52), E2E pass (3/3); lint, format and type check are clean.
- **Options considered:** —
- **Decision & justification:** —
- **Concepts explained:** —
- **Skills used:** /code-review
- **TODO:** —

  ## 2026-12-28 — E2E spec structure; cart page rows (code review)
  - **Did:** Student added `CartItemRow` (title, price "each", "−" / "+" with the quantity in an `<output>`, the row total, "Remove"; "−" is disabled at quantity 1) and the cart page list, which shows the empty-cart message when there are no items. Tests cover the disabled "−", the row prices, and on the page: "+" raises the quantity and the total, "Remove" empties the cart. Reviewed staged, unstaged and untracked files: no bugs found. Unit tests pass (55/55), E2E pass (3/3); lint, format and type check are clean.
  - **Options considered:** E2E spec structure: page-object helper vs inline locators. Criteria: how many tests reuse the same elements, readability without opening another file, how many places change when the markup changes. Reading: `docs/README.md` → Playwright.
  - **Decision & justification:** Inline locators plus a helper function — "a page object pays off when there are dozens of tests; in this task, locators and a helper function are enough".

- **Concepts explained:** —
- **Skills used:** /code-review
- **TODO:** —

## 2026-12-28 — Theme in Context (code review)

- **Did:** Student added the theme: `theme-context.ts` (the `Theme` type, the context, and `useTheme`, which throws outside the provider) and `ThemeProvider` (reads the saved theme from `localStorage`, and in `useEffect` sets `data-theme` on `<html>` and saves it). The header got a theme button whose label names the next theme. `App` and the test render helpers are wrapped in `ThemeProvider`. Nothing was staged, so the working tree was reviewed. Findings: `Header.test.tsx` has a stray `,` inside the JSX, which renders a comma into the DOM; `ThemeProvider.test.tsx` fails `oxfmt --check`; because `data-theme` is set in `useEffect`, a reload with the dark theme can show one light frame first. Unit tests pass (56/56), E2E pass (3/3); lint and type check are clean.
- **Options considered:** —
- **Decision & justification:** —
- **Concepts explained:** Passive effects (`useEffect`) can run after the browser paints; `useLayoutEffect` runs before paint.
- **Skills used:** /code-review
- **TODO:** Remove the stray comma, run `pnpm format`, decide whether to handle the theme flash on reload.

## 2026-12-28 — Theme: review fixes

- **Did:** Student removed the stray comma in `Header.test.tsx` and formatted `ThemeProvider.test.tsx`. The whole theme change is staged; re-reviewed it: no bugs found. Unit tests pass (56/56), E2E pass (3/3); lint, format and type check are clean.
- **Options considered:** —
- **Decision & justification:** Theme flash on reload: kept `useEffect` — "`TASK.md` allows changing the theme in the DOM in a `useEffect`, and other direct DOM work costs 50 points. I know the dark theme flashes on reload."
- **Concepts explained:** —
- **Skills used:** /code-review
- **TODO:** —

## 2026-12-28 — E2E: cart, quantity, theme (code review)

- **Did:** Student added three specs, each stubbing the products API in `beforeEach`: `cart.spec.ts` (add a product from its card → the summary shows "1 item"), `quantity.spec.ts` (add → "View cart" → "+" → back to Products → the summary shows "2 items" and $219.90, which also covers the cart surviving navigation), `theme.spec.ts` (the toggle sets `data-theme="dark"`, and it stays after moving to the cart page). Buttons on a card are found inside its `listitem`. Reviewed: no bugs found. E2E pass (6/6) against the production build; lint is clean. The three new specs fail `oxfmt --check`. From the student's journey list, the "In cart" badge and the reload journey are not covered yet.
- **Options considered:** —
- **Decision & justification:** —
- **Concepts explained:** —
- **Skills used:** /code-review
- **TODO:** Run `pnpm format`. Add the "In cart" check and the reload journey.

## 2026-12-28 — E2E review (/e2e-review)

- **Did:** Reviewed the committed E2E suite with the `/e2e-review` checklist. Since the last review the student added the "In cart" check and a `page.reload()` step, and formatted the specs. All Feature 9 journeys are covered (add to cart, change quantity, cart across navigation and reload, theme toggle). Locators are role-based, assertions are web-first, there are no fixed timeouts, every spec stubs the products API, and each test gets a fresh browser context. E2E pass (6/6) against the production build; lint and format are clean. Findings, both minor: product images in the fixtures point to `fakestoreapi.com/img/…`, which `page.route` does not stub, so E2E still makes real network requests; `theme.spec.ts` checks the `data-theme` attribute, which the user does not see, rather than something visible.
- **Options considered:** —
- **Decision & justification:** —
- **Concepts explained:** —
- **Skills used:** /e2e-review
- **TODO:** Student decides which finding to fix first.

## 2026-12-28 — E2E review fixes

- **Did:** Student stubbed the product image requests (`https://fakestoreapi.com/img/**`) with a local file in `mockProductsApi`, so E2E makes no real network requests. Reviewed: no bugs found. E2E pass (6/6); lint, format and type check are clean.
- **Options considered:** Theme spec: check the `data-theme` attribute vs something the user sees.
- **Decision & justification:** Kept the `data-theme` check — "after the click the user sees the colours change, and checking the SVG icon of the toggle button would be very strange".
- **Concepts explained:** —
- **Skills used:** /e2e-review
- **TODO:** —

## 2026-12-28 — State review (/state-review)

- **Did:** Reviewed the cart store, the theme Context and their consumers with the `/state-review` checklist. No findings. Products stay in route data, the cart in the store, the theme in Context. Count and total are derived by selectors. Updates are immutable, and quantity cannot drop below 1. Every component selects only what it renders (an action, a boolean, a number, or the `items` array), and no selector builds a new object. `persist` rehydrates synchronously from `localStorage`, so the cart does not flash empty, and broken saved data gives an empty cart. The store is tested without rendering and reset between tests. The theme attribute is set in `useEffect`.
- **Options considered:** —
- **Decision & justification:** —
- **Concepts explained:** The Context value object is recreated only when `ThemeProvider` re-renders, which happens only when the theme changes, so memoizing it would not save any renders.
- **Skills used:** /state-review
- **TODO:** —

## 2026-12-28 — Code review of the branch (/code-review)

- **Did:** The student ran `/code-review` on the branch. It found five issues. Two of them, the `localStorage` crash and the rehydration gaps, were also on the `/state-review` checklist, which missed them. Results: the theme no longer crashes the app when the browser blocks `localStorage` (reading falls back to `'light'`, a failed write is ignored and the theme just isn't saved), and the restored cart keeps only whole quantities and one row per product id. Unit tests pass (56/56); lint, format and type check are clean.
- **Options considered:** —
- **Decision & justification:** Theme flash on reload: kept, as logged before (`useEffect` is required by `TASK.md`). Two minor findings left as is — "they are not significant": `toUserMessage` calls a bad response body a connection problem, and the "View cart" link shows on `/cart/` with a trailing slash.
- **Concepts explained:** An error thrown inside a `catch` block is not caught by that block; when storage is blocked, every access to `localStorage` throws.
- **Skills used:** /code-review
- **TODO:** —

## 2026-12-28 — End of the task: decision status

- **Did:** Reconciled the decision points against the log. All required features are in place: product list from the FakeStore API with loading and error states, a cart with add / remove / change quantity and a floating summary, the cart kept across navigation and reload, a light/dark theme, and the written rationale for theme in Context and the cart in the store. Unit tests pass (56/56) with 95.96% statement coverage; E2E pass (6/6) against the production build; lint, format and type check are clean. Earlier open items: the dark theme now uses `--color-success` only as a badge background behind a white icon, so the low-contrast success text is gone; `--color-image-bg` stays light on purpose, behind the product photos. Deep links on GitHub Pages work through a `404.html` fallback that the student added to `.github/workflows/pages.yml` on `main` (it loads the module's `index.html` for any of its addresses); the student checked the deployed app in the browser.
- **Options considered:** —
- **Decision & justification:** All decision points were made by the student with a justification: state library (Zustand), store shape, Context vs store, cart persistence (`persist`), router (React Router), product source (FakeStore API), unit-test strategy (store tested directly, the view through components), E2E network (stub with `page.route`), E2E journeys, E2E spec structure (inline locators plus a helper).
- **Concepts explained:** —
- **TODO:** —
