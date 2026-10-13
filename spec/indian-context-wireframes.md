# Indian-Context Website Wireframes

## Scope

These are text-based, ASCII-diagrammed wireframes built from the prior information architecture, design philosophy, visual design system, and component library. They are structural, not visual—no color, imagery, or decorative motif decisions are made here. Every section is justified by an explicit design reason rather than convention or copied layout.

None of these wireframes reproduce a specific existing website. Cultural relevance is expressed through **task clarity, verifiable trust, language access, contextual help, and mobile-complete behavior**—not through visual motifs.

Legend used across diagrams:

```
[ ]      = component boundary
──       = divider
▤        = text block placeholder
▢        = actionable control (button/link)
≡        = navigation/menu trigger
◔        = loading/status indicator
```

---

## 1. Desktop Homepage

```
┌───────────────────────────────────────────────────────────────────────────┐
│ [HEADER]                                                                  │
│ Service Name        Task 1  Task 2  Task 3  Tasks▾   🔍   🌐 Language  Help  Account │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [HERO / ORIENTATION]                                                      │
│ ▤ What this service does (1–2 lines, plain language)                     │
│ ▢ Primary validated task           ▢ Secondary task (optional)           │
│ ▤ Resume: "You have an unfinished [task]" (if applicable)                │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [TRUST STRIP]                                                             │
│ ▤ Operator identity · ▤ Verified affiliation (if real) · ▢ Verify        │
└───────────────────────────────────────────────────────────────────────────┘
┌─────────────────────────────┬─────────────────────────────────────────────┐
│ [GOAL SHORTCUTS]            │ [HOW IT WORKS]                              │
│ ▢ Goal 1  ▢ Goal 2          │ 1. ▤ Step   2. ▤ Step   3. ▤ Step           │
│ ▢ Goal 3  ▢ Goal 4          │                                             │
└─────────────────────────────┴─────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [SOCIAL PROOF — conditional]                                             │
│ ▤ Verified testimonial/case summary (max 2–3, no autoplay)               │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [HELP ENTRY]                                                              │
│ ▤ "Need help?"  ▢ Browse Help   ▢ Contact support                        │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [FOOTER]                                                                  │
│ Verification/Legal   Privacy/Data   Help/Contact   Accessibility  🌐     │
└───────────────────────────────────────────────────────────────────────────┘
```

### Section breakdown

**Header**

- Purpose: persistent orientation, access to language, help, and account.
- Content priority: identity > primary tasks > utility actions.
- Component used: Header, Desktop Navigation, Language Selector.
- Trust function: predictable, non-manipulative access to Help and language builds baseline confidence before any task begins.
- Accessibility: `header`/`nav` landmarks, visible focus, no hover-only menus.
- Mobile behavior: becomes compact Header + Mobile Navigation (see homepage mobile).
- Language behavior: language selector always visible; navigation labels are task words, not internal jargon, and must be translated, not transliterated shortcuts.
- Order rationale: users must know where they are and how to change language/find help before anything else loads meaning.

**Hero / Orientation**

- Purpose: answer "what is this and what can I do" within the first screen.
- Content priority: plain-language purpose > primary task > resume state.
- Component used: Content Section, Buttons, Alert (resume banner).
- Trust function: honest plain description avoids inflated claims; resume state shows the system remembers the user accurately.
- Accessibility: single `h1`, primary action is a real `<button>`/`<a>` with descriptive label.
- Mobile behavior: becomes the first stacked block; resume banner appears directly under H1.
- Language behavior: hero copy is fully localized, not just translated keywords; task labels match validated terms per audience.
- Order rationale: BCG-style research shows users are task-oriented; delaying purpose clarity increases abandonment risk.[file:68][file:70]

**Trust Strip**

- Purpose: expose real accountability early, not buried in footer.
- Content priority: operator identity > verifiable affiliation > verification link.
- Component used: Trust Indicator (inline choice-point variant).
- Trust function: directly implements the finding that interface polish is a weak trust signal; verifiable facts matter more.[file:68][file:71]
- Accessibility: text-based claims with accessible link, not logo-only.
- Mobile behavior: condensed to one line with a "Verify" link, expandable for detail.
- Language behavior: this text must be professionally localized in every supported language—critical trust content is never English-only.
- Order rationale: trust research shows this needs to appear before deeper commitment, not after.

**Goal Shortcuts**

- Purpose: give direct routes to a short, validated set of top tasks.
- Content priority: most frequent goal first, no more than 4–6 shortcuts.
- Component used: Cards (task variant).
- Trust function: minimal — mainly usability, though clear labeling avoids misleading users into an unintended task.
- Accessibility: each shortcut is a single link/button per card, not nested controls.
- Mobile behavior: becomes a vertical list or 2-column grid, not a wide horizontal scroll.
- Language behavior: labels are goal-based ("Pay a bill") not organizational ("Utility Services").
- Order rationale: appears after trust/orientation because users first need to believe the service is legitimate before browsing options.

**How It Works**

- Purpose: reduce uncertainty about process length and requirements before commitment.
- Content priority: 3–4 short steps, no jargon.
- Component used: Content Section (how-it-works variant).
- Trust function: transparency about process reduces perceived risk, consistent with uncertainty-reduction findings.[file:69][file:70]
- Accessibility: ordered list semantics, not purely visual numbering.
- Mobile behavior: stacks vertically under Goal Shortcuts.
- Language behavior: each step must be short and directly translatable; avoid idioms.
- Order rationale: placed after shortcuts because it supports users who need more certainty before clicking a task.

**Social Proof (conditional)**

- Purpose: supplementary reassurance, only if authentic and consented.
- Content priority: 2–3 short, attributed, verifiable items maximum.
- Component used: Testimonial Block.
- Trust function: secondary only; must never replace the Trust Strip.[file:70][file:71]
- Accessibility: static, no autoplay carousel; blockquote/citation semantics.
- Mobile behavior: one item visible at a time, vertically stacked, no swipe-only access.
- Language behavior: show original and translated quote separately if translation exists; do not fabricate localized quotes.
- Order rationale: appears after functional explanation, never before real evidence, to avoid over-relying on persuasion.

**Help Entry**

- Purpose: reduce anxiety by showing help is reachable before any task is started.
- Content priority: short prompt + two real routes (self-serve, contact).
- Component used: Help and Contact Module (inline-help variant).
- Trust function: demonstrates operational support commitment, aligned with high customer-support expectations research.[file:69]
- Accessibility: real links/buttons, not icon-only.
- Mobile behavior: becomes a full-width block above the footer.
- Language behavior: available support languages stated honestly.
- Order rationale: placed before footer as a dedicated reassurance step, not left to accidental footer discovery.

