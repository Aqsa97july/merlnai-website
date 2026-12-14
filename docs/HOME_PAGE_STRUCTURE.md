# Merln AI homepage structure

Homepage-only design blueprint. This uses the Merln brand kit and the service catalog already in the site. Competitor research informs the way the story is explained; it does not supply Merln's claims, copy, visuals, or services.

## Homepage goal

In the first screen, a business owner should understand that Merln builds AI services and custom software that help capture customer enquiries and run business operations. The page should then show what that means, how the work fits together, and how to start a conversation.

**Primary action:** describe a business process / contact Merln.
**Secondary action:** explore the services.
**Audience:** businesses considering an AI agent, automation, business system, app, or custom SaaS product.
**Languages:** Italian and English, with equivalent structure and localized wording.

## Visual system

- **Page base:** Aubergine Ink `#241A2B` and Deep `#1B1221`.
- **Main text:** Pearl `#F4F1F3`; use White `#FFFFFF` for crisp surface contrast.
- **Accent text, diagrams, focus and linework:** Lilac Mist `#B79BB8`.
- **Primary action fill and restrained glow:** Plum `#6B3F73`, with Pearl text.
- **Type:** Instrument Sans, already self-hosted in the project.
- **Logo:** supplied Merln logo variant with correct contrast on dark backgrounds.
- **Surfaces:** deep tonal panels, fine Lilac borders, restrained glass treatment; 28px outer radius and 14px inner radius per tokens.
- **Avoid:** new colors, gradients that move continuously across the whole page, stock AI imagery, generic robot stock art, metrics without evidence, competitor branding or copied page compositions.

## Page structure

| # | Section | Layout and content hierarchy | Visual treatment and interaction |
|---|---|---|---|
| 1 | **Header** | Logo; Solutions menu grouped as Capture / Run / Industry agents; Custom Solutions; About; language switch; Contact CTA. | Floating dark glass pill, becomes more opaque on scroll. Use the existing header system. Keep a clear 44px touch target and a keyboard-operable menu. |
| 2 | **Hero** | Small Merln eyebrow; one H1 that explains the outcome; 1–2 line supporting text naming customer conversations, operations, and custom software; primary contact CTA; secondary services CTA. | Editorial two-column composition: copy left, one large abstract “intelligence system” visual right. Reuse the wireframe ring as a subtle brand motif, with the headline area kept clear. Use kinetic type as a short entrance, never as the only readable form of the text. |
| 3 | **Signature animation: Signal → action** | A compact, explanatory diagram showing a customer call, WhatsApp message, or web enquiry moving through an AI assistant, then into an appropriate business action such as follow-up, appointment, or CRM update. Include a small note that the illustration is a concept of the service flow. | Purpose-built SVG/canvas scene; details below. Use Plum for the signal, Lilac for active routing, Pearl for nodes, and Ink surfaces. User-controlled replay; pause off-screen and on hidden tab; static diagram under reduced motion. |
| 4 | **The friction today** | Four short problem cards: unanswered calls, slow replies, forgotten follow-up, fragmented/manual operations. Use current site problem statements, with concise wording in both languages. | 2×2 bento layout. Reveal each card once as it enters view. A single highlighted card may use a soft Lilac edge; no four-card glow loop. |
| 5 | **Three ways Merln helps** | Three large cards: **Capture** (voice, WhatsApp, website chat and lead follow-up); **Run** (CRM, ERP/business systems, websites and apps); **Industry agents** (the six named verticals). Each card has one outcome sentence and a link to its relevant solutions. | Three-part connected system illustration or three tonal panels joined by a thin Lilac route line. Glass effect stays subtle; disable pointer tilt for touch input. |
| 6 | **Service families** | Six clickable family cards: Voice Agents; WhatsApp Assistants; Lead Capture; CRM & Sales Automation; Business Systems; Websites & Apps. Mention specific catalog items inside each family page. | A structured 3×2 grid on desktop, one column on mobile. Each card has a distinct static mini-diagram and a small hover/focus response. Avoid turning all 18 offers into equally weighted cards. |
| 7 | **Custom software and SaaS** | Explain that Merln also builds bespoke software and custom SaaS products around a business need. Link to Custom Solutions. Make clear the page is about building for a client's product idea; a Merln-owned product showcase can be added when one is ready. | Product-interface mockup framed as an illustrative concept until real approved screens exist. Blueprint draw connects interface areas once on entry. CTA: discuss a custom build. |
| 8 | **Industry use cases** | Six tiles: clinics, restaurants, retail, Shopify, warehouse and distribution, logistics and delivery. One sentence each drawn from the existing catalog; link to the related detail page when built. | Use existing scene concepts from `DESIGN_PROMPTS.md`: calm mesh, art-deco, split-flap, pixel, wireframe 3D, blueprint. Keep each scene as a small visual thumbnail with no competing loops. |
| 9 | **How an engagement works** | Three existing stages: Listen → Build → Launch and refine. Describe each from current homepage copy. Add custom project scoping only if confirmed as part of the real process. | Blueprint line draws once to connect three numbered stages. On small screens, use a vertical line and avoid pinning or scroll-jacking. |
| 10 | **Work / product evidence** | A case study, working demo, or product screenshot only when Merln has approved real material. Show the problem, what was built, and verified result; label pilot/demo status accurately. | One featured example with image/video controls. If no evidence is ready, omit the section rather than using invented stats or fake logos. |
| 11 | **Principles and FAQ** | Reinforce human handoff, transparency when a customer interacts with AI, and choosing a suitable solution. FAQ uses current site questions, but remove or hold any answer containing an unresolved bracket such as data hosting. | Quiet, spacious text panel and native accordion. FAQ structured data must match visible answers exactly. |
| 12 | **Closing CTA** | One focused prompt to tell Merln where time or customers are being lost; contact CTA. Keep the existing call-to-action idea, subject to confirming duration and booking behavior. | Pearl/Lilac visual marker over dark surface; reuse the liquid blob only as a low-opacity accent, paused off-screen. |
| 13 | **Footer** | Logo, concise description, Solutions, Custom Solutions, About, Contact, language-specific legal links and social links only when confirmed. | One dark boxed footer with clear hierarchy and no extra animation. |

