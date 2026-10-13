# Kiro Implementation Blueprint — Revised

## Revision Notes (this pass)

**What changed:**

1. Added an explicit **feature-flag and build-status map** (Section 0) covering every feature this project's other documents mark Validate, Conditional, or Remove — so Kiro has a single place to check "should I build this now" before touching any Validate/Conditional item.
2. Corrected the **breakpoint/Tailwind guidance** to match the revised token documentation: Tailwind defaults are preserved; `xs:480px` is additive, not a `sm` replacement.
3. Corrected the **i18n library guidance**: `next-intl` is now explicitly labeled a _recommendation_, not an irreversible research requirement — Kiro (or the team) may substitute an equivalent App Router-compatible i18n library if warranted, provided the same architectural requirements (route-based locale, server-component message loading, typed keys, fallback disclosure) are met.
4. Corrected the **component build order** to build accessibility utilities and the on-color token set _before_ any component that depends on them, and to explicitly gate Validate/Conditional pattern components (Voice input, WhatsApp share, AI chat, social proof, bottom navigation) behind feature flags rather than building them as defaults.
5. Added explicit "**Do Not Build**" and "**Requires Legal Approval Before Building**" lists.
6. Added accessibility, performance, and localization **testing requirements** as gating criteria in the build order, not as a final-phase checklist only.
7. No routing, component-layer, or Next.js architectural decision from the prior version is reversed except the breakpoint and i18n-library framing above; this remains a Next.js App Router + React + TypeScript + Tailwind + shadcn/ui blueprint.

---

## Purpose and Contract

This is a **build blueprint**, not application code. It translates the corrected information architecture, design philosophy, wireframes, component library, and design tokens into a concrete Next.js/React/TypeScript/Tailwind/shadcn implementation plan. Every recommendation here inherits its classification (Required / Recommended / Validate / Conditional / Remove) from the corrected source documents — this blueprint does not introduce new design decisions, and it does not upgrade any Validate/Conditional item to Required.

---

## 0. Feature Status Map (new — read this before building anything)