**Footer**

- Purpose: durable secondary access to verification, privacy, help, accessibility, and language.
- Content priority: verification/legal > privacy/data > help/contact > accessibility > language.
- Component used: Footer.
- Trust function: backup route for accountability info; not a substitute for in-page trust.
- Accessibility: `footer` landmark, grouped headings, keyboard-operable groups.
- Mobile behavior: stacked/collapsible groups, but essential links remain reachable without deep expansion.
- Language behavior: language switch duplicated here as fallback only.
- Order rationale: last, because it is a stable reference layer, not a primary discovery path.

---

## 2. Mobile Homepage

```
┌───────────────────────────┐
│ [HEADER - compact]        │
│ Service   ≡   🌐   Help   │
└───────────────────────────┘
┌───────────────────────────┐
│ [HERO]                    │
│ ▤ What this does          │
│ ▢ Primary task (full-w)   │
│ ▤ Resume banner (if any)  │
└───────────────────────────┘
┌───────────────────────────┐
│ [TRUST LINE]               │
│ ▤ Operator · ▢ Verify      │
└───────────────────────────┘
┌───────────────────────────┐
│ [GOAL SHORTCUTS]           │
│ ▢ Goal 1                  │
│ ▢ Goal 2                  │
│ ▢ Goal 3                  │
└───────────────────────────┘
┌───────────────────────────┐
│ [HOW IT WORKS]             │
│ 1 ▤   2 ▤   3 ▤ (stacked)  │
└───────────────────────────┘
┌───────────────────────────┐
│ [SOCIAL PROOF - optional]  │
│ ▤ One testimonial          │
└───────────────────────────┘
┌───────────────────────────┐
│ [HELP ENTRY]                │
│ ▤ Need help? ▢ Get help    │
└───────────────────────────┘
┌───────────────────────────┐
│ [FOOTER - grouped/collapse]│
│ ▾ Verification             │
│ ▾ Privacy                  │
│ ▾ Help                     │
│ ▾ Accessibility  🌐        │
└───────────────────────────┘
┌───────────────────────────┐
│ [BOTTOM NAV - if 3-5 tasks]│
│ Home  Task1  Task2  More   │
└───────────────────────────┘
```

### Section breakdown

**Compact Header**

- Purpose: preserve identity, menu, language, and help with minimal vertical space.
- Content priority: identity > menu trigger > language/help.
- Component used: Header (compact/sticky), Mobile Navigation trigger, Language Selector.
- Trust function: consistent access to language/help across scroll depth builds predictability.
- Accessibility: menu trigger has `aria-expanded`, 44px target.
- Mobile behavior: sticky at 56–64px height; does not obscure focused content.
- Language behavior: language icon plus current language name, not flag-only.
- Order rationale: mobile screens need the orientation layer compressed but not removed.

**Hero (full-width primary action)**

- Purpose: same as desktop, adapted to a single column with the primary action prioritized above the fold.
- Content priority: purpose line > single primary CTA > resume banner.
- Component used: Content Section, primary Button (full-width), Alert (resume).
- Trust function: same as desktop; honesty over persuasion.
- Accessibility: `h1` remains first heading; CTA is a real button.
- Mobile behavior: CTA full-width, 44px+ height, no secondary CTA competing visually.
- Language behavior: allow 2–3 line wrap for longer translated CTA text without breaking layout.
- Order rationale: mobile users need the single most important action immediately reachable without scrolling past ornamental content.

**Trust Line**

- Purpose: compress the Trust Strip into a mobile-safe single line with expansion option.
- Content priority: operator name > verify link.
- Component used: Trust Indicator (inline, condensed).
- Trust function: same as desktop, condensed but not removed—mobile is often the _only_ interface, so trust cannot be desktop-exclusive.[file:68][file:70]
- Accessibility: expandable detail must be keyboard/screen-reader operable, not hover-only.
- Mobile behavior: tapping expands full Trust Detail Block or routes to Trust page.
- Language behavior: fully localized short claim text.
- Order rationale: same logic as desktop—trust before deeper commitment—compressed for space.

**Goal Shortcuts (vertical list)**

- Purpose: task-first browsing without horizontal scrolling.
- Content priority: top 3 tasks only; additional tasks via "More"/Tasks directory.
- Component used: Cards (task variant) or list rows.
- Trust function: minimal, mainly usability.
- Accessibility: each item is one link, 44px height, clear focus state.
- Mobile behavior: full-width rows stacked vertically.
- Language behavior: labels must not truncate; allow two-line wrap.
- Order rationale: appears right after trust because most mobile users arrive with a specific goal already in mind.[file:68]

**How It Works**

- Purpose: same as desktop, vertically stacked steps.
- Content priority: 3 steps maximum on mobile to avoid scroll fatigue.
- Component used: Content Section.
- Trust function: reduces uncertainty before task start.
- Accessibility: ordered list, one step per visual block.
- Mobile behavior: no horizontal step scroller.
- Language behavior: short, direct sentences per step.
- Order rationale: supports hesitant users without blocking fast users who already tapped a shortcut.

**Social Proof (optional, single item)**

- Purpose: light reassurance without visual weight.
- Content priority: one authentic, attributed item.
- Component used: Testimonial Block (single quote variant).
- Trust function: supplementary only.
- Accessibility: static block, no swipe-only carousel.
- Mobile behavior: collapses easily if absent; never forces scroll depth.
- Language behavior: shows original + translated label if applicable.
- Order rationale: placed after functional explanation, matching desktop logic.

**Help Entry**

- Purpose: same reassurance function as desktop, compressed to one line and one action.
- Content priority: short prompt + one primary help action; secondary channels revealed on tap.
- Component used: Help and Contact Module (compact).
- Trust function: demonstrates real support before asking for commitment.
- Accessibility: real link/button; channel list is keyboard accessible after expansion.
- Mobile behavior: expands to full channel list without navigating away from context, using a Drawer.
- Language behavior: honest statement of supported languages per channel.
- Order rationale: same placement logic as desktop, just before the footer.

**Collapsible Footer**

- Purpose: preserve required legal/help/accessibility/language routes without long scroll cost.
- Content priority: verification > privacy > help > accessibility > language.
- Component used: Footer (accordion groups).
- Trust function: backup accountability layer.
- Accessibility: accordion triggers are real buttons with `aria-expanded`.
- Mobile behavior: grouped collapse to control vertical length.
- Language behavior: language duplicate control always visible, not collapsed.
- Order rationale: last since it is reference material, not the main path.

**Bottom Navigation (conditional)**

