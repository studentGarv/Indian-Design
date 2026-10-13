# Indian-Context Website Visual Design System

## Intent and Scope

This visual system is a **behavioral design system expressed visually**. It turns the prior research, cultural framework, UX principles, information architecture, and design philosophy into reusable visual decisions for a website used in Indian contexts.

It does not attempt to look generically “Indian.” It does not use saffron/green as default national signals, nor mandalas, rangoli, paisley, temple forms, festival decoration, or generic Indian stock imagery as shortcuts to relevance. The research supports cultural intelligence through task clarity, verifiable trust, language parity, accessible mobile use, low cognitive load, and support continuity—not decorative cultural symbolism.[file:68][file:69][file:70][file:71]

The system’s visual character is **calmly capable**: clear enough for low-friction task completion, warm enough to feel human, precise enough to support trust, and flexible enough for multiple scripts and uneven device/network conditions. “Warmth” comes from restraint, readable language, respectful feedback, and useful assistance; it does not require ornamental motifs.

## Design North Star

> **Make consequential work feel understandable, accountable, and recoverable. Make ordinary work feel fast, familiar, and respectful.**

### Visual operating principles

- **Evidence over ornament:** visual treatment must clarify a task, communicate state, prove a claim, or aid orientation.
- **Hierarchy over density:** a small screen should reveal the purpose, next action, current state, and help path without requiring visual interpretation.
- **Warmth through behavior:** use calm surfaces, humane copy, and visible recovery rather than cultural décor.
- **Language-ready by construction:** allow English, Hindi/Devanagari, and future regional scripts to expand, reflow, and remain equally legible.
- **Trust through proof:** show genuine accountability, terms, progress, receipts, and support; do not simulate legitimacy with generic badges.
- **Accessible equivalence:** no outcome, status, instruction, or trust claim may depend on color, image, motion, or a desktop-sized viewport alone.[file:70][file:71]

---

## 1. Color System

### Color philosophy

Use a restrained, high-legibility base with one deep “anchor” hue, a calm supporting hue, and limited functional accents. The palette is intentionally **not derived from flag colors, religious colors, or regional decoration**. It should make information easy to parse under bright light, on low-end screens, and across long multilingual text blocks.

The system uses color to support hierarchy and state—not to make cultural claims. Primary text, interactive controls, focus states, errors, and success states always receive explicit labels, icons where appropriate, and semantic markup in addition to color.[file:70][file:71]

### Primary palette — Anchor Navy

| Token               |     Value | Primary use                                                          | Functional purpose                                                           |
| ------------------- | --------: | -------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `color.primary.900` | `#12304A` | Primary actions, key links, high-emphasis headings on light surfaces | Creates a stable anchor for navigation, accountability, and decisive actions |
| `color.primary.800` | `#1B3D5A` | Hover/active variants, strong navigation states                      | Sustains interaction feedback without introducing a new hue                  |
| `color.primary.100` | `#E8F0F6` | Selected backgrounds, low-emphasis information surfaces              | Gives selection/state context without relying on saturated fill              |
| `color.primary.050` | `#F4F8FB` | Soft primary surface                                                 | Supports grouping and orientation                                            |

**Functional purpose:** A deep blue family gives the system a dependable control and reading anchor. `#12304A` on white has an approximately **13.57:1** contrast ratio, suitable for normal text and primary action labels.

**Psychological role:** Stability, competence, and calm attention—not luxury, bureaucracy, or aggressive urgency.

**Cultural rationale:** The prior framework finds trust should be rooted in verifiable accountability, clear outcomes, and support rather than surface polish. A restrained anchor hue provides hierarchy without importing national or religious symbolism.[file:68][file:70][file:71]

**Accessibility impact:** High contrast supports reading in bright conditions and low vision. Never use primary hue alone to indicate selected, trusted, or completed states.

**What it should not become:** A “government blue” impersonation, a bank-like claim of institutional affiliation, or an all-dark interface that makes long-form reading heavy.

### Secondary palette — Teal

| Token                 |     Value | Primary use                                                             | Functional purpose                                           |
| --------------------- | --------: | ----------------------------------------------------------------------- | ------------------------------------------------------------ |
| `color.secondary.800` | `#0D5D63` | Secondary actions, navigation emphasis, supportive interactive elements | Differentiates helpful action from the single primary action |
| `color.secondary.100` | `#DDF1F0` | Informational highlights and selected support states                    | Gives calm grouping for help and explanatory content         |
| `color.secondary.050` | `#F2FAF9` | Soft informational surfaces                                             | Separates explanatory modules from neutral content           |

**Functional purpose:** Teal provides a second functional channel for assistive, informational, or secondary actions without diluting primary-action clarity.

**Psychological role:** Approachability and steady support; it softens the system without becoming decorative.

**Cultural rationale:** The cultural framework calls for support, transparency, and low-friction guidance. A calm secondary hue can distinguish “understand” and “get help” from “commit/continue” without inventing cultural meaning.[file:69][file:70]