| Feature / pattern                                                                                                     | Status                                                                                        | What Kiro should do                                                                                                                                                                                                                             |
| --------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mobile-complete core routes, no desktop-only dead ends                                                                | **Required**                                                                                  | Build now, for every route.                                                                                                                                                                                                                     |
| WCAG 2.2 AA accessibility (semantics, keyboard, contrast, focus, resize)                                              | **Required**                                                                                  | Build now; gate every PR on it.                                                                                                                                                                                                                 |
| Explicit, persistent, user-controlled language switch (no flags)                                                      | **Required**                                                                                  | Build now.                                                                                                                                                                                                                                      |
| Plain-language content, clear error/status messaging                                                                  | **Required**                                                                                  | Build now.                                                                                                                                                                                                                                      |
| Verifiable, legally-checked trust/accountability information                                                          | **Required**                                                                                  | Build the _structure_ now; **do not populate any specific regulator/certification claim until legal sign-off exists.**                                                                                                                          |
| Bottom tab navigation (3–5 items)                                                                                     | **Validate**                                                                                  | Build the route structure so it _could_ support this pattern, but do not commit to the widget until task-frequency/usability testing is done. Use a feature flag (`nav.bottomTabs`) defaulting to off, or ship a simpler top/utility nav first. |
| Voice search / voice input                                                                                            | **Validate**                                                                                  | Build as an optional, flagged enhancement (`input.voice`) behind a manual-entry-first design. Do not make it the primary input for any field.                                                                                                   |
| Camera capture for documents                                                                                          | **Conditional**                                                                               | Build only for products/fields with a confirmed need (e.g., document upload) and always with a manual-entry fallback. Flag: `input.camera`.                                                                                                     |
| Hinglish / code-mixed UI copy                                                                                         | **Conditional**                                                                               | Do not build as default copy. If a specific, tested audience/task is approved, implement as a separate locale variant (e.g., `hi-Latn-informal`), never by editing default locale strings. Flag: `i18n.hinglishVariant`.                        |
| Code-mixed / Romanized search **input** acceptance                                                                    | **Validate**                                                                                  | Build if query-log evidence supports it; otherwise defer. Flag: `search.codeMixedInput`.                                                                                                                                                        |
| WhatsApp sharing / WhatsApp receipts                                                                                  | **Conditional**                                                                               | Do not build as a default channel. Optional share action only, off by default. Flag: `share.whatsapp`. Never route OTPs, KYC, or account recovery through it.                                                                                   |
| Family/social "consult" or "share with family" flow                                                                   | **Remove as a default.** Validate only as an opt-in, consented feature with a privacy review. | Do not build unless a specific, approved, consented design exists. Flag: `social.familyShare`, default off.                                                                                                                                     |
| Social proof ("your friend bought this") using inferred social graph                                                  | **Remove**                                                                                    | Do not build. Real, verified reviews/ratings are fine (see below).                                                                                                                                                                              |
| Verified reviews/ratings (no inferred social graph)                                                                   | **Recommended**                                                                               | Build if the product category benefits from it; use only real, attributable data.                                                                                                                                                               |
| Referral incentive programs                                                                                           | **Conditional**                                                                               | Build only with clear, honest, non-coercive disclosure; requires product/legal sign-off.                                                                                                                                                        |
| Omnichannel support (chat + phone + email + AI simultaneously)                                                        | **Conditional**, gated on staffing                                                            | Build only the channels the team has confirmed it can staff, in the languages it supports. Start with one reliable channel plus a help center.                                                                                                  |
| AI/automated support (chatbot)                                                                                        | **Conditional**                                                                               | Do not build an open-ended AI assistant. If built, scope strictly to tested, bounded Q&A with mandatory, always-visible human escalation, and a content-governance/review process signed off before launch. Flag: `support.aiBot`, default off. |
| Offline form-filling / offline data caching                                                                           | **Conditional**                                                                               | Build only for non-sensitive draft data, after a data-sensitivity review. Never cache financial, health, or identity data client-side without explicit security sign-off.                                                                       |
| Decorative Indian visual motifs (mandalas, rangoli, saffron-as-default, temple imagery, paisley, flags for languages) | **Remove**                                                                                    | Do not build. Not present in the approved visual system; explicitly out of scope.                                                                                                                                                               |
| Regional "cultural personality" theming (e.g., different tone/UI by North/South)                                      | **Remove**                                                                                    | Do not build. Not supported by any evidence in the source research.                                                                                                                                                                             |

**Rule for Kiro:** if a task in the sections below references a Validate, Conditional, or Remove item from this table, the table governs. Do not build ahead of its status.

---

## 1. Project Folder Structure

_(Unchanged from the prior version — the structure itself was sound and did not encode any of the corrected assumptions.)_

