# Nero System Agent — premium product website implementation plan

## 1. Goal and success criteria

Build a polished, premium-feeling, responsive marketing website for distributing **Nero 1.0.0**, using the attached product archive as the factual and visual source of truth.

The finished site should:

- explain Nero as a local/offline-first desktop AI system agent, not merely a chatbot;
- lead visitors toward downloading the Windows installer;
- support complete **Kazakh, Russian, and English** UI/copy through an in-page language switcher;
- present Free / Pro / Max as plan concepts without inventing prices;
- feel credible and expensive through typography, spacing, motion, and product visualization rather than excessive gradients or generic “AI” styling;
- use only claims supported by the supplied README and product documentation;
- work well from small mobile screens through large desktop displays;
- contain no dead controls, placeholder copy, fake customer counts, fake testimonials, or invented benchmark statistics.

## 2. Product facts and supplied materials to use

Use the attached archive only as a source of product facts and brand assets; do not add the application source tree to the website repository.

Extract and copy into `public/nero/`:

- `nero/static/assets/logo-nero.png` as the brand mark;
- `nero/static/assets/nero-circle.webm` as the hero’s authentic Nero orb/signal animation.

Base marketing copy on these verified product capabilities:

- Windows-first local desktop AI assistant, version 1.0.0;
- Chat, Pro, and Agent modes;
- local models through Ollama, with optional online APIs and web search;
- agent control of apps, windows, files, terminal, mouse, and keyboard;
- visible agent work through cursor movement, target frames, captions, and plan HUD;
- approvals for risky actions, stop controls, checkpoints, protected secret paths, and optional OS isolation;
- CLI integration through the `nero` command;
- Kazakh, Russian, and English support;
- connectors for tools such as GitHub, files, web search, databases, Notion, Slack, and custom MCP servers;
- models are not bundled; customers install Ollama and pull a model, or configure an online API.

Use the verified installer URL from the supplied `version.json` for all primary download actions:

`https://github.com/Gemaxoff/Nero/releases/latest/download/NeroSetup-1.0.0.exe`

Download links should use normal external anchors and a download-oriented label. Do not falsely imply that download completion can be detected.

## 3. Visual direction

Follow the supplied Nero brand guide:

- metaphor: a quiet signal in a void;
- dark-first zinc monochrome palette;
- canvas around `#0c0c0e`, elevated surfaces in subtle zinc shades, near-white type;
- one restrained dusty-rose tint sampled from the supplied logo may be used only for the orb/logo atmosphere and tiny state accents, not as a second loud brand color;
- Inter via a public Google Fonts CSS import, with system sans fallbacks;
- 8 / 12 / 16 / 22 px radius family;
- 120–200 ms interactions and longer, very subtle ambient hero motion;
- avoid bright blue “AI” accents, heavy neon glow, glass everywhere, rainbow gradients, serif editorial styling, and generic stock photography.

Create a high-end visual composition with:

- a calm near-black background with a barely visible radial signal field and fine grid/noise treatment made in CSS;
- generous whitespace, thin hairline borders, controlled shadows, and strong type scale;
- a centered hero composition where the real Nero orb video is framed as a live system signal;
- a refined product mockup assembled in React/CSS from factual Nero UI states (plan, approval, terminal action), rather than pretending to show an unavailable screenshot;
- concise labels, small technical metadata, and tasteful monospaced details to create software credibility.

All animations must respect `prefers-reduced-motion`.

## 4. Information architecture and content

Implement a single-page landing site with anchored navigation.

### Header

- compact Nero logo + “Nero” wordmark;
- anchors: Product, Capabilities, Safety, Plans, FAQ;
- KK / RU / EN language selector;
- primary “Download for Windows” action;
- responsive mobile menu with accessible open/close state and keyboard behavior;
- subtle sticky/background transition after scrolling.

### Hero