- Purpose: quick return access to 3–5 validated recurring tasks.
- Content priority: Home > top 2 tasks > More.
- Component used: Mobile Navigation (bottom-task-nav).
- Trust function: none directly; supports return usability.
- Accessibility: labeled icons, `aria-current` for active tab, 44px targets.
- Mobile behavior: fixed, safe-area aware; hidden if the service has no repeat-task pattern.
- Language behavior: short validated translated labels; avoid clipped text.
- Order rationale: persists across the whole mobile experience, so it is described last but rendered as a fixed layer, not part of scroll flow.

---

## 3. Standard Content Page

```
┌───────────────────────────────────────────────────────────────────────────┐
│ [HEADER]                                                                  │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [BREADCRUMB]  Home / Section / Current Page                              │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [PAGE TITLE]  ▤ H1 + short intro                                         │
└───────────────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────┬─────────────────────────────────┐
│ [MAIN CONTENT]                          │ [CONTEXTUAL SIDEBAR - optional] │
│ ▤ Section heading                       │ ▤ Related task/help link        │
│ ▤ Body paragraphs                       │ ▤ Relevant trust/terms note      │
│ ▤ Section heading                       │ ▤ On-this-page nav (long pages)  │
│ ▤ Body paragraphs                       │                                 │
└─────────────────────────────────────────┴─────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [RELATED TASK CTA]  ▤ "Ready to do X?"  ▢ Start task                     │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [HELP LINK]  ▤ Was this helpful? ▢ Yes ▢ No → Contact/Help               │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [FOOTER]                                                                  │
└───────────────────────────────────────────────────────────────────────────┘
```

### Section breakdown

**Breadcrumb**

- Purpose: orientation within information hierarchy for deep content.
- Content priority: ancestor path > current page (not a link).
- Component used: Breadcrumbs.
- Trust function: minimal; supports comprehension, not trust.
- Accessibility: `nav aria-label="Breadcrumb"`, `aria-current="page"` on last item.
- Mobile behavior: collapses to parent + current only.
- Language behavior: full hierarchy translated; avoid truncated abbreviations.
- Order rationale: appears before title since it frames where the content sits before reading begins.

**Page Title**

- Purpose: state exactly what the page covers.
- Content priority: title > one-line context.
- Component used: Content Section (page-intro).
- Trust function: sets accurate expectations, avoiding clickbait-style headings.
- Accessibility: single `h1`.
- Mobile behavior: same content, smaller type scale per token system.
- Language behavior: localized title, not a direct literal translation if it changes meaning.
- Order rationale: users must know the page's purpose before scanning content.

**Main Content**

- Purpose: deliver the substantive information in a scannable structure.
- Content priority: most important section first; use clear subheadings.
- Component used: Content Section, Accordion (for optional depth).
- Trust function: accurate, current, non-manipulative information; source/date shown where relevant.
- Accessibility: logical heading hierarchy (`h2`, `h3`), no skipped levels; readable line length.
- Mobile behavior: sidebar content merges below or above main content based on relevance; single column.
- Language behavior: full content translated, not summarized differently per language; preserve meaning of technical/legal terms.
- Order rationale: primary purpose of the page; comes right after orientation elements.

**Contextual Sidebar (optional)**

- Purpose: support the main content with related actions, terms, or in-page navigation.
- Content priority: related task > relevant trust/terms > on-page nav.
- Component used: Cards, Trust Indicator (inline), on-page anchor list.
- Trust function: surfaces relevant terms next to the content that requires them.
- Accessibility: sidebar is a labeled `aside` or `nav` landmark.
- Mobile behavior: relocates below main content or omitted if not essential; never hides required information.
- Language behavior: localized fully; do not leave "related links" in English on a non-English page.
- Order rationale: supports, but must not distract from, main reading; hence secondary placement.

**Related Task CTA**

- Purpose: connect informational content to an actionable next step.
- Content priority: one clear CTA tied to the content's purpose.
- Component used: Button (primary), Content Section.
- Trust function: shows a logical, non-manipulative next step rather than unrelated upsell.
- Accessibility: descriptive CTA text, not "Click here."
- Mobile behavior: full-width button.
- Language behavior: CTA phrased as a validated action verb in the target language.
- Order rationale: appears after the reader has enough context to decide, not before.

**Help Link ("Was this helpful?")**

- Purpose: capture content-quality feedback and route unresolved confusion to help.
- Content priority: short question > Yes/No > escalation path.
- Component used: Help and Contact Module (inline-help), Toast (for feedback confirmation).
- Trust function: shows content is actively maintained and feedback matters.
- Accessibility: real buttons, feedback confirmation announced via `status` role.
- Mobile behavior: compact inline row.
- Language behavior: feedback options fully localized; do not silently switch to English on submission.
- Order rationale: closes the page with a support/feedback loop, aligned with contextual-help principles.[file:70][file:71]

---

## 4. Listing Page

```
┌───────────────────────────────────────────────────────────────────────────┐
│ [HEADER]                                                                  │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [PAGE TITLE + RESULT COUNT]  ▤ "X items available"                       │
└───────────────────────────────────────────────────────────────────────────┘
┌─────────────────────┬─────────────────────────────────────────────────────┐
│ [FILTERS]            │ [SORT + APPLIED FILTERS]                          │
│ ▢ Filter group 1     │ Sort by: ▾   Applied: [chip x] [chip x]           │
│ ▢ Filter group 2     ├─────────────────────────────────────────────────── │
│ ▢ Filter group 3     │ [RESULT LIST]                                     │
│ ▢ Apply  ▢ Reset     │ [Card: item 1 — key facts, CTA]                   │
│                       │ [Card: item 2 — key facts, CTA]                   │
│                       │ [Card: item 3 — key facts, CTA]                   │
│                       │ ...                                               │
│                       │ [Pagination / Load more]                         │
└─────────────────────┴─────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [ZERO RESULT STATE - conditional]  ▤ reason + ▢ reset filters/▢ get help │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [FOOTER]                                                                  │
└───────────────────────────────────────────────────────────────────────────┘
```

### Section breakdown

**Page Title + Result Count**

- Purpose: confirm what is being browsed and how many results exist.
- Content priority: title > accurate live count.
- Component used: Content Section, live-region count text.
- Trust function: accurate counts avoid misleading scarcity or inflated inventory claims.
- Accessibility: count updates announced via polite `status` region.
- Mobile behavior: stacked above filter trigger.
- Language behavior: pluralization rules handled per language, not just number substitution.
- Order rationale: users need scope before deciding whether to filter or scroll.

**Filters**

