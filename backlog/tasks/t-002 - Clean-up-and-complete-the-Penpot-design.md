---
id: T-002
title: Clean up and complete the Penpot design
status: Done
assignee: []
created_date: '2026-12-13T18:45:00Z'
updated_date: '2026-12-13T20:02:00Z'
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
ordinal: 1000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The new UI starts over from the Penpot design, but the current file is a rough starting point, not even MVP: inconsistent naming ('Beat Merker'), styles applied inline instead of tokens, and only one screen designed. Before any UI code is written, the design needs a cleanup pass so it can serve as the source of truth: tidy structure and naming, formalize the color/type/spacing tokens that already exist in the file (background #303030, surface #565656, accent #b1b0b1, text #ffffff, highlight #fbfd82, DM Sans 600/28 + 400/20), and record which screens/states remain undesigned for later phases. An agent with the Penpot MCP connection can edit the design directly.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 All shapes on the page use consistent semantic naming with spelling fixed (no 'Beat Merker')
- [x] #2 Every color and font style used on the page is defined as a design token in the file's token library
- [x] #3 Boards use flex/grid layouts with consistent spacing instead of hand-placed children where appropriate
- [x] #4 Notes record which screens/states are still undesigned so later UI tasks can pick them up
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. TYPO PASS (this session): scan all shape names, text content, and connected-library component names on page 'Page 1' for misspellings; fix every hit directly via Penpot MCP execute_code. Found in scan: 'Beat Merker' x3 -> 'Beat Marker' (only true typo; texts 'A Quiet Voice'/'The Equalizer'/'60 BPM'/'C Major' clean; component names Phone/nav/skip-back/pause/skip-forward/pointer/menu clean; external Lucide/Wireframing libraries untouched).
2. NAMING PASS: replace auto-generated names with semantic ones where they carry meaning (47x 'Rectangle' waveform bars -> 'bar', 'Rect-44/45', 'Circle-18' device parts, 'svg-*' internals keep as-is if purely structural).
3. TOKEN PASS: define unused-but-used colors/fonts as design tokens in the file library and apply them: colors #303030 background, #565656 surface, #b1b0b1 accent, #ffffff text, #fbfd82 highlight, #000000 button, #101010 device; typography DM Sans 600/28 title, 400/20 body (already used inline, not tokenized).
4. LAYOUT PASS: verify flex boards (player column, nav row, album-info row) and convert remaining hand-placed groups where appropriate.
5. RECORD GAPS (AC4): list undesigned screens/states (project list/create, dialogs, settings, desktop layout) in task notes for later UI tasks.
Validation after each pass: re-run the Penpot name/text/token scan and confirm zero findings; visually export changed boards as PNG to confirm no visual drift.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Typo pass complete (plan step 1): full scan of page 'Page 1' shape names (27 unique), all 4 text elements, and connected-library component names found exactly one misspelling: 'Beat Merker' x3 (paths in the 'markers' group) -> renamed to 'Beat Marker' via Penpot MCP. Re-scan confirms 0 'merker' matches remain. Texts ('A Quiet Voice', 'The Equalizer', '60 BPM', 'C Major') and component names (Phone, nav, skip-back, pause, skip-forward, pointer, menu) were already correct; external libraries (Lucide-icons, Wireframing kit) untouched. Next: naming pass (47x 'Rectangle' waveform bars etc.).

Naming pass complete (plan step 2): all 47 waveform 'Rectangle' bars under 'sound-wave' renamed to 'bar'; device chrome 'Rect-44' -> 'device-frame', 'Rect-45' -> 'screen', 'Circle-18' -> 'home-button'. Re-scan shows zero remaining auto-generated names (27 unique names total; 'svg-*' internals intentionally left as structural per plan). Next: token pass (plan step 3).

Token pass complete (plan step 3, revised per user: generic theme, NOT daisyUI-mapped; monotone greys retained; status colors are grey placeholders; yellow removed): Created 'theme' token set with 43 tokens in 4 groups — 6 primitive greys + 12 semantic colors (background/surface/accent/text/icon/button/button-active/device/4x status placeholder, all referencing primitives), typography (DM Sans family, 400/600 weights, 5 sizes xs-xl with lg/xl in use, plus composite typography.h2 and typography.body), 10-step 4px spacing scale (16/20/40 in use), and 4 radii (sm=10 bars, md=32 cards, device=80, full=9999). Play/pause button fill changed #fbfd82 -> #FFFFFF per user decision (icon stays black). Bound all 93 shapes on Page 1: 59 fills, 24 strokes, 4 typography, 53 radius corners, spacing on player/nav/album-info flex layouts. Fixed pre-existing dangling bindings (color.bg.primary, radius.default, typography.* now exist) and rebound the old 'Global' set references (background/surface/accent/text, rgb() format) to the new theme set — Global set remains in file but has ZERO shape references; candidate for deletion pending user OK. Validation: 0 unbound paints, 0 dangling token refs, 0 yellow remaining, player board PNG export shows no visual drift. Page-level PNG export fails with a Penpot server error (export endpoint500) — workaround is per-board export.

Cleanup follow-up: deleted the old 'Global' token set (accent/background/surface/text, rgb() format) after a final zero-reference safety check. File now has exactly one token set — 'theme' with 43 tokens. Post-deletion re-scan: 0 dangling bindings, 0 unbound paints/typography across all 93 shapes.

Layout pass complete (plan step 4, AC3): Audited all boards — nav/buttons/player/sound-wave/album-info already used flex with token-bound spacing (16/20/40). The one hand-placed container was Root Frame itself (menu/player/nav/button at raw x/y with inconsistent gaps 0/0/23). Converted Root Frame to a flex column (gap 0, align start) with per-child margins reproducing exact prior geometry, and pinned 'Devices / Phone' as an absolute backdrop (x -17, y -77). Baseline-vs-after geometry diff: zero drift on all 5 children. Normalized the odd 23px nav->button gap to 24 (on the 4px scale) and bound it to spacing.24 (button now at y 611). Verified 'markers' overlay remains absolute within the player flex column. Boards intentionally left without layout: icon internals (menu/skip-back/pause/skip-forward/pointer SVG artwork) and Devices/Phone. Validation: 0 dangling token refs, 0 unbound paints/typography; PNG exports of nav (black/white/black transport) and player (title/waveform/markers/BPM-key) confirm no visual drift. Known quirk: Penpot export_shape responses lag by one call (returns the previously requested shape) — compensate by exporting twice when verifying.

Design gaps inventory (plan step 5, AC4) — screens/states NOT yet designed in Penpot, for later UI tasks to pick up:

1. PROJECT MANAGEMENT (T-005.03): project list/home screen; create-project flow (YouTube URL + name input); rename; delete confirmation; empty state; autosave status indicator. Nothing outside the single player screen exists.
2. DIALOGS & MENUS (T-006.02): all modal surfaces — segment rename dialog, segment color picker (legacy issue #35), project naming dialog, confirm dialogs; the context menu itself (right-click on points/segments: play from here, start/end section, remove) — the menu button exists but its opened state is undesigned.
3. SETTINGS (T-006.03): settings dialog/screen behind the menu button — default subdivision, playback preferences.
4. PLAYER STATES (T-006.01): loading/extraction-in-progress state (YouTube pipeline can take seconds — needs spinner/progress on first open); audio error state (invalid URL, yt-dlp failure); no-project/initial state; playing vs paused transport state beyond the single static button (design shows pause icon = active); playback-rate indicator.
5. RESPONSIVE/DESKTOP (T-006.01): only one phone-sized screen designed (~421px screen area). Tablet/desktop layout undesigned; T-006.01 AC requires usable 375px through desktop, so the desktop arrangement (wider waveform, side panels?) is a design decision still to make.
6. WAVEFORM DETAIL (T-004.02/.03): points with the 7 subdivision types and their colors are undesigned (only generic Beat Marker lines exist, all white/grey); segments/regions with labels and colors undesigned; point/segment context-menu-open states undesigned.
7. ZOOM/MINIMAP (T-004.01): zoom controls and minimap presence/absence in the layout undesigned.

Deliberately out of scope while brand-neutral: status color usage (info/success/warning/error tokens are grey placeholders in the theme set).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Penpot design cleanup complete (4/4 ACs). TYPO PASS: 'Beat Merker' x3 -> 'Beat Marker' (only misspelling on the page). NAMING PASS: 50 auto-generated names replaced (47x 'Rectangle' bars -> 'bar', Rect-44 -> device-frame, Rect-45 -> screen, Circle-18 -> home-button); zero auto names remain. TOKEN PASS: built the 'theme' set (43 tokens: 6 primitive greys, 12 semantic colors referencing primitives with status colors as grey placeholders per user, DM Sans typography family/weights/sizes + composites typography.h2/body, 4px spacing scale, 4 radii); removed the yellow #fbfd82 active button -> #ffffff per user (monotone, brand-neutral); deleted the redundant pre-existing 'Global' set after a zero-reference check; all 93 shapes bound (fills/strokes/typography/radii/spacing), fixing pre-existing dangling bindings (color.bg.primary, radius.default, typography.*). LAYOUT PASS: converted the hand-placed Root Frame to a flex column with exact-geometry margins (baseline diff: zero drift), pinned device chrome absolute, normalized 23px gap -> 24 bound to spacing.24; icon internals and mockup deliberately left un-laid-out. AC4: 7-category design-gaps inventory recorded in notes (project management, dialogs/menus, settings, player states, responsive/desktop, waveform detail, zoom/minimap) mapped to their downstream tasks. Verification after every pass: 0 unbound paints, 0 dangling token refs, 0 'merker' hits; PNG exports of nav and player confirm no visual drift. Known environment quirks: Penpot page-level export returns 500 (per-board works), export_shape responses lag one call, and one transient backlog concurrent-edit lock (retry succeeded). Follow-up: design gaps feed T-004/T-005/T-006 work; theme tokens are the source for T-003's Tailwind theme.
<!-- SECTION:FINAL_SUMMARY:END -->
