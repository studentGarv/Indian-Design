# Indian-Context Website Component Library

## Scope and Implementation Contract

This component library operationalizes the prior UX framework, trust architecture, information architecture, and approved visual system for React, Tailwind CSS, and shadcn/ui. It is a **mobile-first service-site library**, not a new visual direction. Use the existing tokens: deep navy primary (`#12304A`), teal secondary (`#0D5D63`), neutral-first surfaces, semantic status colors, Noto Sans multi-script typography, 4 px spacing scale, 8 px control radius, 12 px surface radius, and restrained elevation.

The library supports task-first navigation, visible language choice, accessible and low-friction input, clear status/recovery, real trust evidence, and help that remains reachable before and after authentication. It must not use Indian cultural symbols or stereotypes as component decoration. Cultural intelligence is delivered through language parity, predictable interaction, readable hierarchy, low-bandwidth resilience, and accountable service information.[file:68][file:70][file:71]

## Global Build Rules

### Stack conventions

- **React:** controlled inputs where validation/state must be visible; preserve task state through language change, authentication, error, and retry flows.
- **Tailwind:** consume semantic token aliases, not one-off colors: `bg-surface-default`, `text-content-primary`, `border-border-default`, `bg-primary-900`, `focus-visible:ring-focus`.
- **shadcn/ui:** use primitives for Button, Input, Select, Checkbox, RadioGroup, Textarea, Accordion, Tabs, Dialog, Sheet, Toast/Sonner, Table, Tooltip, and Command. Wrap each in product components to enforce approved tokens, labels, loading, error, language, and accessibility behavior.
- **Icons:** Lucide icons or equivalent 24 px / 2 px-stroke set. Icons never replace required labels.
- **Font stack:** `Noto Sans`, `Noto Sans Devanagari`, then regional Noto Sans fallbacks. Do not let fixed heights clip translated or multi-script strings.

### Breakpoints and responsive contract

| Breakpoint |        Range | Component expectation                                          |
| ---------- | -----------: | -------------------------------------------------------------- |
| `xs`       |   320–479 px | 4-column layout, 16 px outer inset, single task column         |
| `sm`       |   480–767 px | 4-column layout, 20 px inset; no desktop-only behavior         |
| `md`       |  768–1023 px | 8-column layout; optional secondary context panel              |
| `lg`       | 1024–1279 px | 12-column layout, desktop navigation and table enhancements    |
| `xl`       |     ≥1280 px | 12 columns, 1200 px max content; preserve readable task column |

### Universal state model

Every interactive component supports only the states relevant to its purpose:

- `default`, `hover`, `focus-visible`, `active/pressed`, `selected`, `disabled`
- `loading` when an action is pending
- `error` when user correction/recovery is needed
- `success` / `complete` when a meaningful task outcome exists
- `empty` where a content area has no results
- `offline/retry` where a network-dependent action can fail

Never communicate a state through color, animation, shadow, or icon alone. Pair it with text and programmatic semantics; announce async state changes where needed.[file:70][file:71]

### Shared accessibility rules

- Minimum interactive target: **44 × 44 CSS px** on mobile.
- Visible focus: 2 px primary-navy ring with 2 px offset, never hidden by sticky layers.
- Use native semantic elements first; use `button`, `a`, `input`, `select`, `table`, and heading structure rather than generic `div` controls.
- Every input has a persistent visible label; placeholder is supplementary only.
- Support keyboard, screen readers, zoom/reflow, touch, and low-bandwidth fallback.
- Set accurate `lang` attributes on page and mixed-language fragments. Never place required text inside an image.
- Keep public language, Help, recovery, and verification/accountability routes accessible before sign-in.[file:70][file:71]

---

## 1. Header

**Purpose**
Provide persistent orientation and access to the service identity, language, Help, verified trust/accountability information when relevant, and account access. It is a utility/orientation layer, not a promotional billboard.

**Anatomy**

1. Service identity link (logo + text alternative)
2. Optional concise service descriptor
3. Global utility actions: Language, Help, account access
4. Optional verified operator/accountability link
5. Desktop navigation slot or mobile menu trigger

**Variants**

- `default`: public service header
- `authenticated`: adds account summary/entry point
- `task-focused`: simplified header with back/cancel and Help
- `compact/sticky`: retains identity, Help, language, and safe navigation access

**States**
Default, sticky, menu-open, authenticated, offline notice present. No decorative loading state; use a compact accessible progress/status indicator if account status is loading.

**Desktop behavior**
Identity at start; visible primary navigation and utility actions at end. Do not put language or Help in an overflow-only menu. Keep header height 64–72 px.

**Tablet behavior**
Retain language and Help; collapse secondary navigation into an explicit “More” only if those routes remain directly discoverable.

**Mobile behavior**
Height 56–64 px. Show identity, one contextual action (back/cancel when in a task), and a labeled menu or utility trigger. Language, Help, and recovery must remain within one predictable action, not a hidden gesture.

**Accessibility requirements**
Use `<header>` and `<nav>` landmarks; service identity is a home link with accessible name. Menu trigger exposes `aria-expanded` and `aria-controls`; focus returns to trigger on close. Sticky header must not obscure focused content.

**Trust considerations**
Do not add generic “secure” badges. If the service needs verification, link to a factual trust/accountability route or show real operator affiliation in readable text.

**Language/multilingual considerations**
Language selector is present before/after sign-in. Allow header height to grow for translated labels; do not replace a language name with a flag.

**When to use**
Every public and authenticated route.

**When not to use**
Do not use the full global header inside an interrupted high-risk step if it distracts from review/confirmation; use the `task-focused` variant instead.

**Implementation**
React layout component; Tailwind `sticky top-0 z-40`; shadcn `NavigationMenu` only for desktop menus, `Sheet` for mobile utility/menu panel.

---

## 2. Desktop Navigation

**Purpose**
Expose 3–5 validated primary user goals plus clear entry points to Tasks, Search, Help, and account-related routes as product research requires.

**Anatomy**

1. Navigation landmark/label
2. 3–5 primary task links
3. Optional `Tasks` directory link
4. Optional Search trigger/link
5. Current-route indicator

**Variants**

- `task-primary`: direct, high-frequency tasks
- `section-primary`: for information sites with validated top sections
- `authenticated`: task links plus account route

**States**
Default, hover, focus-visible, active/current, disabled only if temporarily unavailable (include reason).

**Desktop behavior**
Inline horizontal navigation. Avoid hover-only mega menus; use disclosure menus only when a task family genuinely requires them. Show text labels; icons are supplemental.

**Tablet behavior**
Keep most-frequent routes visible; move secondary routes to explicit More menu only after testing frequency.

**Mobile behavior**
This component becomes Mobile Navigation; do not compress desktop labels until unreadable.

**Accessibility requirements**
Use list of links in `nav`; set `aria-current="page"` on current route. Dropdown trigger must be a button, keyboard-operable, with predictable Escape behavior.

**Trust considerations**
Include public Help and relevant verification/accountability paths in predictable navigation; never hide them behind an account requirement.

**Language/multilingual considerations**
Use task labels, not internal department labels. Allow labels to wrap or use a tested shorter translation; do not force English abbreviations.

**When to use**
Desktop public and authenticated site shells with more than two validated primary destinations.

**When not to use**
Do not use for a single-purpose landing page, a linear application flow, or when routes are unvalidated organizational silos.

**Implementation**
shadcn `NavigationMenu` or semantic `<nav><ul>`. Use responsive hide/show, not separate route logic.

---

## 3. Mobile Navigation

**Purpose**
Give one-handed access to 3–5 high-frequency validated destinations while preserving language, Help, account recovery, and trust routes.

**Anatomy**

