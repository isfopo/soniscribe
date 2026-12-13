---
id: T-002
title: Clean up and complete the Penpot design
status: Backlog
assignee: []
created_date: '2026-12-13T18:45:00Z'
labels: []
milestone: m-0
dependencies: []
references:
  - >-
    https://design.lhun.net/#/workspace?team-id=ed531507-de19-8178-8008-be9ebbd50b89&file-id=2ba2b6d7-6a85-8171-8009-16765150871e&page-id=2ba2b6d7-6a85-8171-8009-16765150871f
documentation:
  - >-
    https://design.lhun.net/#/workspace?team-id=ed531507-de19-8178-8008-be9ebbd50b89&file-id=2ba2b6d7-6a85-8171-8009-16765150871e&page-id=2ba2b6d7-6a85-8171-8009-16765150871f
priority: high
type: task
ordinal: 2000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The new UI starts over from the Penpot design, but the current file is a rough starting point, not even MVP: inconsistent naming ('Beat Merker'), styles applied inline instead of tokens, and only one screen designed. Before any UI code is written, the design needs a cleanup pass so it can serve as the source of truth: tidy structure and naming, formalize the color/type/spacing tokens that already exist in the file (background #303030, surface #565656, accent #b1b0b1, text #ffffff, highlight #fbfd82, DM Sans 600/28 + 400/20), and record which screens/states remain undesigned for later phases. An agent with the Penpot MCP connection can edit the design directly.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 All shapes on the page use consistent semantic naming with spelling fixed (no 'Beat Merker')
- [ ] #2 Every color and font style used on the page is defined as a design token in the file's token library
- [ ] #3 Boards use flex/grid layouts with consistent spacing instead of hand-placed children where appropriate
- [ ] #4 Notes record which screens/states are still undesigned so later UI tasks can pick them up
<!-- AC:END -->
