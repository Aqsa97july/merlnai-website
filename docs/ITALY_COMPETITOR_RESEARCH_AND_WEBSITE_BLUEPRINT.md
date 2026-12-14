# Italy competitor research and Merln AI website blueprint

Research snapshot: 13 December 2026. This is a strategy and information-architecture document, not new website copy. Competitor websites are references for positioning and presentation only; Merln's services, palette, logo and motion vocabulary remain the source of truth.

## 1. What Merln is building

Merln AI is an Italian automation and AI agency that builds service solutions and custom software, including custom SaaS products (the latter is part of the current brief). The existing service catalog contains 18 named offers. Keep the site anchored on three customer jobs already present in the site: **Capture**, **Run**, and **Industry agents**. The agency should feel like one partner that can identify the process, build the appropriate software or agent, connect it to the business, and improve it after launch. Do not imply case-study results, named customers, delivery times, certifications, locations, or product availability unless Merln supplies proof.

### Service inventory to preserve

| Site group | Existing offers | Recommended destination |
|---|---|---|
| Run | Website development; AI mobile app development; AI ERP systems; AI business management systems; CRM development and automation | Websites & Apps; Business Systems; CRM & Sales Automation |
| Capture | AI voice agents (inbound and outbound); AI website chatbots; WhatsApp AI for clinics; WhatsApp AI for ecommerce and B2B distributors; personal AI assistants on WhatsApp; Meta campaign lead management; social media automation | Voice Agents; Website Chatbots & Lead Capture; WhatsApp Assistants; Lead Operations |
| Industry agents | Restaurant operations manager; retail store manager; Shopify store manager; warehouse and distribution manager; logistics and delivery manager; clinic operations assistant | Industry Agents overview plus one page per vertical |

The current six solution groups already combine the 18 services in `src/i18n/en.ts` and `src/i18n/it.ts`. Keep the visitor-facing grouping compact; expose the 18 specific offers in the relevant detail pages and navigation, not as 18 equal-weight homepage tiles.

## 2. Competitor website review

These are Italian companies or companies explicitly serving the Italian market, selected because their public sites overlap with AI automation, custom software, agents, or SaaS. The review focuses on site structure and messaging, not independent verification of their claims.

### JC SRL — Turin, AI automation and custom software

The site leads with a concise agency promise, then shows proof-style figures, a four-step consulting-to-support process, service links, FAQs, and a contact action. This makes the end-to-end relationship legible quickly. Its services span well beyond Merln's catalog, so Merln should keep its own sharper focus and avoid borrowing unrelated offers. [JC SRL website](https://jcsrl.com/en)

### Lumentic — agentic services and products