```
apps/web/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx
│   │   ├── page.tsx                      # Homepage
│   │   ├── (marketing)/[slug]/page.tsx   # Standard content pages
│   │   ├── tasks/page.tsx                # Tasks directory
│   │   ├── tasks/[taskSlug]/page.tsx     # Task landing / detail
│   │   ├── search/page.tsx
│   │   ├── help/page.tsx
│   │   ├── help/[articleSlug]/page.tsx
│   │   ├── account/layout.tsx            # Authenticated shell
│   │   ├── account/page.tsx
│   │   ├── account/activity/page.tsx
│   │   ├── account/security/page.tsx
│   │   ├── account/privacy/page.tsx
│   │   ├── account/preferences/page.tsx
│   │   ├── account/support/page.tsx
│   │   ├── trust/page.tsx                # Trust/verification route — Validate its existence, Required its accuracy if built
│   │   ├── (auth)/sign-in/page.tsx
│   │   ├── (auth)/recover-access/page.tsx
│   │   ├── error.tsx
│   │   ├── not-found.tsx
│   │   └── global-error.tsx
│   ├── api/
│   │   ├── search/route.ts
│   │   ├── support-cases/route.ts
│   │   └── locale/route.ts
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── ui/                # shadcn primitives (generated + themed)
│   ├── shell/              # Header, Footer, Navigation, LanguageSelector
│   ├── patterns/            # TrustIndicator, HelpContactModule, PricingBlock, EmptyState, ErrorState, LoadingState
│   ├── forms/               # Field wrappers, form layout, multi-step controller
│   ├── content/              # ContentSection, Card, Accordion(FAQ), Tabs, Breadcrumbs
│   └── data/                  # Table, Filters, ResultList
├── lib/
│   ├── i18n/                # config, message loading, per-locale font/script config
│   ├── auth/
│   ├── api-client/
│   ├── analytics/
│   ├── accessibility/        # focus-trap utils, live-region helpers
│   ├── feature-flags/        # NEW — flag definitions matching Section 0's table
│   └── utils/
├── styles/
│   ├── tokens.css            # generated from tokens/*.json, includes on-color set
│   └── globals.css
├── tokens/
│   ├── color.json            # includes on-color tokens (see design-tokens-documentation.md)
│   ├── typography.json
│   ├── spacing.json
│   ├── radius-border-shadow.json
│   ├── motion.json
│   └── layout.json
├── content/                  # MDX/CMS-fed content
├── tests/
│   ├── unit/
│   ├── a11y/
│   └── e2e/
├── scripts/
│   └── contrast-check.ts     # NEW — CI contrast gate, see design-tokens-documentation.md
├── middleware.ts              # locale detection/redirect
├── tailwind.config.ts         # Tailwind defaults preserved, xs:480px added
├── next.config.ts
└── package.json
```

## 2. App Router Route Structure

_(Unchanged from the prior version.)_ Rendering-strategy guidance (ISR for content pages, dynamic/no-store for account/session data) is retained as-is; none of it depended on a corrected assumption.

## 3. Component Architecture

Layer model unchanged: **Primitives (shadcn/ui, themed) → Patterns → Templates → Routes.**

**Correction to directory-to-layer mapping:** any pattern component listed in Section 0's Feature Status Map as Validate/Conditional/Remove must be built behind its named feature flag from `lib/feature-flags/`, defaulting to **off**, and must not be imported into any template unconditionally. Example: `components/patterns/VoiceSearchInput.tsx` may exist, but `SearchTemplate` must check `flags.input.voice` before rendering it, and must render a fully functional typed-search experience with the flag off.

All other component-architecture rules (server-renderable by default, small client islands for interactivity, typed content schemas for trust-bearing components) are unchanged and reinforced: `TrustIndicator` and `PricingBlock` continue to require `operator`, `verificationUrl`, `lastReviewed` fields with no render path that skips them — this remains **Required**, and is now explicitly tied to the "Requires Legal Approval Before Building" list below.

## 4. Layout Architecture

Unchanged: `RootLayout` → `ThemeProvider` → `LocaleProvider` → `ToastProvider` → `PageShell` (skip link, Header, `<main id="main-content">`, Footer). Header-variant resolution by route group (`default`, `task-focused`, `authenticated`, `minimal-safe`) is unchanged.

**Correction:** `MobileNav` (if the bottom-tabs pattern is eventually approved via the Validate process) must render conditionally behind the `nav.bottomTabs` flag — it is not a default part of `PageShell` in this revision. Until that flag is enabled, `PageShell` should render a simpler, tested navigation pattern (e.g., a persistent top utility bar with clear task links) that is fully mobile-complete without requiring the bottom-tab widget.

## 5. Design Token Integration Plan

