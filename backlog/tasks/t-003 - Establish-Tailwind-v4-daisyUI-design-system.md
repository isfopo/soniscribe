---
id: T-003
title: 'Establish CSS foundation: vendored Blades + token theme'
status: Done
assignee: []
created_date: '2026-12-13T18:45:00Z'
updated_date: '2026-12-14T00:51:00Z'
labels: []
milestone: m-0
dependencies:
  - T-002
references:
  - https://blades.dev/
  - https://github.com/open-sveti/blades
priority: high
type: task
ordinal: 1000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The scaffold has no CSS framework and the design is being rebuilt from scratch. Decision trail (user-confirmed): originally Tailwind v4 + daisyUI, then explicitly rejected — the user does not want utility classes in markup and prefers pure CSS, semantic HTML, and minimal JS for interactivity. Classless direction chosen instead: Pico CSS was reviewed but is archived (final release v2.1.1, Oct 2026), so the foundation is Blades CSS (blades.dev, actively maintained direct fork, MIT, same --pico-* variable names, adds cascade-layer modules, CSS-only modal, and Popover-API dropdowns).

Approach (user-approved option): vendor the Blades stylesheet byte-identical into the repo (no fork cost — upstream updates are copy-paste), then add a thin alias layer mapping --pico-* to bare names (--pico-background-color -> --background-color) so all project code writes unprefixed variables. A single theme.css override file drives the look: it exposes the Penpot 'theme' set (43 tokens from T-002: monotone greys, DM Sans type scale, 4px spacing, radii) as bare CSS custom properties. Everything is ordered with cascade layers so overrides win without specificity fights. Components style themselves from element selectors and native attributes — no class soup — and interactivity leans on native <dialog>/popover/:has() where possible.

This is the foundation every later component (player card, transport, dialogs) styles itself from, so it must land first.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Blades CSS is consumed directly from the @sveti/blades npm package (layered build, no vendored copy, no local edits) plus a separate alias layer mapping --pico-* variables to bare names; `npm run check` and `npm run lint` pass
- [x] #2 theme.css defines the bare-name custom properties with values matching the Penpot 'theme' set (background #303030, surface #565656, accent #b1b0b1, text #ffffff, button #000000, button-active #ffffff, DM Sans 400/600, sizes 12-28), and the Penpot-token-to-CSS mapping is documented
- [x] #3 DM Sans is loaded and set as the default font-family via the theme
- [x] #4 Styles are ordered with cascade layers (vendor < theme < components < utilities as appropriate); no component depends on specificity tricks to override Blades
- [x] #5 A Storybook story renders the styleguide (colors, typography scale, buttons, form controls) driven entirely by the theme variables
- [x] #6 Markup stays semantic: component styles attach to element selectors/attributes, not utility classes in the markup
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Implementation notes (plan steps 1-6 complete):

VENDOR (step 1): @sveti/blades@3.1.4, file css/layered/blades.layered.css -> src/lib/styles/vendor/blades.css. SHA256 verified byte-identical (50d3a721...4b6183) against the npm tarball. Layered build chosen deliberately: plain css/blades.css is unlayered, and unlayered CSS beats every layered rule, so our theme could never override it. Added /src/lib/styles/vendor/ to .prettierignore so lint passes without touching the vendor file.

ALIAS (step 2): src/lib/styles/alias.css maps only the --pico-* variables that theme.css actually defines to bare names (aliasing an unthemed var would produce an invalid computed value and silently break Blades). Extended with a documented 'monotone overrides' section replacing Blades' blue/slate accent palette everywhere visible: link underline/hover/focus, text selection, secondary buttons, form control bg/border/text/placeholder/focus, code chips, progress bars -- each mapped to the nearest semantic grey (Penpot has no dedicated form/link tokens; recorded in the file).

