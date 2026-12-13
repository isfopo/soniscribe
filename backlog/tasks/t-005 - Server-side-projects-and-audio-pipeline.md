---
id: T-005
title: Server-side projects and audio pipeline
status: Backlog
assignee: []
created_date: '2026-12-13T18:45:00Z'
labels: []
milestone: m-2
dependencies: []
priority: high
type: task
ordinal: 5000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Persistence moves from the browser File System Access API (not available on iOS/Firefox, blocks the mobile-first design) to the server that's already scaffolded with better-auth + Drizzle/SQLite. Key user decision: never store copyrighted audio on the server — projects store a YouTube link as the source; audio is extracted on open, the waveform peaks (small derived JSON) are saved, and the audio itself is only streamed, never persisted. Subtasks: pipeline first (defines the peaks format), then schema/API, then the project UI.
<!-- SECTION:DESCRIPTION:END -->
