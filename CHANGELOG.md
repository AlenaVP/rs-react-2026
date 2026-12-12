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

## 2026-12-12 — Self-study progress: Tic-Tac-Toe tutorial, "Describing the UI"

- **Did:** The student worked through the react.dev Tic-Tac-Toe tutorial on their own and read "Describing the UI" up to "Passing Props to a Component".
- **Options considered:** Not a decision step.
- **Decision & justification:** Unresolved (not student's call). No decision point reached yet this session.
- **Concepts explained:** —
- **TODO:** Check understanding of immutable updates and lifting state up (both appear in the tutorial code). Then plan the components for Feature 2.
- **Update (same day):** Understanding check on immutable updates. The student explained that React compares references, so mutating the same array is not seen as a change (correct).
- **Concepts explained (update):** Controlled input. The value lives in state, the input shows `value={state}`, and `onChange` calls the setter, so state is the single source of truth. Example outside the task domain.
- **TODO (update):** Student to predict, then check, what happens with `value` but no `onChange`.
- **Correction (same day):** the coach's check question literally said `squares[i] = 'X'`, so the student's answer that `O` would never render was correct for the question as written. The question was worded badly.
- **Understanding check (update):** `value` without `onChange`. The student predicted that nothing gets written to state (correct). Added that the field then looks frozen/read-only, and that React warns about it in the console.
- **TODO (update):** Student to sketch a plan for Feature 2 in words: the components, which state is needed, and which component owns it.

## 2026-12-12 — Planning: component tree and where state lives

- **Did:** No code. The student pointed out that planning the whole app should come before any single feature (correct: the coach had jumped to Feature 2 too early). Agreed order: (1) component tree, (2) where state lives, (3) data types, (4) code, one feature at a time. The student drafted the tree: `Header`, `SearchBarSection` (with `SearchBar`, `MetricBar` as radio buttons, `SearchButton`), `SearchResult`, `SavedLocations`, `Footer`. Their first answer on state: keep it in the parent `SearchBarSection`.
- **Options considered:** Where the state lives. Criteria given: which components need the data (`SearchResult` shows loading / result / error; `SavedLocations` receives the saved result); props only flow from parent to child; the input text while typing is different from the submitted search result. Reading: react.dev "Sharing State Between Components".
- **Decision & justification:** Shared state lives in `App`, the closest common parent of `SearchBarSection`, `SearchResult` and `SavedLocations`. Student: "shared state must live in App". The units control is renamed `UnitsRadio`. Student: "'Selector' could confuse reviewers, since it is a radio group."
- **Concepts explained (update):** How to find state: picture the screen at different moments and ask what changes and must survive the next render. `status` is a field inside each `SavedLocation`.
- **TODO (update):** Student to fill in the moments "after Search / response arrived / error / Save", and to say where each piece of state lives.
- **Update:** The student filled in the screen moments: loader after Search, the result, an error message when the city is not found, and the list updating after Save. Their view: `status` is a separate state of each list item, independent of the shared state.
- **TODO (update):** Student to decide where `searchTerm` and `units` live (in `App` or local). Next: step 3, the type for the search result.
- **Update:** The student placed `searchTerm` and `units` in `App`.

## 2026-12-12 — State map (final for planning step 2)

- **Did:** No code. The student finished the state plan. It replaces the drafts above.
  - `searchTerm`: in `SearchBar` (local while typing)
  - `units`: in `SearchBar` (local until submit)
  - `query` (the submitted city + units): in `App`
  - `searchResult` (status + result + error): in `App`
  - `savedLocations` (each item has its own `status`): in `App`
  - `SearchBar` combines the input, the units radio group and the submit button.
- **Options considered:** Where each piece of state lives: local to a component, or lifted to `App`. Criteria: which components read the data, that props only flow from parent to child, and that typing text differs from the submitted search. Reading: react.dev "Sharing State Between Components".
- **Decision & justification:** Student: the typing text and units stay local in `SearchBar`; only what was submitted (`query`) goes up to `App`. `searchResult` is needed both by `SearchBar` and by the results component. The `savedLocations` list changes as a result of actions on its items.
- **Concepts explained:** lifting state to the closest common parent; single source of truth (`status` lives inside each `SavedLocation`); finding state by asking what changes on screen and must survive a re-render.
- **TODO:** Name the results component (`Card` or `Section`). Step 3: the type for the search result.

**2026-12-12 — Note:** agreed next step: the student writes `src/components/SearchBar.tsx` (controlled input, units radio group, Search button, local `useState`, no submit yet). Still open for later features: `useState` vs `useReducer`, Error Boundary design, testing strategy, custom-hook boundary, `useEffect` correctness.

## 2026-12-12 — Feature 2: SearchBar markup (first draft, review)

- **Did:** The student wrote `src/components/SearchBar.tsx` with static markup: a fieldset for the city input, a fieldset with the metric / imperial radios, and a Search button. No state yet. Reviewed it: `pnpm lint` fails because the label around the input has no text (`jsx-a11y/label-has-associated-control`). The input and the radios are not controlled yet (no `useState`, `value` / `checked`, `onChange`). No radio is selected initially. A `type="submit"` button outside a `<form>` does nothing (the student may consider a `<form>` as the root; Enter-to-submit comes with it). Guardrails are fine: TypeScript, no libraries, no DOM manipulation.
- **Options considered:** Not a decision step. The state placement was logged in the state map entry.
- **Decision & justification:** Unresolved (not student's call). The ordering question (types first or `SearchBar` first) was not answered explicitly; the student started with `SearchBar`.
- **Concepts explained:** a label needs accessible text; a controlled radio is driven by `checked`, not by `value`.
- **TODO:** Student to fix the lint error and make the input and radios controlled with local `useState`.
- **Skills used:** /review
- **Update (second review):** The student made the city input controlled (`useState` + `value` + `onChange`) and added text inside the label, so the lint error is gone. Remaining: `units` has no state; `checked` is hard-coded on the metric radio with no `onChange`, so the user cannot switch to imperial (React puts the controlled radio back). `pnpm format` reports issues. The empty `submit` with a TODO gives two lint warnings (fine as a placeholder). The student asked whether a radio must be checked by default. Answer: the task does not say so; the state type decides it, and `Units` has no "nothing selected" value.
- **Update (third review):** The student restructured the markup: the city label now uses `htmlFor` (fine). The radios moved out of their labels and the fieldset/legend became `div` + `span.legend`. Result: `pnpm lint` fails again (two radio labels have no associated control, so clicking the label text does not select the radio). The "Units" group is no longer announced to screen readers. `units` still has no state (hard-coded `checked`). `pnpm format` still reports issues.
- **Update (fourth review):** The student fixed the radio labels (`htmlFor` + `id`) and brought back `fieldset` / `legend`. Lint errors are gone; only warnings remain. Still open: `units` has no state (hard-coded `checked`, imperial can't be selected), and `pnpm format` reports issues in 2 files. `SearchBar` is rendered in `App`.
- **Update (fifth review):** The student added `useState<Unit>('metric')` with `checked={radio === '...'}` and a `Unit` type in `src/types/Unit.tsx`. Units can now be switched. Remaining: the radios use `onClick` instead of `onChange` (lint warning, and React will warn in the console about `checked` without `onChange`). Suggestions: name the state after the data (`units`, as in the state map) rather than the widget (`radio`); a type-only file can be `.ts`; two near-identical handlers are fine but could be merged. `pnpm format` still fails (`App.tsx`, `SearchBar.tsx`). The type check passes.
- **Update (sixth review):** The student switched the radios to `onChange`, renamed the state to `unit`, moved the type to `Unit.ts`, and formatted the code. Lint and format are clean apart from the placeholder warnings. New slip: both radios now have `type="unit"`, probably from the rename; the browser treats an unknown type as a text field. Clarified that "two near-identical handlers" was an optional suggestion, not a defect: they differ only in the value, so each new unit would need another handler.
- **Update:** The student noted that one shared handler needs a target check, since `e.target.value` is a `string`, not `Unit`, and asked whether that is overkill. Named three valid variants, without a pick: two handlers, one function taking the value as an argument, or one handler with narrowing of `e.target.value`. Style choice, left to the student.
- **Decision (update):** Radio handlers: the student chose one function that takes the value as an argument (`handleUnit(unit)` called via `() => handleUnit('metric')`). Justification not given yet.
- **Update (seventh review):** The student started the submit step: `App` holds `query` in `useState` and passes it down as a prop; `SearchBar` assigns `query = {searchTerm, unit}` in `handleSubmit`. Findings: reassigning a prop only changes a local variable, so `App` never learns about it (lint `react(immutability)`); props are read-only, and a child notifies its parent through a function prop. `{query}` has no type, so it is an implicit `any` (TS7031, and the type check fails). The initial `query` state infers `unit: string`, not `Unit`. The handler parameter `unit` shadows the state `unit`. `pnpm format` fails. Asked whether a `query` should exist before the first search.
- **Skills used:** /review
- **Justification (update):** Radio handlers. Student: "one function is more compact than two, plus strict typing."
- **Update:** The student wired the submit: `SearchBar` receives an `onSearch` prop typed by `SearchBarProps`, calls `onSearch({searchTerm, unit})`, and `App` passes `setQuery`. `Query` type added. They keep an empty string as the initial `query`. Student: an empty string is fine. Noted the consequence: the fetch effect will need to skip an empty `searchTerm`. Type check fails: imports use `types/Query` / `types/Unit`, but the files are `query.ts` / `unit.ts` (casing). The student asked for shorter, code-focused replies without side analogies.
- **Decision (update):** Initial `query`: the student switched to `useState<Query | null>(null)` (null means "no search yet") after both options were shown. Justification not given yet. Radio handlers: they replaced `handleUnit` with an inline `setUnit('metric')` in `onChange`.
- **Update (eighth review):** The file-name casing is fixed and the type check passes, apart from the unused `query`. `SearchBarProps` lives in `src/interfaces/`. Findings: `query` in `App` is unused (lint error until the results component reads it); submitting an empty field still sends `{searchTerm: ''}`; Enter does not submit because there is no `<form>`; `pnpm format` fails (`SearchBar.tsx`, `query.ts`). The student also started `SearchBar.test.tsx` on their own (two lint warnings about the regex `u` flag). The testing-strategy decision is not logged yet.
- **Skills used:** /review
- **Justification (update):** Initial `query` = `null`. Student: an empty field is "a separate case" from "no search yet".
- **Update (ninth review):** The student added an empty-input guard (`if (searchTerm)`), wrapped the fields in a `<form>`, and renamed the unused state to `_` (lint is clean apart from the test regex warnings). Findings: the submit button has `onClick` but the form has no `onSubmit` / `preventDefault`, so the browser submits the form natively and reloads the page (state is lost, and Enter reloads without calling `handleSubmit`). A whitespace-only input still passes the guard. `pnpm format` still fails (`SearchBar.tsx`, `query.ts`).
- **Skills used:** /review
- **Update (tenth review):** The student moved submit to `<form onSubmit>` with `event.preventDefault()` and added `trim()`. Type error: the handler parameter is typed as `Event`, which is the browser's global DOM event, but React passes its own event object (`SubmitEvent<HTMLFormElement>` from `react`). Fix: type the parameter with React's type, or let TypeScript infer it inline. Suggestion: `searchTerm ? searchTerm.trim() : null` can be just `searchTerm.trim()` (`''` is falsy anyway).
- **Concepts explained (update):** React event handlers receive React's synthetic event, not the native DOM `Event`. The event types come from `react`.
- **Skills used:** /review
- **Update (eleventh review):** The student moved `preventDefault()` into an inline `onSubmit` arrow and simplified the check to `searchTerm.trim()`. The type check passes. Slip: `handleSubmit` is referenced but not called (no `()`), so nothing is submitted (lint `no-unused-expressions`). `pnpm format` still fails. They asked where `null` is checked. Answer: nowhere yet, and not in `SearchBar` (it only creates a `Query`). The check belongs where `query` is read in `App`: before fetching (Feature 3 / 6) and when deciding whether to show results.
- **Skills used:** /review
- **Update (twelfth review):** `SearchBar` is done for Feature 2: a controlled input, a controlled units radio group, a form submit with `preventDefault`, a trimmed empty-input guard, and `onSearch` lifting the submitted `Query` to `App`. Type check, format and tests (2 files) pass. Lint shows warnings only: `max-lines-per-function` (51 of 50, where the student's original plan had a separate `UnitsRadio` component), plus the regex `u` flag in the test.
- **TODO (update):** Optional: extract `UnitsRadio`. Commit. Next: Feature 3 (fetch, loading, error), which brings the `useEffect` correctness decision.
- **Skills used:** /review
- **Update (thirteenth review):** The student extracted `UnitsRadio` (now `components/units-radio/`), moved `SearchBar` and its test into `components/search-bar/`, removed the starter text from `App`, and added the `u` flag to the test regexes. Lint and the type check pass. Findings: `App.test.tsx` now fails because the "Weather Dashboard" heading was removed (restore a heading, e.g. the planned `Header`, or update the test). `UnitsRadio.tsx` is not formatted. Suggestions: its props type is inline while `SearchBarProps` lives in `interfaces/`. Typing `setUnit` as `React.Dispatch<SetStateAction<Unit>>` ties the component to `useState`, whereas `(unit: Unit) => void` (the pattern of `onSearch`) accepts any handler.
- **Concepts explained (update):** The regex `u` flag (Unicode mode): characters outside the basic range (emoji, some letters) are treated as one character, and the syntax is stricter.
- **Skills used:** /review
- **Update (fourteenth review):** The student restored the `<h1>Weather Dashboard</h1>` heading (tests green, 2/2) and changed the `UnitsRadio` setter prop to `(unit: Unit) => void`. Lint and the type check pass; `UnitsRadio.tsx` is still not formatted. The student asked whether Feature 2 is done. Checked against `TASK.md`: the controlled input, the units radio next to the Search button, and units carried in the submitted `Query` are all done. Missing: a results area in the layout ("a clear layout with a search area and a results area"), and the format fix.
- **Skills used:** /review
- **Update:** The student created `components/search-result/SearchResult.tsx` returning an empty fragment. Format is fixed (all files pass). Feedback: the component is not rendered in `App` yet, and an empty fragment puts nothing on the page, so there is no visible results area (lint `jsx-no-useless-fragment`). The area needs a real element (a region, possibly with an empty-state text).
- **Update (final review):** The student committed Feature 2 (`53ef44a feat: add search bar with city input and units radio`): `SearchBar`, `UnitsRadio`, `SearchResult` (a `<section>` with a placeholder heading, rendered in `App`), the `Query` / `Unit` types, `SearchBarProps`, and a `SearchBar` test. Lint, format, the type check and the tests (2/2) all pass. The `UnitsRadio` props type is inline, unlike `SearchBarProps`. The test covers the happy path only (the empty-input guard is untested; the testing strategy is still open).
- **Skills used:** /review

## 2026-12-12 — End of session: open decision points

- **Done this session:** a whole-app plan (component tree, state map, `Query` type), and Feature 2 implemented and committed. Feature 2 is complete apart from optional styling of the layout.
- **`useState` vs `useReducer`** (saved-locations collection): Deferred by student. Revisit at Feature 4.
- **Error Boundary design:** Unresolved (not student's call). Not reached yet.
- **Testing strategy** (incl. Vitest mocks vs MSW): Unresolved (not student's call). Not asked as a decision yet, although the student wrote a first `SearchBar` test on their own.
- **Custom-hook boundary:** Unresolved (not student's call). Not reached yet.
- **`useEffect` correctness:** Unresolved (not student's call). Comes with Feature 3 / 6. The student already knows the effect must skip `query === null`.
- **Next session:** Feature 3: the type for the search result (status + weather + error, compared with `SavedLocation`), fetching in `useEffect` with cleanup, loader and error in `SearchResult`.
- **Update (staged changes, before amending `53ef44a`):** The student restructured the code. Props types moved next to their components (`search-bar/search-bar-props.ts`, `units-radio/units-radio-props.ts`), while `Unit` stays in `types/`. `handleSubmit` now takes React's `SubmitEvent<HTMLFormElement>` and is passed directly to `onSubmit`. The labels wrap their inputs. `UnitsRadio` takes `onChange: (unit: Unit) => void`. `App` uses `[, setQuery]`. Lint, format, the type check and the tests (2/2) pass. The commit is not pushed yet, so amending is safe.
- **Skills used:** /review
- **Update (styles review, staged for amend):** The student added styling with CSS Modules (`App.module.css`, `SearchBar.module.css`, `UnitsRadio.module.css`), global styles and design tokens (`src/styles/global.css`, `tokens.css`, imported in `main.tsx`), and turned the units radio group into a segmented control. The radios are visually hidden but still reachable by keyboard and screen readers; the selected and focused states are styled via `:has()`. Lint, format, the type check, the tests (2/2) and `pnpm build` pass. Suggestions: `outline: none` on focus relies on `box-shadow`, which Windows high-contrast mode does not show (a transparent outline keeps a visible focus there). A few hard-coded values (`6px`, `14px`, `8px`, `3px`) sit next to existing tokens. `SearchResult` has no styles yet.
- **Skills used:** /review

## 2026-12-12 — Session wrap-up

- **Did:** Feature 2 was committed and amended (`573f7e5`), including the folder-structure refinement. Layout styles (CSS Modules, design tokens, a segmented units control) are reviewed and go into a separate commit. `CHANGELOG.md` goes into its own commit.
- **Options considered:** —
- **Decision & justification:** The decision points are unchanged since the end-of-session list above: `useState` vs `useReducer` is Deferred by student; Error Boundary, testing strategy, custom-hook boundary and `useEffect` correctness are Unresolved (not student's call), not reached yet.
- **Concepts explained:** the Conventional Commits `style:` type means code formatting, not CSS; UI styling is `feat`. React event types (`SubmitEvent<HTMLFormElement>`) vs the DOM `Event`. The regex `u` flag.
- **TODO:** Next session: Feature 3 (the search-result type, fetching in `useEffect` with cleanup, loader and error in `SearchResult`).