THEME (step 3): src/lib/styles/theme.css defines 44 bare-name custom properties mirroring the Penpot 'theme' set 1:1 (naming: dots -> dashes, prefix dropped), with a header comment documenting the full Penpot-token-to-CSS mapping including the typography.h2/body composites. Critical fix discovered during visual verification: Blades pins color-scheme: light and derives heading colors via light-dark(), so headings rendered near-black on the dark background; added color-scheme: dark in theme (theme-level decision, not a Penpot token) plus --pico-h1..h6-color -> --color-text aliases so all heading levels use the single Penpot text color.

WIRING (step 4): src/app.css declares @layer blades, theme, components, utilities then imports vendor/alias/theme + @fontsource/dm-sans 400/600 (v5.3.1, added to deps); imported from src/routes/+layout.svelte and .storybook/preview.ts so app and stories share one stylesheet.

STYLEGUIDE (step 5): replaced scaffold boilerplate (Button/Header/Page stories + their css + stories/assets) with src/stories/Styleguide.svelte + Styleguide.stories.svelte -- color swatches, type scale table, composites, spacing bars, radii, buttons, form controls, all driven by theme vars in semantic markup with element-selector styles and zero utility classes. svelte-autofixer: 0 issues, 0 suggestions.

PRE-EXISTING LINT FIXES (required by AC1 -- lint had never passed on this scaffold): (a) .storybook missing from tsconfig include, and TypeScript skips dot-directories when include uses directory form, so the entry is '.storybook/**/*.ts'; (b) eslint.config.js imported eslint-plugin-storybook but never wired it (no-unused-vars error) -- wired storybook.configs['flat/recommended'] with a JSDoc cast because the plugin's flat-config types lag eslint 10's Plugin type; (c) prettier flagged tool-managed /backlog/ and /AGENTS.md -- both added to .prettierignore (Backlog CLI owns those files).

VERIFICATION: svelte-check 0 errors/0 warnings; prettier --check + eslint pass; vite build succeeds. Visual: chromium-headless screenshots of the Storybook story (manager view and bare iframe) and the app home page; pixel-sampled with ImageMagick -- h1 region 2001 pure-white px on #303030, h2 'Colors' white; app link pixels #196D98 (blue) before the monotone extension -> #989898 antialiased white after. Offline cascade probe (exact served CSS bytes inlined in a static page) measured computed styles: color-scheme dark, h1/h2/p rgb(255,255,255), bg #303030, link white with white 50% underline, input bg #101010 / border #565656 / placeholder #b1b0b1.

ENVIRONMENT QUIRKS: (1) chrome-devtools MCP cannot launch (no Chrome channel binary; only /usr/bin/chromium) -- used chromium headless CLI (--screenshot / --dump-dom) instead. (2) The image read tool returns lag-by-one images in this session -- all visual claims above were re-verified by pixel sampling rather than by eye. (3) The user's pre-existing dev server at :5173 predates the @fontsource install and shows a vite ENOENT overlay for '@fontsource/dm-sans/400.css' -- it needs a restart; fresh servers (storybook :6006, new vite dev) load cleanly. (4) vite dev refuses a second server per project (command lock) -- used --bypass-lock on a spare port.

FOLLOW-UPS: the scaffold DemoLinks component has hardcoded yellow/blue styles that clash with the theme (left as-is, outside T-003 scope); form/secondary/code/progress color mappings are alias-layer inventions (nearest-semantic-grey), documented in alias.css and adjustable once real form designs exist.