- Purpose: narrow results to relevant items without hiding recovery.
- Content priority: most-used filter group first; Apply/Reset always visible.
- Component used: Filters (sidebar desktop / drawer mobile).
- Trust function: transparent filtering; no hidden default narrowing without disclosure.
- Accessibility: fieldset/legend grouping, keyboard-operable controls, drawer focus management on mobile.
- Mobile behavior: filters move into a bottom Drawer triggered by a labeled button; results reflow after Apply.
- Language behavior: filter values translated; underlying filter IDs remain stable across languages.
- Order rationale: placed beside results on desktop for immediate refinement; converted to a drawer on mobile to preserve vertical space for results.

**Sort + Applied Filters**

- Purpose: show current view state and allow quick adjustment.
- Content priority: sort control > applied filter chips (removable).
- Component used: Select (sort), filter chips.
- Trust function: shows users exactly how the list is currently organized/narrowed—no silent personalization.[file:70][file:71]
- Accessibility: chips are removable via real buttons with accessible names ("Remove filter: X").
- Mobile behavior: horizontally scrollable chip row or wrapped chip list, never overflow-hidden without indication.
- Language behavior: sort labels and chip text fully localized.
- Order rationale: sits directly above results since it explains what the user is currently viewing.

**Result List**

- Purpose: present comparable items for evaluation.
- Content priority: most relevant/default-sorted item first; consistent card facts across items.
- Component used: Cards (content/task variant), Pagination.
- Trust function: consistent, non-manipulated ordering; clearly disclosed if sponsored/promoted items exist.
- Accessibility: list semantics (`ul/li` or grouped `article` elements), each card is a single primary link.
- Mobile behavior: single column, card content wraps rather than truncating critical facts.
- Language behavior: card facts (price, date, status) use locale-aware formatting.
- Order rationale: main content of the page, placed after filter/sort context is established.

**Zero Result State (conditional)**

- Purpose: explain no matches honestly and offer recovery.
- Content priority: reason > reset filters action > help route.
- Component used: Empty State (filtered-empty variant).
- Trust function: honest explanation avoids implying broken functionality or hidden inventory.
- Accessibility: heading + text, not image-only messaging.
- Mobile behavior: appears in place of result list without collapsing filter access.
- Language behavior: localized explanation, preserving applied filter names.
- Order rationale: only rendered conditionally in place of the result list; described after normal results for completeness.

---

## 5. Detail Page

```
┌───────────────────────────────────────────────────────────────────────────┐
│ [HEADER]                                                                  │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [BREADCRUMB]  Home / Listing / Item name                                 │
└───────────────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────┬─────────────────────────────────┐
│ [PRIMARY DETAIL]                         │ [DECISION PANEL]               │
│ ▤ Title, key identifying facts           │ ▤ Price/eligibility summary    │
│ ▤ Description                            │ ▤ Fees/terms note              │
│ ▤ Specifications/requirements            │ ▢ Primary action               │
│                                           │ ▢ Secondary action             │
│                                           │ ▤ Trust Indicator (verify)     │
└─────────────────────────────────────────┴─────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [ADDITIONAL DETAIL TABS/ACCORDION]  Details | Terms | Reviews | FAQ       │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [RELATED ITEMS]  ▤ Similar items (Cards)                                 │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [HELP ENTRY]                                                              │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [FOOTER]                                                                  │
└───────────────────────────────────────────────────────────────────────────┘
```

### Section breakdown

**Primary Detail**

- Purpose: give the complete, accurate description users need to decide.
- Content priority: identifying facts > description > specifications.
- Component used: Content Section, Table (for specifications where relevant).
- Trust function: complete, non-omitted facts prevent later surprise.
- Accessibility: heading structure, table semantics if specs are tabular.
- Mobile behavior: stacks above Decision Panel (not beside it) so facts are read before commitment.
- Language behavior: description and specs fully localized including units/measurements relevant to the audience.
- Order rationale: primary content leads because users need understanding before a decision panel appears meaningful.

**Decision Panel**

- Purpose: consolidate the exact commitment: price, eligibility, terms, and action.
- Content priority: price/eligibility > fees/terms > action buttons > trust verification.
- Component used: Pricing Block, Buttons, Trust Indicator.
- Trust function: this is a core trust moment — all conditions must be visible before the action, consistent with decision-time transparency principles.[file:68][file:70][file:71]
- Accessibility: real text price (not image), clear button labeling ("Apply now," not "Submit").
- Mobile behavior: moves below Primary Detail; may become a sticky compact action bar with full detail still reachable above.
- Language behavior: currency/date formatting is locale-aware; terms fully translated, not summarized differently per language.
- Order rationale: positioned prominently on desktop (side-by-side) because experienced users scan for the decision quickly, but never before the facts exist for new users—hence mobile reorders it below.

**Additional Detail Tabs/Accordion**

- Purpose: hold secondary depth (extended terms, reviews, FAQ) without cluttering primary decision path.
- Content priority: Details > Terms > Reviews > FAQ (adjust per product).
- Component used: Tabs (desktop) or Accordion (mobile).
- Trust function: full terms remain reachable, never hidden entirely; short summary already shown in Decision Panel.
- Accessibility: correct ARIA tab/accordion roles; content not lost when switching.
- Mobile behavior: converts to stacked Accordion instead of horizontal tabs.
- Language behavior: tab labels short and pre-tested for translation length.
- Order rationale: placed after the main decision info since it serves users who want more depth, not those ready to act immediately.

**Related Items**

- Purpose: support comparison or alternative discovery.
- Content priority: closely related items only, not generic promotion.
- Component used: Cards.
- Trust function: minimal; must not mislead with irrelevant suggestions framed as directly comparable.
- Accessibility: labeled list of cards, one link per card.
- Mobile behavior: vertical stack or horizontally scrollable with visible affordance and equivalent list access.
- Language behavior: localized titles/facts consistent with listing page formatting.
- Order rationale: placed after full detail and decision content so it doesn't distract from the primary task.

**Help Entry**

- Purpose: resolve doubts before or after the decision.
- Content priority: contextual question > help routes.
- Component used: Help and Contact Module.
- Trust function: reinforces that support exists specifically for this decision, not just generally.
- Accessibility: same as other Help modules.
- Mobile behavior: compact block above footer.
- Language behavior: honest language-availability statement per channel.
- Order rationale: appears late because it supports users who reached the end without deciding, not as a distraction from initial engagement.

---

## 6. Search Page

