# MERLNAI hero motion assets

The home hero uses `merln-hero-desktop.mp4` as a full-bleed background when motion is allowed. It loads only while the hero is near the viewport, pauses when the hero leaves view or the tab is hidden, and is not fetched for reduced-motion or data-saving users. The live HTML/SVG signal-flow scene remains visible as the static fallback, including when playback fails.

Place the approved Higgsfield exports in this directory using these names:

- `merln-hero-poster.webp` — desktop poster and static fallback.
- `merln-hero-mobile-poster.webp` — optional portrait/mobile poster.
- `merln-hero-desktop.webm` and `merln-hero-desktop.mp4` — desktop video exports.
- `merln-hero-mobile.webm` and `merln-hero-mobile.mp4` — optional, smaller mobile exports.

The site checks which files exist at build time. It only renders the hero video when the desktop poster and at least one desktop video format are present; absent files never become broken network requests. Mobile video exports override desktop sources at widths up to 760px.

## Export direction

- Keep the MERLNAI aubergine, pearl and lilac palette, soft dimensional light, and deliberate camera drift consistent across shots.
- Show a connected system resolving a customer request into a useful next action. Do not bake copy, logos, CTAs or UI text into footage; the real website mark and all copy stay live HTML/SVG.
- Use a seamless 6–10 second loop with no abrupt camera reset. Export a 16:9 desktop master and a portrait-safe mobile crop.
- Prefer WebM (VP9) plus H.264 MP4 fallback. Keep the desktop file under 4 MB and mobile under 1.5 MB when practical; preserve enough detail to avoid visible banding in dark areas.
- Export the poster from a representative, low-motion frame as WebP. The poster remains visible under reduced motion, data-saving mode, and video playback failure.

Videos use muted inline playback, load only near the viewport, pause when away from it, and are not fetched for reduced-motion or data-saving users. The native animated system diagram remains the fallback until the exports are supplied.