1. `/tokens/*.json` remain canonical, now including the on-color token set.
2. `scripts/build-tokens.ts` regenerates `styles/tokens.css` — **must** include the corrected dark-mode `action.primary.bg` value and the new `text.on-*` variables.
3. Tailwind consumption: `theme.colors` includes the new `on-action-primary`, `on-action-secondary`, `on-status-*`, `on-surface`, `on-inverse` utilities.
4. **New: `scripts/contrast-check.ts`** runs in CI on every token change, failing the build if any semantic/on-color pairing drops below its WCAG 2.2 threshold in either theme. This is **Required**, not optional tooling.
5. Theme switching, import order, and change-governance rules (edit JSON, never generated CSS) are unchanged.

## 6. Tailwind Configuration Plan — corrected

- **Tailwind's default breakpoints are preserved** (`sm:640px`, `md:768px`, `lg:1024px`, `xl:1280px`, `2xl:1536px`). A new `xs:480px` breakpoint is **added**, not a replacement. Any component or example copied from shadcn/ui docs or a third-party Tailwind library will behave as expected.
- `darkMode: ["selector", '[data-theme="dark"]']` — unchanged.
- `@tailwindcss/forms` in class-strategy mode, `tailwindcss-animate` for shadcn primitives — unchanged.
- Add the token-lint rule (flag raw hex colors or arbitrary spacing values in class strings) — unchanged, still Required.

## 7. shadcn/ui Mapping

Unchanged mapping table (Button, Input, Select, Checkbox, RadioGroup, Textarea, Accordion, Tabs, Sonner/Toast, Dialog, Sheet, Table, Tooltip, Command, NavigationMenu, Form). **Correction:** the `Command` (command palette) and `NavigationMenu` components, if used for search suggestions or bottom-tab-adjacent patterns, must respect the Section 0 flags — do not wire them into a default template until the relevant feature is approved.

## 8. Page Template Mapping

Unchanged template list and data-source mapping (HomepageTemplate, ContentPageTemplate, ListingTemplate, DetailTemplate, SearchTemplate, FormTemplate, HelpTemplate, AccountTemplate, ErrorTemplate). **Correction:** `HomepageTemplate`'s `Testimonial`/social-proof slot and `HelpTemplate`'s support-channel list must render only the channels/proof types enabled in the feature-flag config — no template should hardcode "chat, phone, email, AI" as if all four are always present.

## 9. State and Data Handling Recommendations

Unchanged: Server Components + Route Handlers for server state; URL-as-state for filters/search; React Hook Form + Zod for forms; draft persistence server-side (authenticated) or non-sensitive `sessionStorage` (guest) only, never for sensitive fields; language/locale resolved via `[locale]` segment + cookie; auth via a dedicated library with server-verified sessions; toast/alert state is ephemeral only, never the source of truth for a consequential outcome.

**Correction/addition:** any draft-persistence or offline-caching implementation must first pass the data-sensitivity review referenced in Section 0's "Offline form-filling" row before shipping — this is a gating step, not a suggestion.

## 10. Accessibility Implementation Plan — WCAG 2.2 AA, corrected framing

1. Landmarks first: `header`, `nav`, `main` (with `id="main-content"`), `footer` — unchanged, Required.
2. Shared `useFocusTrap`/`useReturnFocus` hook, built **before** Dialog/Sheet/mobile-menu components depend on it — sequencing correction, see build order below.
3. Shared `<LiveRegion>` component (`role="status"` / `role="alert"`) — unchanged, Required.
4. `FormField` wrapper auto-wires label/`aria-describedby`/`aria-invalid` — unchanged, Required.
5. Color-independent status via shared `<StatusBadge>`/`<Alert>` — unchanged, Required.
6. Keyboard interaction tables required for every custom composite control before merge — unchanged, Required.
7. **Corrected:** target size — use 44×44 CSS pixels as this project's design baseline (via `min-h-target min-w-target` utilities), but verify actual compliance against the real WCAG 2.2 AA Target Size criterion (24×24 with exceptions), not by citing 44px as "the rule."
8. Reflow/zoom testing at 200% and 400% via Playwright — unchanged, Required.
9. Manual screen-reader passes (VoiceOver + NVDA + TalkBack) on Homepage, Form Page, Account Page before each release — unchanged, Required.
10. `axe-core`/`jest-axe`/`@axe-core/playwright` integrated into CI on every PR touching `components/` — unchanged, Required.
11. **Added this revision:** accessible-authentication review (no CAPTCHA-only or memory-only flows without an alternative), focus-not-obscured check for any sticky header/nav combination, and a captions/transcripts policy for any video/audio content — these were gaps in the prior version's plan and are now explicit gating checks.