**Accessibility impact:** `#0D5D63` on white is approximately **7.60:1**. Pair informational state with text such as “Information,” “Help,” or “In progress”; never use teal alone to imply safety or completion.

**What it should not become:** A substitute for green “success,” a decorative aquatic theme, or a competing primary CTA color.

### Accent palette — Controlled expression

Accents may be used for content emphasis, differentiation of non-critical categories, and data visualization. They are not default action colors.

| Token                     |     Value | Suggested role                                                  | Constraint                                                 |
| ------------------------- | --------: | --------------------------------------------------------------- | ---------------------------------------------------------- |
| `color.accent.berry.700`  | `#9C2D44` | Editorial emphasis, optional featured content, categorical data | Not for destructive/error state                            |
| `color.accent.amber.800`  | `#A53F00` | Attention/amber warning, time-sensitive non-emergency state     | Always pair with explicit warning text/icon                |
| `color.accent.violet.700` | `#56459B` | Optional categorization or data series                          | Must pass contextual contrast testing                      |
| `color.accent.sky.700`    | `#246B9B` | Optional data series or neutral status                          | Not a replacement for links unless treated as a link token |

**Functional purpose:** Accents create limited differentiation in editorial modules and complex content without turning the website into a multicolor dashboard.

**Psychological role:** Controlled liveliness, helping the system avoid an institutional or cold feeling while keeping attention directed to the task.

**Cultural rationale:** “Warmth” in this system is intentional and functional. It must not be produced with stereotyped motifs or national palette conventions. Accent use should follow information needs, not assumed cultural preference.[file:68][file:71]

**Accessibility impact:** Dark text-on-light or white-on-dark pairings must be checked per component. `#9C2D44` / white is approximately **7.31:1**; `#A53F00` / white is approximately **6.34:1**. Do not place normal text directly on lighter accent tints without testing.

**What it should not become:** Confetti, category colors that carry inaccessible meaning, or a visual proxy for festival aesthetics.

### Neutral palette — Reading and surface infrastructure

| Token               |     Value | Use                                                           |
| ------------------- | --------: | ------------------------------------------------------------- |
| `color.neutral.950` | `#1B2733` | Highest-emphasis text, headings                               |
| `color.neutral.800` | `#334155` | Body text and strong icons                                    |
| `color.neutral.700` | `#4B5A68` | Secondary text, metadata where contrast passes                |
| `color.neutral.600` | `#5E6B78` | Supporting text on white; approximately 5.45:1 on white       |
| `color.neutral.400` | `#9AA6B2` | Disabled/non-essential visual treatment only; never body text |
| `color.neutral.200` | `#D9E1E7` | Borders and dividers                                          |
| `color.neutral.100` | `#EAF0F3` | Subtle surface separation                                     |
| `color.neutral.050` | `#F7F9FB` | Page background / quiet surface                               |
| `color.white`       | `#FFFFFF` | Primary content surface                                       |

**Functional purpose:** Neutrals carry most of the system. They support long reading, multiple scripts, information grouping, and state clarity without visual noise.

**Psychological role:** Calm competence and low pressure.

**Cultural rationale:** Since the research does not establish a preferred national color aesthetic, neutral-first hierarchy is the safer culturally intelligent choice. It makes room for language, task information, and verifiable evidence.[file:68][file:70]

**Accessibility impact:** Use `neutral.950` or `neutral.800` for primary text. `neutral.600` can serve secondary text on white; lighter neutral text is non-essential only. `#1B2733` on `#F7F9FB` is approximately **14.37:1**.

**What it should not become:** Gray-on-gray ambiguity, low-contrast “premium minimalism,” or a system where disabled states become unreadable.

### Semantic colors — Status is always dual-coded

| Semantic token      |     Value | Light surface                | Required non-color cue                                 |
| ------------------- | --------: | ---------------------------- | ------------------------------------------------------ |
| `color.success.800` | `#075E3B` | `color.success.050: #EEF9F3` | Success icon + “Completed” / explicit outcome text     |
| `color.warning.800` | `#A53F00` | `color.warning.050: #FFF5ED` | Warning icon + reason + next action                    |
| `color.error.800`   | `#8D1F2D` | `color.error.050: #FFF4F5`   | Error icon + field/task explanation + recovery path    |
| `color.info.800`    | `#0D5D63` | `color.info.050: #F2FAF9`    | Information icon + concise explanation                 |
| `color.pending.800` | `#56459B` | `color.pending.050: #F5F3FE` | “Pending” label + timestamp/next update where relevant |

**Functional purpose:** Semantic colors allow fast scanning of status in complex flows such as application, payment, support, and recovery.

**Psychological role:** Certainty. A status should tell users what happened and what to do, rather than merely change mood through color.

**Cultural rationale:** The research emphasizes uncertainty reduction and verifiable outcomes. Semantic treatment should support that operational trust.[file:70][file:71]

**Accessibility impact:** W3C WCAG 2.2 requires at least 4.5:1 for normal text, 3:1 for large text, and 3:1 for required UI components/graphical information; do not round values up to a pass. `#075E3B` on white is approximately **7.86:1**. Color cannot be the only means of conveying status.[web:72][web:73][web:75]

