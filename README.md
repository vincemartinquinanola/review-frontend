# Review Exam Frontend Starter

To initialize, follow the following setup:

## Setup

```bash
pnpm install
pnpm run dev
```

Requires Node 18+. This was scaffolded without running `npm install` (no
network access in the environment that generated it), so the `node_modules`
folder is not included — run `npm install` once after unzipping.

## What's included

- **Vue 3** + **Vue Router** (single placeholder route at `/`, see `src/router/index.js`)
- **Tailwind CSS**, configured in `tailwind.config.js` with the shared color tokens
- `src/assets/base.css` — Tailwind entrypoint + the required component classes:
  - `.table`, `.table .row`, `.table .cell` — for list/CRUD pages
  - `.card`, `.card img`, `.card .item` — for grid-selection pages (Borrow Form, Rent Form, etc.)
  - `.badge` + status modifiers — small helper for status enums
- `public/images/` — drop your sourced images here (see `README.md` inside that folder for the exact filenames needed per day)
- `src/views/HomeView.vue` — a style-guide reference page showing the tokens/classes in action. **Delete this once you've built your real pages.**

## Color tokens

One palette, reused across every exercise (books, vehicles, rooms, courses,
equipment, products) so it stays consistent app-to-app. Defined as CSS
variables in `base.css` and mirrored in `tailwind.config.js`, so you can use
either plain CSS (`var(--color-primary)`) or Tailwind utilities (`bg-primary`,
`text-danger`, etc).

| Token          | Hex       | Typical use                              |
| -------------- | --------- | ---------------------------------------- |
| `primary`      | `#4F46E5` | Main actions, links, active nav          |
| `primary-dark` | `#4338CA` | Hover/pressed state                      |
| `secondary`    | `#64748B` | Secondary buttons, muted UI              |
| `accent`       | `#0D9488` | Highlights, secondary CTA                |
| `success`      | `#16A34A` | AVAILABLE / ACTIVE / confirmation states |
| `danger`       | `#DC2626` | Errors, DELETE actions, blocked states   |
| `warning`      | `#D97706` | Caution states (e.g. low stock, overdue) |
| `surface`      | `#FFFFFF` | Card/table backgrounds                   |
| `background`   | `#F8FAFC` | Page background                          |
| `border`       | `#E2E8F0` | Dividers, card/table borders             |
| `ink`          | `#0F172A` | Primary text                             |
| `ink-muted`    | `#475569` | Secondary text                           |
| `ink-subtle`   | `#94A3B8` | Placeholder/disabled text                |

## Suggested structure per exercise

```
src/
  views/
    <EntityA>View.vue       e.g. StudentsView.vue
    <EntityB>View.vue       e.g. BooksView.vue
    <Relationship>View.vue  e.g. BorrowedBooksView.vue
    <Relationship>FormView.vue  e.g. BorrowFormView.vue
  services/
    api.js                  fetch() calls live here, not in components
  router/
    index.js                add one route per view above
```
