# Agent feedback

- Use lower camelCase for agent-documentation Markdown basenames. Preserve fixed names such as `AGENTS.md` and update incoming links to the exact filename.
- Keep the [Text](../src/shared/ui/Text/index.ts) base at `16/400`. In `text-style`, omit the weight for size-only styles and pass `16` when setting a weight at the default size.
- In SCSS Modules, give distinct elements separate class rules. Keep adjacent declarations and mixin calls together.
- Retain global selectors for resets and themes. Nest root-scoped overrides inside `.root`. Avoid `>` in component modules. The shared `liquid-glass` mixin uses it for stacking.
- Keep the [Input](../src/shared/ui/Input/core/Input.module.scss) focus outline outside the field.
- Discuss new shared mixins before adding them.
- In web collection types, put fixed string values in separate `T*.ts` literal union files and match the API schema.
- Omit the final period in user-facing UI strings. Preserve periods between sentences and check both locale catalogs.
- Bind the full locale catalog as `const text = useEntitiesText()` or use the matching accessor from the owning layer. Return `text` from an owned hook when its component needs localized text, and read full key paths at each use. Check for destructured or aliased catalog sections and entries, including in calls to `get*Text` outside React.
- Screen reader support is deferred for the frontend for now. Keep screen-reader-specific labels, fixes, and verification out of UI changes and review action items until that work is explicitly requested.
