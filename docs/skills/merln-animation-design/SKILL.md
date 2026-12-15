---
name: merln-animation-design
description: Plan and implement animation scenes and motion in the Merln AI website. Use when adding, changing, or polishing animation in an Astro page, component, or scene.
---

# Merln animation design

Create motion that makes a business process easier to understand and feels native to Merln's dark, calm visual identity. This project skill adapts Taste Skill's art-direction-first workflow and section-by-section thinking to the existing Merln website. It does not replace the project's instructions in `CLAUDE.md`.

## Before changing code

1. Read `CLAUDE.md`, the relevant page and its components, and the motion rules in `src/styles/effects.css` and `src/styles/global.css`.
2. Identify the scene's single purpose, where it appears, and what a visitor should understand from it. Keep decorative motion secondary to readable page content.
3. Check the animation styles already assigned to the page/section. Preserve the current style and avoid repeating the same style in adjacent sections. Do not add a new style just to add novelty.
4. Inspect existing scene modules, utilities, and package dependencies before implementing. Extend the smallest relevant component or module; do not add another animation library.
5. Sketch the visible states and the static fallback before writing the animation. Keep labels and interface text as real HTML/SVG, never baked into raster or video artwork.

## Merln art direction

- Use the approved Pearl palette: Aubergine Ink `#241A2B`, Lilac Mist `#B79BB8`, Pearl `#F4F1F3`, Plum `#6B3F73` for fills only, and the established dark neutrals. Read tokens from `src/styles/tokens.css`; do not invent new brand colours.
- Keep the composition restrained, dimensional, and legible. Motion should clarify a signal, handoff, decision, or outcome rather than act as decoration without meaning.
- Keep scenes inside their existing box/artwork area. Do not let motion take over page copy, navigation, or calls to action.
- Use the existing logo robot rig and generic service glyphs. Never introduce stock robots, mascots, or platform logos into scenes.
- Do not introduce fake numbers, counters, client names, or implied performance claims. Use abstract bars and neutral labels.

## Implementation requirements

- Preserve a complete readable static state when JavaScript is disabled or unavailable. Decorative layers must be `aria-hidden="true"`; information needed to understand the page must remain in semantic HTML.
- Respect `prefers-reduced-motion`: show a stable visual state, do not autoplay loops or scroll scenes, and avoid requiring motion to reveal information.
- Animate `transform` and `opacity` where possible. Preserve layout dimensions so animation does not cause CLS.
- Canvas/ASCII/continuous scenes must stop when off-screen and when `document.hidden`; use existing helpers such as `src/scripts/util.ts` when they fit.
- Keep work within the existing JavaScript and per-scene budgets in `CLAUDE.md`. Load heavy or optional scene code only where the project already does so.
- Keep keyboard interactions and focus states intact. Hover must not be the only way to trigger or understand a meaningful state.
- For any video scene, follow `public/assets/motion/hero/README.md`: retain the poster/fallback, avoid fetching for reduced-motion or data-saving users, and pause away from the viewport.

## Finish

Review the page at desktop and mobile sizes, including the reduced-motion state. Follow `CLAUDE.md` for the project's visual review expectations and run only checks requested for the task. Report what the motion communicates, its fallback, and any limitations.
