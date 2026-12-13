---
id: T-007
title: Triage legacy GitHub issues into the new architecture
status: Backlog
assignee: []
created_date: '2026-12-13T18:45:00Z'
labels: []
milestone: m-4
dependencies: []
references:
  - https://github.com/isfopo/SoniScribe/issues
priority: medium
type: task
ordinal: 7000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The old repo has ~16 open issues (loop mode, one-button tap mode, time signature, mobile tap areas, free subdivision, dim non-selected points, segment color picker, context-menu info, walkthrough tutorial, zoomable waveform, remove-all-points, keep project in local storage, open-recent-project bug, mobile drawer animation). Several are obsolete under the new architecture (local-storage/FS-API bugs) or already covered by planned tasks (zoomable → wrapper, color picker → dialogs task). Review each one, port what still applies as backlog tasks with a reference link, and record what's dropped and why — so no planned feature is silently lost in the migration.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every open issue in isfopo/SoniScribe is either ported as a backlog task referencing its URL or explicitly dropped with a recorded reason
- [ ] #2 Ported tasks are ordered/prioritized for post-MVP iteration
- [ ] #3 No duplicate tasks are created for work already covered by T-001..T-018
<!-- AC:END -->