The home page distinguishes products from transformation services, names concrete use cases, explains the company's point of view, introduces the team, and offers contact. The separation between product and client work is especially relevant to Merln's service-plus-custom-SaaS model. Merln should only publish a product showcase once there is a real product to show. [Lumentic website](https://lumentic.tech/en)

### Faraday AI Studio — Rome, broad AI studio

The site explains several different kinds of work, clarifies when a chatbot, automation, agent, or custom software is appropriate, covers integrations and delivery steps, and answers difficult buyer questions such as data handling and project timing. This builds trust by helping a buyer choose the right intervention. Merln can adapt the decision-support approach while keeping answers factual and avoiding unsupported security or compliance claims. [Faraday AI Studio website](https://www.faraday.it/en)

### Innovation Minds — AI automation, apps and software

The homepage starts from recognizable operational problems, shows interface-like examples, separates capabilities and verticals, and includes results with an explicit context statement. Its example UI makes abstract automation easier to picture. Merln can use its existing scenes and animated diagrams for that explanatory role, and should only add quantified outcomes when it has attributable evidence. [Innovation Minds website](https://www.innovationminds.it/en)

### Cross-site patterns worth applying

- State the business problem and the service outcome before explaining AI terminology.
- Show the delivery path, not only a grid of capabilities.
- Help visitors distinguish agent, chatbot, automation, and custom software through plain-language examples.
- Make integrations and handoffs visible so the visitor can picture the service inside an existing operation.
- Give every major offer a dedicated, indexable destination and a clear enquiry path.
- Treat proof carefully: show real product screens, named clients, numbers, or testimonials only after Merln can substantiate and approve them.
- Many competitor sites list a very broad menu. Merln's differentiation opportunity is a clear, organized catalog rooted in its 18 offers and a memorable visual system rather than a longer service list.

## 3. Proposed website map

Build in Italian and English with matching page structure and localized copy.

1. **Home** — positioning, three jobs, explanation of services plus custom product work, process, selected proof when available, FAQs, primary contact CTA.
2. **Solutions** — browse by Capture / Run / Industry agents, with links to six solution families.
3. **Solution family pages** — Voice Agents; WhatsApp Assistants; Lead Capture; CRM & Sales Automation; Business Systems; Websites & Apps.
4. **Industry Agents** — overview plus Restaurants, Retail, Shopify, Warehouse & Distribution, Logistics & Delivery, and Clinics pages.
5. **Custom Solutions** — bespoke workflows and software, including custom SaaS product development as described by the agency; discovery-to-launch process and fit criteria.
6. **Products** — publish only when Merln has an actual SaaS product ready to present. Until then, custom SaaS work belongs under Custom Solutions; do not create an empty product catalog.
7. **About** — team, principles, and real company facts only.
8. **Insights** — useful articles mapped to actual offers; article pages with author/date and source discipline.
9. **Contact** — short qualification form, clear response expectation once confirmed, and any approved booking option.
10. **Legal and utility** — privacy, cookie policy, terms, accessibility, sitemap, and localized 404.

Navigation should make the two engagement paths obvious: **Explore services** and **Build something custom**. A persistent contact CTA remains available, but the header should not turn into a full list of 18 items. A mega-menu can expose three groups, with selected family links and a “custom project” action.

## 4. Home page: section-by-section blueprint

| Order | Section and purpose | Content structure | Visual and motion direction |
|---|---|---|---|
| 1 | **Hero — make the offer clear in five seconds** | One direct H1 about AI systems that capture customers and run business processes; short explanation that Merln also builds custom software/SaaS; primary CTA to contact; secondary CTA to explore services. | Use the existing wireframe ring / particle scene as a restrained backdrop. Keep text readable, scene off the text column, and use a static fallback on reduced motion or low-power devices. Instrument Sans, Pearl/Ink/Plum/Lilac only. |
| 2 | **Outcome strip — make the pain tangible** | A concise rotating sequence around unanswered calls, delayed replies, missed follow-ups, and manual operations, using only themes already reflected in site copy. | Reuse split-flap as a short, user-triggered or scroll-entered moment. Pause when off-screen; announce the full sentence once to assistive tech. |
| 3 | **Problems Merln addresses** | Four compact pains: missed calls, slow message response, leads without follow-up, and fragmented/manual operations. Lead with concrete scenarios. | Bento cards with subtle reveal and one small icon/line illustration per card. No continuous glow on every card. |
| 4 | **Three ways Merln helps** | Capture; Run; Industry agents. Each card says who it helps and links to the related services. | Existing glass cards/tilt can be retained at low intensity, with tilt disabled for touch and reduced motion. Gradient mesh can drift slowly behind the section and stop off-screen. |
| 5 | **Service picker** | Six family cards: Voice Agents; WhatsApp Assistants; Lead Capture; CRM & Sales Automation; Business Systems; Websites & Apps. Each has a specific outcome and a detail-page link. | Use existing isometric tiles or clean schematic UI cards; animation communicates the service, not decoration. |
| 6 | **Custom software and SaaS** | Explain that Merln can design and build bespoke software and SaaS products around a business need. Separate client-specific projects from Merln-owned products; link to Custom Solutions or Products when appropriate. | A responsive product-interface composition using real, approved screens when available; before then, label any interface artwork as illustrative. Use blueprint line draw once on entry. |
| 7 | **Industry scenarios** | Six tiles for the exact vertical catalog: restaurants, retail, Shopify, warehouse/distribution, logistics/delivery, clinics. Link each to its own page. | Reuse the six service-specific scene concepts in `DESIGN_PROMPTS.md` (restaurant art-deco, retail split-flap, Shopify pixel, warehouse wireframe, logistics blueprint, clinic mesh). Keep each as a small interactive preview, not six competing hero animations. |
| 8 | **How a project works** | Discover process → map workflow and systems → agree scope → build and integrate → review and improve. Use only steps Merln confirms it actually follows. | Existing blueprint connector/step cards. Draw the line on intersection, not on every scroll event. |
| 9 | **Evidence / work examples** | Real demonstrations, screenshots, outcomes, client quotes or pilot results. Omit the entire proof block until at least one permissioned and verified example exists; do not fabricate metrics. | Product demos should be short and user-controlled; provide still-image fallback and captions. |
| 10 | **Trust and operating principles** | Use existing principles: people-first handover, transparent AI disclosure, and fit-for-purpose solutions. State data, security, hosting, and legal details only from approved facts. | Quiet dark/light contrast block, no dramatic effects. |
| 11 | **FAQ** | Answer scope, channel/system fit, human handover, custom development, project scoping, and what happens when AI is not suitable. Keep answers aligned with approved operating facts. | Native accessible accordion; no forced scroll-jacking. FAQ schema only for visible answers. |
| 12 | **Closing CTA** | Invite the visitor to describe one process that loses time or customers. Link to contact. | Reuse the existing liquid morph as a single ambient accent, paused off-screen and disabled for reduced motion. |

## 5. Detail-page template

Use one flexible template for the six families and six industry pages. The page should identify the context quickly and avoid padding copy just to fill a layout.

1. Breadcrumb and specific H1.
2. One-line problem statement and outcome.
3. Animated service scene or UI example, with a still alternative.
4. “How it works” sequence: customer input → AI/software action → system update or human handoff.
5. What the customer gets: three concrete deliverables or behaviors, drawn from approved service details.
6. Fit and boundaries: what the solution handles and where a person stays involved, using confirmed facts.
7. Relevant systems or channels only when confirmed for that offer.
8. Related service links and a single contact CTA.
9. Localized FAQ where useful, breadcrumbs and appropriate Service structured data.

Create internal detail pages from the exact service catalog; do not imply all 18 are already productionized or available as off-the-shelf products. For broad capabilities such as websites, mobile apps, ERP/business systems, and CRM, explain the custom scope without promising a standard feature set.

## 6. Motion system using existing project references

The repo's actual motion vocabulary is richer than the active `src/pages/animations.astro` test: the page currently contains a GSAP heading reveal test, while `Home.astro`, `src/scripts/`, and `docs/DESIGN_PROMPTS.md` document the existing styles and service scenes.

### Retain and assign with purpose

- **Wireframe 3D / particles:** one hero identity scene.
- **Kinetic type:** headings or one short explanatory phrase; keep copy present without JavaScript.
- **Split-flap:** one short outcome statement or the retail manager concept.
- **Glass / tilt:** selected service cards; pointer-only and subtle.
- **Blueprint draw:** project steps, logistics route, or integration flow.
- **Isometric tiles:** ERP/business systems and industry overviews.
- **Liquid morph:** a single brand accent, not repeated across every section.
- **Gradient mesh:** clinic/industry context or one background area.
- **ASCII torus and neon/holographic styles:** reserve for small, carefully chosen moments; don't run multiple high-paint loops in one viewport.
- **Other concepts in `DESIGN_PROMPTS.md`:** comic-book, art-deco, pixel-art, clay, and particles can decorate the exact service scenes for which they were designed.

### Interaction and performance guardrails

- Prefer transform/opacity and event-driven playback; avoid endless box-shadow/background-position/path morphing where a one-shot effect communicates the same thing.
- Pause canvas, ASCII, timers, and SVG animation when off-screen; stop work in hidden tabs.
- Honor `prefers-reduced-motion`, data saver, and small/low-power device fallbacks.
- Keep a no-JavaScript reading path and ensure the page's meaning is never carried only by animation.
- Keep animation away from headlines, controls, and form fields. Motion must not delay the first useful message or contact action.
- Use GSAP only where timeline sequencing adds value; use CSS/Web Animations for simple reveals. The repository is Astro today, so avoid adding an animation framework solely for a heading reveal.

## 7. Design direction and technical recommendation

### Brand boundaries

- Palette: Pearl `#F4F1F3`, White `#FFFFFF`, Aubergine Ink `#241A2B`, Plum `#6B3F73`, Lilac Mist `#B79BB8`.
- Logo: use supplied brand assets and the correct light/dark variant; don't redraw or recolor beyond provided variants.
- Typography: self-hosted Instrument Sans from the brand kit.
- Keep the motion vocabulary within the existing documented system. Do not import competitor palettes, stock imagery, icon styles, logos, copy, or claims.

### Stack

The repository is already an Astro project with localized pages and reusable components. Recommended path: keep Astro as the site framework for fast static rendering and SEO; add React components only for interactive demos or complex motion that benefits from React; use GSAP selectively for coordinated, high-value timelines. Node.js is a server runtime, not a frontend choice: introduce a small Node/serverless endpoint only if the form or product needs server-side behavior. If Merln later builds an actual SaaS app, choose its app architecture separately from the marketing site so the marketing experience remains lightweight.

## 8. Phased implementation plan

1. **Strategy and content lock:** approve Italian-first sitemap, service names, custom SaaS positioning, claims, proof assets, CTA and facts.
2. **Information architecture and design system:** revise header/menu, page templates, layout primitives and animation guardrails in both languages.
3. **High-intent pages:** homepage, solutions index, six family pages, six industry pages, custom solutions, contact.
4. **Proof and content:** real project stories/product demos and articles once approved material exists.
5. **Motion/performance pass:** tune the existing effects per breakpoint, interaction state, visibility, and reduced-motion behavior.
6. **SEO, accessibility, launch readiness:** localized metadata and internal linking, verified structured data, accessible forms/menus, browser testing, and company/legal facts.

## 9. Decisions and assets needed before final copy/design

- Confirm how Merln describes the custom SaaS engagement and whether the agency-owned products page should launch later.
- Identify priority buyer types and the first 2–3 service lines to feature most prominently.
- Supply approved proof: demos, pilot outcomes, screenshots, customer quotes, or case studies.
- Confirm actual delivery steps, contact response expectation, integrations, hosting/data statements, and support model.
- Choose the primary conversion action (contact form, booking, or both) and connect it to a working destination.
- Fill company/legal facts listed in `docs/FACTS_NEEDED.md` before launch.

## Sources

- [JC SRL — AI & Automation](https://jcsrl.com/en)
- [Lumentic — Agentic company](https://lumentic.tech/en)
- [Faraday AI Studio](https://www.faraday.it/en)
- [Innovation Minds](https://www.innovationminds.it/en)
- Internal sources: `src/i18n/en.ts`, `src/i18n/it.ts`, `src/data/services.ts`, `src/views/Home.astro`, `src/pages/animations.astro`, `docs/DESIGN_PROMPTS.md`, `brand/README.txt`, `brand/05-colors-and-fonts/colors.json`.