## Signature animation: Signal → action

### Why this animation

The competitor review repeatedly showed the value of making abstract AI work visible through process steps, integrations, and interface examples. Use that insight to explain Merln's own catalog with a distinct flow diagram, rather than adding another decorative loop. This combines the existing blueprint-line and wireframe visual language with the message-handling offers already listed on the site.

### Storyboard

1. A small signal appears at the left: **Call**, **WhatsApp**, or **Website enquiry**. It can cycle between labels only when motion is allowed; the labels remain understandable as a static list.
2. The signal travels along a Lilac path into a central assistant node.
3. Three concise labels appear around the node: **Understand**, **Route**, **Follow up**. These illustrate a service pattern, not a guarantee every build uses all three steps.
4. A route continues to one or two outputs: **Appointment**, **Team handoff**, **CRM update**. The output is a schematic example of the named catalog capabilities.
5. The flow settles into a clear static end-state with a link to Explore services.

### Motion behavior

- 5–7 seconds total; one pass when the section becomes visible. Provide a replay button.
- Animate SVG `stroke-dashoffset`, `transform`, and `opacity`; avoid a permanent canvas loop for this explanatory graphic.
- Stop when the section leaves the viewport or the tab is hidden.
- Under `prefers-reduced-motion`, show the full diagram immediately and keep the same labels and connections.
- At mobile widths, stack input → assistant → output vertically; preserve the same story without shrinking type.
- Provide an accessible text description and do not expose rapid-changing labels to screen readers.
- No customer data, brands, integrations, or product screenshots appear in the concept animation.

## Recommended hero copy shape

Keep the exact line to be finalized in the existing English and Italian copy files, but structure it as:

> **H1:** Business outcome + AI systems / custom software.
> **Support:** What Merln handles across customer enquiries and operations.
> **Primary CTA:** Tell us what you want to improve.
> **Secondary CTA:** Explore the services.

This avoids making an unsupported promise such as “always running” or implying a specific result before Merln has proof. Current copy can be revised against this structure while retaining the approved service vocabulary.

## Responsive and accessibility rules

- Desktop hero: copy and visual share the width; visual sits outside the headline measure.
- Tablet: simplify the hero diagram and use two-column cards only where text remains comfortable.
- Mobile: stack everything; show the hero visual above or beside the copy without overlap; service cards become a single-column list.
- All meaningful information exists as text. Decorative scenes are hidden from assistive technology.
- Preserve visible focus indicators, keyboard navigation, descriptive CTA labels, sufficient contrast, and reduced-motion behavior.
- Reveal animations must default to visible if JavaScript fails. Animation must not block the hero copy or contact CTA.

## Mapping to the current project

The current homepage already contains the dark bento layout, hero wireframe, flap, problem cards, Capture/Run/Industry pillars, blueprint process, industry tiles, custom-solutions section, FAQ, and closing CTA. This structure refines their order and gives each effect a job. The active `src/pages/animations.astro` is currently only a GSAP heading test; it is not the full motion inventory. Existing homepage effects are in `src/views/Home.astro`, `src/styles/effects.css`, and `src/scripts/`.

For this marketing homepage, keep Astro as the page framework. Use SVG/CSS or Web Animations for the signal-flow scene; GSAP is optional if the sequence needs a coordinated timeline. React is only necessary if a genuinely interactive experience needs it, and Node is only needed for server-side functions such as a form endpoint.

## Research references

- [Faraday AI Studio](https://www.faraday.it/en): process explanation, integration context, and clear distinction between chatbot, agent, automation, and software.
- [Innovation Minds](https://www.innovationminds.it/en): interface examples that make AI services tangible.
- [JC SRL](https://jcsrl.com/en): clear delivery sequence and direct contact path.
- [Lumentic](https://lumentic.tech/en): visible distinction between client services and actual products.

These are structural observations only. Merln's section design, writing, graphics, palette, and animation implementation should remain original and use only Merln's approved material.
