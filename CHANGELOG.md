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
