# Kiro Implementation Blueprint — Indian-Context Website

## Purpose and Contract

This is a **build blueprint**, not application code. It translates the approved information architecture, design philosophy, wireframes, component library, and design tokens into a concrete Next.js/React/TypeScript/Tailwind/shadcn implementation plan that Kiro can execute step by step.

No new visual, behavioral, or trust decisions are introduced here. Every structural choice below traces back to a prior approved artifact: the evidence-bounded website architecture, the Indian UX Framework, the visual design system, the component library, the wireframes, and the design tokens.[file:68][file:70][file:71]

---

## 1. Project Folder Structure

```
apps/web/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx
│   │   ├── page.tsx                      # Homepage
│   │   ├── (marketing)/
│   │   │   └── [slug]/page.tsx           # Standard content pages
│   │   ├── tasks/
│   │   │   ├── page.tsx                  # Tasks directory (listing)
│   │   │   └── [taskSlug]/page.tsx       # Task landing / detail
│   │   ├── search/page.tsx
│   │   ├── help/
│   │   │   ├── page.tsx                  # Help/FAQ index
│   │   │   └── [articleSlug]/page.tsx
│   │   ├── account/
│   │   │   ├── layout.tsx                # Authenticated shell
│   │   │   ├── page.tsx                  # Overview
│   │   │   ├── activity/page.tsx
│   │   │   ├── security/page.tsx
│   │   │   ├── privacy/page.tsx
│   │   │   ├── preferences/page.tsx
│   │   │   └── support/page.tsx
│   │   ├── trust/page.tsx                # Verification/accountability route
│   │   ├── (auth)/
│   │   │   ├── sign-in/page.tsx
│   │   │   └── recover-access/page.tsx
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
│   ├── ui/                                # shadcn primitives (generated + themed)
│   ├── shell/                              # Header, Footer, Navigation, LanguageSelector
│   ├── patterns/                           # TrustIndicator, HelpContactModule, PricingBlock, EmptyState, ErrorState, LoadingState
│   ├── forms/                              # Field wrappers, form layout, multi-step controller
│   ├── content/                            # ContentSection, Card, Accordion(FAQ), Tabs, Breadcrumbs
│   └── data/                               # Table, Filters, ResultList
├── lib/
│   ├── i18n/
│   │   ├── config.ts
│   │   ├── getMessages.ts
│   │   └── locales/{en,hi,...}.json
│   ├── auth/
│   ├── api-client/
│   ├── analytics/
│   ├── accessibility/                     # focus-trap utils, live-region helpers
│   └── utils/
├── styles/
│   ├── tokens.css                         # generated from tokens/*.json
│   └── globals.css
├── tokens/
│   ├── color.json
│   ├── typography.json
│   ├── spacing.json
│   ├── radius-border-shadow.json
│   ├── motion.json
│   └── layout.json
├── content/                                # MDX/CMS-fed content for help articles, policies
├── tests/
│   ├── unit/
│   ├── a11y/
│   └── e2e/
├── middleware.ts                           # locale detection/redirect
├── tailwind.config.ts
├── next.config.ts
└── package.json
```

**Rationale:** `[locale]` as the top segment makes internationalization a routing-level concern rather than a per-component afterthought, consistent with the architecture's requirement that language be a persistent, global layer, not a footer-only toggle.[file:71]

---

## 2. App Router Route Structure