**What it should not become:** A red/green-only system, generic “traffic lights,” or a color-coded workflow without readable state labels.

---

## 2. Typography System

### Font strategy: one coherent multi-script family first

**Recommended production family: `Noto Sans` / `Noto Sans Devanagari`, with regional Noto Sans script families as fallbacks.**

```css
font-family: 'Noto Sans', 'Noto Sans Devanagari', 'Noto Sans Tamil', 'Noto Sans Telugu',
  'Noto Sans Bengali', 'Noto Sans Gujarati', 'Noto Sans Kannada', 'Noto Sans Malayalam',
  'Noto Sans Gurmukhi', 'Noto Sans Oriya', system-ui, sans-serif;
```

**Optional product-branding alternative:** Use `Noto Sans` as the UI/text system and a separate display family only if it offers tested Devanagari and future-script parity. Do not pair a highly stylized Latin-only display face with a generic fallback for Indian scripts; that makes non-Latin languages visually second-class.

**Functional purpose:** Noto’s broad script coverage allows an English, Hindi/Devanagari, and regional-language system to retain compatible tone, weight, spacing, and legibility.

**Psychological role:** Consistency and dignity. Users should experience the selected language as a native part of the product rather than an appended translation.

**Cultural rationale:** The framework makes language parity and multilingual architecture central. It does not support treating English as the premium default or regional scripts as secondary.[file:68][file:70][file:71]

**Accessibility impact:** Use actual text, not text embedded in images. Ensure `lang` attributes match content/script, line height supports Devanagari matras and regional-script marks, and fallback fonts are loaded/tested before language launch.

**What it should not become:** Latin-centric typography with clipped Devanagari, visual inconsistency between languages, narrow condensed faces, faux-vernacular display type, or a “handwritten ethnic” type style.

### Type scale

Base size: **16 px** minimum for body/UI text. Use a 1.25-ish scale with practical mobile values rather than rigid mathematical purity.

| Token          |    Desktop / wide |            Mobile |  Weight | Line height | Use                                             |
| -------------- | ----------------: | ----------------: | ------: | ----------: | ----------------------------------------------- |
| `type.display` |   40 px / 2.5 rem |     32 px / 2 rem |     700 |        1.20 | Rare page-level statements                      |
| `type.h1`      |     32 px / 2 rem |  28 px / 1.75 rem |     700 |        1.25 | Page title                                      |
| `type.h2`      |   24 px / 1.5 rem | 22 px / 1.375 rem |     700 |        1.30 | Major sections                                  |
| `type.h3`      |  20 px / 1.25 rem |  20 px / 1.25 rem |     600 |        1.35 | Subsections / cards                             |
| `type.title`   | 18 px / 1.125 rem | 18 px / 1.125 rem |     600 |        1.40 | Components, list group titles                   |
| `type.body`    |     16 px / 1 rem |     16 px / 1 rem |     400 |        1.55 | Default body / form text                        |
| `type.body-sm` |  14 px / .875 rem |  14 px / .875 rem |     400 |        1.50 | Secondary copy; never critical dense text alone |
| `type.label`   |  14 px / .875 rem |  14 px / .875 rem |     600 |        1.35 | Buttons, fields, navigation                     |
| `type.caption` |   12 px / .75 rem |   12 px / .75 rem | 400–500 |        1.40 | Supplemental metadata only                      |

### Script rules

- Use 16 px minimum for interactive labels and body text. Do not shrink Devanagari or regional scripts to match Latin x-height mechanically.
- Default to at least 1.55 line height for paragraph text; use **1.65** for dense Devanagari or mixed-script instructional content if testing shows collisions or scanning difficulty.
- Permit text wrapping and component expansion. Never hard-code fixed-height buttons/cards based only on English strings.
- Use 600–700 for headings and primary labels; avoid overly light weights.
- Keep all critical information in body-size text or above. Captions are supporting context, never required instructions, fees, eligibility, or error recovery.

**Functional purpose:** Supports reading, scanning, form completion, and language expansion on small screens.

**Psychological role:** Reduces the feeling of being rushed or tested; readable instructions create operational confidence.

**Cultural rationale:** Variable digital literacy, multilingual use, and mobile-primary reading make legible, direct text a cultural accommodation, not an aesthetic concession.[file:69][file:70][file:71]

**Accessibility impact:** Meets the intent of readable scaling and prevents clipping across scripts. Users must be able to zoom text to 200% without loss of functionality; never use text in images for essential content.[web:72]

**What it should not become:** Tiny “clean” typography, extreme editorial scale contrast that weakens task scanning, or a Latin-only type hierarchy.

---

## 3. Spacing System

### Base unit: 4 px

