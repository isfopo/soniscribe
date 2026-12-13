---
id: T-003
title: Establish Tailwind v4 + daisyUI design system
status: Backlog
assignee: []
created_date: '2026-12-13T18:45:00Z'
labels: []
milestone: m-0
dependencies:
  - T-002
references:
  - >-
    https://design.lhun.net/#/workspace?team-id=ed531507-de19-8178-8008-be9ebbd50b89&file-id=2ba2b6d7-6a85-8171-8009-16765150871e&page-id=2ba2b6d7-6a85-8171-8009-16765150871f
priority: high
type: task
ordinal: 3000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The scaffold has no CSS framework and the design is being rebuilt from scratch. Decision (user-confirmed): Tailwind CSS v4 with daisyUI, explicitly no shadcn. The Penpot tokens become the theme: dark-first palette (background #303030, surface #565656, accent #b1b0b1, text #ffffff, highlight #fbfd82) and DM Sans as the default font. Every later component (player card, transport, dialogs) styles itself from this foundation, so it must land first.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Tailwind v4 and daisyUI are installed and configured; `npm run check` and `npm run lint` pass
- [ ] #2 Theme exposes the Penpot color tokens as CSS variables/daisyUI theme entries
- [ ] #3 DM Sans is loaded and set as the default font family
- [ ] #4 A Storybook story renders the styleguide (colors, typography, buttons) from the theme
<!-- AC:END -->