| Route                             | Page type (from wireframes)            | Rendering strategy                                             |
| --------------------------------- | -------------------------------------- | -------------------------------------------------------------- |
| `/[locale]`                       | Homepage                               | Static + revalidate (ISR)                                      |
| `/[locale]/tasks`                 | Listing page                           | Server component, dynamic filters via URL params               |
| `/[locale]/tasks/[taskSlug]`      | Detail page / Form page (task landing) | Server component shell + client island for form                |
| `/[locale]/(marketing)/[slug]`    | Standard content page                  | Static (MDX/CMS) + ISR                                         |
| `/[locale]/search`                | Search page                            | Server component + client search interactions                  |
| `/[locale]/help`                  | Help/FAQ page                          | Static + ISR                                                   |
| `/[locale]/help/[articleSlug]`    | Standard content page (Help variant)   | Static + ISR                                                   |
| `/[locale]/account/*`             | Account/dashboard page                 | Dynamic, authenticated, no static caching                      |
| `/[locale]/trust`                 | Trust/verification detail              | Static + ISR (low change frequency, high accuracy requirement) |
| `/[locale]/(auth)/sign-in`        | Form page                              | Dynamic                                                        |
| `/[locale]/(auth)/recover-access` | Form page                              | Dynamic                                                        |
| `/[locale]/error` (boundary)      | Error page                             | Rendered by `error.tsx`                                        |
| `/[locale]/not-found` (boundary)  | Error page (404 variant)               | Rendered by `not-found.tsx`                                    |

**Route group rationale:**

- `(marketing)` groups content pages without adding a URL segment, keeping `/about`, `/policy/x` clean.
- `(auth)` isolates authentication flows so they can share a minimal/task-focused layout distinct from the main shell, matching the wireframe's "task-focused header" variant.
- `account` is a plain segment (not a group) because it needs its own persistent authenticated layout with account navigation.

---

## 3. Component Architecture

### Layer model

```
Primitives (shadcn/ui, themed)
   ↓
Patterns (product-specific, composed from primitives + tokens)
   ↓
Templates (page-level composition of patterns)
   ↓
Routes (App Router pages consuming templates with real data)
```

### Directory-to-layer mapping

| Layer            | Location                                                            | Examples                                                                                           |
| ---------------- | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Primitives       | `components/ui/`                                                    | Button, Input, Select, Checkbox, RadioGroup, Textarea, Dialog, Sheet, Accordion, Tabs, Toast       |
| Shell patterns   | `components/shell/`                                                 | Header, MobileNav, DesktopNav, LanguageSelector, Footer                                            |
| Product patterns | `components/patterns/`                                              | TrustIndicator, PricingBlock, HelpContactModule, EmptyState, ErrorState, LoadingState, Testimonial |
| Content patterns | `components/content/`                                               | ContentSection, Card, Breadcrumbs, FAQAccordion, TabsPanel                                         |
| Data patterns    | `components/data/`                                                  | Table, Filters, ResultList, Pagination                                                             |
| Form patterns    | `components/forms/`                                                 | FormField, FormStepper, ErrorSummary, FieldGroup                                                   |
| Templates        | `app/[locale]/**/page.tsx` (co-located `*.template.tsx` if complex) | HomepageTemplate, ListingTemplate, DetailTemplate, FormTemplate                                    |

**Rule:** components never import raw color/spacing values; they consume Tailwind semantic classes (`bg-surface`, `text-content-primary`, `border-border-strong`) that resolve to CSS variables. This mirrors the token system's "components consume semantic tokens only" rule.

### Naming and composition conventions

- Every interactive primitive exposes `variant`, `size`, `isLoading`, `disabled`, and accessible-name props explicitly — never inferred from children alone.
- Every pattern component is **server-renderable by default**; interactivity is isolated into a small client child (`"use client"`) rather than making the whole pattern a client component.
- Every pattern component that carries a trust claim (`TrustIndicator`, `PricingBlock`) requires a typed content schema (`operator`, `verificationUrl`, `lastReviewed`) so no component can render an unverifiable claim by accident.

---

## 4. Layout Architecture

```
RootLayout (app/[locale]/layout.tsx)
├── <html lang={locale} dir={dir}>
├── ThemeProvider (light/dark via data-theme)
├── LocaleProvider (messages, locale, direction)
├── ToastProvider (Sonner root)
├── PageShell
│   ├── SkipToContentLink
│   ├── Header (variant resolved per route group)
│   ├── <main id="main-content">{children}</main>
│   └── Footer
```

### Header variant resolution

