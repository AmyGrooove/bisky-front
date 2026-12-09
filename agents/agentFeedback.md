# Agent feedback

- Use lower camelCase for agent-documentation Markdown basenames. Preserve fixed names such as `AGENTS.md` and update incoming links to the exact filename.
- For API and UI guards, use the public [checks](../src/shared/functions/checks) helpers where their semantics fit. `isNil` covers `null` and `undefined`. `isEmptyString` covers whitespace-only strings.
- Define all entity query keys in [QUERY_KEYS](../src/entities/shared/static/QUERY_KEYS.ts).
- Access [PUBLIC_IMAGES](../src/entities/shared/static/PUBLIC_IMAGES.ts) entries through the full path, for example `PUBLIC_IMAGES.images.openGraph`.
- Render visible component text with [Text](../src/shared/ui/Text/index.ts) and keep its `16/400` base. Set component typography with `text-style` in its SCSS module. Omit the weight for size-only styles and pass `16` when setting a weight at the default size. Use `fontSize` or `weight` only when a stylesheet cannot express the override.
- Put variant-specific layout, icon sizes, and typography under the root modifier in SCSS, as in [AuthorBadge](../src/entities/user/ui/AuthorBadge/core/AuthorBadge.tsx). Keep derived sizes out of the component hook.
- For data-driven visuals with fixed colors and segment order, define the gradient and its state modifier in the component SCSS module, as in [CircleViews](../src/entities/item/ui/CircleViews/core/CircleViews.module.scss). Compute the total and segment boundaries in the component hook and pass the boundaries as CSS custom properties. Check zero-width segments, empty data, and loading after the change.
- In SCSS Modules, give distinct elements separate class rules and remove empty rules and their unused JSX references. Keep adjacent declarations and mixin calls together. Prefer `gap` when it preserves layout.
- Put independent states under their element's class with `&_state`, as in [AuthTab](../src/entities/userSession/ui/AuthTab/core/AuthTab.module.scss). Nest native states in each class's own block, even when declarations match. Check the compiled selectors and cascade.
- Use classes for component selectors with native states and pseudo-elements. Retain Base UI attributes for primitive-owned states and global selectors for resets and themes. Nest root-scoped overrides inside `.root`. Avoid `>` in component modules. The shared `liquid-glass` mixin uses it for stacking.
- Keep the [Input](../src/shared/ui/Input/core/Input.module.scss) focus outline outside the field.
- Use parentheses for all mixin calls, including argumentless calls, as required by [Stylelint](../stylelint.config.mjs). Discuss new shared mixins before adding them.
- Preserve `.link.link` in [AuthPasswordTab](../src/entities/userSession/ui/AuthModal/core/AuthPasswordTab/core/AuthPasswordTab.module.scss) where it provides specificity for the local Button override.
- Use localized strings in UI props for endpoints that resolve the locale through `Accept-Language`. The [collection editor response](../src/entities/collection/api/useGetCollection/types/ICollectionResponse.ts) uses `ILanguageText` for fields returned in both languages.
- In web collection types, put fixed string values in separate `T*.ts` literal union files and match the API schema.
- Omit the final period in user-facing UI strings. Preserve periods between sentences and check both locale catalogs.
- Screen reader support is deferred for the frontend for now. Keep screen-reader-specific labels, fixes, and verification out of UI changes and review action items until that work is explicitly requested.