| Token      | Value | Typical use                                          |
| ---------- | ----: | ---------------------------------------------------- |
| `space.1`  |  4 px | Icon-to-label adjustments, tight inline gaps         |
| `space.2`  |  8 px | Field label to control, inline groups                |
| `space.3`  | 12 px | List-item internal gaps, compact card padding        |
| `space.4`  | 16 px | Default mobile page inset, body rhythm, control gaps |
| `space.5`  | 20 px | Card padding, grouped-content separation             |
| `space.6`  | 24 px | Component separation, section subgroups              |
| `space.8`  | 32 px | Major component separation                           |
| `space.10` | 40 px | Mobile section spacing                               |
| `space.12` | 48 px | Desktop section spacing                              |
| `space.16` | 64 px | Large desktop section spacing                        |
| `space.20` | 80 px | Page-level spacing only                              |

**Functional purpose:** A compact but breathable scale supports one-handed mobile scanning, clear grouping, and progressive disclosure without wasting vertical space.

**Psychological role:** Calm structure. Consistent spacing helps users infer what belongs together and where a task begins or ends.

**Cultural rationale:** The research favors task clarity and low cognitive load, not visual minimalism for its own sake. The system should handle information-rich service content without becoming dense, crowded, or desktop-dependent.[file:69][file:70][file:71]

**Accessibility impact:** Use at least `space.2` between adjacent controls and `space.4` between unrelated groups. Ensure touch targets remain at least **44 × 44 CSS px** even if visual icons are smaller. Spacing must survive text expansion and regional-script wrap.

**What it should not become:** Excessive whitespace that pushes core actions/help below the fold, or cramped “super-app” density that makes targets and state hard to distinguish.

---

## 4. Grid System

### Mobile-first grid

| Breakpoint   | Content columns | Gutters | Outer margin | Max content width |
| ------------ | --------------: | ------: | -----------: | ----------------: |
| 320–479 px   |               4 |   12 px |        16 px |        Full width |
| 480–767 px   |               4 |   16 px |        20 px |        Full width |
| 768–1023 px  |               8 |   20 px |        32 px |            704 px |
| 1024–1279 px |              12 |   24 px |        48 px |           1184 px |
| ≥1280 px     |              12 |   24 px |        64 px |           1200 px |

### Layout rules

- Default reading/task column: **4 columns mobile**, **6–8 columns tablet**, **7–8 columns desktop**; cap long prose at roughly **680–760 px**.
- Important task actions, confirmations, help, and status must remain visible within a single-column mobile flow.
- Use a right-side secondary column only when it contains genuinely supportive material such as task help, relevant terms, or progress—not promotional clutter.
- Do not create desktop-only information hierarchies. Mobile routes must include the full task, trust, language, and recovery path.[file:71]

**Functional purpose:** Gives a durable layout frame for task-first content, multi-step forms, search, support, and evidence/terms.

**Psychological role:** Predictability. Content moves from overview to action to outcome in a clear direction.

**Cultural rationale:** Mobile-primary access and uneven connectivity mean desktop cannot be the “complete” version while mobile is a simplified teaser.[file:68][file:69][file:70][file:71]

**Accessibility impact:** Maintains readable line lengths, responsive reflow, and touch-safe action spacing. At 400% zoom, collapse to a single logical column rather than requiring horizontal scrolling.

**What it should not become:** A rigid card mosaic, a dashboard-first layout for every page, or a dense desktop grid transplanted to phones.

---

## 5. Shape System

### Shape language: soft-structural

Use mostly rectangular forms with modest rounding, clear edges, and generous internal spacing. Shapes should clarify containment, interactivity, and grouping—not express cultural motifs.

| Element                     | Shape rule                                           |
| --------------------------- | ---------------------------------------------------- |
| Page/surface                | Square or 4 px rounding where needed                 |
| Cards / grouped modules     | 12 px rounding                                       |
| Inputs / selectors          | 8 px rounding                                        |
| Buttons                     | 8 px rounding                                        |
| Tags / compact status chips | 999 px pill only when compact and non-primary        |
| Avatars                     | Circle only for an actual person/organization avatar |

**Functional purpose:** Modest rounding differentiates controls and grouped information while preserving an accountable, service-oriented structure.

**Psychological role:** Approachable but not playful; stable but not bureaucratically harsh.

**Cultural rationale:** The research supports familiarity and low cognitive load, not a distinct national shape language. Soft structural geometry avoids both sterile enterprise rigidity and ornamental simulation.[file:70][file:71]

**Accessibility impact:** Shape may reinforce component type but never be the sole indicator of action or status. Preserve clear focus treatment outside the component boundary.

**What it should not become:** A pill-everything interface, temple arches, ornate borders, or patterns mistaken for interactive controls.

---

## 6. Border Radius System

| Token         |  Value | Use                                                     |
| ------------- | -----: | ------------------------------------------------------- |
| `radius.none` |   0 px | Data tables, edge-to-edge layout sections if needed     |
| `radius.sm`   |   4 px | Small containers, checkboxes, utility items             |
| `radius.md`   |   8 px | Inputs, buttons, dropdowns                              |
| `radius.lg`   |  12 px | Cards, dialogs, grouped surface modules                 |
| `radius.xl`   |  16 px | Large lightweight panels only                           |
| `radius.full` | 999 px | Compact tags, avatar masks, not primary page containers |