1. 3–5 bottom navigation items
2. Icon + text label per item
3. Selected indicator (color + text/shape position)
4. Optional menu/More route for secondary destinations
5. Global top/header access to language, Help, and account recovery

**Variants**

- `bottom-task-nav`: default for recurring task destinations
- `task-flow-nav`: back/cancel/help, no persistent bottom bar
- `compact-menu-nav`: for information sites without repeat task switching

**States**
Default, selected, pressed, disabled with reason, notification badge only when it conveys actionable count (never a decorative red dot).

**Desktop behavior**
Not rendered; desktop navigation is used.

**Tablet behavior**
May remain as bottom navigation in portrait/smaller tablets; preserve labels.

**Mobile behavior**
Fixed or sticky bottom bar, safe-area aware, 56–64 px visual height plus device inset. Main action buttons must not be obscured. Maximum five destinations.

**Accessibility requirements**
Use `nav` with labeled links/buttons. Every item has a visible label, `aria-current` for selected route, 44 px target, and focus visibility. Do not rely on icons or color for selection.

**Trust considerations**
Never place Help, language selection, or account recovery exclusively behind “More.”

**Language/multilingual considerations**
Test labels in all supported scripts. Permit two-line labels only if it preserves target size and does not create inconsistent vertical rhythm; otherwise use approved localized short labels.

**When to use**
Services with 3–5 repeat, high-frequency user goals.

**When not to use**
Do not use as a universal template for a linear task, content article, or low-frequency service with no recurring routes.

**Implementation**
Custom React component over semantic links; Tailwind `fixed bottom-0 inset-x-0`; reserve bottom padding in page content. Do not rely on shadcn Tabs as navigation without correct route semantics.

---

## 4. Search

**Purpose**
Help users express a goal in their own language/script and reach direct tasks, Help answers, verified policy/trust information, or public content.

**Anatomy**

1. Persistent visible label or accessible name
2. Text input
3. Optional clear action
4. Optional voice input (validated only)
5. Suggestions/results region
6. Query language-aware normalization
7. Result type label (Task, Help, Policy, Article)
8. Zero-result recovery actions

**Variants**

- `global-search`: public site/search page
- `task-search`: searches a task directory or service catalogue
- `help-search`: searches Help content
- `record-search`: authenticated/private scope only, clearly labeled

**States**
Idle, focused, typing, suggestion loading, results loading, results, zero-results, error/retry, voice transcription/edit (if offered).

**Desktop behavior**
Inline header trigger can open a focused search panel; full result page supports filters progressively.

**Tablet behavior**
Use full-width input and compact filters; no hover-only result behavior.

**Mobile behavior**
Open full-page or bottom-sheet search with large input, clear exit, retained query, and tap-safe suggestions. Keep typed input equivalent even if voice exists.

**Accessibility requirements**
Use standard search form; announce result count/loading with live region. Suggestions use combobox/listbox pattern only if implemented fully; otherwise use a simple results list. Voice is never required; transcription must be editable.

**Trust considerations**
Clearly label result source/type. Do not mix sponsored/promotional results with official tasks or policy results without explicit separation.

**Language/multilingual considerations**
Accept supported scripts, Romanized Hindi, code-mixed text, spelling variants, and fuzzy matching. Keep results in the selected display language; preserve query and route on language switch.[file:70][file:71]

**When to use**
When the service has enough tasks/content that browse-only discovery is insufficient.

**When not to use**
Do not add search to a five-page site merely as decoration, or use it as a substitute for task-first navigation.

**Implementation**
shadcn `Command` / `Popover` for suggestions; `Input` for query; React debounce with abortable requests; render a simple no-JS fallback search page where practical.

---

## 5. Language Selector

**Purpose**
Set and persist display language across tasks, navigation, Help, errors, recovery, privacy, and account routes.

**Anatomy**

1. Current language name in its own script and/or user-understandable form
2. Language icon optional, not a substitute for label
3. Menu/dialog list of supported languages
4. Availability/completeness indicator only when content is genuinely partial
5. Confirmation/status after switching

**Variants**

- `header-utility`: compact global trigger
- `full-screen-mobile`: searchable/selectable language list
- `onboarding`: first-visit choice; always skippable/changeable later
- `inline-content`: language switch for equivalent content only

**States**
Default, menu open, switching, switched, unavailable translation disclosed, error/retry.

**Desktop behavior**
Compact button opens an anchored menu; display native language names.

**Tablet behavior**
Same as desktop or a dialog depending on available width.

**Mobile behavior**
Open a bottom sheet or full-screen dialog with 44 px targets, search/filter if catalogue is long, and a prominent close/back route.

**Accessibility requirements**
Use a button + menu/dialog pattern with focus management. Announce the language change. Set page `lang` attribute and preserve focus/logical context. Do not use country flags as language selectors.

**Trust considerations**
Do not silently fall back to English in a critical task. Explicitly show unavailable translation state and give a user control to continue.

**Language/multilingual considerations**
This is the core language component. Persist preference. Preserve safe task state and route. Do not infer language solely from browser/device setting or user location.[file:71]

**When to use**
Global shell and any critical route where language can affect comprehension.

**When not to use**
Do not expose a selector if the service genuinely supports only one language—but clearly state that scope rather than pretending universal access.

**Implementation**
shadcn `DropdownMenu` desktop and `Dialog`/`Sheet` mobile. Store preference server-side for signed-in users and locally for visitors; revalidate localized content availability.

---

## 6. Buttons

**Purpose**
Initiate an immediate action inside the current context.

**Anatomy**

1. Action label (verb-led)
2. Optional leading/trailing icon
3. Optional loading indicator
4. Optional supporting consequence text outside the button

**Variants**

- `primary`: one principal action per task stage; `primary.900` fill
- `secondary`: alternate/less-prominent action; outlined or neutral surface
- `tertiary`: low-emphasis inline/context action
- `destructive`: only in deliberate delete/cancel contexts after consequence clarity
- `icon`: only universally understood, with accessible label

**States**
Default, hover, focus-visible, pressed, disabled, loading, success only if the button itself remains a meaningful post-action state.

**Desktop behavior**
Natural content width unless part of a form action group; preserve clear primary/secondary hierarchy.

**Tablet behavior**
Same hierarchy; allow action groups to wrap.

**Mobile behavior**
Primary actions may be full-width in task flows. Minimum 44 px height. Sticky bottom action allowed only when it does not hide form errors/help and includes safe-area padding.

**Accessibility requirements**
Use native `<button>`; disabled state must not be the only explanation for why action is unavailable—show adjacent reason where needed. Loading button retains accessible name and announces busy state.

**Trust considerations**
Labels must state the outcome: “Review application,” “Confirm payment,” “Save and continue,” not vague “Submit” where consequence is unclear. Do not use urgency/pressure labels.

**Language/multilingual considerations**
Allow labels to wrap or adapt component width; never truncate critical action text. Prefer translated verbs validated by the audience.

**When to use**
Immediate actions affecting the current view/task.

**When not to use**
Do not use for navigation to a different information route; use a link. Do not use more than one primary button in the same decision area.

**Implementation**
shadcn `Button` wrapper with `variant` mapping to approved tokens; add `isLoading`, `loadingText`, and `data-state` support.

---

## 7. Links

**Purpose**
Navigate to another route, section, document, external verification source, or downloadable record.

**Anatomy**

1. Descriptive destination text
2. Optional leading/trailing icon (external/download only where helpful)
3. Optional context label for external/new-window/file type

**Variants**

- `inline`: within content
- `standalone`: task/help/trust destination
- `quiet`: secondary metadata navigation
- `external`: verified off-site destination
- `download`: receipt/document route

**States**
Default, hover, focus-visible, visited optional, disabled only if no valid destination (prefer not rendering link).

