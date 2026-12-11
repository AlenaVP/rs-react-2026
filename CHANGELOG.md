# Decision log — Weather Dashboard (Task 1)

## 2026-12-09 — Learning session: JSX fundamentals

- **Did:** No code yet. Studied JSX before starting the task; worked through a 4-question self-check quiz.
- **Options considered:** None; this was a concept session, not a decision point. Links offered for later (not read yet): react.dev "Writing Markup with JSX", "JavaScript in JSX with Curly Braces", "Conditional Rendering", "Rendering Lists", "Render and Commit", "Fragment", "Passing Props to a Component".
- **Decision & justification:** Unresolved (not student's call) — no decision point reached this session.
- **Concepts explained:** JSX compiles to a function call returning a description object (props = the "options object"); expressions vs statements and why only expressions fit in `{ }`; props destructuring with a TypeScript type; `0 &&` rendering `0` (JS returns the left operand; React renders numbers); a component returns one value, fragments add no DOM element; `key` and render vs commit (React reuses DOM nodes whose key persists, so index keys can attach input state to the wrong item); `style` takes an object with camelCase keys.
- **TODO:** Student wants to get acquainted with React basics before starting the task; a shorter learning plan is still to be agreed.
- **Skills used:** /explain, /quiz-me

## 2026-12-11 — Understanding the task (TASK.md walkthrough)

- **Did:** No code yet. Read through `docs/TASK.md` together and clarified what the app does.
- **Options considered:** `useState` vs `useReducer` for the saved-locations collection was introduced. Criteria given: how add / remove / refetch keep the list consistent; how each item's `idle → loading → success/error` status is expressed; how the update logic can be unit-tested on its own. Reading: `docs/hooks.md` (Basic / Advanced Hooks) and ru.react.dev "Извлечение логики состояния в редьюсер" (the section that compares `useState` and `useReducer`).
- **Decision & justification:** Deferred by student. They lean toward `useState` ("it looks simpler; if both work, pick the simpler one") and noticed that both hooks can live in one app. Revisit when building the saved-locations list.
- **Concepts explained:** what a dashboard is; `metric` / `imperial` units (°C vs °F; humidity stays in %); the user flow of saved locations; what state is; `useState` vs `useReducer` (direct setter vs dispatched actions + a pure reducer); what a hook and a custom hook are; hooks vs lifecycle (`useEffect` = synchronizing with something outside React, not a lifecycle method); what an Error Boundary is and that it wraps a subtree, not every component; the meaning of "per-item fetch lifecycle" and of the `status` values.
  Also covered: the component tree and subtrees; add / remove / refetch as immutable array updates (concept only, no code); `useState` and `useReducer` can be used together in one app.
- **Understanding check:** Student explained it themselves: `status` is the loading state of one specific city, so each city needs its own.
- **TODO:** Decide `useState` vs `useReducer` for the collection (deferred).

## 2026-12-11 — Follow-up questions: Error Boundary scope, reducers, custom hooks, MSW

- **Did:** No code yet. Answered follow-up questions about the task.
- **Options considered:** Not a decision step. Mentioned only: the network in tests can be mocked with Vitest mocks or MSW (part of the testing-strategy decision, not chosen yet). Reading: `docs/README.md` → Testing strategy (Vitest / RTL links).
- **Decision & justification:** Unresolved (not student's call). No decision point reached. The Error Boundary placement and the testing strategy are still open.
- **Concepts explained:** an Error Boundary catches errors thrown **during rendering**, not failed fetches. Network and API errors are handled through state (`status` / `error`), and that is the student's own idea about search errors. How a reducer works: `dispatch(action)` → a pure `reducer(state, action)` function that lives outside the component and returns the new state (shown on a counter example). Immutable updates are common to both hooks; the difference is where the update code lives. What "persistence" is, and that a custom hook is React's way to keep logic apart from the view (the student already reasons this way). MSW: it intercepts requests at the network level and returns fake responses, so tests make no real calls.
- **TODO:** Agree on a short React-basics plan before Feature 2 (the student says they don't know React yet). Student to explain MSW back in their own words.
- **Skills used:** /explain

## 2026-12-11 — useReducer explained; React-basics plan started

- **Did:** No task code. Explained `useReducer`. Agreed on a React-basics plan before Feature 2: (1) components and props, (2) `useState`, (3) events, (4) controlled input. Started step 1 with a practice exercise outside the task domain.
- **Options considered:** Folder structure came up (the student asked about FSD). Options named neutrally: grouping by file type, grouping by feature, or FSD. Criteria: the size of the app, how easily you or a reviewer find code, and whether the extra structure pays off. Not decided.
- **Decision & justification:** Unresolved (not student's call). The project structure was raised but not yet asked as a decision. Revisit before creating the first task component.
- **Concepts explained:** `useReducer` returns `[state, dispatch]`. React links `dispatch` to the reducer that was passed into that same `useReducer` call. The reducer must stay pure (no mutation, no fetch). Persistence (data that survives a reload) vs CRUD (operations on data). Unit tests vs integration, E2E and load tests: the student correctly noted that the latter may hit a real network. `HttpResponse.json()` is a static factory method; `new HttpResponse()` calls the constructor directly.
- **Understanding check:** Student explained MSW back: "it intercepts network requests and replaces the responses with its own test data". Correct.
- **TODO:** Student to explain `useReducer` back. Student to do the step-1 exercise (a `ProductCard` component with props) for review.
- **Skills used:** /explain

## 2026-12-11 — Project folder structure

- **Did:** No code yet. Chose how to organize the source folders.
- **Options considered:** grouping by file type (`components/`, `hooks/`, `reducers/`), grouping by feature, or FSD. Criteria: the size of the app, how easily you or a reviewer find code, and whether the extra structure pays off.
- **Decision & justification:** Grouping by file type (`components/`, `hooks/`, `reducers/`). Student: "for these tasks it's the rational choice."
- **Concepts explained:** —
- **TODO:** —

## 2026-12-11 — React basics, step 1: components & props (practice, outside the task)

- **Did:** The student wrote a practice `ProductCard` component in `src/App.tsx` (a throwaway draft, not task code). Reviewed it: string literals passed to `number` / `boolean` props (`price='8'`, `inStock='false'`), and an empty `<p>` rendered when the item is in stock. The student is to fix both.
- **Options considered:** Not a decision step.
- **Decision & justification:** Unresolved (not student's call). Practice exercise, no decision point.
- **Concepts explained:** the `useReducer` signature with generics, plus a simplified model of how React wires `dispatch` to the reducer. The reducer always has the shape `(state: S, action: A) => S`. Analogy: a bank slip and a cashier. In JSX, quotes mean a string and `{}` means a JS expression. Conditional rendering with `&&`.
- **TODO:** Student to fix the `ProductCard` draft. Student to explain `dispatch` and the reducer back.
- **Update (same day):** the student fixed all three points: `{8}` / `{false}` instead of strings, and `<p>` is rendered only when out of stock. They checked the result in the browser.
- **Understanding check:** the signature and the bank analogy for `useReducer` left the student more confused. They asked to continue next session.
- **Skills used:** /quiz-me

## 2026-12-11 — End of session: open decision points

- **`useState` vs `useReducer`** (saved-locations collection): Deferred by student. Revisit when building the list; re-explain `useReducer` from scratch first, more slowly.
- **Error Boundary design:** Unresolved (not student's call). Not reached yet.
- **Testing strategy** (incl. Vitest mocks vs MSW): Unresolved (not student's call). Not reached yet.
- **Custom-hook boundary:** Unresolved (not student's call). Not reached yet.
- **`useEffect` correctness:** Unresolved (not student's call). Not reached yet.
- **Next session:** `useReducer` again, step by step; then React-basics step 2 (`useState`).