**Functional purpose:** Creates a consistent containment hierarchy: controls are clearly interactive, grouped content is clearly related, and large panels do not feel visually aggressive.

**Psychological role:** Gentle approachability without reducing the seriousness of consequential actions.

**Cultural rationale:** This is a functional tone choice. It avoids both generic “luxury minimalism” and any attempt to encode national identity in shape.

**Accessibility impact:** Radius must not reduce visible focus rings or make hit areas ambiguous. Use `radius.md` for controls with 44 px minimum targets.

**What it should not become:** Extreme rounding that makes all content look equally clickable or diminishes hierarchical distinction.

---

## 7. Elevation and Shadow System

### Elevation philosophy: borders first, shadows second

In a service website, elevation should establish relationship and temporary state—not create a glossy or “app-like” illusion. Prefer neutral borders for persistent grouping. Use shadows sparingly for overlays, menus, sticky action areas, and focused floating elements.

| Token         | CSS shadow                           | Use                                                   |
| ------------- | ------------------------------------ | ----------------------------------------------------- |
| `elevation.0` | `none`                               | Page surface; default content                         |
| `elevation.1` | `0 1px 2px rgba(18, 48, 74, 0.08)`   | Hoverable card or low-priority raised element         |
| `elevation.2` | `0 4px 12px rgba(18, 48, 74, 0.12)`  | Menus, sticky action bars, selected floating elements |
| `elevation.3` | `0 12px 28px rgba(18, 48, 74, 0.16)` | Dialogs, modal sheets, high-attention overlays        |

**Functional purpose:** Helps users distinguish persistent content from temporary overlays and identifies the active layer in a task.

**Psychological role:** Controlled depth signals containment and focus without visual drama.

**Cultural rationale:** Trust should be anchored in accountable facts and predictable outcomes, not a polished, premium-looking interface. Flat-first elevation keeps evidence more salient than decoration.[file:68][file:70][file:71]

**Accessibility impact:** Never use shadow as the only boundary; pair with `neutral.200` border or contrasting surface where needed. Focus is indicated by a dedicated focus ring, not a shadow.

**What it should not become:** Neumorphism, low-contrast floating controls, heavy drop shadows, or a sense that every card is an independent action.

---

## 8. Surface System

| Surface token      |     Value | Intended use                                   |
| ------------------ | --------: | ---------------------------------------------- |
| `surface.page`     | `#F7F9FB` | Site background; low-contrast framing          |
| `surface.default`  | `#FFFFFF` | Main reading/task surface                      |
| `surface.subtle`   | `#F4F8FB` | Quiet grouping, sidebar/support content        |
| `surface.info`     | `#F2FAF9` | Informational explanation modules              |
| `surface.selected` | `#E8F0F6` | Selected list/item state, not hover-only       |
| `surface.success`  | `#EEF9F3` | Completion summary, noncritical success notice |
| `surface.warning`  | `#FFF5ED` | Warning/contextual attention state             |
| `surface.error`    | `#FFF4F5` | Error explanation/recovery container           |
| `surface.inverse`  | `#12304A` | Limited high-emphasis footer or action context |

### Surface rules

- Default to `surface.default` for primary reading/task work.
- Use tinted semantic surfaces to contain an explanation, not to replace explicit status text.
- Use borders (`neutral.200`) for persistent cards and sections; reserve shadows for temporary elevation.
- Avoid placing long paragraphs on saturated or dark surfaces.
- Do not stack multiple card layers for a single task; a task needs a clear logical flow, not nesting depth.

**Functional purpose:** Separates task stages, support content, and status information without requiring a visually dense layout.

**Psychological role:** A calm working environment where the important thing is the task, not the interface itself.

**Cultural rationale:** Supports progressive disclosure and contextual help for varied digital literacy and mobile use, while resisting decorative richness as a substitute for clarity.[file:69][file:70][file:71]

**Accessibility impact:** Surface distinctions must be perceivable without color alone. Use headings, borders, icons, and text labels to explain semantic modules. Test contrast for all text placed on tints.

**What it should not become:** Endless card grids, tinted backgrounds used as a substitute for hierarchy, or low-contrast decorative texture.

---

## 9. Imagery Principles

### Rule: imagery must have an evidentiary or explanatory job

**Use imagery when it:**

- Shows a real product, service, setting, process, location, person/team, or outcome relevant to a decision.
- Helps explain a complex procedure that cannot be understood as quickly through text alone.
- Provides an authentic example or orientation cue.
- Is consented, truthful, current, and representative of the actual service context.

**Prefer:**

- Product-specific photography or diagrams.
- Documentary-style imagery showing real use contexts, when consented and not staged to imply a demographic stereotype.
- Inclusive representation across disability, language, region, age, and gender **only when it is relevant and authentic**, not as a token collage.
- Illustration that explains a step, state, or concept; use a simple geometric/diagrammatic language rather than folk-art imitation.

**Avoid:**