```
┌───────────────────────────────────────────────────────────────────────────┐
│ [HEADER]                                                                  │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [SEARCH BAR]  🔍 [ type or 🎙 speak your question/task ]  ▢ Search       │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [RESULT SUMMARY]  ▤ "X results for '<query>' in <language>"  ▾ Filters   │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [RESULT LIST - grouped by type]                                         │
│  ── Direct task match ──                                                │
│  ▢ Task result (title + short description)                              │
│  ── Help answers ──                                                      │
│  ▢ Help article (title + snippet)                                       │
│  ── Trust/policy answers ──                                              │
│  ▢ Policy/terms result                                                   │
│  ── Other content ──                                                     │
│  ▢ Article/content result                                                │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [ZERO RESULT STATE - conditional]                                        │
│ ▤ "No results for '<query>'"  ▤ Try: alternative spelling suggestion     │
│ ▢ Browse Tasks   ▢ Get Help                                             │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [FOOTER]                                                                  │
└───────────────────────────────────────────────────────────────────────────┘
```

### Section breakdown

**Search Bar**

- Purpose: let users express their goal in whichever language/script/register feels natural.
- Content priority: input field > optional voice input > submit.
- Component used: Search.
- Trust function: minimal directly, but accepting natural input (Hinglish, Romanized Hindi, regional scripts) signals the product was built for the actual audience.[file:68][file:70]
- Accessibility: standard form semantics; voice input has editable transcript, never mandatory.
- Mobile behavior: expands to full-width, potentially full-screen input on tap.
- Language behavior: accepts code-mixed/fuzzy input; results render in the user's selected display language, not silently switched.
- Order rationale: first because search pages exist specifically for query-driven discovery.

**Result Summary**

- Purpose: confirm what was searched and in which language context, and expose filter access.
- Content priority: query confirmation > result count > filter toggle.
- Component used: live-region text, Filters trigger.
- Trust function: transparency about what was actually searched (avoids "did we search what I meant?" doubt).
- Accessibility: announced via polite live region on result load.
- Mobile behavior: condensed to one line with a filter icon/button.
- Language behavior: correct pluralization and language-name display.
- Order rationale: sits directly under the search bar to confirm the system understood the query before showing results.

**Result List (grouped by type)**

- Purpose: prioritize direct task completion over passive content, while keeping categories distinguishable.
- Content priority: direct task match > help answers > trust/policy answers > other content.
- Component used: result rows/cards with explicit type labels.
- Trust function: labeling result type (task vs. help vs. policy vs. content) avoids misleading users about what they're clicking.
- Accessibility: grouped headings per type (`h2` per group), each result is a single link.
- Mobile behavior: same grouping order, single column, no infinite unlabeled scroll.
- Language behavior: results shown in selected display language; if unavailable, disclosed rather than silently shown in a different language.
- Order rationale: task-first ranking matches the framework's finding that most users have a specific goal, not a browsing intent.[file:68][file:70][file:71]

**Zero Result State**

- Purpose: recover from failed search without a dead end.
- Content priority: clear no-match statement > spelling/alternative suggestion > Browse Tasks/Get Help.
- Component used: Empty State (no-search-results).
- Trust function: honest, not falsely optimistic; gives real next steps.
- Accessibility: text-based suggestion, not image-only "no results" graphic.
- Mobile behavior: same content, single column, no wasted illustration space if bandwidth is constrained.
- Language behavior: suggestion logic should account for transliteration/spelling variation, not just exact-match English correction.
- Order rationale: only appears in place of Result List; documented last since it is the exception path.

---

## 7. Form Page

```
┌───────────────────────────────────────────────────────────────────────────┐
│ [HEADER - task-focused variant]  ← Back        Cancel  Help              │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [FORM TITLE + PURPOSE]  ▤ "What this form is for" + est. time            │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [PROGRESS INDICATOR]  Step 1 of 3: Basic details ●○○                     │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [DATA USE / PERMISSION NOTE - conditional]  ▤ Why we need this info      │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [FORM FIELDS]                                                            │
│ Label ▤ (required)                                                       │
│ [ input ]  ▤ example/help text                                          │
│                                                                            │
│ Label ▤ (required)                                                       │
│ [ select ▾ ]                                                             │
│                                                                            │
│ Label ▤ (optional)                                                       │
│ [ input ]                                                                 │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [ERROR SUMMARY - conditional]  ▤ "2 fields need attention" ▢ field links │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [ACTIONS]  ▢ Save & continue      ▢ Save for later                       │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [HELP FOOTNOTE]  ▤ Need help with this step? ▢ Contact support           │
└───────────────────────────────────────────────────────────────────────────┘
```

### Section breakdown

**Task-Focused Header**

- Purpose: minimize distraction while preserving exit and help routes.
- Content priority: Back > Cancel > Help.
- Component used: Header (task-focused variant).
- Trust function: visible cancel/back prevents the feeling of being trapped in a form.
- Accessibility: back/cancel are real buttons/links, not browser-back-only.
- Mobile behavior: compact single row, safe from virtual keyboard overlap.
- Language behavior: labels translated; "Cancel" must not be mistranslated as "Delete."
- Order rationale: replaces the full marketing header because task focus reduces cognitive load during data entry.[file:70][file:71]

**Form Title + Purpose**

- Purpose: confirm what the form accomplishes and how long it takes.
- Content priority: purpose statement > estimated time/step count.
- Component used: Content Section.
- Trust function: sets honest expectations, reducing abandonment from unknown-length forms.
- Accessibility: `h1` for form title.
- Mobile behavior: shortens to one line if needed, but purpose is never omitted.
- Language behavior: localized time/step language (avoid idiomatic time expressions).
- Order rationale: users need to know the commitment size before starting to fill fields.

**Progress Indicator**

- Purpose: show where the user is in a multi-step process.
- Content priority: current step name > step count.
- Component used: progress stepper (custom, token-based).
- Trust function: builds confidence that the process is bounded and trackable.
- Accessibility: progress state announced; not purely visual dots.
- Mobile behavior: condensed step label with a simple progress bar/text ("Step 1 of 3").
- Language behavior: step names translated, not just numbers.
- Order rationale: appears before fields so users always know their place in the journey.

**Data Use / Permission Note (conditional)**

- Purpose: explain why sensitive data is being requested, at the moment it's requested.
- Content priority: short explanation > link to full privacy detail.
- Component used: Alert (info variant) or inline Trust Indicator.
- Trust function: implements just-in-time transparency, directly derived from trust research on data practices.[file:68][file:70][file:71]
- Accessibility: text-based note, not a pre-checked hidden assumption.
- Mobile behavior: appears directly above the relevant field group.
- Language behavior: fully localized; never abbreviated to save space in a non-English layout.
- Order rationale: placed right before the fields it explains, not in a separate policy page only.