**Desktop behavior**
Underlined by default or clear non-color treatment on hover/focus; do not rely solely on color.

**Tablet behavior**
Same as desktop.

**Mobile behavior**
44 px target for standalone links; inline links retain readable touch spacing and clear destination wording.

**Accessibility requirements**
Use `<a href>`. Avoid “click here”; identify destination and file/new-window behavior. Focus visible. Do not open new tab without warning unless essential.

**Trust considerations**
External verification links must identify destination and what it verifies. Never disguise advertising or off-site redirection as an internal link.

**Language/multilingual considerations**
Translate link text, not only surrounding copy. Avoid hard-coded English file labels or abbreviations.

**When to use**
Navigation and reference destinations.

**When not to use**
Do not use a link to trigger a local UI action, submit a form, or open a dialog.

**Implementation**
React router link wrapper for internal routes; native anchor for external. Tailwind focus/underline styles use `text-primary-900` and non-color underline.

---

## 8. Cards

**Purpose**
Group related information, one task shortcut, one record, or one bounded decision—not decorate every page.

**Anatomy**

1. Optional semantic heading
2. Optional context/status label
3. Main information
4. Optional metadata
5. Optional one primary action or a clear linked heading
6. Optional supporting action

**Variants**

- `content`: article/service summary
- `task`: direct goal entry
- `record`: user activity/receipt/account item
- `status`: bounded status/explanation
- `pricing`: use Pricing Block, not generic card

**States**
Default, interactive hover/focus, selected, disabled/unavailable, loading skeleton, empty.

**Desktop behavior**
Use 1–3 columns only when comparison or scanning is useful; avoid masonry.

**Tablet behavior**
Two columns where cards remain readable; otherwise one column.

**Mobile behavior**
One column. Entire card should not be clickable if it contains multiple distinct actions; make heading/action explicit.

**Accessibility requirements**
Use semantic section/article with heading. Do not nest interactive elements. If whole card is one link, use a single stretched link with no internal buttons. Borders, headings, and labels define grouping—not shadow alone.

**Trust considerations**
Use cards for verified summary/record information. Do not put unverified testimonials or generic badge clusters in a card that visually mimics official proof.

**Language/multilingual considerations**
Variable height is expected. Avoid equal-height grids that truncate translated labels.

**When to use**
Bounded, comparable, or resumable content/task units.

**When not to use**
Do not cardify long-form prose, linear forms, dense data tables, or every section of a page.

**Implementation**
Custom Tailwind component; `surface-default border border-neutral-200 rounded-lg p-5 shadow-none`; add shadcn `Card` only after overriding default visual classes to approved tokens.

---

## 9. Content Sections

**Purpose**
Create a predictable reading and task hierarchy across page purpose, task shortcuts, explanatory content, evidence, Help, and next actions.

**Anatomy**

1. Section landmark/heading
2. Optional introductory paragraph
3. Primary content or task module
4. Optional supporting evidence/help
5. Optional next action

**Variants**

- `page-intro`
- `task-group`
- `how-it-works`
- `evidence/trust`
- `support`
- `related-content`

**States**
Default, loading, empty, unavailable, error/retry where remote data is essential.

**Desktop behavior**
Use max-width text column; optional supporting right rail only when contextually useful.

**Tablet behavior**
Collapse secondary rail below or above primary content based on task sequence.

**Mobile behavior**
Single column, `space.10` section gap; task/help content remains directly reachable.

**Accessibility requirements**
Use heading hierarchy; do not skip levels for visual size. Use `section` with `aria-labelledby` where a heading exists.

**Trust considerations**
Place decision-relevant terms, operator information, and evidence close to relevant task/choice—not only in a distant “About” section.

**Language/multilingual considerations**
Do not enforce fixed visual line counts. Localize all heading/section labels and retain meaningful reading order on language switch.

**When to use**
All pages with more than one conceptual group.

**When not to use**
Do not use visual separator sections to conceal a lack of content hierarchy.

**Implementation**
Semantic React `Section` primitive with `eyebrow?`, `title`, `description?`, `children`, `action?`; Tailwind grid/container classes.

---

## 10. Forms

**Purpose**
Collect only essential information, progressively, with clear requirements, validation, review, save/resume, and recovery.

**Anatomy**

1. Form title/purpose
2. Requirements and data-use explanation where relevant
3. Grouped fields (`fieldset` + `legend`)
4. Contextual help/examples
5. Inline validation and error summary
6. Progress indicator for multi-step flows
7. Review/confirmation step for consequential submission
8. Save/resume/cancel/recovery controls

**Variants**

- `single-step`: low-risk short task
- `multi-step`: high-cognitive-load or identity-heavy flow
- `account-access`: sign-in/recovery
- `search-filter`: low-risk inline form
- `support-request`: context-carrying support form

**States**
Pristine, dirty, validating, valid, invalid, submitting, submitted, save-failed/retry, offline-draft where applicable.

**Desktop behavior**
Limit form column to 600–720 px. Keep relevant help/requirements adjacent, not in a distant sidebar.

**Tablet behavior**
Single primary column; optional contextual help below fields.

**Mobile behavior**
One field/short field group per view in complex flows. Use full-width controls and a persistent but non-obscuring Continue action when useful. Preserve input after errors/network interruption.

**Accessibility requirements**
Native form semantics, label association, required state in text, `aria-describedby` for help/errors, error summary focus on failed submit, logical tab order. Never use placeholder as label.

**Trust considerations**
Explain why sensitive data is requested at the moment of request. Show eligibility, fees, terms, and consequences before final submission. Do not pre-check consent.

**Language/multilingual considerations**
Keep field labels and format examples localized; accept localized input patterns where valid. Do not assume English keyboard, Latin names, or one address format.

**When to use**
Data entry, applications, account settings, support cases, and actions requiring user confirmation.

**When not to use**
Do not use a long form where a selection, prefill, document capture, or progressive task would suffice.

**Implementation**
React Hook Form + Zod; shadcn `Form` wrappers; server-side validation echoes field-level errors and preserves safe input. Support `saveDraft` only when real persistence/security exists.

---

## 11. Inputs

**Purpose**
Capture one predictable text, number, phone, email, identifier, date, or search value.

**Anatomy**

1. Visible label
2. Required/optional marker
3. Input control
4. Optional prefix/suffix (currency/unit/verified status)
5. Help/example
6. Error/success message

**Variants**
Text, email, password with show/hide, telephone, numeric, OTP, date, search, currency, identifier. Use specialized controls only when they improve accuracy.

**States**
Default, hover, focus-visible, filled, valid, invalid, disabled, read-only, loading/autofill.

**Desktop behavior**
Fixed readable field width (typically 320–480 px) except search/full-form contexts.

**Tablet behavior**
Use full available form column.

**Mobile behavior**
Full width; correct `inputmode`, `autocomplete`, and keyboard type. Do not block paste into OTP/identifier fields unless security requires it and alternative completion exists.

**Accessibility requirements**
`<label for>`, programmatic error/help association, no color-only border changes. Error text states correction. Use accessible password reveal toggle.

**Trust considerations**
For sensitive input, state why it is required and whether it is stored/verified. Do not request unneeded data.

**Language/multilingual considerations**
Text inputs accept Unicode. Names/addresses must allow real user characters. Use script-neutral placeholders/examples; do not reject non-Latin names.

**When to use**
One value with known format.

**When not to use**
Do not use free text where a select/radio group would reduce ambiguity, or numeric text input when a safe selection is available.

**Implementation**
shadcn `Input` wrapper with error states and input-specific attributes; never rely on browser placeholder styling for label meaning.

---

## 12. Selects

**Purpose**
Choose one option from a stable, bounded list.