- concise eyebrow identifying Nero 1.0.0 as a local system agent;
- premium headline centered on the idea that the computer can understand a goal and carry it out;
- supporting text explaining local-first operation and user-controlled actions;
- primary Windows download button and secondary “See how it works” anchor;
- small truthful requirements note: Windows-first, Ollama/local model or online API, models not included;
- authentic animated Nero orb/video with a CSS fallback around the logo when autoplay/video is unavailable;
- adjacent or layered “live task” product visualization showing a short three-step plan, current action, and an approval card.

### Trust / positioning strip

Use non-numeric, factual proof points rather than fake metrics:

- Local-first;
- Visible actions;
- Approval before risk;
- KK / RU / EN;
- Windows 10/11 positioning only if copy is phrased as Windows-first rather than inventing an unsupported exact compatibility promise.

### “Not just chat” capabilities

A premium asymmetric bento grid covering:

- System Agent — opens apps, sees the screen, clicks/types, manages files;
- Project Agent — reads and edits project files, runs approved terminal commands, creates checkpoints;
- Nero CLI — works from VS Code or any terminal with `nero`;
- Local & online models — Ollama locally, optional online API;
- Connectors — GitHub, web, files, databases, Notion/Slack, custom MCP;
- Voice/output and floating assistant widget, described conservatively to match the archive.

Each card uses a simple custom inline SVG symbol or CSS visualization; do not introduce a large icon dependency solely for decoration.

### “How Nero works” interactive showcase

Create a three-tab/pill sequence:

1. Ask in natural language;
2. Nero creates and displays a plan;
3. You approve sensitive actions and can stop at any time.

The selected step updates a polished product panel with translated text and subtle transitions. Controls must be keyboard accessible and expose appropriate ARIA tab semantics.

### Safety section

Present safety as a first-class product advantage, not fine print:

- risk-based approvals;
- visible Plan HUD and Stop/Esc controls;
- protected credential/secret locations;
- checkpoints and undo;
- optional sandbox/isolation modes;
- local processing by default, with online features only when enabled.

Include one restrained approval-card visualization, clearly styled as an interface example rather than a live security scan.

### Modes / use cases

Three clear cards for:

- Everyday work: summarize, organize, interact with apps and documents;
- Developer workflow: inspect code, edit files, run tests, use CLI;
- Research and connected work: optional search and MCP connectors.

Keep examples realistic and do not promise fully autonomous handling of purchases, secrets, or administrator actions.

### Plans

Display **Free / Pro / Max** in a balanced comparison area without prices.

- Mark one plan as the recommended path only if the archive supports plan hierarchy; use “Popular” language rather than fabricated sales data.
- Use broad plan descriptions and avoid inventing detailed quotas or feature restrictions absent from the source.
- Free CTA: “Download Nero.”
- Pro/Max CTA: “Learn about access” or “View options,” linking to the same download/release path or a clearly non-purchasing contact/FAQ anchor rather than a fake checkout.
- Add a short note that exact licensing/access details are shown in the app and may depend on the current release.

### Setup / requirements

A concise, numbered setup path:

1. Download and install Nero;
2. Install Ollama and pull a compatible model, or add an online API;
3. Open Nero and choose a mode.

State clearly that model weights and third-party API usage are not included with Nero.

### FAQ

Accessible accordion with 5–7 factual questions:

- Does Nero work offline?
- Are AI models included?
- Which operating system is supported first?
- Can Nero control my computer without permission?
- Which languages are available?
- Can developers use it in a terminal?
- Where are online/API keys handled?

### Final CTA and footer

- strong final download prompt;
- version 1.0.0 metadata and Windows installer label;
- footer links/anchors for Product, Safety, Plans, FAQ, Privacy, and License;
- Privacy and License should open lightweight translated disclosure dialogs or anchored disclosure content sourced from the archive summaries, not point to missing routes;
- note proprietary licensing and third-party model/API ownership accurately.

## 5. Localization architecture

Keep localization client-side and dependency-free:

