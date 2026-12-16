---
id: T-004
title: WaveSurfer.js audio engine
status: In Progress
assignee: []
created_date: '2026-12-13T18:45:00Z'
updated_date: '2026-12-16T00:39:00Z'
labels: []
milestone: m-1
dependencies: []
priority: high
type: task
ordinal: 4000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Rebuild the old app's waveform core (a ~500-line React usePeaks hook around peaks.js) around wavesurfer.js v7 per the user's explicit decision: peaks.js is out. Wavesurfer has no markers plugin, so points become a custom overlay; segments map to the Regions plugin; transport/keyboard controls sit on top. Subtasks deliver the wrapper first, then the three feature layers that depend on it.
<!-- SECTION:DESCRIPTION:END -->