**Anatomy**

1. Visible label
2. Current selection/placeholder
3. Trigger
4. Option list
5. Optional description per option
6. Help/error

**Variants**

- `native-select`: preferred for simple lists and maximum accessibility
- `searchable-select`: only for longer lists where typing genuinely helps
- `grouped-select`: categories with clear labels

**States**
Default, focus, open, selected, invalid, disabled, loading options, empty options.

**Desktop behavior**
Use native select for ≤10–15 simple options; searchable popover for longer valid lists.

**Tablet behavior**
Same logic; ensure popover does not overflow viewport.

**Mobile behavior**
Prefer native select or full-screen/bottom-sheet selection for long lists; avoid tiny dropdown menus.

**Accessibility requirements**
Native `<select>` preferred. If custom, implement complete combobox/listbox keyboard/focus semantics. Options must have text labels; do not use flags/images alone.

**Trust considerations**
State why selection matters if it affects eligibility, price, availability, or data processing.

**Language/multilingual considerations**
Sort and search in appropriate locale; allow translated display labels while preserving stable backend IDs.

**When to use**
One selection from a known set.

**When not to use**
Do not use for two to five mutually exclusive high-importance choices; use radio buttons. Do not use if users need to compare rich options; use cards/selection list.

**Implementation**
shadcn `Select` or native select wrapper; use shadcn `Command` only for validated searchable sets.

---

## 13. Checkboxes

**Purpose**
Let users select multiple independent options or explicitly acknowledge an optional/required statement.

**Anatomy**

1. Checkbox control
2. Visible label
3. Optional description/link
4. Error text at group or item level

**Variants**

- `single-consent/acknowledgment`
- `multi-select-group`
- `preference-toggle` (only if binary choice is not immediate save)

**States**
Unchecked, checked, indeterminate, focus-visible, disabled, invalid.

**Desktop behavior**
Align control with first label line; group related items with fieldset/legend.

**Tablet behavior**
Same.

**Mobile behavior**
44 px target around each item; labels may wrap freely; keep items sufficiently separated to prevent accidental selection.

**Accessibility requirements**
Native checkbox; label click toggles. Required acknowledgment described in text; no pre-checked consent. Indeterminate state programmatically set.

**Trust considerations**
Consent and marketing are separate choices. Link concise privacy/terms explanation at the decision point; do not bury it.

**Language/multilingual considerations**
Use full translated statement; do not shorten a legal/consent acknowledgment until meaning changes.

**When to use**
Independent selections, preferences, or explicit acknowledgment.

**When not to use**
Do not use for a single exclusive choice or to make optional marketing consent look required.

**Implementation**
shadcn `Checkbox` with label and description component; connect to React Hook Form.

---

## 14. Radio Buttons

**Purpose**
Choose exactly one mutually exclusive option where comparing choices matters.

**Anatomy**

1. Fieldset/legend
2. Radio item control
3. Option label
4. Optional description, implication, price, or eligibility note
5. Group error

**Variants**

- `standard`
- `choice-card` (radio semantics retained; use only for richer comparisons)
- `inline` (only short two-option choices)

**States**
Unchecked, checked, focus-visible, disabled, invalid.

**Desktop behavior**
Stack options for complex labels; inline only for short, unambiguous choices.

**Tablet behavior**
Same.

**Mobile behavior**
Stack options with 44 px target; if choice changes a downstream path, show concise explanation before moving on.

**Accessibility requirements**
Use native radio or accessible `RadioGroup`, one selected in required group, arrow-key navigation, group label via legend.

**Trust considerations**
Show meaningful differences between options (cost, consequence, support, availability) before selection. Do not default to a higher-cost or more-permissive option without clear rationale.

**Language/multilingual considerations**
Avoid letter-based option shorthand that does not translate. Let descriptions wrap.

**When to use**
2–7 mutually exclusive choices requiring comparison.

**When not to use**
Do not use for binary immediate setting changes (use switch only when its state is instantly applied and clearly reversible) or for long option lists.

**Implementation**
shadcn `RadioGroup` with fieldset semantics supplied by wrapper.

---

## 15. Textareas

**Purpose**
Capture user-authored multi-line content such as a support description, feedback, message, or explanation.

**Anatomy**

1. Visible label
2. Purpose/example prompt
3. Textarea
4. Character guidance/counter if a real limit exists
5. Help/error
6. Optional attachment route (separate, not embedded as fake text)

**Variants**

- `support-description`
- `feedback`
- `message`
- `long-answer`

**States**
Default, focus, filled, invalid, disabled, character-limit warning, submitting.

**Desktop behavior**
Min height 120 px; max readable form width.

**Tablet behavior**
Same.

**Mobile behavior**
Min height 120 px, auto-grow up to tested limit, ensure keyboard does not hide submit/help. Save draft only when actual data policy permits.

**Accessibility requirements**
Persistent label; counter announced without excessive live updates; error explains correction. Do not use placeholder as the only prompt.

**Trust considerations**
Explain who can read submissions and expected response time if known. Do not promise human review if automation is first-line.

**Language/multilingual considerations**
Accept Unicode/mixed-script entry. Do not enforce an English-only character set or underestimate character length across scripts.

**When to use**
Genuinely open-ended input.

**When not to use**
Do not use when structured fields will resolve the request faster or more reliably.

**Implementation**
shadcn `Textarea`; throttle autosave carefully and make saved/pending/error state explicit.

---

## 16. Filters

**Purpose**
Narrow a browse/search result set without hiding the ability to recover or understand active conditions.

**Anatomy**

1. Filter trigger/heading
2. Active-filter count
3. Filter groups with inputs
4. Apply/reset controls when needed
5. Applied filter chips/list
6. Result count and zero-result recovery

**Variants**

- `inline filters`: 1–3 high-frequency filters
- `drawer filters`: longer mobile filter set
- `sidebar filters`: desktop, only with browse-heavy content
- `table filters`: constrained data set

**States**
Default, open, filters applied, no results, loading, error/retry, unavailable filter.

**Desktop behavior**
Inline or left sidebar for browse-heavy catalogue; keep active filters visible above results.

**Tablet behavior**
Use collapsible top filters or drawer.

**Mobile behavior**
Use bottom sheet/drawer with explicit Apply and Reset, result count, and preserved selection. Do not rely on hover/flyouts.

**Accessibility requirements**
Group with fieldset/headings; announce updated count; keyboard-operable drawer with focus management. Filters cannot be color-only chips.

**Trust considerations**
Do not silently personalize/rank results without disclosure where this materially changes the user’s view. Show applied conditions and reset route.

**Language/multilingual considerations**
Translate filter values and preserve internal stable IDs. Ensure selected labels fit/wrap in chips.

**When to use**
Catalogues/search results where users have a clear need to narrow choices.

**When not to use**
Do not add filters to a small list or use them as a substitute for sensible default ranking.

**Implementation**
shadcn `Sheet`, `Checkbox`, `RadioGroup`, `Select`; URL-synchronize filters for shareable/recoverable state.

---

## 17. Tables

**Purpose**
Present dense, structured, row-column data when comparison across multiple dimensions is necessary.

**Anatomy**

1. Table title/caption
2. Optional description/source/date
3. Header row with scope
4. Data rows/cells
5. Sort controls if supported
6. Optional filters/download
7. Mobile alternate view

**Variants**

- `data table`
- `comparison table`
- `activity/transaction table`
- `responsive stacked record list`

**States**
Loading skeleton, populated, sorted, filtered, empty, error/retry, paginated.

**Desktop behavior**
Use semantic table with sticky header only if rows are long. Avoid horizontal scrolling unless data is inherently two-dimensional.

**Tablet behavior**
Prioritize essential columns; allow details expansion or carefully tested horizontal scroll with visible cue.