| Route context                                    | Header variant  |
| ------------------------------------------------ | --------------- |
| Public marketing/task/listing/detail/search/help | `default`       |
| Task form flows, sign-in, recover-access         | `task-focused`  |
| `account/*`                                      | `authenticated` |
| `error`, `not-found`                             | `minimal-safe`  |

Resolved via a small `getHeaderVariant(pathname)` utility in `lib/utils/`, not per-page hardcoding, so header logic stays centralized and auditable.

### Nested layouts

- `app/[locale]/account/layout.tsx` renders `AccountOverviewBanner` + `AccountNav` + content slot, matching the Account/Dashboard wireframe.
- `app/[locale]/(auth)/layout.tsx` renders the minimal task-focused header/footer pairing.

### Persistent cross-page elements

- `MobileNav` renders conditionally inside `PageShell` only when the current route belongs to a task set with 3–5 validated destinations (checked via a config map, not per-page opt-in), consistent with the mobile navigation component rule of a maximum five destinations.

---

## 5. Design Token Integration Plan

1. **Source of truth:** JSON files in `/tokens` (already defined in the token documentation) remain canonical.
2. **Build step:** a small Node script (`scripts/build-tokens.ts`) reads the JSON and emits `styles/tokens.css` with `:root` and `[data-theme="dark"]` blocks — the exact CSS variables already specified.
3. **Tailwind consumption:** `tailwind.config.ts` extends `theme.colors`, `theme.spacing`, `theme.borderRadius`, `theme.boxShadow`, `theme.transitionDuration` to reference `var(--token-name)`, never hardcoded hex/px.
4. **Import order:** `globals.css` imports `tokens.css` first, then Tailwind base/components/utilities, so token variables are available before any utility class resolves.
5. **Theme switching:** a `ThemeProvider` (client component, cookie-persisted) toggles `data-theme` on `<html>`; no FOUC via a small inline script in `<head>` reading the cookie before hydration.
6. **Change governance:** any token value change happens only in `/tokens/*.json` and is regenerated — never edited directly in `tokens.css` or component files.

---

## 6. Tailwind Configuration Plan

- Use the Tailwind theme extension already produced in the token deliverable verbatim: custom `screens` (`sm:480px`, `md:768px`, `lg:1024px`, `xl:1280px`), semantic color aliases, font-size pairs with line-heights, spacing/radius/shadow/motion tokens, and `ringColor.focus`.
- `darkMode: ["selector", '[data-theme="dark"]']`.
- Add `@tailwindcss/forms` only in "reset-friendly" mode (`strategy: 'class'`) so it doesn't silently override the token-driven Input styling.
- Add `tailwindcss-animate` for shadcn primitives (Accordion, Dialog, Sheet transitions), constrained to the approved `motion.duration.*` tokens via custom keyframe durations, not default Tailwind timing.
- Add a lint rule (via `eslint-plugin-tailwindcss` or a custom Stylelint check) that flags raw hex colors or arbitrary `px` spacing values in class strings, enforcing token-only usage.

---

## 7. shadcn/ui Mapping

| Component library element                 | shadcn/ui primitive                                               | Customization needed                                                    |
| ----------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Buttons                                   | `button`                                                          | Restyle variants to token classes; add `isLoading` prop                 |
| Inputs                                    | `input`                                                           | Add label/help/error wrapper; `aria-describedby` wiring                 |
| Selects                                   | `select` (native-first) + `command`/`popover` for searchable case | Wrap in `FormField`; enforce native select as default                   |
| Checkboxes                                | `checkbox`                                                        | Add label/description wrapper, indeterminate support                    |
| Radio buttons                             | `radio-group`                                                     | Add fieldset/legend wrapper                                             |
| Textareas                                 | `textarea`                                                        | Add character guidance, autosize option                                 |
| Accordion (FAQ, task details)             | `accordion`                                                       | Restyle to token spacing/radius; enforce heading-button pattern         |
| Tabs                                      | `tabs`                                                            | Restyle; enforce max 5–6 tabs, mobile fallback to Select                |
| Toasts                                    | `sonner`                                                          | Restyle variants to status tokens; enforce max 3 stacked                |
| Modals                                    | `dialog`                                                          | Enforce max-width 560px default, focus trap, mobile → full-screen/sheet |
| Drawers                                   | `sheet`                                                           | Side variants for filters/menu (bottom on mobile, right on desktop)     |
| Tables                                    | `table`                                                           | Wrap with responsive stacked-record fallback renderer                   |
| Tooltip (icon-only labels)                | `tooltip`                                                         | Used only as supplement, never sole label source                        |
| Command palette (help/search suggestions) | `command`                                                         | Used only for validated searchable lists                                |
| Navigation menu (desktop nav)             | `navigation-menu`                                                 | Restyle to token classes; avoid hover-only disclosure                   |
| Form                                      | `form` (React Hook Form integration)                              | Central `FormField` wrapper standardizes error/help pattern             |

