# Agent feedback

- When adding or renaming an agent-documentation Markdown file, use lower camelCase for its basename and preserve fixed names such as AGENTS.md. Check the resulting filenames and update incoming links to match their exact spelling.
- When adding API or UI guards, use the public helpers under `src/shared/functions/checks` where their semantics fit. Use `isNil` when both `null` and `undefined` are absent, and `isEmptyString` when whitespace-only strings are empty.
- Define TanStack Query keys for all entities in [QUERY_KEYS](../src/entities/shared/static/QUERY_KEYS.ts). Group entries by entity and import from this registry in hooks and cache operations.
- Give object parameters a name in function signatures and destructure their needed properties inside the function body, including when only one property is used.
- When a component hook returns a named group, keep the group intact at the call site and access its members through the group, for example `keyboard.handleTriggerKeyDown`.
- Access entries in [PUBLIC_IMAGES](../src/entities/shared/static/PUBLIC_IMAGES.ts) through the full property path, such as `PUBLIC_IMAGES.images.openGraph`. Keep the registry groups on the imported object at the call site.
- Render visible component text with [Text](../src/shared/ui/Text/index.ts).
- Keep the base `16/400` style in `Text`. Omit redundant size `16` and weight `400` at call sites that use the defaults. In component SCSS, use `text-style` for typography overrides, with no weight argument for size-only styles and an explicit `null` size for weight-only styles.
- Apply the variant class to the component root as in [AuthorBadge](../src/entities/user/ui/AuthorBadge/core/AuthorBadge.tsx). Use the root modifier in SCSS for variant-specific layout, icon sizes, and typography. Keep derived size values out of the component hook.
- In Storybook, use each story to isolate a component state, prop, or interaction. Render the component on its own when it can demonstrate the state without surrounding UI.
- Use localized strings in UI props when the endpoint resolves the locale through `Accept-Language`. Reserve `ILanguageText` for contracts that actually return both translations, such as [collection GET with `view=editor`](../src/entities/collection/api/useGetCollection/core/useGetCollection.ts).
- In web collection types, define fixed string values as literal unions in separate `T*.ts` files. Match the allowed values in the corresponding API schema.
- Keep Russian and English JSON catalogs under each layer's text hook. At the top of a component, read its layer's hook into `text` and use nested properties directly. For messages with parameters, call the corresponding typed property with named values. Keep application names and technical diagnostics in the same locale catalogs and use the non-React text readers where hooks are unavailable.