**Mobile behavior**
Transform non-essential tables into labeled stacked records/cards. Preserve table semantics only where a true table remains readable. Never hide critical fields solely due to viewport.

**Accessibility requirements**
Use `table`, `caption`, `th scope`, correct headers. Sort buttons have current direction labels. Do not encode changes with color alone.

**Trust considerations**
Show data source, update date, and limitations where decisions depend on data. Transaction tables should include status, reference, time/date, and recovery/support path when applicable.

**Language/multilingual considerations**
Allow column labels to wrap; use locale-aware date, number, and currency formatting; avoid text clipped in fixed columns.

**When to use**
Data comparison, history, rates, records, and schedules.

**When not to use**
Do not use table layout for ordinary page content or a two-option comparison.

**Implementation**
shadcn `Table` wrapper; TanStack Table for sorting/filtering only where needed; implement stacked mobile renderer from same data model.

---

## 18. Accordions

**Purpose**
Progressively disclose secondary explanation, FAQs, optional details, and content that users need selectively.

**Anatomy**

1. Group heading (optional)
2. Accordion item heading/button
3. Expand/collapse icon
4. Panel content
5. Optional linked action

**Variants**

- `faq`
- `details/terms`
- `support-troubleshooting`
- `filter-group` (only within a dedicated filter interface)

**States**
Collapsed, expanded, focus-visible, disabled/unavailable.

**Desktop behavior**
Allow one or multiple open based on content need; do not rely on hover.

**Tablet behavior**
Same.

**Mobile behavior**
Full-width 44 px trigger; keep answer text readable; preserve expanded state when returning from linked help only when useful.

**Accessibility requirements**
Use shadcn/Radix Accordion or native disclosure with correct button, `aria-expanded`, and controlled panel relationship. Icon is supplemental.

**Trust considerations**
Do not hide decision-critical terms, fees, eligibility, data use, or risks exclusively in accordions. Use accordion for detail after concise disclosure is already visible.

**Language/multilingual considerations**
Headers can wrap to multiple lines; avoid fixed height. Translation completeness must include panel content.

**When to use**
Optional and secondary details.

**When not to use**
Do not use to conceal core instructions, error details, or the only path to support.

**Implementation**
shadcn `Accordion`; use `type="single"` for sequential FAQs and `multiple` when comparing details is useful.

---

## 19. Tabs

**Purpose**
Switch among peer views of the same content context without changing the user’s task or hiding essential sequential steps.

**Anatomy**

1. Tab list
2. Tab button/label
3. Active indicator
4. Tab panel
5. Optional count/status

**Variants**

- `content tabs`
- `account tabs` (only short peer settings areas)
- `data view tabs`

**States**
Default, active, hover, focus-visible, disabled, panel loading/empty/error.

**Desktop behavior**
Horizontal list with visible labels; avoid more than 5–6 tabs.

**Tablet behavior**
Scrollable tab strip only with clear affordance; otherwise transform to select/segmented list.

**Mobile behavior**
Use 2–4 short tabs; for more, replace with select or list navigation. Do not make horizontal scrolling the only discovery method.

**Accessibility requirements**
Use Radix/shadcn `Tabs` with full roles, keyboard arrows, `aria-selected`, and logical focus. Ensure content doesn’t disappear unexpectedly during keyboard traversal.

**Trust considerations**
Do not put required transaction/review information in unvisited tabs. Important conditions must be visible in the active task flow.

**Language/multilingual considerations**
Translated labels may overflow; cap tab count and choose labels early. Avoid English abbreviations.

**When to use**
Peer content views within one stable context.

**When not to use**
Do not use as a substitute for page navigation, multistep progression, or a long settings hierarchy.

**Implementation**
shadcn `Tabs`; preserve active tab in URL/query state where deep linking matters.

---

## 20. Breadcrumbs

**Purpose**
Show hierarchy and offer upward navigation on deeper information routes.

**Anatomy**

1. Breadcrumb nav label
2. Ancestor links
3. Separator (decorative/hidden from screen reader)
4. Current page text

**Variants**

- `standard`
- `truncated-mobile` (parent + current only)
- `task-context` (use only if hierarchy adds real orientation)

**States**
Default, hover/focus for ancestors, current.

**Desktop behavior**
Full ancestry where hierarchy is stable and meaningful.

**Tablet behavior**
Collapse distant ancestors into ellipsis menu only if semantic access is preserved.

**Mobile behavior**
Show parent/back-to-section and current context; do not use tiny, horizontally clipped trails.

**Accessibility requirements**
Use `nav aria-label="Breadcrumb"`, ordered list, `aria-current="page"`; separators hidden from assistive tech.

**Trust considerations**
Supports orientation but is not a trust component. Do not use it to imply institutional hierarchy that does not map to user goals.

**Language/multilingual considerations**
Localize hierarchy labels; use text direction rules appropriately; permit current label truncation only with accessible full name.

**When to use**
Deep content routes, Help articles, policy/knowledge hierarchies.

**When not to use**
Do not use on a homepage, simple task flow, or shallow service with no real hierarchy.

**Implementation**
shadcn `Breadcrumb` wrapper; use responsive parent/current render.

---

## 21. Alerts

**Purpose**
Present persistent, contextual information requiring awareness or action within the current page/task.

**Anatomy**

1. Semantic icon
2. Short heading/label
3. Explanation
4. Optional action/retry/link
5. Optional dismiss control only for noncritical alert

**Variants**
`info`, `success`, `warning`, `error`, `offline`, `maintenance`, `eligibility/requirement`.

**States**
Visible, dismissed (optional), action loading, resolved. Do not auto-dismiss errors/warnings affecting task completion.

**Desktop behavior**
Inline in content column near relevant task stage.

**Tablet behavior**
Same.

**Mobile behavior**
Full-width within page inset; message wraps; action remains 44 px target.

**Accessibility requirements**
Use appropriate live-region role: `role="alert"` for urgent error, `role="status"` for non-interruptive update; avoid over-announcing static content. Color + icon + text mandatory.

**Trust considerations**
State concrete impact, duration if known, and next step. Never display vague “Something went wrong” or false certainty.

**Language/multilingual considerations**
Translate status and action fully. Avoid technical error codes without a plain-language explanation; retain reference code separately if useful.

**When to use**
Persistent context, system change, error correction, offline/retry, or conditions affecting a task.

**When not to use**
Do not use for routine success confirmation (use toast/outcome state) or marketing announcements.

**Implementation**
Custom wrapper or shadcn Alert styled with semantic surface/border tokens.

---

## 22. Toasts

**Purpose**
Provide brief, nonblocking feedback after a low-risk, reversible action.

**Anatomy**

1. Status icon
2. Short message
3. Optional Undo or View action
4. Close button

**Variants**
Success, info, undo, nonblocking warning. Do not use destructive error toast as only failure explanation.

**States**
Entering, visible, paused on hover/focus, dismissing, action loading.

**Desktop behavior**
Bottom/end or top/end fixed stack, max 3 visible.

**Tablet behavior**
Same with safe margins.

**Mobile behavior**
Bottom sheet-adjacent but above persistent navigation; account for safe area; no wide text overflow; avoid covering primary action.

**Accessibility requirements**
Use polite `status` for routine confirmation; do not steal focus. Keep visible long enough to read, with pause on hover/focus. Critical errors require inline alert plus focus/recovery.

**Trust considerations**
Never use a disappearing toast as the only proof of a consequential result. Show a durable outcome/receipt/history entry instead.

**Language/multilingual considerations**
Short, direct localized text. Do not hard-code English “Undo.”

**When to use**
Saved preference, copied text, item added, low-risk reversible action.

