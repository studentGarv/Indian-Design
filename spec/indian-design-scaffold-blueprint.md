# Indian Design Scaffold — Product and Information Architecture Blueprint

**Status:** Stage 2 approval draft  
**Scope:** Product architecture only; no visual direction or application implementation is approved by this document.  
**Working name:** Indian Design Scaffold (the public name can change later)

## 1. Product definition

Indian Design Scaffold will be both:

1. a design-system documentation site that explains how to design digital products with a thoughtful Indian character; and
2. a reusable starter kit from which teams can copy components, tokens, CSS, Tailwind examples, React code, and page templates.

The site should also work as a historical and cultural design showcase. It will explain where visual ideas come from, how they changed over time, and how to use them respectfully in contemporary interfaces.

The first release will create one adaptable, pan-Indian central system. State and regional packs are deliberately deferred until the core is coherent and usable.

## 2. Intended users and outcomes

### Primary users

- Product designers and frontend developers
- Mixed product teams that need a shared design language
- Students, independent creators, agencies, and public-interest teams
- Teams building service, editorial, commerce, dashboard, campaign, and community products

### What a user should be able to do

- Understand the evidence and cultural reasoning behind a design choice
- Preview a component across language, density, style, colour mode, and seasonal context
- Copy a production-oriented example in their preferred format
- Combine foundations and components into complete page patterns
- Start from a usable template rather than an empty file
- Tell the difference between required accessibility guidance, recommended practice, and culturally inspired expression

## 3. Governing principles

1. **Evidence before ornament.** Accessibility, language support, trust, low-bandwidth resilience, and task completion form the core. Cultural expression layers sit above that core.
2. **India is plural.** The system must not imply that one palette, script, religion, craft, or region is the single authentic Indian style.
3. **Expression is adjustable.** Restrained, balanced, and expressive modes let teams choose how visible the Indian character should be.
4. **Culture is named, not vaguely borrowed.** Motifs and historical references include their origin, context, and source. Future regional packs use “inspired by” language rather than authenticity claims.
5. **Identity is never inferred.** Language, location, surname, device, or browsing history must not be used to infer religion, caste, ethnicity, or preferred cultural treatment.
6. **Decoration cannot carry meaning.** Status, navigation, errors, and calls to action remain understandable when illustrations, patterns, colour, and motion are removed.
7. **Every mode remains usable.** Theme, density, dark mode, and festival overlays must preserve contrast, focus visibility, text legibility, target size, and reduced-motion preferences.
8. **The scaffold is adaptable, not branded.** It supplies a coherent default but makes replacement of colours, type, radii, imagery, and cultural layers straightforward.

## 4. Proposed site architecture

### 4.1 Home

The home page introduces the system and proves it through a live, editable example rather than a fictional government service.

Recommended sequence:

1. Product promise and live theme preview
2. “What makes this Indian?” explanation grounded in language, context, visual history, and interaction needs
3. Central India theme sample
4. Historical design atlas preview
5. Foundations overview
6. Component showcase
7. Multilingual live sample
8. Seasonal theme preview, when relevant
9. Page-template gallery
10. Copy, install, and export actions
11. Research, sources, and contribution links

### 4.2 Foundations

- Design philosophy and research model
- Colour and contrast
- Typography and Indic-script support
- Spacing, grids, and density
- Shape, border, and pattern
- Iconography and illustration
- Imagery and photography
- Motion and interaction feedback
- Accessibility and inclusive use
- Multilingual content and localisation
- Voice, tone, and trust
- Performance and low-connectivity design

Each foundation page should contain: purpose, historical or contextual background, tokens, usage guidance, examples, accessibility notes, localisation notes, “avoid” examples, and sources.

### 4.3 Components

The existing accessible component foundation should be preserved and reorganised into:

- Actions: buttons, links, button groups, icon actions
- Forms: fields, selection controls, validation, upload, search, date and time
- Navigation: header, breadcrumb, tabs, side navigation, pagination, footer
- Feedback: alert, banner, toast, progress, loading, empty and error states
- Content: cards, lists, accordions, callouts, media, citations
- Data display: table, badge, status, statistics, timeline
- Overlays: dialog, drawer, popover, tooltip
- Trust and help: source metadata, contact, last-updated, support and recovery
- Cultural expression: pattern frame, contextual marker, script specimen, seasonal accent

Every component page should include:

- Anatomy and intent
- Interactive states and variants
- Responsive behaviour
- Accessibility and keyboard behaviour
- Multilingual and text-expansion behaviour
- Theme, density, dark-mode, and seasonal examples
- React, HTML/CSS, Tailwind, and token examples where applicable
- Copy action and dependency notes

### 4.4 Patterns

- Onboarding and progressive disclosure
- Search, filtering, and results
- Long and multi-step forms
- Transactions, confirmation, and status tracking
- Account, consent, privacy, and shared-device safety
- Language selection and mixed-language content
- Help, recovery, and assisted journeys
- Low-connectivity, retry, offline, and draft-saving states
- Destructive and high-risk actions
- Content reading and historical storytelling

