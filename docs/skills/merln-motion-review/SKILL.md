---
name: merln-motion-review
description: Review existing Merln AI website animation for art direction, accessibility, performance, and responsive behavior. Use when auditing or finishing a motion change.
---

# Merln motion review

Review motion as a real rendered part of the page, not only as source code. This project skill adapts Taste Skill's browser-check and finish-review approach to the Merln site's established visual system and accessibility requirements.

## Review sequence

1. Read `CLAUDE.md` and identify the page's intended motion style, palette, and animation budget.
2. Trace each animated element to its static fallback and source of content. Check that copy, controls, labels, and essential meaning remain real and accessible.
3. Inspect reduced-motion behavior, animation lifecycle, and interaction behavior in the source.
4. When the task calls for visual verification, render the changed page in a real browser at the project's requested viewports. Compare desktop and mobile, then repeat with reduced motion enabled. Look for clipped art, empty frames, overlap with copy, layout shifts, weak contrast, and motion that obscures reading.
5. Check that off-screen and hidden-tab scenes stop work, and that fallback behavior remains useful when canvas/WebGL is unavailable.
6. Report findings with file/line references and severity. Fix issues in scope; state clearly when a visual or runtime behavior could not be verified.

## Merln review checks

- Motion serves the content and stays within its assigned box; adjacent sections do not accidentally repeat a style.
- Palette use follows `src/styles/tokens.css`; Plum is not used for text on dark backgrounds.
- Reduced motion leaves an understandable stable frame and disables autoplay/scroll-driven movement.
- Decorative animation is hidden from assistive technology; meaningful content has accessible HTML text and controls.
- Continuous animation pauses off-screen and when the tab is hidden.
- No fake numbers, broken media requests, new unapproved dependencies, or visible layout shift were introduced.
- Small screens remain readable and the motion does not cover text, focus indicators, or tap targets.

Do not claim a check passed unless it was actually run. Do not add or run tests unless the user asks for verification.