## 11. Internationalization Implementation Plan — corrected library framing

1. **Library choice is a Recommendation, not a fixed requirement.** `next-intl` remains the suggested choice for its App Router-native, server-component-friendly design, but the team may substitute an equivalent library if a specific need arises, provided the architecture below is preserved regardless of library.
2. Locale routing via `[locale]` segment + `middleware.ts` (cookie → `Accept-Language` → explicit default) — unchanged, Required. **Correction:** the default locale must be a deliberate product decision, never inferred from IP geolocation as a proxy for language.
3. Namespaced message files (`common`, `nav`, `forms`, `errors`, `trust`, `help`) — unchanged, Required.
4. **Script-aware font loading, corrected:** load only the font/script subset needed for the active locale via `next/font`, per-locale configuration — do not declare one giant multi-script stack and ship it to every user. This is now explicitly Required, not an optimization footnote.
5. Logical CSS properties (`ms-`/`me-`/`ps-`/`pe-`) for RTL future-proofing — unchanged, Recommended.
6. Text-expansion safety: `min-h` not `h`, pseudo-locale testing in Storybook — unchanged, Required.
7. `ContentAvailability` fallback-disclosure component — unchanged, Required.
8. `LanguageSelector`: explicit, user-controlled, **text-label-only, no flag icons** (correction/emphasis added this revision) — Required.
9. `Intl.DateTimeFormat`/`Intl.NumberFormat` wrappers — unchanged, Required.
10. Search `displayLocale` parameter with language-tagged results — unchanged, Required. **Correction:** code-mixed/Romanized query _acceptance_ remains Validate (build only if query-log evidence supports it); it must not be conflated with the Required display-language honoring in item 8.

## 12. Responsive Implementation Plan — corrected navigation framing

1. Mobile-first authoring — unchanged, Required.
2. Layout primitives (`Stack`, `Cluster`, `Grid`, `Container`) — unchanged, Recommended.
3. **Corrected navigation switch:** `<ResponsiveNav>` renders a tested, mobile-complete navigation pattern by default; it renders the bottom-tab pattern only if `flags.nav.bottomTabs` is enabled after usability testing (see Section 0). Do not build bottom tabs as the unconditional default.
4. Table responsiveness (stacked-record `mobileRenderer`) — unchanged, Required for any data table.
5. Filters responsiveness (inline at `lg:`+, `Sheet` drawer below) — unchanged, Recommended.
6. Sticky element budget (Header + at most one other sticky layer, via a `StickyRegion` registry) — unchanged, Required.
7. Testing breakpoints: 375px, 768px, 1280px — unchanged, Required. **Added:** also test at the new `xs:480px` breakpoint specifically, since it's new in this revision.

## 13. Performance Plan for Low-End Devices and Slow Networks

Unchanged: Server Components/ISR by default; `next/image` with explicit `sizes` and lazy loading; **corrected** font strategy per Section 11 item 4 (locale-scoped subsetting, not a blanket multi-script stack); bundle-analyzer budgets per route in CI; resilient client fetches with timeout/retry/explicit error states; **draft/offline safety gated on the data-sensitivity review** (Section 9 correction); no heavy animation/carousel libraries; CDN caching for static/ISR content, excluded for account/session routes; progressive-enhancement baseline for core forms where technically feasible.

## 14. Testing Checklist

Unchanged structure (Unit/component, Accessibility, Internationalization, Responsive, Performance, Trust and content integrity), with the following additions:

- [ ] **New:** `scripts/contrast-check.ts` passes in CI for every semantic/on-color token pairing, both themes.
- [ ] **New:** every feature-flagged item in Section 0 that is enabled has passed its specific gating review (usability test for nav, data-sensitivity review for offline storage, legal sign-off for trust badges, staffing confirmation for support channels, content-governance sign-off for AI support) — recorded, not just assumed.
- [ ] **New:** accessible-authentication, focus-not-obscured, and captions/transcripts checks (Section 10 item 11) pass.
- [ ] **New:** `xs:480px` breakpoint tested alongside 375/768/1280px.

## 15. Step-by-Step Build Order for Kiro — corrected sequencing

1. Scaffold Next.js App Router project; set up folder structure (Section 1).
2. Generate `styles/tokens.css` from `/tokens/*.json` **including the on-color set and corrected dark-mode values**; wire into `tailwind.config.ts` with **Tailwind defaults preserved + `xs:480px` added**; stand up `scripts/contrast-check.ts` in CI immediately, before building any themed component.
3. Build accessibility utilities (`useFocusTrap`, `LiveRegion`, skip link) — **moved earlier in this revision** — before any component that depends on them.
4. Install and theme shadcn/ui primitives per the mapping table; every primitive uses the new `on-*` color tokens, never a bare content-color token against a fill.
5. Build shared layout primitives (`Stack`, `Cluster`, `Grid`, `Container`) and `PageShell` with landmark structure and a **tested default navigation pattern that does not assume bottom tabs**.
6. Implement `LocaleProvider`, `middleware.ts`, and message loading before building any page that renders text; implement per-locale font subsetting at this stage, not later.
7. Build `Header` (all variants), `DesktopNav`, a default mobile navigation pattern, `LanguageSelector` (text-only, no flags), `Footer`.
8. Set up `lib/feature-flags/` with all flags from Section 0, defaulting Validate/Conditional items to **off**.
9. Build product patterns in this order: `Alert`/`Toast` → `LoadingState`/`EmptyState`/`ErrorState` → `TrustIndicator` (structure only; content gated on legal sign-off) → `HelpContactModule` (channel list driven by feature flags/staffing config) → `PricingBlock` → verified-reviews component (not social-graph-based proof).
10. Build content patterns: `ContentSection`, `Card`, `Breadcrumbs`, `FAQAccordion`, `Tabs`.
11. Build data patterns: `Filters`, `Table` (with mobile fallback), `ResultList`, `Pagination`.
12. Build form patterns: `FormField`, `FormStepper`, `ErrorSummary`, wired to React Hook Form + Zod.
13. Build Dialog/Sheet only now, since the focus-trap utility (step 3) and at least one real consuming pattern (Filters drawer) already exist to validate the API against.
14. Build flagged/optional patterns behind their Section 0 flags: `VoiceSearchInput` (off by default), `CameraCapture` (off by default, manual fallback always present), `WhatsAppShare` (off by default), `AIChatSupport` (off by default, requires governance sign-off before enabling).
15. Build page templates in the Section 15 "Page build order" sequence below, wiring each to real or mocked data and respecting all feature flags.
16. Wire routing for each template into `app/[locale]/**`.
17. Run the full testing checklist (Section 14), including the new contrast, flag-gating, and accessibility-gap checks, before considering the build feature-complete.

---

## Kiro Build Instructions (revised)

1. Treat `/tokens/*.json`, this blueprint's Section 0 flag table, and the corrected source documents as the only sources of design truth. Do not introduce new colors, spacing, component variants, or cultural/decorative motifs not already defined.
2. Build bottom-up: accessibility utilities → primitives → patterns → templates → routes. Do not wire a route to a template that depends on an unbuilt pattern, and do not enable a feature flag without its gating review recorded.
3. Every component ships with a TypeScript props interface, accessible markup by default, and a documented keyboard/focus behavior comment block.
4. Every page template renders correctly with zero client-side JavaScript for its primary content before interactive islands are layered in, where technically feasible.
5. No user-facing string is hardcoded; all text flows through the i18n message system from the first commit that renders text.
6. Run `axe-core`, the token-lint rule, and `scripts/contrast-check.ts` locally before opening a PR.
7. **New:** before enabling any flag from Section 0, confirm its required gating review (usability test, legal sign-off, staffing confirmation, data-sensitivity review, or content-governance sign-off) is recorded — not just "seems fine."

