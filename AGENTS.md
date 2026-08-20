# Web agent context

This package is `bisky-front`, the Bisky frontend built with Next.js App Router, React and TypeScript. Start at [the capability map](agents/index.md), then inspect the linked production sources for the affected task.

## Orientation

- [App Router entrypoints](src/app) delegate rendering to [route components](src/routes). Read [runtime context](agents/runtime.md) for the route and provider boundaries.
- [AppProviders](src/routes/layout/RootLayout/core/AppProviders/core/AppProviders.tsx) composes tooltips, TanStack Query, toasts and dialogs. Reuse these providers and the [shared UI](src/shared/ui) before introducing another mechanism.
- [fetchData](src/shared/functions/api/fetchData) is the existing JSON HTTP helper. Read [data and errors](agents/data.md) before connecting API consumers or changing environment handling.

## Working boundaries

- Preserve unrelated changes and existing public contracts. Do not commit unless requested.
- Run package commands from `apps/web`; inspect [package.json](package.json) for current scripts and dependencies. Formatting and lint scripts ending in `:fix`, and `format`, mutate files; use targeted checks for scoped work.
- [ESLint](eslint.config.js) enforces layer direction, object structure and component hooks through local Amy rules. Read [runtime context](agents/runtime.md) for entrypoint exceptions and tooling.
- Reuse public `index.ts` entrypoints, existing checks, UI components, dictionary values and Sass resources where suitable. Inspect each object's actual props and exports before using it.
- Test, fixture and snapshot edits require an explicit request or accepted offer. Running, creating or modifying Storybook requires explicit authorization. Do not expose environment secrets.
- Before editing, check [agent feedback](agents/agentFeedback.md) for notes about the affected area. When a user correction can help on future tasks, check existing project and skill guidance, then capture or update the reusable clarification there.
- Keep agent context in English. Update affected existing context when documented contracts change; verify claims against current production code.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
