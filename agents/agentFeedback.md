# Agent feedback

- When adding or renaming an agent-documentation Markdown file, use lower camelCase for its basename and preserve fixed names such as AGENTS.md. Check the resulting filenames and update incoming links to match their exact spelling.
- When adding API or UI guards, use the public helpers under `src/shared/functions/checks` where their semantics fit. Use `isNil` when both `null` and `undefined` are absent, and `isEmptyString` when whitespace-only strings are empty.
- Define TanStack Query keys for all entities in [QUERY_KEYS](../src/entities/shared/static/QUERY_KEYS.ts). Group entries by entity and import from this registry in hooks and cache operations.
- Give object parameters a name in function signatures and destructure their needed properties inside the function body, including when only one property is used.
- When a component hook returns a named group, keep the group intact at the call site and access its members through the group, for example `keyboard.handleTriggerKeyDown`.
- Access entries in [PUBLIC_IMAGES](../src/entities/shared/static/PUBLIC_IMAGES.ts) through the full property path, such as `PUBLIC_IMAGES.images.openGraph`. Keep the registry groups on the imported object at the call site.
- Render visible component text with [Text](../src/shared/ui/Text/index.ts). When visible text names a native link or button, let it supply the accessible name and omit redundant ARIA attributes.
- Before adding reset declarations to a shared UI SCSS Module, check browser defaults and [reset.scss](../src/shared/styles/reset.scss). Omit declarations already covered there, including list margins, padding, and markers.
- In Storybook, use each story to isolate a component state, prop, or interaction. Render the component on its own when it can demonstrate the state without surrounding UI.
- In modals composed of step components, keep step-specific styles in the owning step's SCSS Module. Keep styles for common markup with the component that renders it. Step components should not import the modal's SCSS Module.
- In modals with multiple steps, put step-specific actions, field cleanup, and request error handling in the owning step's hook. Check that the parent only coordinates the shared form, state carried between steps, and navigation.
- When component props use a subset of an entity response, use `Pick` for existing fields, including nested response fields, to keep their types in sync.
- Use localized strings in UI props when the endpoint resolves the locale through `Accept-Language`. Reserve `ILanguageText` for contracts that actually return both translations, such as [collection GET with `view=editor`](../src/entities/collection/api/useGetCollection/core/useGetCollection.ts).
- In web collection types, define fixed string values as literal unions in separate `T*.ts` files. Match the allowed values in the corresponding API schema.
- Keep Russian and English JSON catalogs under each layer's text hook. At the top of a component, read its layer's hook into `text` and use nested properties directly. For messages with parameters, call the corresponding typed property with named values. Keep application names and technical diagnostics in the same locale catalogs and use the non-React text readers where hooks are unavailable.