**When not to use**
Payments, application submission, identity verification, irreversible action, or form field error.

**Implementation**
shadcn Sonner/Toast; wrap with semantic status and reduced-motion behavior.

---

## 23. Modals

**Purpose**
Obtain a focused decision or show a compact, consequential interruption that cannot be safely handled inline.

**Anatomy**

1. Dialog title
2. Context/consequence explanation
3. Main content
4. Primary and secondary/cancel actions
5. Close route when safe

**Variants**

- `confirmation`
- `language selection` (short list only)
- `critical notice`
- `authentication/interruption` (prefer dedicated route for long flows)

**States**
Closed, opening, open, action loading, error, closing.

**Desktop behavior**
Centered dialog, max width 560 px for standard confirmations; no overlarge blank modal.

**Tablet behavior**
Centered dialog or full-height sheet based on content.

**Mobile behavior**
Use bottom sheet/full-screen dialog for more than one short paragraph or any form. Keep cancel/close explicit.

**Accessibility requirements**
Use shadcn `Dialog`: focus moves to dialog, focus trapped, Escape closes only when safe, close returns focus to trigger. Provide accessible title/description. Do not put a dialog inside another dialog.

**Trust considerations**
Use for meaningful confirmation only; include exact action/recipient/amount/consequence. Do not create dark-pattern confirmation loops.

**Language/multilingual considerations**
Allow dialog content to expand vertically. Do not use fixed-height modal copy areas.

**When to use**
Consequence confirmation, short required decision, safe high-priority information.

**When not to use**
Long forms, Help centers, multi-step onboarding, dense policies, or content that needs a shareable URL.

**Implementation**
shadcn `Dialog`; maintain `onOpenChange` and prevent close only with explicit reason/recovery route.

---

## 24. Drawers

**Purpose**
Reveal secondary navigation, filters, language lists, contextual details, or mobile actions while preserving context.

**Anatomy**

1. Drawer title
2. Close/back control
3. Scrollable content region
4. Optional persistent action footer
5. Optional safe-area spacing

**Variants**

- `mobile-menu`
- `filters`
- `language selector`
- `contextual details`
- `action sheet`

**States**
Closed, opening, open, loading, error/retry, applying filters/action, closing.

**Desktop behavior**
Use side sheet for settings/filters only when it preserves task context; do not use drawer for primary navigation if inline nav works.

**Tablet behavior**
Side sheet or bottom sheet based on width.

**Mobile behavior**
Bottom sheet for choice/action, full-screen sheet for complex language/filter/navigation content. Use drag as optional enhancement, never required.

**Accessibility requirements**
Use shadcn `Sheet`; focus management, close button, Escape where safe, scroll lock, announced title. Ensure persistent footer actions stay reachable with keyboard and virtual keyboard.

**Trust considerations**
Do not hide essential fees/terms/trust statements in a drawer that disappears before decision. Use drawers for details after the key information is already clear.

**Language/multilingual considerations**
Handle lengthy localized lists and wrap labels. Search language list using native script and transliterated matches when validated.

**When to use**
Secondary context/choices on mobile.

**When not to use**
Primary task sequence, critical error recovery, or a permanent site map that users must rediscover repeatedly.

**Implementation**
shadcn `Sheet`; ensure `side="bottom"` mobile / `side="right"` desktop variants.

---

## 25. Loading States

**Purpose**
Explain that the system is working, retain orientation, and provide a retry/recovery path when loading is prolonged or fails.

**Anatomy**

1. Short status text
2. Optional progress/step name
3. Skeleton matching real content structure or compact progress indicator
4. Optional retry/cancel/save-for-later route

**Variants**

- `inline`
- `section skeleton`
- `page loading`
- `submit pending`
- `network retry`

**States**
Initial, delayed (>300–500 ms), loading, slow/pending, failed, retrying, completed.

**Desktop behavior**
Skeleton matches real layout without excess movement.

**Tablet behavior**
Same.

**Mobile behavior**
Use lightweight skeleton/short text; prevent interaction with unavailable action but retain back/cancel/help where safe. Do not use heavy animated shimmer on slow devices.

**Accessibility requirements**
Announce meaningful loading/pending status through `role="status"`; skeleton is `aria-hidden`. Do not trap focus. Respect reduced motion.

**Trust considerations**
Explain what is pending and what the user should do if delay continues. For consequential actions, show “Do not retry yet” or a reference state if duplicate submission is a risk.

**Language/multilingual considerations**
Localize status messages; avoid English-only generic “Loading…” if a task-specific statement is possible.

**When to use**
Known network/data processing delay.

**When not to use**
Do not use as a substitute for performance work or leave indefinite spinner without status/retry.

**Implementation**
Custom `LoadingState`; `Skeleton` from shadcn for visual placeholder; `prefers-reduced-motion` disables shimmer.

---

## 26. Empty States

**Purpose**
Explain why a content area has no items and give a concrete next step without implying user failure.

**Anatomy**

1. Brief heading
2. Plain-language reason
3. Optional explanatory illustration (nonessential)
4. One relevant next action
5. Optional Help path

**Variants**

- `first-use`
- `no-search-results`
- `no-records-yet`
- `filtered-empty`
- `permission-restricted`

**States**
Default empty, loading not yet empty, error (separate), resolved after action.

**Desktop behavior**
Place inside relevant content region, not as a full-page visual interruption unless the whole route is empty.

**Tablet behavior**
Same.

**Mobile behavior**
Concise, single action; do not use large data-heavy illustration.

**Accessibility requirements**
Use heading and descriptive text; illustration is decorative unless it adds information. Ensure action is keyboard/touch accessible.

**Trust considerations**
Say what happened honestly: “No results match these filters,” not “Nothing to see.” Do not hide data-access limitations.

**Language/multilingual considerations**
Use simple localized language and preserve active filter/query context.

**When to use**
Legitimate zero-content situation.

**When not to use**
Do not use for failed loading, unauthorized access without explanation, or hidden error states.

**Implementation**
`EmptyState` primitive: `title`, `description`, `action`, `secondaryAction?`, `illustration?`.

---

## 27. Error States

**Purpose**
Explain an interruption or failure, protect user effort, and offer correction/retry/support paths.

**Anatomy**

1. Error heading/status
2. Specific plain-language explanation
3. What is preserved/lost, if relevant
4. Primary recovery action
5. Secondary path: Help/contact/reference code
6. Optional technical reference ID

**Variants**

- `field error`
- `inline task error`
- `page error`
- `network/offline error`
- `permission/authentication error`
- `transaction pending/failure` (only where real)

**States**
Detected, displayed, retrying, resolved, escalated-to-support.

**Desktop behavior**
Inline near failure; page-level only when route cannot render.

**Tablet behavior**
Same.

**Mobile behavior**
Full-width, concise, recovery action visible. Preserve user input/selected language/query/task context.

**Accessibility requirements**
Use `role="alert"` for important unexpected errors; move focus to error summary after failed form submission. Do not auto-dismiss. Include text, icon, and recovery—never color only.

**Trust considerations**
Never blame the user or use vague error copy. State impact and next step; if action status is uncertain, say so rather than claiming failure/success. Provide receipt/reference or support route for consequential actions.

**Language/multilingual considerations**
Translate error and remedy; keep diagnostic code separate from user message. Avoid untranslated server messages.

**When to use**
Any failure that blocks, modifies, or leaves uncertainty about a task.

**When not to use**
Do not use a toast alone for form/transaction failures.

**Implementation**
`ErrorState` with error taxonomy; React error boundary for render failures plus route-level retry; capture error IDs securely.

---

## 28. FAQ Blocks

**Purpose**
Answer recurring, low-to-medium complexity questions and route unresolved users to contextual Help/support.

**Anatomy**