- Generic “India” imagery: monuments, religious structures, flags, crowds, spice markets, festivals, traditional dress as default, or stock scenes selected solely to signal nationality.
- Decorative motifs such as mandala, rangoli, paisley, temple geometry, or ornamental borders.
- Smiling-person stock imagery near sensitive moments such as failed payments, health risks, identity verification, legal/financial terms, or support escalation.
- Images containing critical text, status, or instructions.

**Functional purpose:** Imagery should reduce explanation cost or provide trustworthy product evidence.

**Psychological role:** Authenticity and recognition—not imposed cultural identity.

**Cultural rationale:** The research warns against treating India as a single persona. No evidence supports generic cultural imagery as a trust or belonging mechanism. Language access, real accountability, and inclusive completion paths are the supported routes.[file:68][file:70][file:71]

**Accessibility impact:** Provide concise, functional alt text for informative images; use empty alt text for purely decorative images. Ensure task completion never depends on interpreting an image. Avoid autoplay video; provide captions, transcripts, and a text alternative for instructional media.

**What it should not become:** Visual tourism, diversity tokenism, an “Indian stock-photo wrapper,” or image-heavy pages that impair low-bandwidth completion.

---

## 10. Iconography Principles

### Icon system: familiar, literal, labeled

**Recommended style:** 24 × 24 px grid, 2 px stroke, rounded line caps/joins, simple geometric forms, consistent optical size. Use filled variants only for strong selected states, not as a different visual language.

### Rules

- Use an established accessible icon library or a custom set aligned to a 24 px grid.
- Pair icons with text labels in navigation, primary actions, status messages, and unfamiliar contexts.
- Use icon-only controls only for universally understood and low-risk actions when an accessible name and tooltip are provided (e.g., close, back, search in a persistent known location).
- Maintain 44 × 44 px minimum touch/click targets.
- Use explicit icons in semantic states: check, warning triangle, error mark, information symbol, clock/pending; pair every one with text.
- Use real document, receipt, download, call, chat, language, privacy, and support icons where their meaning is clear; do not use ornamental symbols as icons.

**Functional purpose:** Fast recognition, especially in compact mobile flows and multilingual interfaces, while text preserves unambiguous understanding.

**Psychological role:** Familiarity. Users should recognize the interaction model rather than decode a brand-specific symbol vocabulary.

**Cultural rationale:** The UX framework favors familiar patterns and labels over novel or hidden interaction. A standard icon set is culturally safer than designing a supposedly “Indian” symbolic language.[file:70][file:71]

**Accessibility impact:** Icons cannot be the only label. Include accessible names (`aria-label` where necessary), text alternatives, and sufficient non-text contrast (at least 3:1 for required UI indicators against adjacent colors). Do not encode success/error with color or icon alone.[web:75]

**What it should not become:** Icon-only navigation, emoji as system status, religious or regional symbolism, or decorative line art mistaken for interactive controls.

---

## 11. Motion Principles

### Motion philosophy: confirmation, orientation, and continuity—not spectacle

Motion should explain a causal relationship: a panel opened, a task moved forward, a result arrived, or a status changed. It should not be required to understand content and must never delay a core action.

| Motion token             |                        Value | Use                                                      |
| ------------------------ | ---------------------------: | -------------------------------------------------------- |
| `motion.instant`         |                         0 ms | Reduced-motion preference; immediate status changes      |
| `motion.fast`            |                       120 ms | Press/hover feedback, small icon state change            |
| `motion.standard`        |                       180 ms | Accordion, dropdown, inline validation expansion         |
| `motion.slow`            |                       240 ms | Modal/sheet enter/exit, step transition when appropriate |
| `motion.easing.standard` | `cubic-bezier(0.2, 0, 0, 1)` | Most enter/exit transitions                              |
| `motion.easing.exit`     | `cubic-bezier(0.4, 0, 1, 1)` | Dismissal/exit only                                      |

### Motion rules

- Use opacity and small positional transitions (4–8 px) rather than large scale, rotation, bounce, parallax, or continuous animation.
- Loading must show a text status and, where practical, an estimated wait, retry action, or safe background continuation; a spinner alone is insufficient.
- Respect `prefers-reduced-motion: reduce`; reduce nonessential transitions to 0–50 ms and remove looping/decorative animation.
- Do not autoplay motion longer than five seconds without pause/stop/hide control; do not use blinking or scrolling text.
- Do not make drag, shake, swipe, or device motion the only way to operate a control.

**Functional purpose:** Keeps users oriented through state changes and prevents ambiguity around what the system is doing.

**Psychological role:** Calm responsiveness. Motion should reassure the user that the system received their input, not compete for attention.

**Cultural rationale:** The research foregrounds clear feedback, uncertainty reduction, low-bandwidth tolerance, and recoverable flows. Heavy motion would add data cost and cognitive load without supporting those goals.[file:69][file:70][file:71]

**Accessibility impact:** WCAG 2.2 requires mechanisms to pause, stop, or hide nonessential auto-moving content lasting more than five seconds; interaction-triggered animation must be disableable unless essential. Provide non-motion equivalents for all information and control.[web:72][web:74]