**Form Fields**

- Purpose: collect only essential information with format clarity.
- Content priority: required fields first where logically sequenced; optional fields clearly marked.
- Component used: Inputs, Selects, Checkboxes, Radio Buttons, Textareas.
- Trust function: asking only for necessary data, with visible required/optional state, avoids the perception of overreach.
- Accessibility: labels always visible, help/error tied via `aria-describedby`, logical tab order.
- Mobile behavior: one field or small group per view for complex/high-stakes forms; full-width controls.
- Language behavior: accepts Unicode names/addresses; format examples avoid assuming Latin-only or single-address-format norms.
- Order rationale: the core content of the page, sequenced logically after context-setting elements.

**Error Summary (conditional)**

- Purpose: give a single, clear location listing what needs correction after a failed submission.
- Content priority: count of issues > direct links to each affected field.
- Component used: Alert (error, `role="alert"`), field-level error text.
- Trust function: prevents the frustration of silent failure; treats mistakes as fixable, not punitive.
- Accessibility: focus moves to the summary on failed submit; each link jumps to the specific field.
- Mobile behavior: appears at the top of the visible viewport, not buried below the fold.
- Language behavior: explains the problem and the fix in plain localized language, not a raw validation code.
- Order rationale: appears above the action buttons and fields it references, since it must be seen before the user tries again.

**Actions**

- Purpose: let the user proceed or preserve progress without losing work.
- Content priority: primary "Save & continue" > "Save for later" where real persistence exists.
- Component used: Buttons.
- Trust function: "save for later" signals respect for the user's time and connectivity constraints.
- Accessibility: primary action clearly distinguished; both are real buttons with descriptive labels.
- Mobile behavior: full-width stacked buttons, sufficient spacing to avoid mis-taps.
- Language behavior: verbs translated meaningfully ("Save and continue," not a literal calque that changes meaning).
- Order rationale: placed after fields, as the natural conclusion of the visible step.

**Help Footnote**

- Purpose: offer support specific to the current step, not a generic help page.
- Content priority: step-specific question > support contact.
- Component used: Help and Contact Module (inline).
- Trust function: shows help is available exactly where confusion is likely to occur.
- Accessibility: real link/button, consistent with other Help modules.
- Mobile behavior: compact line beneath action buttons.
- Language behavior: same honesty about available channels/languages as other Help instances.
- Order rationale: last, as a safety net after the user has already attempted the step.

---

## 8. Help / FAQ Page

```
┌───────────────────────────────────────────────────────────────────────────┐
│ [HEADER]                                                                  │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [HELP SEARCH]  🔍 [ search help articles ]                               │
└───────────────────────────────────────────────────────────────────────────┘
┌─────────────────────────────┬─────────────────────────────────────────────┐
│ [TOPIC CATEGORIES]           │ [POPULAR QUESTIONS]                       │
│ ▢ Getting started            │ ▾ Question 1                              │
│ ▢ Account & access           │ ▾ Question 2                              │
│ ▢ Payments/tasks             │ ▾ Question 3                              │
│ ▢ Privacy & data              │ ▾ Question 4                              │
│ ▢ Troubleshooting             │                                            │
└─────────────────────────────┴─────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [STILL NEED HELP]                                                        │
│ ▤ "Couldn't find your answer?"                                          │
│ ▢ Self-service bot   ▢ Chat   ▢ Phone   ▢ Email                         │
│ ▤ Availability/response time note                                       │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [SUPPORT CASE STATUS - if authenticated & applicable]                    │
│ ▤ Case #12345 · Status: In progress · ▢ View details                    │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [FOOTER]                                                                  │
└───────────────────────────────────────────────────────────────────────────┘
```

### Section breakdown

**Help Search**

- Purpose: let users search directly for their specific problem rather than browse categories.
- Content priority: search field first, above category browsing.
- Component used: Search (help-search variant).
- Trust function: minimal directly, but fast resolution reduces frustration that could otherwise damage trust.
- Accessibility: standard labeled search input.
- Mobile behavior: full-width, sticky-optional at top of Help page.
- Language behavior: matches selected display language; accepts code-mixed queries.
- Order rationale: placed first because most Help visits are need-driven, not exploratory.

**Topic Categories**

- Purpose: support browsing when users don't have an exact query.
- Content priority: most common categories first (getting started, account, payments, privacy, troubleshooting).
- Component used: Cards or list links.
- Trust function: a visible "Privacy & data" category signals the product takes data seriously without needing a dedicated trust page visit.
- Accessibility: list of links, clear labels.
- Mobile behavior: stacks above or below Popular Questions in a single column.
- Language behavior: categories are translated concepts, not literal terms that might not map to real user mental models.
- Order rationale: placed beside/near Popular Questions as an alternate discovery path.

**Popular Questions**

- Purpose: directly answer the most frequent, validated questions.
- Content priority: highest-frequency questions first.
- Component used: FAQ Block (Accordion).
- Trust function: current, accurate, maintained answers show active service ownership.
- Accessibility: Accordion semantics, real buttons, panel content with headings/lists as needed.
- Mobile behavior: full-width accordion items, 44px triggers.
- Language behavior: full question-and-answer parity in every supported language, not partial translation.
- Order rationale: appears prominently because it resolves the largest share of visits without escalation.

**Still Need Help**

- Purpose: escalate beyond self-service with real, honestly described channels.
- Content priority: prompt > available channels > response-time honesty.
- Component used: Help and Contact Module (contact-options variant).
- Trust function: core trust moment — only list channels that are genuinely staffed; state expected response time accurately.[file:69][file:70]
- Accessibility: each channel is a real link/button (`tel:`, `mailto:`, chat launcher) with clear accessible name.
- Mobile behavior: stacked list of channel buttons, no hidden overflow for primary channels.
- Language behavior: per-channel language availability stated plainly.
- Order rationale: placed after self-service content as the designed escalation path, not the first resort.

**Support Case Status (conditional)**

- Purpose: let signed-in users track an existing support issue without repeating themselves.
- Content priority: case reference > status > link to detail.
- Component used: Cards (record variant), status Alert.
- Trust function: demonstrates continuity and accountability for previously raised issues.
- Accessibility: status conveyed in text, not color alone; accessible case detail link.
- Mobile behavior: compact card, tappable for full detail.
- Language behavior: status labels localized ("In progress," "Resolved," "Awaiting your reply").
- Order rationale: appears near the end since it's relevant only to returning users with an open matter, not first-time visitors.

---

## 9. Account / Dashboard Page

