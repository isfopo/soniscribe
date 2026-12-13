---
id: T-008
title: Testing, CI, and self-hosted deployment
status: Backlog
assignee: []
created_date: '2026-12-13T18:45:00Z'
labels: []
milestone: m-4
dependencies: []
references:
  - https://github.com/isfopo/SoniScribe/tree/develop/src/test
priority: medium
type: task
ordinal: 8000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The old repo shipped with a Vitest + React Testing Library suite and GitHub Actions; the new repo has Storybook but no test runner or CI. Set up Vitest with @testing-library/svelte, wire svelte-check and lint into GitHub Actions, and produce a Docker Compose deployment (app image with yt-dlp + ffmpeg) for the self-hosted VPS/home target decided for this project. Tests are also written inside the feature tasks — this task owns the harness, CI, and packaging.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 `npm test` runs the Vitest suite locally, including at least one component test via @testing-library/svelte
- [ ] #2 GitHub Actions runs svelte-check, lint, and tests on every push
- [ ] #3 Docker Compose starts the app with yt-dlp and ffmpeg available inside the container
- [ ] #4 README documents local development and self-hosted deployment steps
<!-- AC:END -->