1. Section heading
2. Optional search link/field
3. Accordion question items
4. Answer content
5. Optional related task/Help action
6. “Still need help?” escalation module

**Variants**

- `page FAQ`
- `task-specific FAQ`
- `support FAQ`
- `policy FAQ`

**States**
Collapsed/expanded, no results for FAQ search, Help unavailable (show real alternative).

**Desktop behavior**
Constrained readable column; optionally two columns only for short question lists.

**Tablet behavior**
Single column preferred.

**Mobile behavior**
Single column accordion, 44 px triggers, no long dense answer without headings/bullets.

**Accessibility requirements**
Use Accordion semantics. Questions must be real buttons; answers support headings/lists/links. Avoid FAQ schema claims unless content meets search-engine policy and is maintained.

**Trust considerations**
Answers must be current, factual, and ownership-reviewed. Do not use FAQ to bury fees, risks, or complaint routes.

**Language/multilingual considerations**
FAQ parity includes questions and answers. Search should match selected display language and code-mixed query where supported.

**When to use**
Repeated known questions with stable answers.

**When not to use**
Do not use as the sole support channel or to answer personalized account/transaction problems.

**Implementation**
Compose `Section` + shadcn `Accordion` + Help module.

---

## 29. Testimonial Blocks

**Purpose**
Provide supplementary, authentic peer experience only when it adds meaningful context to a decision.

**Anatomy**

1. Quote or outcome statement
2. Attributed person/organization (consented)
3. Context (use case/date where relevant)
4. Verification/collection method if material
5. Optional link to fuller case study

**Variants**

- `single quote`
- `case-study summary`
- `verified review summary`

**States**
Default; loading only if dynamically loaded; unavailable/no testimonials should remove the block rather than show fake placeholder.

**Desktop behavior**
One to three concise quotes; no autoplay carousel.

**Tablet behavior**
One or two; stack safely.

**Mobile behavior**
One quote at a time in static vertical layout; no swipe-only carousel.

**Accessibility requirements**
Use blockquote/citation semantics where appropriate. Avoid essential text in image. If carousel exists (discouraged), provide pause, buttons, announcements, and non-motion view.

**Trust considerations**
Testimonials are supplementary social proof, never formal evidence. Label sponsored/compensated stories. Do not invent names, ratings, or “people like you” claims; obtain consent and avoid sensitive data exposure.[file:70][file:71]

**Language/multilingual considerations**
Show original quote and translated version when relevant, clearly labeled. Do not fabricate a translated quote without review.

**When to use**
When a user benefit is hard to understand from factual product information alone and genuine stories exist.

**When not to use**
Do not use near a high-risk action as emotional pressure, or if the product cannot verify authenticity/consent.

**Implementation**
Custom semantic `figure/blockquote`; no new visual style beyond Card/Section tokens.

---

## 30. Trust Indicators

**Purpose**
Expose genuine operator accountability, relevant affiliation/regulation, data practices, terms, service status, and recourse at the point of decision.

**Anatomy**

1. Factual trust statement (e.g., operator identity)
2. Verifiable affiliation/regulator/partner only if true
3. Verification destination
4. Relevant data-use/permission explanation
5. Applicable fees/eligibility/terms/limitations
6. Support, complaint, or recourse route when real
7. Optional status/uptime or recent update timestamp

**Variants**

- `inline choice-point`: short factual statement and link
- `trust detail block`: on task landing or dedicated trust page
- `transaction assurance`: status, reference, support/recourse
- `privacy/data-use`: just-in-time disclosure

**States**
Verified/current, status pending, unavailable service, outdated information (must prompt update). No fake “trusted” state.

**Desktop behavior**
Inline beside relevant task/commitment or below primary action; detail block may use two-column evidence layout.

**Tablet behavior**
Stack factual items in logical order.

**Mobile behavior**
Short factual summary near action; full details as accessible linked/disclosed content. Do not hide all facts under an icon or footer.

**Accessibility requirements**
Use text labels and accessible external links. Logos, badges, locks, and seals cannot be the sole trust evidence. Status has text and semantic role.

**Trust considerations**
This component is the trust component. Only render claims that are real, current, and verifiable. Never imply government/bank/regulated affiliation. Social proof must be separate and clearly secondary.[file:68][file:70][file:71]

**Language/multilingual considerations**
Translate trust explanations, data-use summaries, terms, and recovery paths—not just marketing content. Do not silently force critical accountability content into English.

**When to use**
Every consequential/ongoing service, data collection moment, payment/application/identity decision, or site where users need operator verification.

**When not to use**
Do not turn routine low-stakes content into an intimidating legal block; show only relevant facts.

**Implementation**
Custom composed component; schema-driven content with mandatory evidence URL/owner/last-reviewed fields. Do not use generic “badge” component.

---

## 31. Pricing Blocks

**Purpose**
Help users compare real price, included value, eligibility, billing conditions, and next steps without manipulative anchoring or hidden conditions.

**Anatomy**

1. Plan/service name
2. Price and billing period/unit
3. Tax/fee inclusion statement
4. Core inclusions
5. Key limits/eligibility
6. Primary action
7. Full terms/compare link
8. Optional recommended label only when criteria is explainable

**Variants**

- `simple price`
- `tier comparison`
- `usage-based price`
- `fee disclosure`
- `quote/contact sales` (only when price genuinely cannot be fixed)

**States**
Available, unavailable, current plan, recommended (criteria shown), price changed/updated, loading/error if dynamic.

**Desktop behavior**
2–4 comparable blocks or accessible comparison table. Avoid visually coercive oversized “recommended” plan.

**Tablet behavior**
Two columns or horizontal comparison with accessible alternative.

**Mobile behavior**
Vertical stack; each block reveals key terms before CTA. Provide compare link/table or selection state, not swipe-only cards.

**Accessibility requirements**
Price text is real text; heading hierarchy; lists for included items. Comparison cannot depend on checkmark color; state availability in text. Keep all terms reachable before action.

**Trust considerations**
Show price currency, period, renewal behavior, taxes/fees, limits, cancellation/refund conditions, and eligibility at decision time. Do not use “from” price without explaining conditions. Do not preselect more expensive tier.[file:68][file:70][file:71]

**Language/multilingual considerations**
Use locale-aware number/currency formatting but retain unambiguous billing language. Avoid English-only “per month” or unexplained abbreviations.

**When to use**
Any site where users choose, pay, subscribe, or evaluate cost.

**When not to use**
Do not use card pricing for a single fixed fee that can be stated directly in a task flow.

**Implementation**
Compose Card + list + Button + TrustIndicator; data model requires `price`, `period`, `taxNote`, `termsUrl`, `lastUpdated`.

---

## 32. Footer

**Purpose**
Offer durable secondary routes to verification/accountability, privacy/data, Help/contact/recourse, accessibility, language, and operational information.

**Anatomy**

1. Operator/service identity
2. Verification/accountability group
3. Privacy/data group
4. Help/contact/recourse group
5. Accessibility statement/feedback
6. Language selector duplicate
7. Optional service status/copyright/legal operational details

**Variants**

- `standard public footer`
- `task-focused minimal footer` (keeps required support/privacy/accessibility)
- `authenticated footer`

**States**
Default, language-switching, status unavailable. Footer links cannot be disabled without clear reason.

**Desktop behavior**
2–4 purpose-based groups; avoid internal-department grouping.

**Tablet behavior**
Two-column groups.

**Mobile behavior**
Stacked/accordion groups allowed, but primary language/Help/accessibility routes remain discoverable without excessive expansion.

**Accessibility requirements**
Use `<footer>` with grouped headings and text links. Accordion footer sections must be keyboard operable. Footer is not the only location for critical task-time trust or Help information.

