# CLAUDE.md

This file guides Claude Code when working in this repository.

## Project

MVP Task Tracker web app: a single-board, drag-and-drop card list with title,
details, "complete by" date, and a completion checkbox. No persistence, no
auth, no archive/search/filter. Full requirements live in [AGENTS.md](AGENTS.md)
— read it first; it is the source of truth for scope.

## Stack

- Next.js (latest), client-rendered, in `frontend/`
- No backend/persistence — in-memory state only, seeded with 3 dummy cards
- Popular, well-maintained libraries only (e.g. `@dnd-kit` for drag-and-drop)

## Filtering & Sorting Patterns
- Always perform filtering/sorting on the [backend / database level OR frontend client side].
- Use query parameters: `sort_by` for fields, `order` for `asc`/`desc`.
- Allowed sort fields: [e.g., date, name, price].
- Default state: Sort by [date], order [desc].


## Color Scheme

| Role | Color | Hex |
|---|---|---|
| Accent lines/highlights | Accent Yellow | `#ecad0a` |
| Links, key sections | Blue Primary | `#209dd7` |
| Submit/important actions | Purple Secondary | `#753991` |
| Main headings | Dark Navy | `#032147` |
| Supporting text/labels | Gray Text | `#888888` |

## Coding Standards

- Use latest stable library versions and idiomatic patterns as of today
- Keep it simple — never over-engineer, no unnecessary defensive programming,
  no speculative features
- Be concise; README stays minimal
- No emojis, ever — in code, UI, commits, or docs

## Workflow

1. Plan first: write success criteria per phase (scaffolding incl. `.gitignore`,
   unit tests, etc.) before implementing
2. Implement against the plan, meeting each phase's criteria
3. Integration-test with Playwright (or similar), fixing defects found
4. Done only when the MVP is built, tested, and running locally for the user

## Notes for Future Sessions

- This is a fresh repo (no git history yet at time of writing) — confirm with
  the user before running `git init` or any destructive git operations
- Do not add persistence, auth, search/filter, or archive functionality even
  if it seems like a natural extension — it is explicitly out of scope