- define a typed `translations` object for `kk`, `ru`, and `en`;
- every visible marketing string, control label, ARIA label, FAQ, dialog text, and product-demo state must come from the selected dictionary;
- initialize to Kazakh as the primary market language;
- persist the user’s choice in `localStorage`;
- set `document.documentElement.lang` whenever language changes;
- avoid a partial translation where only navigation changes;
- keep product names, technical terms, and command names (`Nero`, `Ollama`, `nero`, `MCP`) consistent.

No backend or CMS is required because all product copy and interactions are static, and the download is an external release link.

## 6. Component and file approach

Keep the implementation appropriate for the small Vite project:

- `src/App.tsx`
  - page structure;
  - language state/persistence;
  - mobile navigation;
  - interactive showcase tabs;
  - FAQ accordion;
  - legal/privacy dialogs;
  - reusable small components such as `SectionLabel`, `DownloadButton`, `FeatureCard`, and `SignalIcon`.
- `src/content.ts`
  - language type;
  - complete KK/RU/EN translation dictionaries;
  - typed feature, plan, and FAQ content.
- `src/index.css`
  - Tailwind import first;
  - Google font import placed with imports at the top;
  - Tailwind v4 theme tokens and base styles inside the correct layers;
  - custom signal background, orb framing, UI mockup details, animation keyframes, focus states, dialog styling, scrollbar polish, responsive adjustments, and reduced-motion rules.
- `public/nero/logo-nero.png`
- `public/nero/nero-circle.webm`

Avoid adding routing, state-management packages, a backend, or a component library for this focused one-page site.

## 7. Interaction and accessibility requirements

- all nav and CTA links must lead to a real section or the verified installer URL;
- language selector must be keyboard operable and visibly indicate the active language;
- mobile menu must close on selection and not trap background scrolling while open;
- tabs must use `role="tablist"`, `role="tab"`, selected state, and associated panels;
- FAQ buttons must expose `aria-expanded` and control IDs;
- dialogs must use native `<dialog>` where practical, include close controls, and return focus predictably;
- all meaningful images/video must have accessible labeling or be marked decorative when nearby text provides the same meaning;
- use strong visible `:focus-visible` rings;
- maintain WCAG-friendly contrast for body and secondary text;
- avoid autoplay audio; hero video is muted, inline, looping, and non-essential;
- touch targets should be at least 44 px where possible;
- account for sticky-header offset on anchored sections.

## 8. Responsive behavior

- mobile: single-column hero, simplified product mockup, horizontally compact language switcher, collapsible navigation, stacked bento/plans;
- tablet: two-column capability layouts and balanced hero;
- desktop: wide editorial grid, asymmetric capability cards, sticky visual rhythm, max content width around 1200–1280 px;
- very large screens: preserve readable line lengths and avoid stretching cards excessively;
- no horizontal overflow at 320 px width.

## 9. Verification

After implementation:

1. Run the repository’s formatter command: `pnpm format`.
2. Run the production build: `pnpm build`.
3. Review the rendered page in the existing supervised preview at representative mobile and desktop widths; do not start another dev server.
4. Verify:
   - all three languages update every section and persist after refresh;
   - `html[lang]` updates correctly;
   - all installer CTAs use the verified release URL;
   - mobile menu, showcase tabs, FAQ accordions, and dialogs all work by keyboard and pointer;
   - the orb video has a visual fallback;
   - no content overflows at narrow widths;
   - reduced-motion mode removes non-essential animation;
   - no unsupported claims, fake metrics, fake reviews, or fabricated prices appear;
   - console has no runtime errors in normal interactions.

## 10. Out of scope

- user accounts, payments, checkout, contact-form submission, analytics, or CMS;
- hosting the installer in this Vite repository;
- modifying Nero application source from the archive;
- claiming ownership of Ollama, model weights, or third-party APIs;
- fabricating customer logos, testimonials, reviews, usage counts, performance benchmarks, or plan prices.
