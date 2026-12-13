# MboaChop Web

MboaChop is a platform for local sellers to offer food and products, and for customers to order from them reliably. This repository is the front end of the platform, built for the Rich Internet Applications course (RIA 305), Units 1 to 3.

## Tech stack

- TypeScript (strict mode)
- Vite: dev server and production build
- Vitest, jsdom and Testing Library: tests
- Zod: runtime validation of the JSON data
- Plain DOM, no UI framework (React is listed in `package.json` for later units but is not used here)

## Requirements

- Node.js with built-in TypeScript support (developed on v26.13.1)
- npm

## Getting started

```sh
git clone https://github.com/yannx8/mboachop-web.git
cd mboachop-web
npm ci
npm run dev
```

Then open:

- http://localhost:5173/ : the menu of Chez Maman Suzanne (single-page version)
- http://localhost:5173/basket.html : the customer basket

The dev server always uses port 5173. If another program is using it, Vite stops instead of picking a different port.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm test` | Run every test |
| `npm test -- unit2/ex03` | Run one test file (replace the name) |
| `npm run typecheck` | Check types only (`tsc --noEmit`) |
| `npm run build` | Type-check, then build both pages into `dist/` |
| `npm run preview` | Serve the `dist/` build locally |
| `npm run ssr` | Print the menu page rendered by Node (server-side rendering) |
| `npm run seed` | Check the seed data in `public/data/` against the schemas |

Vitest does not check types, so run `npm run typecheck` as well as `npm test`.

## Project structure

| Path | What it holds |
|---|---|
| `index.html`, `basket.html` | The two pages built by Vite |
| `public/` | Files served as they are: `menu.html` (multi-page version), stylesheets, and `data/*.json` (the seed data) |
| `scripts/` | `ssr.ts` (server-side rendering) and `check-seed.ts` |
| `src/lib/` | Fetching, money formatting, the menu types, and helpers |
| `src/model/` | Catalogue and order types, status rules, Zod schemas, filters |
| `src/basket/` | The basket model, totals in whole FCFA, and delivery notes |
| `src/menu/` | Menu rendering (DOM and HTML string versions) |
| `src/widget/`, `src/customer.ts` | The accessible basket page |
| `src/a11y/` | Accessibility checks: automated rules and colour contrast |
| `src/server/` | A small Node HTTP server used by tests |
| `src/lab/` | Small experiments: event loop, long tasks, event propagation |
| `src/checkpoints/` | The tests for each step and exercise, by unit |
| `pitfalls/` | Deliberately wrong code kept as examples of common mistakes |

## What each unit covers

Unit 1 - the same menu built three ways (multi-page, single-page, server-rendered)
Unit 2 - TypeScript for the browser: types, Zod validation, the basket model
Unit 3 - DOM, events and accessibility: the basket widget 

Run the tests of one unit with `npm test -- unit1`, `npm test -- unit2` or `npm test -- unit3`.

## Status

All 15 exercises and all 36 step checkpoints have tests, and all tests pass (52 test files, 167 tests).