**What it should not become:** Celebratory confetti on routine actions, decorative loading, forced carousel motion, gamified task completion, or motion that mimics urgency.

---

## 12. Accessibility Rules

The target baseline is **WCAG 2.2 AA**, with higher contrast and simpler interaction as the default where possible. This is a floor, not a complete usability strategy. The previous research also requires testing critical journeys with disabled users rather than relying only on compliance checklists.[file:69][file:70][file:71][web:72]

### Color and contrast

- Normal text: at least **4.5:1** against its background.
- Large text: at least **3:1**; treat this as an exception, not a reason to lower contrast.
- Required UI components, focus indicators, and meaningful graphical objects: at least **3:1** against adjacent colors.
- Never round computed contrast values up to a pass threshold.
- Do not use color alone for required distinctions—always include text, icon, border/pattern, and semantic status as appropriate.[web:72][web:73][web:75]

### Focus and interaction

- All functionality must be usable with keyboard and alternative input, with a visible focus ring: **2 px solid `#12304A` plus 2 px offset** on light surfaces; test at a minimum 3:1 contrast in both focused and unfocused states.
- Keep focus unobscured by sticky headers, dialogs, or overlays.
- Minimum target: **44 × 44 CSS px** for primary/mobile controls; preserve enough spacing to prevent accidental activation.
- Never require hover, drag, multi-pointer gestures, device motion, long press, or precise motor input as the only completion method.

### Semantic structure and screen readers

- Use landmarks (`header`, `nav`, `main`, `footer`), a single logical `h1`, ordered headings, list semantics, real buttons/links, and labeled form fields.
- Announce async loading, error, success, pending, and validation changes with appropriate live regions; do not use animation or color alone.
- Use native controls before custom controls. If custom controls are unavoidable, meet keyboard, name/role/value, state, and focus requirements.
- Set document/component `lang` attributes correctly; mark in-line language changes when mixing scripts/languages.

### Typography, reflow, and content

- Support browser zoom up to 200% and reflow up to 400% without losing actions, content, or requiring two-dimensional scrolling except for genuinely two-dimensional content such as complex data tables.
- Never truncate essential regional-script text due to fixed heights. Allow buttons, chips, labels, error messages, and cards to grow.
- Use left-aligned body text for both Latin and Indian scripts unless the script direction requires otherwise. Avoid full justification, which can make word spacing irregular.
- Do not place essential text in an image, canvas, or video-only form.

### Media and performance

- Provide alt text, captions, transcripts, and audio descriptions as appropriate.
- Offer a text-first equivalent for video or interactive explanation.
- Keep core task pages performant under slow networks: defer nonessential media, avoid data-heavy decorative assets, and provide meaningful loading/retry/saved-state feedback.

### Forms and errors

- Every field has a persistent visible label; placeholder is not a label.
- State required/optional fields clearly in text.
- Provide input examples and format requirements before submission.
- Place errors next to the field and provide a summary for multi-field submission errors. Explain how to fix the problem and preserve user input when safe.
- For destructive/irreversible actions, require review/confirmation with clear outcome and recovery/recourse information.

**Functional purpose:** Makes every core path perceivable, operable, understandable, and robust across device, network, language, and ability differences.

**Psychological role:** Dignity and confidence. Accessibility removes avoidable dependence on another person or support channel to finish a task.

**Cultural rationale:** Accessibility intersects with unequal devices, connectivity, literacy, language, and gendered access. It is foundational to culturally intelligent inclusion, not a compliance appendix.[file:69][file:70][file:71]

**What it should not become:** A checklist applied after a visual concept is finished, a special “accessible mode” that is less capable, or a claim that WCAG conformance alone proves real user inclusion.

---

## Component-Level Visual Implications

| Component                | Visual system implication                                                                     | Behavioral reason                                                  |
| ------------------------ | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Primary button           | `primary.900` fill, white text, 8 px radius, 44 px min height, explicit action label          | One decisive action per task step reduces ambiguity                |
| Secondary button         | White/subtle surface, `primary.900` text/border, same target and label clarity                | Provides a safe alternative without competing with the main action |
| Destructive action       | `error.800` only after explicit consequence/review context; never as a casual primary CTA     | Reduces irreversible-action uncertainty                            |
| Form field               | 16 px text, persistent label, 8 px radius, visible boundary, inline help/error                | Supports comprehension, validation, and multilingual expansion     |
| Status notice            | Semantic tint + icon + heading/label + action/next step                                       | Status must be understood without color alone                      |
| Card                     | `surface.default`, `neutral.200` border, 12 px radius, no shadow by default                   | Group related information without card-grid overload               |
| Dialog/sheet             | `surface.default`, elevation.3, visible title/close/cancel, focus trap, safe exit             | Temporary high-attention state with recoverability                 |
| Navigation item          | Icon + text label; selected state uses color plus text/indicator                              | Familiar task-first navigation and accessible selection            |
| Help module              | `surface.info` only when it adds contextual value; concise title and direct next action       | Help should be part of doing, not a dead-end destination           |
| Trust/verification block | Factual operator/affiliation statement in text, verification link, terms/recourse route       | Trust through proof, not decorative badges                         |
| Receipt/outcome          | Clear status, reference ID, timestamp when applicable, next step, share/download only if real | Supports post-action confidence and verification                   |