```
┌───────────────────────────────────────────────────────────────────────────┐
│ [HEADER - authenticated]                                                 │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [ACCOUNT OVERVIEW]  ▤ "Welcome, [Name]"  ▤ Account status summary        │
└───────────────────────────────────────────────────────────────────────────┘
┌─────────────────────────────┬─────────────────────────────────────────────┐
│ [ACCOUNT NAV]                │ [ACTIVE CONTENT PANEL]                     │
│ ▢ Overview                   │ ▤ Section heading                          │
│ ▢ Activity/Records            │ ▤ Relevant records/data table              │
│ ▢ Security                    │ ▤ Empty/loading/error state as applicable  │
│ ▢ Privacy & data               │                                             │
│ ▢ Preferences (lang/notif)     │                                             │
│ ▢ Support cases                 │                                             │
└─────────────────────────────┴─────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [QUICK ACTIONS]  ▢ Common task 1   ▢ Common task 2                       │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [HELP ENTRY]                                                              │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [FOOTER]                                                                  │
└───────────────────────────────────────────────────────────────────────────┘
```

### Section breakdown

**Account Overview**

- Purpose: confirm identity and give an accurate one-glance account status.
- Content priority: greeting > current status (e.g., verified, pending, action needed).
- Component used: Content Section, Alert (if action required).
- Trust function: accurate, non-alarming, non-exaggerated status communication.
- Accessibility: `h1` for overview, status text with semantic role if urgent.
- Mobile behavior: stacks above Account Nav as a compact banner.
- Language behavior: name/greeting rendering must support non-Latin scripts correctly.
- Order rationale: first because returning users need immediate confirmation that their account is in the expected state.

**Account Navigation**

- Purpose: group authenticated areas by user goal (privacy, security, activity, preferences, support) rather than internal system structure.
- Content priority: Overview > Activity > Security > Privacy & data > Preferences > Support cases.
- Component used: Tabs (desktop side or top) / Select or stacked list (mobile).
- Trust function: a visible, separate "Privacy & data" and "Security" section shows the product treats these as first-class, not buried settings.[file:70][file:71]
- Accessibility: each nav item is a real link/button; current section indicated in text, not color alone.
- Mobile behavior: converts to a top horizontal scroll tab bar or a select-style section switcher; avoid deep nested menus.
- Language behavior: section labels translated meaningfully (avoid literal "Settings" if "Preferences" or "Account" is clearer in context).
- Order rationale: placed beside content on desktop for quick switching; must remain a single reachable control on mobile, not hidden in multiple taps.

**Active Content Panel**

- Purpose: display the actual data/controls for the selected section (records, security settings, privacy controls, preferences, support cases).
- Content priority: most actionable/urgent information first within each section.
- Component used: Tables (activity/records), Forms (security/preferences), Trust/privacy controls, Cards (support cases).
- Trust function: this is where account-level trust is either reinforced or damaged — controls must be real, functional, and clearly labeled (e.g., actual data deletion, not a decorative toggle).
- Accessibility: section heading matches nav selection; forms/tables follow standard accessible patterns described in their component definitions.
- Mobile behavior: full width, single section visible at a time; avoid side-by-side nav+content except on wider viewports.
- Language behavior: all account data labels, not just navigation, must be localized — including security/privacy explanations.
- Order rationale: the main working area, directly tied to whichever navigation item is active.

**Quick Actions**

- Purpose: shortcut to the most common return tasks without navigating through the full nav.
- Content priority: 1–2 validated high-frequency actions only.
- Component used: Buttons or Cards.
- Trust function: minimal; mainly usability efficiency for return visits.
- Accessibility: real buttons/links with descriptive labels.
- Mobile behavior: full-width buttons stacked below or above Active Content Panel depending on frequency data.
- Language behavior: action verbs translated consistently with homepage task labels.
- Order rationale: placed after the main panel since it's a convenience layer, not the primary content of a dashboard visit.

**Help Entry**

- Purpose: same reassurance function as other pages, now aware of authenticated context (can offer case-aware support).
- Content priority: contextual question > support routes > (if applicable) link to existing case.
- Component used: Help and Contact Module (support-case aware variant).
- Trust function: shows continuity — the system knows the user's account context without requiring re-explanation.
- Accessibility: consistent with other Help module instances.
- Mobile behavior: compact block above footer.
- Language behavior: consistent honesty about channel/language availability.
- Order rationale: placed near the end, as with other page types, to avoid distracting from the primary account tasks.

---

## 10. Error Page

```
┌───────────────────────────────────────────────────────────────────────────┐
│ [HEADER - minimal, safe]                                                 │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [ERROR STATUS]                                                            │
│ ▤ What happened (plain language, specific)                               │
│ ▤ Reference code (if applicable, separate from main message)             │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [WHAT YOU CAN DO]                                                        │
│ ▢ Primary recovery action (retry / go back / go home)                   │
│ ▢ Secondary action (search / browse tasks)                              │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [PRESERVED CONTEXT NOTE - conditional]                                   │
│ ▤ "Your progress on [task] has been saved" / "was not saved"             │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [GET HELP]                                                               │
│ ▤ Still stuck?  ▢ Contact support (with reference code pre-filled)      │
└───────────────────────────────────────────────────────────────────────────┘
┌───────────────────────────────────────────────────────────────────────────┐
│ [FOOTER - minimal: privacy, help, accessibility, language]              │
└───────────────────────────────────────────────────────────────────────────┘
```

### Section breakdown

**Minimal Safe Header**

- Purpose: preserve orientation and escape routes even during failure.
- Content priority: identity/home link > language > help (no full navigation that might also fail).
- Component used: Header (compact/minimal).
- Trust function: shows the rest of the service is stable and reachable even though this page failed.
- Accessibility: home link is a real, working link; language/help remain functional.
- Mobile behavior: same minimal single row.
- Language behavior: language selector still works, since users must not lose language context because of an error.
- Order rationale: even error pages need a way out; this must not itself be broken.

**Error Status**

- Purpose: state exactly what happened without blame, jargon, or false certainty.
- Content priority: plain explanation > reference code (secondary, not the headline).
- Component used: Error State (page-level variant).
- Trust function: honesty here directly reflects the research finding that vague/blameful error messaging damages trust disproportionately, sometimes generalizing to the whole service.[file:68][file:70]
- Accessibility: `role="alert"` for unexpected failures; heading structure retained.
- Mobile behavior: message and code both fully visible without truncation.
- Language behavior: message fully translated; reference/error code kept in a stable, separately labeled format so support can use it regardless of language.
- Order rationale: first substantive content, since users need to understand the failure before deciding what to do.

**What You Can Do**