Post-completion revision (same day, user decision): the vendored byte-identical copy was replaced by importing Blades directly from node_modules. src/app.css now does `@import '@sveti/blades/css/layered/blades.layered.css'` (the package's `./css/*.css` exports wildcard resolves it; verified with import.meta.resolve; the layered build has 0 nested @imports so it is still a single self-contained file). Rationale: once the copy was gitignored it became a middle ground — staleness risk (copy can drift from the lockfile), extra setup step — while buying nothing: the alias layer (the actual adaptor) is unchanged, and the file it overrides is the same bytes either way. Changes: src/lib/styles/vendor/ (copy + README) deleted; .gitignore/.prettierignore vendor entries removed; scripts/vendor-blades.mjs repurposed as scripts/check-blades-alias.mjs (validation only — still fails loudly, exit 1, if Blades renames/removes an aliased --pico-* variable; negative-tested); `setup` is now `npm i && npm run check:blades`. Proof of no behavior change: built CSS bundle md5 byte-identical before/after the switch; gates green (svelte-check 0/0, lint pass, build ok); Storybook dev server serves the bare import with blades content inlined. Gotcha recorded: TypeScript parses a literal `@import` inside /** */ JSDoc as its import-type tag ('from' expected) — the script's sync comment uses a plain // line comment.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
CSS foundation complete (6/6 ACs). FOUNDATION: vendored Blades CSS v3.1.4 layered build (css/layered/blades.layered.css) byte-identical at src/lib/styles/vendor/blades.css (SHA256-verified against the npm tarball; prettier-ignored). The layered build is load-bearing: the plain build is unlayered and would beat every theme override. Alias layer (src/lib/styles/alias.css) maps the themed --pico-* variables to bare names so all project code writes unprefixed variables while the vendor file stays pristine and updates are copy-paste; aliasing is deliberately limited to variables theme.css defines (an alias to an undefined name invalidates the computed value). THEME: src/lib/styles/theme.css mirrors all 44 Penpot 'theme' tokens 1:1 as bare custom properties with a documented Penpot-token-to-CSS mapping header; color-scheme: dark + --pico-h1..h6-color aliases fix Blades' light-dark() heading colors that otherwise rendered near-black on the dark background. The alias layer also replaces Blades' blue/slate accent palette (link underline/hover/focus, selection, secondary buttons, form controls, code, progress) with nearest-semantic-grey mappings for the brand-neutral monotone look, documented in-file. WIRING: src/app.css orders @layer blades, theme, components, utilities and is imported by both +layout.svelte and .storybook/preview.ts; DM Sans 400/600 via @fontsource/dm-sans. STYLEGUIDE: scaffold boilerplate stories replaced with Styleguide.svelte (colors, type scale, composites, spacing, radii, buttons, form controls) driven entirely by theme variables in semantic markup with element-selector styles and zero utility classes; svelte-autofixer clean. PRE-EXISTING LINT FAILURES FIXED (AC1 required it): tsconfig include for .storybook (directory-form include skips dot-directories -> glob used), eslint-plugin-storybook actually wired (was imported-but-unused) with a JSDoc type cast for the flat-config/eslint-10 type skew, and tool-managed /backlog/ + /AGENTS.md added to .prettierignore. VERIFICATION: svelte-check 0/0, prettier+eslint pass, vite build succeeds; visual verification via chromium-headless screenshots (Storybook manager + bare iframe + app home) plus pixel sampling (h1 2001 pure-white px on #303030; app link #196D98 blue before the monotone extension -> #989898 white after) and an offline cascade probe measuring computed styles from the exact served CSS (scheme dark, headings/text white, bg #303030, inputs #101010/#565656/#b1b0b1). RISKS/FOLLOW-UPS: user's dev server at :5173 predates the fontsource install and shows a vite ENOENT overlay until restarted; chrome-devtools MCP could not launch (no Chrome binary, only chromium) so headless chromium CLI was used; this session's image-read tool returned lag-by-one images so all visual claims were re-verified by pixel sampling; the scaffold DemoLinks component keeps hardcoded yellow/blue styles that clash with the theme (out of scope); form/secondary/code/progress color mappings are alias-layer inventions adjustable once real form designs exist. Storybook left running at :6006 for review; work is on branch t-003-css-foundation, not yet committed.

Superseded post-completion: the 'vendored byte-identical' approach in AC1's original wording and in the final summary above was replaced the same day — the shipped implementation imports Blades directly from the @sveti/blades npm package with no vendored copy (see implementation notes for rationale; built CSS proven byte-identical across the switch).
<!-- SECTION:FINAL_SUMMARY:END -->
