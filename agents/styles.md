# Styles and text

## Global resources

[src/app/layout.tsx](../src/app/layout.tsx) imports [global.scss](../src/shared/styles/global.scss). The global sheet loads the reset, extends color, radius and shadow placeholders on body, and establishes the dark background, light foreground, Roboto font and hidden horizontal overflow.

- [colors.scss](../src/shared/styles/variables/colors.scss) owns color custom properties.
- [borderRadiuses.scss](../src/shared/styles/variables/borderRadiuses.scss) owns border-radius custom properties.
- [boxShadows.scss](../src/shared/styles/variables/boxShadows.scss) defines `--box-shadow` for individual elements and the darker `--box-shadow-backdrop` for panels.
- [interactive.scss](../src/shared/styles/mixins/interactive.scss) applies `$shadow: box` by default to the control or its specified target. Use `$shadow: drop` for transparent icons and logos and `$shadow: none` for text links or transparent rows. Controls with custom interactions apply shadows directly to the visible surface.
- [reusable.scss](../src/shared/styles/reusable.scss) forwards `colorAlpha` and the interactive, liquidGlass, shimmer, transition, textStyle and fadeScaleIn mixins. The shimmer and fadeScaleIn mixins emit their keyframes when included. Reuse their actual signatures instead of copying effects into another file.
- The [PostCSS plugin](../scripts/postcssComposeTransitions.mjs) automatically combines transitions from `interactive()` and `transition()` for the same compiled selector within one CSS container. Add extra properties with `transition()` on that selector. When `interactive()` takes a `$target`, place the extra transitions on the nested target selector. A regular `transition`, `transition-*`, or `all` declaration for that selector starts a new group.
- [liquidGlass.scss](../src/shared/styles/mixins/liquidGlass.scss) works with the root [GlassDistortionFilter](../src/routes/layout/RootLayout/core/GlassDistortionFilter/core/GlassDistortionFilter.tsx); changes to the filter identifier or effect need both sources checked.

Components use owned `*.module.scss` styles. For an existing example of class variants and shared composition, inspect [Box.module.scss](../src/shared/ui/Box/core/Box.module.scss) with [Box](../src/shared/ui/Box/core/Box.tsx), and reuse [cn](../src/shared/functions/utility/cn/index.ts) for conditional classes.

[stylelint.config.mjs](../stylelint.config.mjs) extends standard SCSS rules with project exceptions and disallows type selectors in SCSS Modules. [Prettier configuration](../.prettierrc.json) establishes the package format. Run scoped checks instead of broad fix commands for unrelated styling or documentation changes.

## Typography and interface text

[The request configuration](../src/app/i18n/request.ts) chooses Russian or English via the locale cookie and defaults to Russian. [useText](../src/shared/hooks/useText/index.ts) reads that locale and binds each layer's JSON catalog. Plain entries are strings. Parameterized entries are functions that accept named values and use next-intl to format ICU messages.

[ROBOTO_FONT](../src/routes/layout/RootLayout/static/ROBOTO_FONT.ts) configures the root font; [Text](../src/shared/ui/Text/index.ts) is the shared typography entrypoint. Its inherited color has zero specificity, so a class passed to `Text` can set its color regardless of stylesheet order. Inspect its props and the [textStyle mixin](../src/shared/styles/mixins/textStyle.scss) before introducing a parallel typography API.

Use [useSharedText](../src/shared/hooks/useSharedText/index.ts), [useEntitiesText](../src/entities/shared/hooks/useEntitiesText/index.ts), or [useRoutesText](../src/routes/shared/hooks/useRoutesText/index.ts) from the owning layer. Each hook keeps its language files under `static`. Components read nested properties from `const text = use…Text()`. The [shared parameters](../src/shared/hooks/useSharedText/static/SHARED_TEXT_PARAMETERS.ts), [entity parameters](../src/entities/shared/hooks/useEntitiesText/static/ENTITIES_TEXT_PARAMETERS.ts), and [route parameters](../src/routes/shared/hooks/useRoutesText/static/ROUTES_TEXT_PARAMETERS.ts) define the arguments for ICU messages.

Application names and diagnostic messages also live in the locale catalogs. Code outside React reads text through [getSharedText](../src/shared/hooks/useSharedText/functions/getSharedText/index.ts), [getEntitiesText](../src/entities/shared/hooks/useEntitiesText/functions/getEntitiesText/index.ts), or [getRoutesText](../src/routes/shared/hooks/useRoutesText/functions/getRoutesText/index.ts). These readers default to the document language in the browser and Russian without a document. Pass a request locale explicitly when producing server metadata.