**Rule:** every shadcn primitive is wrapped once in `components/ui/` with token classes baked in; feature code never imports the raw shadcn defaults directly.

---

## 8. Page Template Mapping

| Wireframe page          | Template component    | Primary data source                                                  | Key patterns used                                                                                              |
| ----------------------- | --------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Desktop/Mobile Homepage | `HomepageTemplate`    | CMS (hero, goal shortcuts, trust copy) + user session (resume state) | Hero, TrustIndicator, Card (task), ContentSection (how-it-works), Testimonial (conditional), HelpContactModule |
| Standard Content Page   | `ContentPageTemplate` | CMS/MDX                                                              | Breadcrumbs, ContentSection, Card (related), HelpContactModule (feedback)                                      |
| Listing Page            | `ListingTemplate`     | API (paginated/filterable)                                           | Filters, ResultList/Card, EmptyState, Pagination                                                               |
| Detail Page             | `DetailTemplate`      | API + CMS                                                            | Breadcrumbs, ContentSection, PricingBlock, TrustIndicator, Tabs/Accordion, Card (related), HelpContactModule   |
| Search Page             | `SearchTemplate`      | API (search endpoint)                                                | Search input, grouped ResultList, EmptyState                                                                   |
| Form Page               | `FormTemplate`        | API (submit) + local draft state                                     | FormStepper, FormField group, ErrorSummary, Alert (data-use)                                                   |
| Help/FAQ Page           | `HelpTemplate`        | CMS (articles/FAQ) + API (case status)                               | Search, Card (categories), FAQAccordion, HelpContactModule, Card (support case)                                |
| Account/Dashboard Page  | `AccountTemplate`     | API (session, records)                                               | AccountNav, Table, FormField (preferences), HelpContactModule                                                  |
| Error Page              | `ErrorTemplate`       | Runtime error boundary context                                       | ErrorState, Alert (preserved-context), HelpContactModule                                                       |

Each template is a **server component** that fetches data and passes typed props to patterns; only leaf interactive pieces (filter drawer, form fields, language selector) are client components.

---

## 9. State and Data Handling Recommendations

- **Server state (remote data):** fetch in Server Components/Route Handlers using `fetch` with Next.js caching directives (`cache: 'force-cache'` for CMS content, `no-store` for account/session data). Use React Query only for client-side islands needing optimistic updates (e.g., filter apply, support case polling).
- **URL as state:** Listing/Search filters, sort, and pagination live in the URL (`searchParams`), not component state, so results are shareable, back-button-safe, and language-switch-safe, per the architecture's requirement to preserve route/task state.[file:71]
- **Form state:** React Hook Form + Zod schema per form; multi-step forms use a small state machine (XState or a custom reducer) to track step, validation, and save/resume status.
- **Draft persistence:** for consequential multi-step forms, persist draft state server-side (authenticated) or in `sessionStorage` (guest, non-sensitive only) — never persist sensitive fields (payment, identity numbers) client-side beyond the active session.
- **Language/locale state:** resolved via the `[locale]` route segment plus a cookie for persistence; changing language triggers a route replace that preserves the current path and safe query state, not a full app reset.
- **Auth/session state:** handled by a dedicated auth library (NextAuth/Auth.js or equivalent) with server-verified session; client components read session via a typed hook, never by trusting client-stored tokens for authorization decisions.
- **Toast/alert state:** ephemeral UI state only (Sonner’s internal store); never used to represent the source of truth for a consequential outcome (that lives in a durable record/receipt fetched from the server).