## First Files to Create

1. `tokens/*.json` (including on-color tokens) → `scripts/build-tokens.ts` → `styles/tokens.css` → `scripts/contrast-check.ts`.
2. `tailwind.config.ts` (Tailwind defaults preserved, `xs:480px` added).
3. `lib/accessibility/useFocusTrap.ts`, `lib/accessibility/LiveRegion.tsx` — **moved up** in this revision.
4. `app/[locale]/layout.tsx`, `middleware.ts`, `lib/i18n/config.ts`.
5. `lib/feature-flags/index.ts` defining every flag from Section 0.
6. `components/shell/PageShell.tsx` with landmark structure and skip link.
7. `components/ui/button.tsx`, `components/ui/input.tsx` (first themed shadcn wrappers, using `on-*` tokens from the start).

## Component Build Order (revised)

1. Accessibility utilities (`useFocusTrap`, `LiveRegion`, `SkipLink`) — **built first**, not third.
2. Button, Link, Input, Select, Checkbox, RadioGroup, Textarea (primitives, using `on-*` tokens).
3. Alert, Toast, LoadingState, EmptyState, ErrorState (status patterns).
4. Header, a tested default nav pattern (not bottom-tabs-by-default), LanguageSelector (text-only), Footer.
5. TrustIndicator (structure only, content gated on legal sign-off), HelpContactModule (channel list flag-driven), PricingBlock, verified-reviews component.
6. ContentSection, Card, Breadcrumbs, FAQAccordion, Tabs.
7. Filters, Table, ResultList, Pagination.
8. FormField, FormStepper, ErrorSummary.
9. Modal (Dialog), Drawer (Sheet).
10. **Flagged/optional, built last, off by default:** VoiceSearchInput, CameraCapture, WhatsAppShare, AIChatSupport, BottomTabNav.

## Page Build Order

Unchanged: Error page → Homepage → Standard Content Page → Help/FAQ Page → Search Page → Listing Page → Detail Page → Form Page → Account/Dashboard Page. **Correction:** at each step, verify the template does not unconditionally render any Section 0 Validate/Conditional/Remove pattern.

## QA Checklist (revised)

- [ ] All page templates render correctly at 375px, 480px (`xs`), 768px, and 1280px.
- [ ] All page templates pass automated `axe-core` checks with zero critical/serious issues.
- [ ] Accessible-authentication, focus-not-obscured, and captions/transcripts checks pass.
- [ ] Language switch works on every template without losing route or safe form state; no flag icons anywhere in language UI.
- [ ] Every async section has verified Loading, Empty, and Error states.
- [ ] Every consequential action shows a durable outcome/receipt, not just a toast.
- [ ] `TrustIndicator` and `PricingBlock` content is schema-validated, legally signed off, and contains no unverifiable claims.
- [ ] **New:** every enabled feature flag has a recorded gating-review approval (usability, legal, staffing, data-sensitivity, or governance sign-off as applicable).
- [ ] **New:** `scripts/contrast-check.ts` passes for all `on-*` token pairings in both themes.
- [ ] Keyboard-only and screen-reader passes completed on Homepage, Form Page, and Account Page.
- [ ] Lighthouse mobile performance and accessibility budgets met on Homepage, Listing, and Detail pages.
- [ ] No hardcoded strings, colors, spacing values, or decorative cultural motifs found in a final repository-wide audit.
- [ ] Reduced-motion and dark-mode variants verified across all templates before release sign-off.