---

## Token Candidates

```json
{
  "color": {
    "primary": { "900": "#12304A", "800": "#1B3D5A", "100": "#E8F0F6", "050": "#F4F8FB" },
    "secondary": { "800": "#0D5D63", "100": "#DDF1F0", "050": "#F2FAF9" },
    "neutral": {
      "950": "#1B2733",
      "800": "#334155",
      "700": "#4B5A68",
      "600": "#5E6B78",
      "400": "#9AA6B2",
      "200": "#D9E1E7",
      "100": "#EAF0F3",
      "050": "#F7F9FB",
      "white": "#FFFFFF"
    },
    "semantic": {
      "success": "#075E3B",
      "warning": "#A53F00",
      "error": "#8D1F2D",
      "info": "#0D5D63",
      "pending": "#56459B"
    }
  },
  "font": {
    "family": "Noto Sans, Noto Sans Devanagari, regional Noto Sans fallbacks, system-ui, sans-serif",
    "baseSize": "16px"
  },
  "space": {
    "1": "4px",
    "2": "8px",
    "3": "12px",
    "4": "16px",
    "5": "20px",
    "6": "24px",
    "8": "32px",
    "10": "40px",
    "12": "48px",
    "16": "64px",
    "20": "80px"
  },
  "radius": { "sm": "4px", "md": "8px", "lg": "12px", "xl": "16px", "full": "999px" },
  "elevation": {
    "1": "0 1px 2px rgba(18,48,74,.08)",
    "2": "0 4px 12px rgba(18,48,74,.12)",
    "3": "0 12px 28px rgba(18,48,74,.16)"
  },
  "motion": {
    "fast": "120ms",
    "standard": "180ms",
    "slow": "240ms",
    "easing": "cubic-bezier(0.2, 0, 0, 1)"
  }
}
```

---

## Next Phase Input Summary

### 1. Visual decisions to preserve

- Use a neutral-first, high-contrast, calm system: deep navy for primary commitment, teal for supportive information, restrained accents for noncritical differentiation.
- Keep trust visualized through factual evidence, state clarity, receipts, privacy/data control, and recourse—not ornamental polish or generic badges.
- Use a coherent multi-script Noto typography strategy, 16 px body baseline, generous line height, and flexible components for English, Hindi/Devanagari, and future regional scripts.
- Make borders and surface hierarchy do more work than shadows; reserve elevation for temporary layers.
- Use visual richness only for actual product evidence, explanations, meaningful data, and comprehensible status. Keep high-stakes task paths visually restrained.
- Treat images as evidence/explanation, never as default cultural decoration.
- Make icons literal, familiar, labeled, and accessible; do not create a culturally themed symbolic system.
- Keep motion brief, causal, optional, and reduced-motion-safe.

### 2. Token candidates

- `color.primary.900 #12304A`
- `color.secondary.800 #0D5D63`
- `color.neutral.950 #1B2733`
- `color.neutral.050 #F7F9FB`
- `color.success.800 #075E3B`
- `color.warning.800 #A53F00`
- `color.error.800 #8D1F2D`
- `font.family Noto Sans + Noto Sans Devanagari + regional-script fallback stack`
- `font.size.body 16px`
- `space.base 4px`
- `radius.control 8px`
- `radius.surface 12px`
- `target.min 44px`
- `focus.ring 2px solid #12304A with 2px offset`
- `motion.standard 180ms`

### 3. Component implications

- Build components to expand for translated and multi-script content; do not inherit English-only dimensions.
- Create explicit state variants for default, hover, focus, pressed, disabled, loading, success, warning, error, pending, and selected.
- Require semantic status composition: **color + icon + text + programmatic announcement**.
- Include task-ready modules for help, verification, permission explanation, progress, confirmation, receipt, recovery, and support escalation.
- Build mobile components as complete primary patterns, including language, support, access recovery, and trust/accountability routes.
- Make social proof, referrals, community, voice, and Hinglish outbound copy optional variants activated only after product/audience validation.

### 4. Risks to avoid

- Flag- or festival-derived palettes, mandalas, rangoli, paisley, temple visual language, generic cultural stock imagery, or an implied single Indian identity.
- Treating English as visually premium and regional scripts as fallback content.
- Low-contrast minimalism, icon-only navigation, status communicated solely by color, or decorative animation that hides system state.
- Heavy imagery, carousels, video, or visual effects that add weight to low-bandwidth core tasks.
- Fake or generic trust badges, borrowed institutional signals, unverified testimonials, and social proof used instead of accountable information.
- Applying WCAG only at the end rather than embedding accessibility into tokens, components, content, engineering, and user testing.

The visual design system phase should implement these tokens and component constraints, then validate the palette, language coverage, imagery direction, information density, performance, and assistive-technology behavior with the actual product’s target audiences before treating them as permanent standards.[file:68][file:70][file:71]