---

## 10. Accessibility Implementation Plan

1. **Landmarks first:** every layout ships `header`, `nav`, `main`, `footer` semantic elements before any styling work begins; `main` has `id="main-content"` targeted by a skip link.
2. **Focus management utility:** a shared `useFocusTrap`/`useReturnFocus` hook in `lib/accessibility/` used by Dialog, Sheet, and mobile menu components — implemented once, reused everywhere, not per-component.
3. **Live regions:** a shared `<LiveRegion>` component (`role="status"` and `role="alert"` variants) used for async loading/result-count/error announcements, so announcement logic isn't duplicated ad hoc.
4. **Form accessibility:** `FormField` wrapper automatically wires `label`, `aria-describedby` (help + error), and `aria-invalid`; no raw `<input>` usage outside this wrapper in feature code.
5. **Color-independent status:** a shared `<StatusBadge>`/`<Alert>` pattern always renders icon + text + semantic role; a lint rule/PR checklist item blocks merging a status UI that relies on color alone.
6. **Keyboard testing gates:** every new interactive primitive requires a documented keyboard interaction table (Tab, Enter, Escape, Arrow keys) in its component doc before merge.
7. **Target size:** a Tailwind utility class `min-h-target min-w-target` (mapped to `--size-target-min: 44px`) enforced via component defaults for buttons, links acting as buttons, and nav items.
8. **Reflow/zoom testing:** CI includes a Playwright check rendering key pages at 400% zoom-equivalent viewport widths to catch overflow/clipping.
9. **Screen reader smoke tests:** manual VoiceOver/NVDA pass required for Homepage, Form Page, and Account Page before each release, tracked in the QA checklist (Section 15).
10. **Automated auditing:** `axe-core` integrated into unit/component tests (`jest-axe` or `@axe-core/playwright`) and run in CI on every PR touching `components/`.

---

## 11. Internationalization Implementation Plan

1. **Library:** `next-intl` (App Router-native, supports server components, route-based locale segment, and message namespaces) — chosen over generic i18next wrappers for tighter App Router integration.
2. **Locale routing:** `[locale]` segment with `middleware.ts` performing locale detection (cookie → `Accept-Language` → default) and redirect; default locale is explicit, never inferred solely from geography.[file:68]
3. **Message structure:** `lib/i18n/locales/{locale}.json` namespaced by feature (`common`, `nav`, `forms`, `errors`, `trust`, `help`), not one flat file, so translators and engineers can work on isolated scopes.
4. **Script/font readiness:** `font-family.base` token stack (Noto Sans + Noto Sans Devanagari + regional fallbacks) applied globally at the root layout; no per-locale font swapping logic needed since the stack already covers supported scripts.
5. **RTL readiness:** layout primitives use logical CSS properties (`ms-`, `me-`, `ps-`, `pe-` Tailwind logical spacing utilities) instead of `ml-`/`mr-` where feasible, even though no currently planned language is RTL — this keeps the architecture future-proof without extra cost now.
6. **Text expansion safety:** component height rules use `min-h`, not `h`; button/card/badge components tested with a synthetic "pseudo-locale" (artificially lengthened strings) in Storybook to catch clipping before real translations arrive.
7. **Untranslated content disclosure:** a `ContentAvailability` utility component renders "This information is not yet available in [language]. Showing [fallback language]." whenever a CMS entry lacks a locale variant — never a silent fallback.[file:71]
8. **Language persistence and safe switching:** `LanguageSelector` (client component) updates the locale cookie and performs a route replace to the equivalent path in the new locale, preserving query params and, where safe, in-progress form state (via the draft-persistence mechanism in Section 9).
9. **Locale-aware formatting:** all dates, currency, and numbers pass through `Intl.DateTimeFormat` / `Intl.NumberFormat` wrappers keyed to the active locale, centralized in `lib/utils/format.ts` — never manually string-built.
10. **Search language behavior:** the search API accepts a `displayLocale` parameter and returns results tagged by content language; the Search template renders results in the selected display language and discloses when a result exists only in another language, matching the Search page wireframe rules.

