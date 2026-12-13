---
id: T-003
title: 'Establish CSS foundation: vendored Blades + token theme'
status: Backlog
assignee: []
created_date: '2026-12-13T18:45:00Z'
updated_date: '2026-12-13T20:18:00Z'
labels: []
milestone: m-0
dependencies:
  - T-002
references:
  - https://blades.dev/
  - https://github.com/open-sveti/blades
priority: high
type: task
ordinal: 3000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The scaffold has no CSS framework and the design is being rebuilt from scratch. Decision trail (user-confirmed): originally Tailwind v4 + daisyUI, then explicitly rejected — the user does not want utility classes in markup and prefers pure CSS, semantic HTML, and minimal JS for interactivity. Classless direction chosen instead: Pico CSS was reviewed but is archived (final release v2.1.1, Oct 2026), so the foundation is Blades CSS (blades.dev, actively maintained direct fork, MIT, same --pico-* variable names, adds cascade-layer modules, CSS-only modal, and Popover-API dropdowns).

Approach (user-approved option): vendor the Blades stylesheet byte-identical into the repo (no fork cost — upstream updates are copy-paste), then add a thin alias layer mapping --pico-* to bare names (--pico-background-color -> --background-color) so all project code writes unprefixed variables. A single theme.css override file drives the look: it exposes the Penpot 'theme' set (43 tokens from T-002: monotone greys, DM Sans type scale, 4px spacing, radii) as bare CSS custom properties. Everything is ordered with cascade layers so overrides win without specificity fights. Components style themselves from element selectors and native attributes — no class soup — and interactivity leans on native <dialog>/popover/:has() where possible.

This is the foundation every later component (player card, transport, dialogs) styles itself from, so it must land first.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Blades CSS is vendored byte-identical (no local edits) plus a separate alias layer mapping --pico-* variables to bare names; `npm run check` and `npm run lint` pass
- [ ] #2 theme.css defines the bare-name custom properties with values matching the Penpot 'theme' set (background #303030, surface #565656, accent #b1b0b1, text #ffffff, button #000000, button-active #ffffff, DM Sans 400/600, sizes 12-28), and the Penpot-token-to-CSS mapping is documented
- [ ] #3 DM Sans is loaded and set as the default font-family via the theme
- [ ] #4 Styles are ordered with cascade layers (vendor < theme < components < utilities as appropriate); no component depends on specificity tricks to override Blades
- [ ] #5 A Storybook story renders the styleguide (colors, typography scale, buttons, form controls) driven entirely by the theme variables
- [ ] #6 Markup stays semantic: component styles attach to element selectors/attributes, not utility classes in the markup
<!-- AC:END -->
