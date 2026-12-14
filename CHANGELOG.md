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

## 2026-12-13 — Feature 3: the search-result type (in progress)

- **Did:** No feature code yet. The student started typing the Open-Meteo response (`src/interfaces/api-response.ts`: `ForecastResponse`, `ResponseCurrentData`, `ResponseCurrentUnits`; untracked) and proposed `searchResult: ForecastResponse`.
- **Options considered:** The `searchResult` state type: (A) one object with optional fields, like `SavedLocation` (`status` + `weather?` + `error?`), or (B) a discriminated union with one shape per status. Criteria: can the type allow impossible states; what TypeScript lets you read inside `if (status === 'success')`; does matching the `SavedLocation` shape help when a result is saved. Reading: TypeScript Handbook "Narrowing → Discriminated unions"; ru.react.dev "Выбор структуры состояния → Избегайте противоречий в состоянии".
- **Decision & justification:** Unresolved (not student's call). The student is reading first. Their first answer: option A "doesn't control impossible states" (correct).
- **Concepts explained:** narrowing on a status field, shown on a non-task example (a file upload) in both variants. The API response type is not the same as the screen state: `ForecastResponse` has no loading or error state and no city name (the name comes from the Geocoding API). One search needs two requests: geocoding, then forecast.
- **TODO:** Student to read both links, then choose A or B for `searchResult` with a one-line reason.
- **Update:** The student compared the variants: A lets the impossible-state error through, B catches it (correct). They asked whether B means 3–4 types instead of one. Clarified: a union is still one type with several variants, and how verbose that is versus how many errors it catches is a criterion to weigh. Their view on matching `SavedLocation`: it could be one type, but the API differs (snake_case names, and the city data comes from the Geocoding response), so the API data must be mapped into the app's shape.
- **Did (update):** The student added `src/interfaces/location.ts` (`CityData`, `SavedLocation extends CityData`), `src/interfaces/api-geo-response.ts` (`GeoResult`, `GeocodingResponse`) and `src/types/status.ts`. Review: `SavedLocation` differs from the fixed shape in TASK.md in three places (`id: number` vs `string`, `unit` vs `units`, `weather.temp` vs `tempC`). The student is to find and fix them. `GeocodingResponse.results` is typed as always present, but the API omits it when no city is found.
- **Concepts explained (update):** camelCase vs snake_case; mapping API responses into the app's own model.
- **TODO (update):** Student to align `SavedLocation` with TASK.md, check the "not found" geocoding response, and choose A or B for `searchResult` (including the "nothing searched yet" state) with a one-line reason.
- **Correction (update):** The student pointed out that the Handbook example declares three types (`Circle`, `Square`, `Shape`), so "a union is one type" was imprecise. Clarified: the state has one type, and its variants can be named interfaces or inline.
- **Update:** The student says the `SavedLocation` shape is not fixed: on the intro stream the host said any type may be chosen (as they understood it). They see only naming differences. Noted: TASK.md says "each stored item has this shape", and `id: number` vs `string` is a type change, not just naming. Student to confirm in the course chat and keep the answer.
- **Update:** The student checked the geocoding "not found" response: no `results` field, which they will show to the user as "no results". So `results` should be optional in the type.
- **Decision & justification (update):** `searchResult` type: B, a discriminated union (exact form not chosen yet). Student: "B catches the error" (the type rules out impossible states). The initial state is `idle`, not `null`.
- **TODO (update):** Student to write the `searchResult` union type and decide what the `success` variant holds. Confirm the `SavedLocation` shape with the course.
- **Update:** The student confirmed in the course Discord that the `SavedLocation` interface in TASK.md is only an example and may be changed (two answers from the course team). Their `SavedLocation` (`id: number`, `unit`, `weather.tempDeg`) is therefore valid.
- **Did (update):** The student moved the API types to `src/api/open-meteo-contract.ts` (`results?` now optional) and wrote the `SearchResult` union in `src/components/search-result/search-result.ts`: `idle | loading | success { response: GeocodingResponse | ForecastResponse } | error { error: string }`. Type check, lint and format pass.
- **Review findings:** (1) `GeocodingResponse | ForecastResponse` means "either", but the card needs data from both (the name from geocoding and the temperature from forecast). (2) `success` holds the raw API response, so a "success" without `results` is possible, which is the contradiction the union was chosen to rule out; the student mentioned mapping to the app's own fields earlier. (3) The units are not in the result, so the number has no meaning on its own. (4) The type `SearchResult` has the same name as the `SearchResult` component. (5) The status literals duplicate `types/status.ts` (minor).
- **TODO (update):** Student to pick a finding and rework the `success` variant.
- **Skills used:** /review
- **Update (second review):** The student reworked the type into `search-state.ts`: `WeatherResult extends CityData` with `unit`, `weather: Weather`, `country?`, `region?`, and the union `SearchState` (`idle | loading | success { result: WeatherResult } | error { error: string }`). `Weather` moved to `interfaces/weather.ts` and is reused by `SavedLocation`. All four previous findings are resolved: the app's own model instead of the raw API, the units stored in the result, no name clash. Type check and format pass. New findings: `pnpm lint` fails on an empty `src/api/weather.ts`; an inline comment (`no-inline-comments`, in Russian while the rest is English); `SearchState` lives in `components/search-result/` while the other types are in `interfaces/` (deliberate or not?); are `country` / `region` displayed; `fetchedAt` does not say ms or s.
- **TODO (update):** Fix lint. Next: the fetch in `useEffect`, which brings the `useEffect` correctness (cleanup) decision. Reading pointed to: `docs/hooks.md` → Basic Hooks (`useEffect`).
- **Skills used:** /review
- **Update:** The student fixed the lint error (`src/api/weather.ts` now holds TODO placeholders), renamed `fetchedAt` → `fetchedAtMs`, and moved the comment above the field (`pnpm format` now flags its indentation). Their answers: `WeatherResult` is used by the search result only for now (so it stays next to the component), and `country` / `region` will be shown in the saved-locations list.
- **Update:** The student read "Introducing Hooks" and "Using the State Hook" from `docs/hooks.md`.
- **Concepts explained (update):** `useEffect` synchronizes a component with something outside React; it runs after render; the dependency array decides when it runs again; the cleanup function runs before the next run and on unmount. Shown on a stopwatch with `setInterval` / `clearInterval` (outside the task domain). Common mistake: no cleanup, so old work keeps running (for requests, a stale response can overwrite a newer one).
- **TODO (update):** Student to explain cleanup back. Then the `useEffect` correctness decision for the search fetch.
- **Skills used:** /explain
- **Update:** The student moved all types into `src/types/` (`interfaces/` removed). Format passes. The type check fails: `App.tsx` and `search-bar-props.ts` still import `interfaces/query`.

## 2026-12-13 — Feature 3: fetching the search result in `useEffect`

- **Did:** The student wrote the fetch layer: `src/api/get-json.ts` (a generic `getJson<T>` with an `AbortSignal` and an error message), `src/api/open-meteo.ts` (`fetchWeatherForCity`: geocoding → forecast, mapped into `WeatherResult`; throws "City not found" when there are no `results`), and a trimmed `open-meteo-contract.ts`. In `App`: `query` and `search: SearchState` in `useState`; `handleSearch` sets `query` and `loading`; a `useEffect` on `[query]` fetches with an `AbortController`, ignores `AbortError`, and aborts in cleanup. `SearchResult` takes the state but shows only the idle text so far.
- **Options considered:** Effect cleanup for the search fetch: abort the request (`AbortController`) or ignore a stale response (an `ignore` flag set in cleanup). Criteria: no stale response overwriting a newer one, no state update after unmount, no duplicate requests. Reading: `docs/hooks.md` → Basic Hooks (`useEffect`), react.dev "Fetching data with Effects".
- **Decision & justification:** Abort (`AbortController`), chosen in code before the decision was discussed. Justification asked, not given yet.
- **Review findings:** (1) `SearchResult(state: SearchState)` treats the props object as the state, so the type check fails (TS2322 in `App.tsx`). (2) `search-bar-props.ts` still imports `interfaces/query`. (3) The error text is lost: `catch` stores `'error'` instead of the thrown human-readable message (Feature 3 requires a clear message). (4) `{ admin1, ...city }` copies every runtime field of the geocoding result (elevation, timezone, population…), not just the typed ones, into state and later into storage. (5) `as Weather` is unnecessary and can hide mistakes. (6) Loading / success / error UI is not rendered yet. Lint, format and tests (2/2) pass.
- **Concepts explained:** a component receives one props object; TypeScript types don't strip extra fields at runtime; `as` assertions silence the checker.
- **TODO:** Student to fix the findings, explain why abort over ignore, and say what the `AbortError` check prevents.
- **Skills used:** /review
- **Update (2026-12-14, second review):** Fixed: the geocoding result is now mapped field by field (no extra runtime fields), `as Weather` removed, the `search-bar-props.ts` import fixed. Type check, lint and format pass. Finding 1 was closed by removing the prop: `SearchResult` no longer receives the state and `App` discards `search` (`[, setSearch]`), so the fetched result is never shown. Asked whether that was intentional. Finding 3 (the error text stored as `'error'`) is still open.
- **Justification (update):** Cleanup via `AbortController`. Student: it cancels an already started async operation such as `fetch` (rather than only ignoring its response), and they have used it before in their own project. The question about what the `AbortError` check prevents was not answered.
- **Skills used:** /review
- **Update:** The student clarified: `SearchResult` was not wired yet because work on it has not started (not a regression). The error-text handling is not decided yet. They committed the types (`1828c1a feat: add types and interfaces`) and staged `src/api/` for a separate commit; a commit message was suggested. `App.tsx` (the effect) stays uncommitted until `SearchResult` reads the state.
- **Did (update):** The student committed `src/api/` (`318cbe3 feat: add Open-Meteo client for city weather lookup`). For the error text they added `src/api/weather-api-error.ts`: a `WeatherApiError` class (marks errors whose message is safe to show) and `toUserMessage(error: unknown)`, which returns its message or a generic "Couldn't load the weather. Check your connection." `geocodeCity` now throws `WeatherApiError('City not found')`; `App` stores `toUserMessage(error)` in the error state. Type check, lint and format pass.
- **Decision & justification (update):** Error text: a custom error class for user-facing messages, plus a generic fallback for unknown errors (e.g. a network `TypeError`). Justification asked, not given yet.
- **Review findings (update):** (1) `getJson` throws a plain `Error` on a non-OK response, so its `errorMessage` is never shown and an HTTP 500 is reported as "check your connection". (2) `WeatherApiError` does not set `name` (it stays `"Error"`). (3) Defence note: a class that extends `Error` is not a class component, so the "only the Error Boundary is a class" rule is not broken. (4) `search` is still not passed to `SearchResult` (work not started).
- **Skills used:** /review
- **Justification (update):** Error text via a custom error class. Student: "it is easier to check (`instanceof`)". The student set `name = 'WeatherApiError'` (finding 2 fixed).
- **Update:** On finding 1 the student treats "the server answered non-OK" as a network error. Clarified the fact: a network failure rejects `fetch` with a `TypeError`, while a non-OK status resolves and the error is thrown by `getJson`. Showing one message for both is the student's call; if so, the `errorMessage` parameter of `getJson` is never shown. Staged `open-meteo.ts` and `weather-api-error.ts`; a commit message was suggested.
- **Update:** The student asked what counts as a network error, since the server also answers over the network. Explained: a network error means no HTTP response arrived at all (offline, DNS failure, unreachable server, CORS block), and `fetch` rejects with a `TypeError`; an HTTP error means a response arrived with a 4xx/5xx status, so the network worked. The earlier question was about the student's own two groups: messages safe to show (`WeatherApiError`) vs unknown errors (the generic "check your connection" text).
- **Concepts explained (update):** network error vs HTTP error status in `fetch`.
- **Update:** The student did not see why an HTTP 500 lands in the generic group. Traced it step by step through their code: `getJson` throws `new Error(...)` → `instanceof WeatherApiError` is false → `toUserMessage` returns the generic text.
- **Decision & justification (update):** Non-OK HTTP responses get the same generic message as network failures. Student: "the message is universal and fits most cases." Finding 1 closed as the student's choice. Clarified: when there is no response, `fetch` rejects before `if (!response.ok)` runs (`response` is never undefined), so both cases end in the same generic text anyway. Left to the student: the `errorMessage` parameter of `getJson` is then never shown.

## 2026-12-14 — Session wrap-up

- **Did:** Feature 3 is partly done. Committed: types (`1828c1a`), the Open-Meteo client (`318cbe3`), and user-facing error messages (`275b68b`). Uncommitted: `App.tsx`, which has the search `useEffect` (abort in cleanup, error text through `toUserMessage`) but does not pass `search` to `SearchResult` yet.
- **Options considered:** —
- **Decision & justification:** Decisions logged this session:
  - `searchResult` type: a discriminated union with `idle` as the initial state. Student: "B catches the error."
  - `SavedLocation` shape: may differ from TASK.md (confirmed by the course team on Discord).
  - Effect cleanup: `AbortController`. Student: it cancels the started request, and they have used it before.
  - Error text: `WeatherApiError` + `toUserMessage` with one generic fallback, including for non-OK HTTP responses. Student: "`instanceof` is easier to check"; "the message is universal."
- **Open decision points:**
  - **`useState` vs `useReducer`** (saved-locations collection): Deferred by student. Revisit at Feature 4.
  - **Error Boundary design:** Unresolved (not student's call). Not reached yet (Feature 7).
  - **Testing strategy** (incl. Vitest mocks vs MSW): Unresolved (not student's call). Not asked as a decision yet.
  - **Custom-hook boundary:** Unresolved (not student's call). Not reached yet (Feature 5).
  - **`useEffect` correctness:** decided for the search fetch (abort). The per-item refetch (Feature 4 / 6) is still to come. The self-check questions (explain cleanup; what the `AbortError` check prevents) were optional and not answered.
- **Concepts explained:** discriminated unions and narrowing; API model vs the app's own model (camelCase vs snake_case, mapping); `useEffect` and cleanup; a component receives one props object; TypeScript doesn't strip extra fields at runtime; `as` silences the checker; network error vs HTTP error status in `fetch`.
- **TODO:** Next session: `SearchResult` takes a props object and renders `loading` / `success` / `error`; then commit `App.tsx`. Optional: is the `errorMessage` parameter of `getJson` still needed?

## 2026-12-14 — Feature 3: HTTP errors in `getJson`, `SearchResult` states, first tests

- **Did:** The student changed `getJson` to throw `WeatherApiError(errorMessage)` on a non-OK response (`7078f23`), so an HTTP error now shows "Couldn't load the city data" / "Couldn't load the weather" instead of the generic text. Uncommitted: `SearchResult` takes `{ state }` and renders `idle` / `loading` (`<output>`) / `error` (`role="alert"`) / `success` (`WeatherCard`); `WeatherCard`; `utils/format-weather.ts` and `utils/weather-code.ts`; tests for the utils, `toUserMessage`, `fetchWeatherForCity`, `SearchResult` and `App` (fetch mocked with `vi.spyOn(globalThis, 'fetch')`). Type check, lint, format pass; tests 18/18.
- **Options considered:** Earlier this session the student chose one generic message for HTTP errors and network failures; this change reverses it. Testing strategy (not yet asked as a decision): how to mock the network (`vi.spyOn` / `vi.fn` on `fetch` vs MSW), what deserves a test, behavior vs implementation. Reading: `docs/README.md` → Vitest / RTL links.
- **Decision & justification:** HTTP errors get their own message via `WeatherApiError`. Justification asked (why the change from the earlier choice), not given yet. Network mocking: `vi.spyOn` on `fetch`, chosen in code before the decision was discussed. Justification asked, not given yet.
- **Review findings:** (1) The `AbortController` cleanup (the student's `useEffect` decision) has no test: nothing checks that a slower first search cannot overwrite a newer one. (2) A non-JSON body makes `response.json()` throw a `SyntaxError`, which falls into the generic text (fine if intended).
- **TODO:** Student to give the two one-line justifications, decide whether finding 1 deserves a test, then commit Feature 3.
- **Justification (update):** HTTP errors via `WeatherApiError`. Student: at first they thought calling `toUserMessage` in `App` was enough; after thinking it over they saw that `getJson` must throw `WeatherApiError` too, or its message never reaches the user.
- **Justification (update):** Network mocking with `vi.spyOn` on `fetch`. Student: zero setup, while MSW needs installing and learning, and there is no time for that now. They weighed the trade-off themselves: MSW checks "a request to this URL gets this response" and survives a change of the request method; `vi.spyOn` tests would have to be rewritten.
- **Decision & justification (update):** A test for the stale-response case (abort on a newer search): Deferred by student, no time now. Revisit before the coverage check (Feature 8).
- **Update:** The student declined further reading (no time).
- **Update:** The student had already committed this work (`f7e046f feat: show weather search result with loading and error states`). Explained the deferred test in plain terms: two quick searches, the first response arrives last and must not replace the second; the abort in cleanup is what prevents it.

## 2026-12-14 — Feature 4: saved-locations reducer

- **Did:** The student added `src/state/saved-locations-reducer.ts` (staged): actions `added` (from a `WeatherResult`, no duplicates by `id`), `removed`, `refreshRequested` / `refreshSucceeded` / `refreshFailed`, with an `updateById` helper; and `saved-locations-reducer.test.ts` with 7 tests, including "other locations stay the same object". Type check, lint, format pass; tests 25/25.
- **Options considered:** `useState` vs `useReducer` for the saved-locations collection and each item's fetch lifecycle. Criteria: keeping add / remove / refetch consistent, expressing `idle → loading → success/error` per item, testing the update logic in isolation. Reading: `docs/hooks.md` → Basic Hooks (`useState`), Advanced Hooks (`useReducer`).
- **Decision & justification:** `useReducer`. Student: "it is mentioned in the task (Feature 8 tests the reducer)."
- **Review findings:** (1) `added` drops `country` / `region`, but the student said earlier these would be shown in the saved list, and `SavedLocation` has no fields for them. (2) Duplicates are checked by `id` only: what happens when the same city is saved again in other units? (3) `refreshSucceeded` keeps the old `error` if no `refreshRequested` came first (minor; the normal flow clears it).
- **TODO:** Student to answer findings 1–2, then wire the reducer into `App` (`useReducer`, the Save / Remove / Refresh buttons).
- **Skills used:** /review
- **Update:** Findings 1–2 answered in code. The reducer was committed (`ebf2823`) with `country` added to `SavedLocation` (`region` is not stored). `added` now overwrites an existing city in place instead of ignoring it. Student: "the Save button is disabled if the city is already in the list." In the code the button is disabled only when the city is saved in the same units; in other units it reads "Update to °C/°F" and re-saves. Asked which behavior is intended.
- **Did (update):** Uncommitted: the reducer wired into `App` (`useReducer`, `findSavedUnit`), `SavedLocations` (empty state, count, `aria-labelledby` heading) and `SavedLocationItem` (units badge, cached weather, "Refreshing…" status, error alert, Remove button with the city in its label), SVG icons, Save / "Saved" / "Update to …" in `WeatherCard`, and tests for each (37/37 with one worker). Type check, lint, format pass. With several workers Vitest crashed with "JavaScript heap out of memory" at ~36 MB of heap, which points to low free memory on the machine, not to the code.
- **Review findings (update):** (1) No Refresh button yet, so `refreshRequested` / `refreshSucceeded` / `refreshFailed` are never dispatched and the per-item `useEffect` (Feature 4 / 6) is still to come. (2) `TrashIcon` is imported, `RefreshIcon` is unused for now. (3) `SavedLocationItem` takes `dispatch` directly: the item knows the reducer's action shape (the student's call; a callback like `onRemove` is the other option).
- **TODO (update):** Student to confirm the Save / Update behavior, commit this slice, then the per-item refresh effect, which brings the `useEffect` correctness decision for many parallel requests.
- **Skills used:** /review
- **Decision & justification (update):** Save button: disabled only when the city is saved in the same units; other units → "Update to °C/°F", which re-saves. Student confirmed this is the intended behavior. Committed (`830065a feat: save searched cities to a saved-locations list`).
- **Decision & justification (update):** `SavedLocationItem` receives `dispatch` directly rather than callbacks such as `onRemove(id)`. Student: "callbacks are basically an alternative to the reducer, and I chose the reducer." Clarified the fact: a callback does not replace the reducer, it can call `dispatch` inside `App`; the difference is only what the child knows (the action shape vs "something to call on remove"). The student may keep their choice; the reason as stated rests on that misunderstanding, so a reworded one-liner is still owed.

## 2026-12-14 — Feature 4: per-item refresh

- **Did:** In progress, not committed: a Refresh button in `SavedLocationItem` (disabled while loading) dispatches `refreshRequested`; a custom hook `src/hooks/use-location-refresh.ts` runs a `useEffect` per item that fetches when `status === 'loading'`, dispatches `refreshSucceeded` / `refreshFailed`, and aborts in cleanup; `fetchCurrentWeather` is now exported; `isAbortError()` extracted into `weather-api-error.ts` with tests and used in `App` too.
- **Options considered:** Not discussed before the code was written. Two decision points apply: where the refresh fetch lives (the click handler vs an effect that reacts to `status: 'loading'`; per item vs in `App`), and the custom-hook boundary (extract into a hook vs inline). Criteria: what happens when an item is removed mid-request, parallel refreshes, duplicate requests; reuse and testability of the hook. Reading: `docs/hooks.md` → Basic Hooks (`useEffect`), Custom Hooks.
- **Decision & justification:** An effect per item triggered by `status === 'loading'`, extracted into `useLocationRefresh`. Chosen in code before the decision was discussed. Justification asked, not given yet.
- **TODO:** Student to give the two one-liners and answer: what happens to a city's request when it is removed mid-refresh; what happens after a page reload if a city was saved with `status: 'loading'` (relevant for Feature 5).
- **Justification (update):** `dispatch` passed to the items. Student: they did not say callbacks replace the reducer, only that callbacks are the alternative way to pass actions down; "since I use a reducer, I use `dispatch`, not callbacks." Accepted as their reason; the earlier note misread their wording.
- **Justification (update):** Refresh as an effect per item, triggered by `status === 'loading'`. Student compared it with a fetch in the click handler: (a) on removal the item unmounts → cleanup → `abort()`, the `AbortError` is ignored and no `dispatch` runs (shows as "canceled" in DevTools Network), while a handler fetch would still deliver a response for a record that is gone; (b) each item has its own effect and `AbortController`, so three refreshes run in parallel, while one shared controller in `App` would cancel all but the last; (c) Refresh is disabled while loading, while two fast clicks on a handler fetch could send two requests and the older response could arrive last and overwrite the newer one.
- **Update:** On reload the student found that a location stored with `status: 'loading'` starts a request at once; they judge it "rather bad", although the user sees "Refreshing…" with the cached temperature and then fresh data or an error. What to do about it: open, to decide at Feature 5.
- **Decision & justification (update):** Custom-hook boundary (`useLocationRefresh` vs inline in `SavedLocationItem`): not answered yet. Justification still owed.
- **Update:** The student again declined reading (no time).
- **Justification (update):** `useLocationRefresh` as a separate hook. Student: "obviously because of the 50-line limit" (Oxlint `max-lines-per-function`, pedantic category). Recorded as given; the course criteria (reuse, testing in isolation) were not addressed.

## 2026-12-14 — Feature 5: persistence with `useLocalStorage`

- **Did:** Staged, not committed: `src/hooks/use-local-storage.ts`: `readLocalStorage(key): unknown` (returns `undefined` for nothing saved, broken JSON or unavailable storage) and `useLocalStorage(key, value)`, an effect that writes the value as JSON after every change and ignores write errors (full or disabled storage). Tests with `renderHook`, incl. a `setItem` that throws. `vitest.setup.ts` clears `localStorage` after each test. Not wired into `App` yet.
- **Options considered:** The reload problem (a location stored with `status: 'loading'` starts a request at once): fix it when saving, when reading, or not at all. Hook API: one hook that both reads the initial value and writes changes vs a write-only hook plus a separate read function. Criteria: one place for outside input, reuse, testability, and whether "persistence is in the custom hook" (TASK.md Feature 5).
- **Decision & justification:** Fix on read. Student: "one entry point for everything that comes from outside; the format is checked there and broken records are dropped." Hook API: write-only hook + `readLocalStorage`, chosen in code. Justification asked, not given yet.
- **Review findings:** (1) The read-side check (format validation, resetting `loading`) is not written yet: `readLocalStorage` returns `unknown` and nothing narrows it to `SavedLocation[]`. (2) Reading lives outside the hook, while TASK.md says persistence is implemented in the hook: worth being ready to defend. (3) The effect also writes on the first render, i.e. it saves what was just read (harmless).
- **TODO:** Student to justify the hook API, write the validation for stored locations, and wire both into `App` (`useReducer` with a lazy initial value).
- **Justification (update):** `useLocationRefresh` as a hook. Student, reworded: it refreshes the record while it is `loading` and keeps the fetching apart from the markup.
- **Justification (update):** Write-only `useLocalStorage` + a separate read function. Student: persistence is two operations, reading once at start and writing on every change; writing is a side effect, so it lives in the hook.
- **Did (update):** `useLocalStorage` committed (`a0df46b`). Uncommitted: `src/state/saved-locations-storage.ts` with type guards (`isRecord`, `isWeather`, `isSavedLocation`) and `restoreSavedLocations(unknown)`, which skips broken items, copies known fields only and resets the lifecycle (`weather` → `success`, no weather → `idle`, `error` dropped); `loadSavedLocations(key)`; `src/hooks/use-saved-locations.ts` wraps `useReducer` with a lazy initializer (`loadSavedLocations`) plus `useLocalStorage`; `App` uses it; an `App` test saves Minsk, unmounts, renders again and finds it. Type check, lint, format pass; tests 54/54; statement coverage 97.27%.
- **Review findings (update):** (1) A restored item without weather gets `status: 'idle'`: the user sees "—" with no hint, and nothing refreshes it until they press Refresh (the student's call). (2) The read side is now in `useSavedLocations`, so "persistence in a custom hook" is covered by the pair `useSavedLocations` + `useLocalStorage`.
- **TODO:** Student to answer finding 1, commit Feature 5. Feature 6 (effects with cleanup for search and per-item refresh) is covered by earlier steps. Next: Feature 7, the Error Boundary decision.
- **Decision & justification (update):** A restored city without weather now starts as `loading` (was `idle`), so it fetches at once. Student: a city almost always has weather when it is saved, so a record without it means broken data in storage. Staged with a test (`App: restoring after a reload`) and updated storage tests. Feature 5 committed (`cb1bc65`). Minor: the doc comment says a saved `loading` must not survive a reload, then restores `loading` for items without weather; the wording could be clearer.

## 2026-12-14 — Feature 7: Error Boundary

- **Did:** Nothing yet.
- **Options considered:** Where the boundary sits (around the whole `App`, around parts such as the search result and the saved list, or both); what the fallback shows and how the user recovers (a "Try again" that resets the boundary vs a page reload); what is logged vs shown; how the test button triggers an error (it must throw during render; errors in event handlers are not caught). Reading: `docs/README.md` → Error Boundary link.
- **Decision & justification:** Not made yet. The student declined the reading (no time).
- **Concepts explained:** the Error Boundary is the only allowed class component because hooks can't catch render errors.
- **Update:** The student reworded the `restoreSavedLocations` comment (the status is derived from the data, the saved one is ignored); committed in `202b800`. Staged: the search state and its effect moved from `App` into `src/hooks/use-weather-search.ts` (`[search, startSearch]`), no behavior change.
- **Decision & justification (update):** (1) Placement: two independent boundaries (around the search result and around the saved list), no boundary around the whole `App`. Student: otherwise a crash would replace the whole page. (2) Fallback: a text that describes the problem. How the user recovers (retry vs reload) not answered yet. (3) Logging: details for the developer go to the log, a clear text goes to the user. (4) Test button: the click only sets state (`setShouldThrow(true)`), so the error happens during render and the boundary catches it.
- **Open questions:** What the user sees if something throws in `App` itself, outside both boundaries; how the user leaves the fallback.
- **Decision & justification (update):** (1) Student acknowledges that a render error in `App` itself (outside both boundaries) is not caught. Clarified the fact: React then unmounts the whole tree and the page goes blank. Whether that is acceptable: not stated. (2) Recovery: a "Try again" button that resets the boundary's `hasError`, so its children render again. Student: the lists' data lives in storage and in `App` state, so nothing is lost.
- **Testing plan (student):** check that the fallback message with the button is rendered, and that the button renders the content again.
- **Concepts explained:** where the test trigger's state lives decides whether "Try again" can recover (state inside the boundary's subtree is reset on remount; state above it is not); React logs caught errors to `console.error`, which can be spied on to check logging and to keep test output quiet.
- **TODO:** Student to write the Error Boundary, the test trigger and their tests.
- **Did (update):** Committed: `ErrorBoundary` (class; `getDerivedStateFromError` → `hasError`, `componentDidCatch` logs the error and component stack to `console.error`, a fallback with `role="alert"`, a plain-language text and a "Try again" button that resets `hasError`) and `ErrorTrigger` (the click sets `shouldThrow`, the error is thrown in the next render) in `78a2401`; two boundaries in `App`, around `SearchResult` and around `SavedLocations` + `ErrorTrigger`, in `b5e3e87`. `shouldThrow` lives inside the boundary, so "Try again" recovers. Tests: children render, fallback + logging (spy on `console.error`), "Try again" renders the children again, plus an `App` test. Type check, lint, format pass; tests 59/59; statement coverage 97.53%, branches 94.73%.
- **Review findings:** None blocking. The work matches the student's logged decisions.
- **Skills used:** /review

## 2026-12-14 — Session wrap-up (second session)

- **Did:** Features 3–7 finished and committed: HTTP errors through `WeatherApiError` (`7078f23`); the search result states and the weather card (`f7e046f`); the saved-locations reducer (`ebf2823`); saving cities (`830065a`); per-item refresh (`6b09b76`); `useLocalStorage` (`a0df46b`); persistence with validation on read (`cb1bc65`, `202b800`); `useWeatherSearch` (`2ac906b`); the Error Boundary and the test trigger (`78a2401`, `b5e3e87`). Type check, lint, format pass; tests 59/59; coverage: statements 97.53%, branches 94.73%, functions 98.46%, lines 97.48%.
- **Options considered:** See the entries above.
- **Decision & justification:** Decision points (status at the end of the session):
  - **`useState` vs `useReducer`:** `useReducer`. Student: "it is mentioned in the task (Feature 8 tests the reducer)." Items receive `dispatch` directly: "since I use a reducer, I use `dispatch`, not callbacks."
  - **Error Boundary design:** two independent boundaries (search result; saved list + trigger), no boundary around `App`, so a crash doesn't replace the whole page; a plain-language fallback with "Try again"; details go to `console.error`; the trigger throws during render. Still open: whether a blank page on an error in `App` itself is acceptable (the student knows it is not caught).
  - **Testing strategy:** `vi.spyOn` on `fetch`. Student: zero setup; no time to learn MSW; they named the trade-off themselves (MSW survives a change of the request method). Tests assert user-visible behavior (roles, accessible names, text). The stale-response test (two quick searches): Deferred by student, revisit if coverage needs it.
  - **Custom-hook boundary:** `useLocationRefresh`: "keeps the fetching apart from the markup" (first answer: the 50-line lint limit); `useLocalStorage` is write-only, because writing is the side effect and reading happens once at start; `useSavedLocations` and `useWeatherSearch` follow the same idea.
  - **`useEffect` correctness:** search and per-item refresh abort in cleanup; the student explained removal mid-request, parallel refreshes and duplicate requests compared with a fetch in the click handler. Restored items: the saved status is ignored, an item without weather starts as `loading`.
- **Concepts explained:** a callback vs passing `dispatch`; a stale response; `max-lines-per-function` is not a design reason on its own; Error Boundary methods (`getDerivedStateFromError`, `componentDidCatch`), what it does not catch (event handlers, async code), resetting it; where the trigger's state lives decides whether "Try again" recovers; spying on `console.error`.
- **Note:** Several decisions this session (network mocking, the refresh effect, the hook APIs) were coded before they were discussed; justifications were given afterwards. During today’s session, the student declined the reading in `docs/` each time it was offered (no time); key facts were explained in chat instead.
- **TODO:** Next session: go through TASK.md feature by feature and the technical requirements, with the student explaining their code and decisions (defence practice). Open: is a blank page on an error in `App` acceptable.
