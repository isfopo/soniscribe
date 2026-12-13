---
id: T-006
title: Player UI per Penpot design
status: Backlog
assignee: []
created_date: '2026-12-13T18:45:00Z'
labels: []
milestone: m-3
dependencies: []
priority: high
type: task
ordinal: 6000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement the screens from the Penpot design on top of the design system (T-003) and the audio engine. Mobile-first: the design is a single phone screen (player card with title/artist/waveform/BPM/key, transport nav, menu, pointer button), so layout must work from ~375px up to desktop. The design file remains the visual source of truth and is expected to evolve (T-002), so build against tokens and component boundaries rather than pixel-pinning.
<!-- SECTION:DESCRIPTION:END -->