---

## 12. Responsive Implementation Plan

1. **Mobile-first authoring:** all Tailwind classes are written unprefixed for the smallest breakpoint first, with `sm:`/`md:`/`lg:`/`xl:` overrides added only where a genuine layout change is needed — never the reverse.
2. **Layout primitives:** a small set of layout components (`Stack`, `Cluster`, `Grid`, `Container`) implemented once in `components/content/layout/`, wrapping Tailwind flex/grid utilities, so page templates compose layout declaratively instead of re-deriving breakpoint logic per page.
3. **Navigation switch:** `Header` renders `DesktopNav` at `lg:` and above; `MobileNav` (bottom bar) renders below `lg:` — controlled by a single responsive utility component (`<ResponsiveNav>`), not duplicated markup with `hidden`/`block` sprinkled across templates.
4. **Table responsiveness:** `Table` pattern component accepts a `mobileRenderer` prop; below `md:` it renders the stacked-record view from the same data model, per the Table component's responsive contract.
5. **Filters responsiveness:** `Filters` pattern renders inline/sidebar at `lg:` and above, and a `Sheet`-based drawer below `lg:`, sharing the same filter state/reducer so there is one source of truth regardless of rendering surface.
6. **Sticky element budget:** only Header (top) and, where validated, MobileNav (bottom) and a single task-decision action bar may be sticky at once; a shared `StickyRegion` registry prevents stacking multiple sticky layers that could obscure content or focus.
7. **Testing breakpoints:** CI visual/interaction tests run at 375px (mobile baseline), 768px (tablet), and 1280px (desktop) at minimum, matching the approved breakpoint tokens.

---

## 13. Performance Plan for Low-End Devices and Slow Networks

1. **Rendering strategy:** default to Server Components and static generation (ISR) wherever content is not per-user; minimize client JavaScript bundles by isolating interactivity to small islands (forms, filters, language selector, search box).
2. **Image policy:** `next/image` mandatory for all raster imagery, with explicit `sizes`, lazy loading by default, and no imagery on critical task paths unless it is genuine product evidence (per the imagery principles) — decorative imagery is deprioritized or omitted on constrained connections via `loading="lazy"` and conditional rendering below the fold.
3. **Font loading:** self-host Noto Sans/Noto Sans Devanagari subsets via `next/font`, with `font-display: swap` and locale-specific subsetting (only load the Devanagari/regional subset actually needed for the active locale) to avoid shipping every script's glyphs to every user.
4. **JS budget guardrails:** bundle-analyzer checked in CI with a hard budget per route (e.g., initial JS ≤ 150KB gzipped for Homepage/Listing); shadcn primitives imported individually, not as a barrel import, to enable tree-shaking.
5. **Data fetching resilience:** all client-side fetches (search, filters, support case polling) implement timeout + retry + explicit offline/error UI, per the ErrorState/LoadingState component contract — no infinite spinners.
6. **Draft/offline safety:** critical forms cache the last successfully entered step locally so a dropped connection does not erase user input; on reconnect, the form resumes rather than restarts.
7. **Avoid heavy client libraries:** no full animation libraries beyond `tailwindcss-animate`; no client-side carousels/autoplay video; no unnecessary state-management libraries beyond what Section 9 specifies.
8. **CDN and caching:** static assets and ISR pages served via CDN with long cache lifetimes; account/session routes explicitly excluded from caching.
9. **Progressive enhancement baseline:** core task flows (search, basic forms) should degrade gracefully without JavaScript for the first paint (server-rendered HTML forms with real `action`/`method` as a fallback), consistent with resilience for unreliable networks.

---

## 14. Testing Checklist

### Unit / component