### 4.5 Templates

- Landing and marketing page
- Editorial or historical showcase
- Public-service or task flow
- Commerce or catalogue page
- Dashboard and data view
- Long-form application or registration
- Campaign, event, or festival page

Templates are examples of composition, not locked brands. They should inherit all theme axes and remain useful with cultural expression turned off.

### 4.6 Theme Studio

A persistent studio lets users preview and export the scaffold. It controls:

- Central theme: `bharat` in the first release
- Style: restrained, balanced, expressive
- Density: compact, comfortable, spacious
- Colour scheme: system, light, dark
- Seasonal layer: automatic, off, or a selected festival
- Language and script
- Device or container preview
- Code format and token export

The studio should use labelled controls, preserve a shareable configuration, and offer “Reset to accessible default.” It must not be an unexplained icon-only toggle.

### 4.7 Design Atlas and History

The atlas gives the scaffold cultural and educational depth without turning history into decoration. Initial sections:

- Scripts, manuscripts, and type
- Architecture, materials, and spatial rhythm
- Textile, craft, and geometric systems
- Print, postage, cinema, signage, and poster traditions
- Public information and modern Indian graphic design
- The development of digital India and multilingual interfaces
- Timeline of selected movements, technologies, and visual forms

Every entry needs a name, place or community where relevant, time period, short explanation, source, and a clear distinction between evidence and interpretation. The atlas must not present a single linear history as the history of all India.

### 4.8 Playground and Code

- Live component playground
- Token inspector and JSON/CSS export
- React examples
- Semantic HTML and CSS examples
- Tailwind examples or mappings
- Complete page templates
- Theme configuration generator
- Copy, download, and dependency information

### 4.9 Research and Governance

- Source library and research summaries
- Evidence labels: Required, Recommended, Validate Locally, Conditional, Remove
- Accessibility test policy
- Language coverage and translation status
- Cultural review checklist
- Contribution guide and change log
- Known gaps and planned regional work

## 5. Theme architecture

The design system has seven independent layers. Each layer has a bounded job so that cultural styling cannot accidentally replace semantic or accessibility rules.

1. **Evidence-backed core:** semantics, accessibility, language, trust, performance, interaction, and responsive behaviour
2. **Central India theme:** the first coherent visual system and default token set
3. **Regional expression pack:** future state or region-inspired layers, deferred from the first release
4. **Style mode:** restrained, balanced, expressive
5. **Density mode:** compact, comfortable, spacious
6. **Colour mode:** system, light, dark
7. **Seasonal overlay:** none, automatic, or a named festival pack

### 5.1 Configuration contract

The intended document-level contract is:

```html
<html
  lang="en"
  data-theme="bharat"
  data-style="balanced"
  data-density="comfortable"
  data-color-scheme="system"
  data-festival="none"
></html>
```

The exact implementation may evolve, but these axes must remain independently selectable and serialisable.

### 5.2 Token model

Tokens should cascade through these tiers:

1. Primitive values: colour ramps, type families, dimensions, motion values
2. Semantic values: text, surface, border, action, status, focus
3. General UI values: control height, card surface, navigation spacing
4. Component values: button, field, banner, table, and other component states
5. Cultural expression values: pattern, border rhythm, illustration, material texture
6. Seasonal overrides: temporary accent, imagery, and ambient motion

The CSS architecture should declare explicit cascade layers such as `reset`, `base`, `tokens`, `theme`, `components`, and `utilities`. Cultural and seasonal tokens may alter presentation but must not override status semantics, focus indication, readable type metrics, or minimum target sizes.

### 5.3 Central India visual grammar

Stage 2 does not choose the final art direction. It defines the grammar the Stage 3 directions must explore:

- Strong multilingual typography as the primary visual voice
- Layered geometry and modular borders rather than a single repeated motif
- Warm material cues balanced with crisp digital structure
- Deliberate, disciplined colour rather than a permanent festival palette
- Editorial storytelling that can explain provenance and history
- Optional pattern and illustration that can disappear without harming the interface

## 6. Seasonal and festival system

The first seasonal packs will be:

- Diwali
- Holi
- Baisakhi
- Durga Puja

### 6.1 Behaviour

- The system may suggest or automatically apply a pack during a documented date or season window.
- A visible message must identify the active pack, for example “Seasonal theme: Diwali.”
- Users can turn seasonal styling off at any time. That choice is remembered.
- Users can also preview a pack manually outside its season in the Theme Studio.
- No festival is selected from inferred religion, language, surname, region, or personal data.
- If dates overlap or the correct choice is ambiguous, the neutral central theme remains the default and the user can choose.
- Reduced motion, forced colours, and data-saving preferences take priority over seasonal effects.
- Critical tasks such as forms, payments, warnings, and destructive actions use restrained styling even when an expressive pack is active.

