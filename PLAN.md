# Task Tracker MVP — Implementation Plan

Reference: [AGENTS.md](AGENTS.md) for requirements, [CLAUDE.md](CLAUDE.md) for standards.

## Phase 0 — Scaffolding

- Create Next.js app (latest, App Router, TypeScript) in `frontend/`, client-rendered
- Add `.gitignore` (node_modules, .next, env files, etc.)
- Install drag-and-drop library (`@dnd-kit/core` + `@dnd-kit/sortable`)
- Configure Tailwind (or equivalent) with the project color scheme as theme tokens
- `git init` at repo root, initial commit

**Success criteria**
- [x] `npm run dev` in `frontend/` serves a blank Next.js page with no console errors
- [x] `.gitignore` present and correct; `git status` shows no `node_modules`/`.next`
- [x] Color tokens (`accent-yellow #ecad0a`, `blue-primary #209dd7`, `purple-secondary #753991`,
      `dark-navy #032147`, `gray-text #888888`) available in theme config

## Phase 1 — Data Model & State

- Define `Card` type: `id`, `title`, `details`, `completed`, `completeBy`, `order`
- In-memory state (React `useState`/`useReducer`) seeded with 3 dummy cards on load
- No persistence layer (confirm nothing writes to localStorage/DB)

**Success criteria**
- [x] App loads with exactly 3 pre-populated cards, each with realistic dummy data
- [x] State shape supports reordering, add, delete, and toggle-complete without schema changes

## Phase 2 — Board UI

- Single-board layout, one column
- Card component: checkbox, title, details, "Complete by" date, delete control
- Apply color scheme: dark navy headings, gray supporting text, yellow accents,
  blue for links/key sections, purple for primary/submit actions
- Empty-state and add-card entry point (form or inline input)

**Success criteria**
- [x] All 5 colors are visibly and correctly applied per their defined roles
- [x] Card displays title, details, complete-by date, and checkbox clearly
- [x] Layout is responsive and visually polished (spacing, typography, hierarchy)

## Phase 3 — Interactions

- Add card: form/modal with title, details, complete-by date; appends to board
- Delete card: removes card from state immediately
- Toggle complete: checkbox flips `completed` and reflects visually (e.g. strike-through/dim)
- Drag and drop: reorder cards up/down within the single column using `@dnd-kit`

**Success criteria**
- [x] Adding a card updates the board instantly with correct field values
- [x] Deleting a card removes it with no residual state/errors
- [x] Checkbox toggling is instant and visually distinct
- [x] Drag-and-drop reordering works via mouse and is persisted in in-memory state
      for the session

## Phase 4 — Unit Testing

- Unit tests for state logic (add/delete/toggle/reorder reducer or hook)
- Component tests for Card and Board rendering (React Testing Library + Vitest/Jest)

**Success criteria**
- [x] All state transitions covered by unit tests and passing
- [x] Card and Board components render expected content given sample props
- [x] `npm test` passes with no failures

## Phase 5 — Integration Testing (Playwright)

- E2E: load app → verify 3 dummy cards present
- E2E: add a card → appears on board
- E2E: delete a card → disappears from board
- E2E: toggle checkbox → visual state updates
- E2E: drag a card to reorder → new order persists in DOM

**Success criteria**
- [x] All Playwright scenarios above pass in a real browser run
- [x] No console errors/warnings during any scenario

## Phase 6 — Polish & Handoff

- Final visual pass against color scheme and "slick, professional, gorgeous" bar
- Minimal README: what it is, how to run (`npm install && npm run dev`)
- Start dev server and hand off running app to user

**Success criteria**
- [x] README is minimal, accurate, no emojis
- [x] Dev server running and reachable; user can interact with the app immediately
- [x] No scope creep: confirm no persistence, auth, search/filter, or archive present