- [ ] All primitives (`components/ui/`) have rendering + prop-variant tests.
- [ ] `FormField` wrapper tests: label association, error/help wiring, `aria-invalid` toggling.
- [ ] Token-consuming components snapshot-tested in both light and dark themes.

### Accessibility

- [ ] `axe-core` automated pass on every page template (zero critical/serious violations).
- [ ] Keyboard-only walkthrough of Header, MobileNav, Dialog, Sheet, Accordion, Tabs.
- [ ] Screen reader manual pass (VoiceOver + NVDA) on Homepage, Form Page, Account Page.
- [ ] Color-contrast verification re-run whenever any token value changes.
- [ ] Zoom/reflow test at 200% and 400% on Listing, Detail, and Form pages.

### Internationalization

- [ ] Pseudo-locale (expanded-text) pass across Buttons, Cards, Nav labels, Form labels.
- [ ] Verify `ContentAvailability` fallback renders correctly for a deliberately untranslated CMS entry.
- [ ] Verify language switch preserves route, query params, and safe form draft state.
- [ ] Verify date/currency/number formatting per locale via `Intl` wrappers.

### Responsive

- [ ] Visual/interaction tests at 375px, 768px, 1280px for each template.
- [ ] Table → stacked-record fallback verified below `md:`.
- [ ] Filters → drawer fallback verified below `lg:`.
- [ ] MobileNav safe-area and sticky-layer collision check on iOS/Android viewport insets.

### Performance

- [ ] Lighthouse mobile score budget (Performance ≥ 80, Accessibility ≥ 95) on Homepage, Listing, Detail.
- [ ] Bundle-analyzer budget check per route in CI.
- [ ] Simulated slow-3G pass on Form Page submission flow (loading/error/retry states verified).

### Trust and content integrity

- [ ] `TrustIndicator` content schema validated (no unverifiable claims render without `verificationUrl`/`lastReviewed`).
- [ ] `PricingBlock` requires `taxNote`/`termsUrl` fields before render (schema-enforced, not optional).
- [ ] Error messages reviewed against the "specific, non-blaming, recoverable" content standard from the wireframe error-state rules.

---

## 15. Step-by-Step Build Order for Kiro

1. Scaffold Next.js App Router project with TypeScript, Tailwind, and base folder structure (Section 1).
2. Generate `styles/tokens.css` from `/tokens/*.json`; wire into `tailwind.config.ts` (Sections 5–6).
3. Install and theme shadcn/ui primitives per the mapping table (Section 7); wrap each in `components/ui/`.
4. Build shared layout primitives (`Stack`, `Cluster`, `Grid`, `Container`) and `PageShell` with landmark structure (Sections 3–4).
5. Implement `LocaleProvider`, `middleware.ts`, and message loading (`next-intl`) before building any page that renders text (Section 11).
6. Build `Header` (all four variants), `DesktopNav`, `MobileNav`, `LanguageSelector`, `Footer` (Sections 3–4).
7. Build accessibility utilities (`useFocusTrap`, `LiveRegion`, skip link) before any Dialog/Sheet/Accordion work depends on them (Section 10).
8. Build product patterns in this order: `Alert`/`Toast` → `LoadingState`/`EmptyState`/`ErrorState` → `TrustIndicator` → `HelpContactModule` → `PricingBlock` → `Testimonial`.
9. Build content patterns: `ContentSection`, `Card`, `Breadcrumbs`, `FAQAccordion`, `Tabs`.
10. Build data patterns: `Filters`, `Table` (with mobile fallback), `ResultList`, `Pagination`.
11. Build form patterns: `FormField`, `FormStepper`, `ErrorSummary`, wired to React Hook Form + Zod.
12. Build page templates in the order given in Section 15's "Page build order" below, wiring each to real or mocked data.
13. Wire routing for each template into `app/[locale]/**` per Section 2.
14. Implement performance guardrails (font subsetting, bundle budget, image policy) once templates are functional (Section 13).
15. Run the full testing checklist (Section 14) before considering the build feature-complete.

