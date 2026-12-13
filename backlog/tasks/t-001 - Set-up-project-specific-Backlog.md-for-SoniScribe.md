---
id: T-001
title: Set up project-specific Backlog.md for SoniScribe
status: Done
assignee: []
created_date: '2026-12-13T18:42:00Z'
labels: []
milestone: m-0
dependencies: []
type: chore
ordinal: 1000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The global opencode config pointed the backlog MCP server at the rig project for every directory, so SoniScribe tasks would have landed on the wrong board. SoniScribe needs its own backlog committed with this repo. Done in this session: `backlog init` created backlog/ with statuses matching the rig workflow (Backlog/Ready/In Progress/Blocked/Done/Dropped, prefix T, 3-digit IDs, remoteOperations off because no git remote exists yet); a project-specific MCP override was added to .opencode/opencode.json (--cwd /home/isaac/Projects/soniscribe); the rig backlog got its own project config at /home/isaac/Projects/rig/.opencode/opencode.json; the two global backlog entries (V2 mcp.servers.backlog and V1 mcp.backlog) were removed from ~/.config/opencode/opencode.json (backup: /tmp/opencode/opencode.json.bak-1797184965). Config reloads live, no restart needed.
<!-- SECTION:DESCRIPTION:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Backlog.md initialized in /home/isaac/Projects/soniscribe/backlog (config.yml aligned with rig conventions). Project-specific MCP override added to .opencode/opencode.json and verified live: MCP task_list returns the empty SoniScribe board. rig backlog moved to its own .opencode/opencode.json; global config cleaned (valid JSON, zero backlog refs) with backup at /tmp/opencode/opencode.json.bak-1797184965. Rig backlog verified reachable via CLI.
<!-- SECTION:FINAL_SUMMARY:END -->