- Purpose: give concrete, actionable recovery steps rather than a dead end.
- Content priority: most likely successful action first (retry/back/home) > alternative (search/browse).
- Component used: Buttons, Links.
- Trust function: demonstrates the system takes responsibility for helping the user recover, not just reporting failure.
- Accessibility: real buttons/links, clear outcome-focused labels ("Try again," "Go to homepage").
- Mobile behavior: full-width stacked actions.
- Language behavior: action labels translated to match the verbs used elsewhere in the product for consistency.
- Order rationale: directly follows the explanation, since users need it while the context is still fresh.

**Preserved Context Note (conditional)**

- Purpose: tell the user explicitly whether their prior work/data was retained.
- Content priority: explicit saved/not-saved statement.
- Component used: Alert (info or warning depending on outcome).
- Trust function: removes ambiguity about whether the user must redo work — a major source of frustration and distrust in unstable-network contexts.[file:69][file:70][file:71]
- Accessibility: announced status, not just implied by page state.
- Mobile behavior: shown prominently, not buried, since mobile/unstable-network failures are more likely.
- Language behavior: unambiguous localized phrasing (avoid idioms that could be misread as ambiguous about data safety).
- Order rationale: placed after recovery actions since it directly informs which recovery action makes sense.

**Get Help**

- Purpose: offer a direct path to human/automated support with context already attached.
- Content priority: prompt > support action pre-filled with reference code.
- Component used: Help and Contact Module (with consented context transfer).
- Trust function: reduces the burden of re-explaining the problem, aligned with support-expectation research showing users strongly dislike repeating themselves.[file:69]
- Accessibility: real link/button; reference code text is copyable and screen-reader accessible.
- Mobile behavior: compact block, tap-to-contact with pre-filled context.
- Language behavior: support channel language availability stated honestly, consistent with other Help instances.
- Order rationale: final escalation path, appropriate after self-recovery options have been offered first.

---

## Cross-Page Consistency Rules

- Every page begins with the same Header pattern (full, compact, task-focused, or minimal-safe) so users never lose access to language, help, and home.
- Every page that requests data, money, or identity shows a Trust Indicator or equivalent decision-time transparency element before the relevant action.
- Every page with asynchronous content has defined Loading, Empty, and Error variants — none of the ten wireframes assume a "happy path only" state.
- Every page keeps Help reachable without requiring authentication, consistent with the trust and support-expectation research.[file:69][file:70][file:71]
- Every page's mobile version is a complete, independently functional experience — not a stripped preview of the desktop version.

---

## Next Phase Input Summary

### 1. Final page structures

- **Homepage (desktop/mobile):** Header → Hero/orientation → Trust strip → Goal shortcuts → How it works → Optional social proof → Help entry → Footer (+ bottom nav on mobile).
- **Standard content page:** Header → Breadcrumb → Title → Main content + optional sidebar → Related task CTA → Help feedback → Footer.
- **Listing page:** Header → Title/count → Filters + Sort/applied chips → Result list → Zero-result state (conditional) → Footer.
- **Detail page:** Header → Breadcrumb → Primary detail + Decision panel → Additional detail tabs/accordion → Related items → Help entry → Footer.
- **Search page:** Header → Search bar → Result summary → Grouped result list (task/help/policy/content) → Zero-result state → Footer.
- **Form page:** Task-focused header → Title/purpose → Progress → Data-use note (conditional) → Fields → Error summary (conditional) → Actions → Help footnote.
- **Help/FAQ page:** Header → Help search → Topic categories + Popular questions → Still-need-help escalation → Support case status (conditional) → Footer.
- **Account/dashboard page:** Authenticated header → Account overview → Account nav + Active content panel → Quick actions → Help entry → Footer.
- **Error page:** Minimal safe header → Error status → Recovery actions → Preserved-context note (conditional) → Get help → Minimal footer.

### 2. Components needed for implementation

Header (full/compact/task-focused/minimal/authenticated), Desktop Navigation, Mobile Navigation (+ bottom nav), Language Selector, Search, Buttons, Links, Cards (task/content/record/status), Content Sections, Forms + Inputs/Selects/Checkboxes/Radios/Textareas, Filters, Tables, Accordions, Tabs, Breadcrumbs, Alerts, Toasts, Modals, Drawers, Loading/Empty/Error states, FAQ Block, Testimonial Block, Trust Indicator, Pricing Block, Footer, Help and Contact Module, progress stepper (custom addition for Form page).

### 3. Sections that require design tokens

- Trust Strip / Trust Indicator: color+icon+text semantic tokens for verified/pending/unavailable states.
- Semantic Alerts/Error/Warning/Success/Info: full token set (surface, border, icon, text) per state.
- Progress Indicator: active/complete/upcoming step tokens.
- Filter chips and applied-filter states: selected vs. removable visual tokens.
- Form field states: default/focus/error/success/disabled tokens.
- Result-type labels in Search (task/help/policy/content): consistent label styling tokens, not ad hoc colors.
- Bottom navigation selected/unselected state tokens.
- Skeleton/loading tokens for Cards, Tables, and Result Lists.

### 4. Responsive behavior rules

- Mobile is the primary design target; every page must be independently complete on a single column with no desktop-only requirement.
- Sidebars (filters, contextual detail, account nav) convert to drawers, accordions, or reordered stacked sections on mobile — never disappear.
- Tables convert to labeled stacked records on narrow viewports; no essential data hidden solely due to width.
- Sticky elements (headers, decision panels, bottom navigation) must never obscure focus, error summaries, or primary actions.
- Multi-step forms show one field group per mobile screen where the task is high-stakes; simpler forms may show all fields in one scroll.
- All conditional sections (resume banners, data-use notes, zero-result states, preserved-context notes) must reflow cleanly without breaking the surrounding layout at any breakpoint.

### 5. Notes for frontend scaffolding

- Build a shared `PageShell` layout component accepting header variant, footer variant, and breadcrumb slot, so all ten page types compose from one root layout.
- Implement Trust Indicator, Help and Contact Module, and Error/Empty/Loading states as shared, schema-driven components reused verbatim across all page types — do not let individual pages fork their own versions.
- Use URL-synchronized state for Search and Listing filters/sort so results are shareable and recoverable after navigation or language switch.
- Route language switching through a shared context/provider that preserves current route and safe form state, consumed identically across every page type.
- Treat the Account/dashboard Active Content Panel as a slot-based region driven by the selected nav item, not a set of independent hardcoded pages, to keep account-area behavior consistent.
- Scaffold Form page progress/step state as a reusable multi-step controller (React Hook Form + step state machine) so Data-use notes, Error summaries, and Save-for-later logic are consistent across all forms in the product.