**Trust considerations**
Include real operator, policies, verification, contact, complaint/recovery routes if applicable. Do not make a logo-only footer.

**Language/multilingual considerations**
Language switch is duplicated here as fallback, never footer-only. Translate policy/help link labels and maintain critical route parity.

**When to use**
All public site pages; simplified but retained in task flows where appropriate.

**When not to use**
Do not rely on footer as the primary task navigation or hide important decision-time terms there.

**Implementation**
Semantic React `<footer>`; data-driven route groups; Tailwind surface-inverse only if contrast remains compliant and reading-heavy content remains legible.

---

## 33. Help and Contact Modules

**Purpose**
Resolve confusion in context, offer self-service first without trapping users, and enable genuinely available supported escalation channels.

**Anatomy**

1. Contextual question/title
2. Short relevant explanation or Help article link
3. Available channels: self-service, chat, phone, email (only if real)
4. Expected response time/availability where known
5. Consent-aware context transfer statement
6. Case reference/status link where applicable
7. Human escalation route when automation cannot resolve issue

**Variants**

- `inline-help`: field/task explanation
- `task-help`: contextual module in flow
- `contact-options`: channel chooser
- `support-case`: authenticated case/status card
- `still-need-help`: FAQ/footer escalation

**States**
Default, channel available/unavailable, chatbot routing, waiting, case created, error/retry, offline low-data fallback.

**Desktop behavior**
Inline beside/below task or as a support section; channel selector can be compact.

**Tablet behavior**
Stack explanation and channel choices.

**Mobile behavior**
One clear support action plus expandable alternative channels; 44 px targets; do not require app download. Offer low-data text/email/call route where practical.

**Accessibility requirements**
Channels are labeled links/buttons; phone numbers are actionable `tel:` links but never voice-only support. Chat has keyboard and screen-reader support, transcript/history where applicable, and human escalation. Make shared context reviewable/editable.

**Trust considerations**
Never advertise an unstaffed/unsupported channel. Tell users when they are speaking with automation. Do not claim immediate response unless true. Preserve task context only with consent and show what will be shared.[file:70][file:71]

**Language/multilingual considerations**
State supported languages per channel honestly. Keep contextual Help in selected display language. Do not route a regional-language user to an English-only channel without disclosure and alternative.

**When to use**
All tasks with potential confusion/risk, public Help routes, support pages, error and empty states.

**When not to use**
Do not use a chatbot as the only Help implementation or show contact options that cannot resolve the relevant task.

**Implementation**
Composable React modules; support backend must pass case ID/context only after consent. shadcn `Alert`, `Card`, `Button`, `Dialog/Sheet` as primitives; no separate ungoverned widget visual system.

---

## Cross-Component Constraints

### Low-bandwidth and unreliable-network behavior

- Core components render meaningful text and action structure before optional imagery, motion, testimonials, or heavy third-party widgets.
- Preserve safe form/search/filter/task state locally or server-side only where privacy/security policy permits.
- Every network action has delayed loading, failure, retry, and duplicate-action handling.
- Avoid carousels, autoplay video, heavy shadows, data-heavy remote fonts, and third-party chat that blocks the page.
- Provide an explicit offline/connection alert and a non-destructive retry path.[file:69][file:70][file:71]

### Trust data governance

- TrustIndicator, PricingBlock, TestimonialBlock, and HelpContact require content ownership, last-reviewed information, and a real verification/contact source.
- No component may claim regulation, government affiliation, encryption, independent review, or customer count unless content governance can validate it.
- Policy, data-use, fees, eligibility, limitations, and recourse content must be routed from task context as well as globally discoverable.[file:68][file:70][file:71]

### Language parity governance

- Every component has localized labels, errors, empty states, loading states, support text, privacy explanation, and recovery text—not only main body copy.
- Translation fallback must be explicit. A critical language gap cannot silently route users to an incomprehensible screen.
- Component QA includes text expansion, Devanagari marks, regional scripts, mixed-language input, long labels, and screen reader pronunciation testing.[file:70][file:71]

---

## Next Phase Input Summary

### 1. Components that wireframes must use

- Header + Desktop Navigation or Mobile Navigation
- Language Selector
- Search when discovery scope warrants it
- Content Section + Task Card / direct task links
- Form, Inputs, Selects, Checkbox/Radio groups, validation/error summary for data collection
- Trust Indicator at relevant choice/commitment moments
- Alert, Loading State, Empty State, and Error State for every asynchronous/content-dependent route
- Help and Contact Module at high-risk/complex task stages and all public support routes
- Footer with verification, privacy/data, Help/contact, accessibility, and language fallback
- Modal/Drawer only for focused, bounded interruptions; not as primary page architecture

### 2. Component hierarchy

```text
AppShell
├── Header
│   ├── DesktopNavigation | MobileNavigation
│   ├── LanguageSelector
│   ├── Help entry
│   └── Account access
├── Main
│   ├── PageIntro / Breadcrumbs where meaningful
│   ├── Task-first ContentSections
│   │   ├── TaskCards / Search / Filters / Tables where relevant
│   │   ├── TrustIndicator at decision points
│   │   ├── Forms and controlled inputs
│   │   ├── Alerts / Loading / Empty / Error states
│   │   └── HelpContactModule
│   └── FAQ / Testimonials / Pricing only when product-relevant
├── Toast layer
├── Dialog / Drawer layer
└── Footer
    ├── Verification/accountability
    ├── Privacy/data
    ├── Help/contact/recourse
    ├── Accessibility
    └── LanguageSelector fallback
```

### 3. Mobile behavior rules

- Treat mobile as complete primary experience: all task, language, verification, recovery, and Help paths must work without desktop fallback.
- Use one-column task flows, 16–20 px outer insets, 44 px minimum targets, full-width primary task buttons where appropriate, and persistent safe-area-aware bottom navigation only for validated repeat tasks.
- Transform dense tables into labeled records; transform long selects/filters/language lists into accessible sheets or full-screen selection routes.
- Preserve task state through language switching, sign-in, recoverable network interruption, error correction, and support handoff when safe.
- Avoid hover-only controls, swipe-only discovery, mandatory voice/camera use, autoplay motion, and data-heavy decorative content.

### 4. Accessibility rules

- WCAG 2.2 AA baseline: semantic native controls, visible focus, keyboard operation, 4.5:1 normal text contrast, 3:1 UI/non-text contrast, non-color-only state, correct headings/landmarks, and zoom/reflow support.
- Every form field needs visible label, help/error relationship, clear correction route, and input preservation where safe.
- Every async process needs text status, retry/recovery behavior, and accessible announcement.
- Use `lang` attributes and test English, Hindi/Devanagari, future regional scripts, text expansion, code-mixed input, screen readers, keyboard, low-end devices, and slow networks.
- Help must provide a text-equivalent path; phone, chat, visual-only, or AI-only support is insufficient.

### 5. Trust components to include prominently

- **TrustIndicator:** real operator identity, genuine affiliation/verification, data-use explanation, relevant terms/fees/eligibility, and recourse.
- **Outcome/Receipt state:** status, reference, timestamp where applicable, next step, support/recovery.
- **Just-in-time permission/data explanation:** before data is requested, not after.
- **Pricing Block:** transparent price, period, taxes/fees, limits, and terms before action.
- **Help and Contact Module:** contextual self-service, supported channels, transparency about automation, and human escalation.
- **Error/Offline State:** specific explanation, preserved progress statement, retry/recovery, and support reference.

Wireframes should compose these governed components rather than inventing ad hoc widgets or cultural decorative modules. Any optional voice, Hinglish outbound copy, testimonial, referral, community, or social-proof implementation remains subject to product-specific user testing and content/consent governance.[file:68][file:70][file:71]