### 6.2 Symbol and motif policy

Festival packs may use contextual symbols, including Hindu festival symbols, when the symbol is named and relevant to the selected pack. Symbols must not be used as unlabeled controls, status indicators, or generic proof of “Indianness.”

Initial visual territory to test in Stage 3:

- **Diwali:** diya light, lamp silhouettes, toran rhythm, warm points of light
- **Holi:** powder-like colour fields and energetic layered edges, with protected text contrast
- **Baisakhi:** harvest rhythm and carefully attributed Punjab-inspired geometric or textile references
- **Durga Puja:** pavilion, lighting, arch, and attributed alpana-inspired geometry

Sacred imagery or deity representations are not part of the default UI decoration. If such material is ever added to the historical atlas, it requires explicit context, source attribution, respectful placement, and separate approval.

## 7. Language and script system

The scaffold must support the current project languages with feature parity and an architecture that can expand toward the 22 scheduled Indian languages.

Requirements:

- Load appropriate Noto families for the scripts actually displayed; CSS fallbacks alone are insufficient
- Set the document `lang` correctly and mark changes of language within a page
- Avoid forced letter spacing on scripts for which it is inappropriate
- Test text expansion, wrapping, line height, numerals, dates, currency, names, and mixed-script content
- Keep language names in their own script where practical
- Make language switching immediate, keyboard accessible, and easy to reverse
- Support mixed language and transliterated examples without presenting transliteration as a substitute for translation
- Use pseudo-localisation and long-content fixtures in component tests

## 8. Responsive, accessible, and resilient baseline

- Target WCAG 2.2 AA as the minimum, with manual usability testing as well as automated checks
- Prefer native semantic HTML and labelled controls
- Use logical properties where direction or writing mode should affect layout
- Make components container-responsive rather than assuming one viewport context
- Start at narrow mobile widths and support zoom and text reflow without loss of content
- Use at least 24 × 24 CSS pixel targets, with larger coarse-pointer targets where appropriate; the scaffold default should remain close to 44 pixels for primary controls
- Preserve visible focus, keyboard order, forced-colour operation, reduced motion, and non-colour status cues
- Reserve media space to reduce layout shift and avoid making essential understanding depend on downloaded decoration
- Treat low bandwidth, interrupted sessions, older devices, shared devices, and assisted use as first-class contexts

## 9. Migration from the current project

The current codebase contains useful components, accessibility work, localisation structure, and tests. These should be preserved. The visual system, theme model, site hierarchy, and content model should be rebuilt around the scaffold.

Recommended migration:

1. Replace the fictional public-services home and navigation with the documentation and showcase shell.
2. Keep reusable UI components and tests, then restyle them through the new token architecture.
3. Move the existing public-service journey into an **Examples / Public service** template so it demonstrates the scaffold rather than defining the product.
4. Remove fictional authority, licence, contact, and trust claims from the public-facing scaffold.
5. Introduce Theme Studio state and the central `bharat` theme before festival styling.
6. Add documentation metadata and copyable examples to components incrementally.
7. Keep the current uncommitted history intact; do not reset or discard unrelated work.

## 10. First-release deliverables

- Rebuilt documentation and showcase site
- Central India theme in restrained, balanced, and expressive modes
- Compact, comfortable, and spacious density modes
- System, light, and dark colour modes
- Four seasonal packs with automatic/off/manual behaviour
- Foundations documentation
- Reusable component documentation and source
- Core page patterns and seven templates
- Design Atlas starter collection with citations
- Theme Studio and live playground
- React, HTML/CSS, Tailwind, and token outputs
- Responsive and multilingual examples
- Accessibility, localisation, theme, and component tests

## 11. Explicit non-goals for the first release

- Complete design packs for every state or region
- Coverage of every Indian festival or tradition
- Claiming a definitive or universally authentic Indian aesthetic
- Replacing specialised cultural review with automated rules
- Building production backends for the example templates
- Using cultural decoration to compensate for weak usability

## 12. Stage 3 proposal

After this blueprint is approved, Stage 3 will produce three visual directions for the central theme, each shown in desktop and mobile wireframes:

1. **Living Archive:** editorial, historical, typographic, and source-led
2. **Contemporary Craft:** tactile, modular, pattern-aware, and expressive
3. **Civic Modern India:** crisp, highly usable, multilingual, and subtly cultural

Each direction will include the home page, component documentation page, Theme Studio, language treatment, light/dark treatment, and restrained previews of the four seasonal packs. The directions can then be selected or combined before any broad visual implementation begins.

## 13. Approval gate

Stage 2 is approved when the following are accepted or corrected:

- The site architecture in Section 4
- The seven-layer theme model in Section 5
- The seasonal behaviour and symbol policy in Section 6
- Moving the current public-service experience to Examples instead of deleting it
- Proceeding to three visual directions and mobile/desktop wireframes in Stage 3