---

## Kiro Build Instructions

1. Treat `/tokens/*.json` and this blueprint as the only sources of design truth; do not introduce new colors, spacing, or component variants not already defined in the design token system or component library.
2. Build bottom-up: primitives → patterns → templates → routes. Never wire a route to a template that depends on an unbuilt pattern.
3. Every component must ship with: TypeScript props interface, accessible markup by default, and a documented keyboard/focus behavior comment block.
4. Every page template must render correctly with zero client-side JavaScript for its primary content (progressive enhancement baseline) before interactive islands are layered in.
5. Do not hardcode any user-facing string; all text must flow through the i18n message system from the first commit that renders text, even for placeholder/mock content.
6. Run `axe-core` and the token-lint rule locally before opening a PR; do not defer accessibility fixes to a "later pass."

## First Files to Create

1. `tokens/*.json` (copy from approved token documentation) → `scripts/build-tokens.ts` → `styles/tokens.css`.
2. `tailwind.config.ts` (per Section 6).
3. `app/[locale]/layout.tsx`, `middleware.ts`, `lib/i18n/config.ts`.
4. `components/shell/PageShell.tsx` with landmark structure and skip link.
5. `components/ui/button.tsx`, `components/ui/input.tsx` (first themed shadcn wrappers, since nearly every later component depends on these).

## Component Build Order

1. Button, Link, Input, Select, Checkbox, RadioGroup, Textarea (primitives)
2. LiveRegion, SkipLink, focus-trap hook (accessibility utilities)
3. Alert, Toast, LoadingState, EmptyState, ErrorState (status patterns)
4. Header (all variants), DesktopNav, MobileNav, LanguageSelector, Footer (shell)
5. TrustIndicator, HelpContactModule, PricingBlock, Testimonial (trust/support patterns)
6. ContentSection, Card, Breadcrumbs, FAQAccordion, Tabs (content patterns)
7. Filters, Table, ResultList, Pagination (data patterns)
8. FormField, FormStepper, ErrorSummary (form patterns)
9. Modal (Dialog), Drawer (Sheet) — built after focus-trap utility and after at least one consuming pattern (e.g., Filters drawer) is designed, so real usage validates the API.

## Page Build Order

1. Error page (`error.tsx`, `not-found.tsx`) — build first so every subsequent page has a working failure boundary to fall back on.
2. Homepage (desktop/mobile) — validates Header, Nav, TrustIndicator, Card, HelpContactModule together.
3. Standard Content Page — validates Breadcrumbs, ContentSection, i18n content flow.
4. Help/FAQ Page — validates FAQAccordion, Search (help-search), HelpContactModule escalation.
5. Search Page — validates full Search pattern and grouped ResultList.
6. Listing Page — validates Filters, Table/Card list, Pagination, EmptyState.
7. Detail Page — validates PricingBlock, TrustIndicator (detail variant), Tabs/Accordion.
8. Form Page — validates FormStepper, FormField, ErrorSummary, draft persistence.
9. Account/Dashboard Page — validates authenticated layout, AccountNav, Table (records), Preferences forms.

## QA Checklist

- [ ] All ten page templates render correctly at 375px, 768px, and 1280px.
- [ ] All ten page templates pass automated `axe-core` checks with zero critical/serious issues.
- [ ] Language switch works correctly on every page template without losing route or safe form state.
- [ ] Every async section (search, filters, forms, account data) has verified Loading, Empty, and Error states.
- [ ] Every consequential action (form submission, account change) shows a durable outcome/receipt, not just a toast.
- [ ] TrustIndicator and PricingBlock content is schema-validated and contains no unverifiable claims.
- [ ] Keyboard-only and screen-reader passes completed on Homepage, Form Page, and Account Page.
- [ ] Lighthouse mobile performance and accessibility budgets met on Homepage, Listing, and Detail pages.
- [ ] No hardcoded strings, colors, or spacing values found in a final repository-wide audit.
- [ ] Reduced-motion and dark-mode variants verified across all templates before release sign-off.
