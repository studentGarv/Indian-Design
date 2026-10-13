# Design Document: Indian Context Website Framework

## Overview

The Indian Context Website Framework is a comprehensive, production-ready Next.js application framework designed specifically for Indian digital contexts. It provides a complete implementation foundation for mobile-first access, multilingual support across 10 Indian languages, low-bandwidth resilience, diverse digital literacy levels, and WCAG 2.2 Level AA accessibility.

### Core Design Principles

1. **Token-Driven Consistency** — All visual decisions flow from a three-layer design token system (global → semantic → component-specific), ensuring automatic change propagation and traceability to approved documentation.
2. **Mobile-First Progressive Enhancement** — Core functionality works on 2G networks with low-end Android devices at 320px minimum, enhanced progressively for better capabilities.
3. **Language Parity** — Complete feature parity across all 10 supported locales. No English-only features. Language is a routing-level concern, not a per-component afterthought.
4. **Accessibility Foundation** — WCAG 2.2 Level AA compliance built into every component, pattern, and template from the first commit. Zero critical/serious axe-core violations permitted at any stage.
5. **Verifiable Trust** — Trust indicators backed by typed schemas requiring `verificationUrl` and `lastReviewed`; component will not render without them. Generic security badges prohibited.
6. **Performance Budget Discipline** — Hard ≤150 KB gzipped initial JavaScript per route, enforced in CI with no override without explicit approval.
7. **Server-First Rendering** — Default to Server Components and ISR; isolate Client Components to small interactive islands (forms, filters, language selector, search input).
8. **Goal-Oriented Navigation** — Route structure follows user tasks, not organizational hierarchy. Navigation labels use task-based verbs, never department names.

### Technology Stack

| Layer | Technology | Version |
|-------|------------|---------|
| Framework | Next.js App Router | 14+ |
| Language | TypeScript | 5+ (strict mode) |
| UI Library | React | 18+ |
| Styling | Tailwind CSS | 3+ |
| Component Primitives | shadcn/ui (Radix UI) | Latest |
| Internationalization | next-intl | Latest |
| Forms | React Hook Form + Zod | Latest |
| Authentication | NextAuth / Auth.js | Latest |
| State (client islands) | React Query | Latest |
| Testing (unit/component) | Vitest + React Testing Library | Latest |
| Testing (E2E) | Playwright | Latest |
| Testing (a11y) | axe-core (jest-axe + @axe-core/playwright) | Latest |
| Property-based testing | fast-check | Latest |
| Component Docs | Storybook | Latest |
| Runtime | Node.js | 18+ |

### Architecture Overview

```mermaid
graph TB
    subgraph "User Layer"
        Browser["Browser/Device<br/>(320px min, mobile-first)"]
    end

    subgraph "CDN/Edge Layer"
        CDN["CDN / Edge<br/>ISR + static asset cache"]
    end

    subgraph "Next.js Application"
        Middleware["middleware.ts<br/>Locale detection: cookie → Accept-Language → default"]
        AppRouter["App Router<br/>[locale] top segment"]
        ServerComponents["Server Components (default)<br/>ISR / static / dynamic per route"]
        ClientIslands["Client Islands (use client)<br/>Forms, Filters, Search, LanguageSelector"]
        Auth["NextAuth / Auth.js<br/>Server-verified sessions, HTTP-only cookies"]
    end

    subgraph "Design System"
        Tokens["Token Build Pipeline<br/>/tokens/*.json → scripts/build-tokens.ts → styles/tokens.css"]
        Primitives["UI Primitives<br/>components/ui/ (shadcn wrappers)"]
        Patterns["Pattern Components<br/>components/shell/ + patterns/ + forms/ + content/ + data/"]
        Templates["Page Templates<br/>app/[locale]/**/page.tsx"]
    end

    subgraph "Data Layer"
        CMS["CMS / Content API<br/>ISR-backed, locale-aware"]
        AuthService["Auth Service"]
        UserDB["User Database<br/>Draft persistence (encrypted sensitive fields)"]
        SearchAPI["Search API<br/>Multilingual, fuzzy matching"]
    end

    subgraph "Testing & CI"
        UnitTests["Vitest unit + component tests"]
        A11y["axe-core accessibility audit"]
        E2E["Playwright E2E"]
        PBT["fast-check property tests"]
        LighthouseCI["Lighthouse CI budget gate"]
        BundleAnalyzer["@next/bundle-analyzer budget gate"]
    end

    Browser --> CDN
    CDN --> Middleware
    Middleware --> AppRouter
    AppRouter --> ServerComponents
    AppRouter --> ClientIslands
    ServerComponents --> CMS
    ServerComponents --> Auth
    ServerComponents --> UserDB
    ClientIslands --> SearchAPI
    ClientIslands --> Auth

    ServerComponents --> Templates
    ClientIslands --> Templates
    Templates --> Patterns
    Patterns --> Primitives
    Primitives --> Tokens
```

---

## Architecture

### Token System Architecture

The design token system implements a three-tier hierarchy ensuring consistency, maintainability, and complete design-development alignment.

#### Three-Tier Token Hierarchy

```
Global Tokens  (/tokens/*.json)
   Raw values — color.primary.900 = #12304A
   Never referenced directly in components
        ↓
Semantic Tokens  (CSS custom properties in :root / [data-theme="dark"])
   Purpose-based aliases — color.action.primary.bg → var(--color-primary-900)
   The ONLY layer components may reference
        ↓
Component Consumption  (Tailwind utility classes)
   bg-action-primary, text-content-primary, border-border-default
   Resolved via CSS variables — no component ever has a raw hex value
```

**Global token categories** defined in `/tokens/*.json`:

| File | Contents |
|------|----------|
| `color.json` | Primary navy, secondary teal, accents (berry, amber, violet, sky), neutrals 0–950, semantic status hues (success, warning, error, info, pending), light/dark values |
| `typography.json` | Font families (Noto Sans multi-script stack + mono), sizes xs–4xl, line heights tight–loose, font weights 400–700, letter spacing (with Indian-script restrictions) |
| `spacing.json` | 4px-base scale space.0–space.20, sizing (44px target minimum, icon sizes, control heights, avatar sizes) |
| `radius-border-shadow.json` | Radius none/sm/md/lg/xl/full, border widths (hairline/default/strong/focus), focus offset 2px, shadows shadow.0–shadow.3 (light + dark values) |
| `motion.json` | Durations instant/fast(120ms)/standard(180ms)/slow(240ms), easings, reduced-motion override (0ms–50ms) |
| `layout.json` | Breakpoints xs(0)/sm(480px)/md(768px)/lg(1024px)/xl(1280px), container widths (xs–xl + reading 720px), z-index base(0)–tooltip(80) |

**Semantic token mapping** (components consume ONLY these):

| Semantic Token | Light Resolves To | Dark Resolves To |
|----------------|-------------------|------------------|
| `color.bg.page` | neutral.50 (#F7F9FB) | neutral.50 dark (#0F1720) |
| `color.bg.surface` | neutral.0 (#FFFFFF) | neutral.100 dark (#16212C) |
| `color.bg.surface-subtle` | primary.50 (#F4F8FB) | primary.50 dark (#0F1720) |
| `color.bg.inverse` | primary.900 (#12304A) | neutral.950 dark (#EAF1F6) |
| `color.text.primary` | neutral.950 (#1B2733) | neutral.950 dark (#EAF1F6) |
| `color.text.secondary` | neutral.600 (#5E6B78) | neutral.600 dark (#B9C6D1) |
| `color.text.on-primary` | neutral.0 (#FFFFFF) | neutral.950 dark |
| `color.text.link` | primary.900 (#12304A) | primary.700 dark (#7FB2DA) |
| `color.border.default` | neutral.200 (#D9E1E7) | neutral.200 dark (#1D2B38) |
| `color.border.strong` | neutral.400 (#9AA6B2) | neutral.400 dark (#5B7185) |
| `color.action.primary.bg` | primary.900 (#12304A) | primary.600 dark (#5C9AC4) |
| `color.action.primary.bg-hover` | primary.700 (#1B3D5A) | primary.700 dark (#7FB2DA) |
| `color.action.secondary.border` | primary.900 | primary.300 dark (#3A6E93) |
| `color.focus.ring` | primary.900 (#12304A) | primary.300 dark (#3A6E93) |
| `color.status.{success/warning/error/info/pending}.{bg/fg}` | See token documentation | Dark ramp equivalents |

**Contrast compliance** (verified, WCAG 2.2 AA):
- `primary.900` on white: ~13.57:1 (normal text ✓)
- `secondary.800` on white: ~7.60:1 (normal text ✓)
- `neutral.600` on white: ~5.45:1 (normal text ✓, floor)
- `action-primary` dark fill on white: ~4.51:1 (AA floor — do not lighten without re-testing)
- All status `.fg` tokens on white: ≥5.45:1

**Critical constraint**: `letter-spacing.wide` (+0.02em) and `letter-spacing.tight` (−0.01em) tokens are restricted to explicitly Latin-script labels only. Applying them to Devanagari or other Indian scripts distorts conjuncts and matras.

#### Token Build Pipeline

```
/tokens/*.json  (canonical source of truth — edit ONLY here)
      ↓
scripts/build-tokens.ts  (Node.js build script)
      ↓
styles/tokens.css  (generated — :root light defaults + [data-theme="dark"] overrides)
      ↓
globals.css  imports tokens.css FIRST, then Tailwind base/components/utilities
      ↓
tailwind.config.ts  extends theme.colors, spacing, radius, shadow, motion, z-index
      ↓
Components consume via Tailwind class names referencing CSS variables
```

The build script runs as a mandatory pre-step before `next build`. Any token value change in JSON files is regenerated and propagates automatically to all consuming semantic tokens and components without requiring component edits.

#### Theme Switching

`ThemeProvider` is a Client Component that:
- Toggles `data-theme="dark"` on `<html>`
- Persists preference via cookie
- Injects a small inline `<head>` script before hydration to read the cookie and apply `data-theme` synchronously, preventing Flash of Unstyled Content (FOUC)

Components never branch on theme mode. CSS variable values change; Tailwind class names remain identical.

**Lint enforcement**: `eslint-plugin-tailwindcss` (or custom Stylelint rule) flags raw hex colors or arbitrary `px` spacing values in className strings. Merging a component with a raw hex color is a CI-blocking lint error.

---

### Next.js App Router Architecture

#### Complete Route Structure

```
app/
  [locale]/
    layout.tsx                      # Root layout: ThemeProvider + LocaleProvider + ToastProvider + PageShell
    page.tsx                        # Homepage (ISR)
    error.tsx                       # Recoverable error boundary
    not-found.tsx                   # 404 page
    global-error.tsx                # Root-level unrecoverable error

    (marketing)/                    # Route group — no URL segment, minimal content layout
      [slug]/page.tsx               # CMS content pages (ISR)

    tasks/
      page.tsx                      # Tasks directory listing (Server, dynamic filters via URL params)
      [taskSlug]/page.tsx           # Task landing / detail (Server shell + Client island for form)

    search/
      page.tsx                      # Search page (Server + Client search interactions)

    help/
      page.tsx                      # Help/FAQ index (static + ISR)
      [articleSlug]/page.tsx        # Help article (static + ISR)

    trust/
      page.tsx                      # Trust/verification public route (static + ISR)

    account/                        # All routes require authentication
      layout.tsx                    # Authenticated shell: AccountOverviewBanner + AccountNav
      page.tsx                      # Account overview (dynamic, no-store)
      activity/page.tsx
      security/page.tsx
      privacy/page.tsx              # Privacy dashboard: data controls, export, deletion
      preferences/page.tsx
      support/page.tsx              # Support case history

    (auth)/                         # Route group — minimal task-focused layout
      sign-in/page.tsx              # Dynamic
      recover-access/page.tsx       # Dynamic

  api/
    search/route.ts                 # Search API: query, locale, filters, pagination
    support-cases/route.ts          # Support case management
    locale/route.ts                 # Locale preference persistence
    health/route.ts                 # Health check: status, version, timestamp

  sitemap.ts                        # Generated sitemap
  robots.ts                         # robots.txt
```

#### Rendering Strategy by Route Type

| Route Type | Strategy | Cache Directive | Rationale |
|------------|----------|-----------------|-----------|
| Homepage, Content Pages, Help Articles | ISR | `cache: 'force-cache'`, `revalidate: 3600` | Static with periodic updates; CDN-cacheable |
| Trust Page | ISR | `revalidate: 86400` | Rarely changes, high accuracy requirement |
| Tasks Directory, Task Landing | ISR hybrid | Static shell + dynamic prefill | UI static; form prefill dynamic |
| Search Results | Dynamic | `cache: 'no-store'` | Query-dependent |
| Account Routes | Dynamic | `cache: 'no-store'` | User-specific, always fresh |
| Auth Routes | Static shell | Form UI static | No user-specific data in UI shell |

#### Middleware: Locale Detection and Routing

```typescript
// middleware.ts — locale detection priority hierarchy
export function middleware(request: NextRequest) {
  // 1. Check if locale already in URL path → pass through
  const pathnameLocale = extractLocaleFromPathname(request.nextUrl.pathname);
  if (pathnameLocale) return NextResponse.next();

  // 2. Priority: locale cookie → Accept-Language header → explicit default
  const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value;
  const headerLocale = negotiateLocale(request.headers.get('accept-language'), supportedLocales);
  const locale = cookieLocale || headerLocale || defaultLocale;  // default is NEVER inferred from geography

  // 3. Redirect to localized path, preserving safe query params
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${url.pathname}`;
  return NextResponse.redirect(url);
}
```

**Locale preservation rules**:
- Store preference in HTTP-only cookie with 1-year expiration
- On language change: `router.replace()` to equivalent localized path — never a full app reset
- Preserve safe query params: pagination, filters, sort order
- Do NOT preserve in URL: auth tokens, sensitive form data
- After sign-in: redirect to preserved `returnUrl` with safe state restored

**Supported locales**: `en` (English), `hi` (Hindi/Devanagari), `ta` (Tamil), `te` (Telugu), `bn` (Bengali), `gu` (Gujarati), `kn` (Kannada), `ml` (Malayalam), `pa` (Punjabi/Gurmukhi), `or` (Odia)

#### PageShell and Layout Composition

```
RootLayout (app/[locale]/layout.tsx)
  <html lang={locale} dir={dir} data-theme={theme}>
    ThemeProvider (Client — toggles data-theme, cookie persistence, FOUC prevention)
    LocaleProvider (next-intl — messages, locale, direction)
    ToastProvider (Sonner root — ephemeral UI only)
    PageShell
      SkipToContentLink         ← first focusable element on every page → #main-content
      Header (variant resolved by getHeaderVariant(pathname))
      <main id="main-content">
        {children}
      </main>
      Footer
      MobileNav (conditional — only for routes in validated task destination config)
```

**Header variant resolution** — centralized in `lib/utils/getHeaderVariant.ts`:

| Route Context | Header Variant |
|---------------|----------------|
| Public routes (homepage, tasks, search, help, trust, content) | `default` |
| Form flows, sign-in, recover-access | `task-focused` |
| `account/*` routes | `authenticated` |
| `error.tsx`, `not-found.tsx` | `minimal-safe` |

`MobileNav` renders conditionally inside `PageShell` only when the current route is in a validated task-destination config map. Never unconditionally rendered on every route.

#### i18n Architecture

- **Library**: `next-intl` (App Router-native, Server Component support, route-based locale)
- **Message files**: `lib/i18n/locales/{locale}.json` — namespaced by scope: `common`, `nav`, `forms`, `errors`, `trust`, `help`
- **Font stack**: `font.family.base` token applied globally at root layout — no per-locale font switching; the Noto Sans family covers all 10 scripts without conditional loading logic
- **Font subsetting**: `next/font` with `font-display: swap` loads only the Noto Sans subset(s) required for the active locale at SSR time
- **RTL readiness**: layout primitives use Tailwind logical properties (`ms-`, `me-`, `ps-`, `pe-`) instead of `ml-`/`mr-` for future RTL support at zero extra cost
- **ContentAvailability**: renders `"This information is not yet available in [language]. Showing [fallback language]."` whenever CMS entry lacks a locale variant — never silent English fallback
- **`lang` attribute**: set on `<html>` matching active locale; inline `lang` on mixed-language fragments
- **Pseudo-locale testing**: Storybook stories tested with ~40% artificially expanded strings to catch clipping before real translations arrive

---

### Component Architecture

#### Layer Hierarchy

```
Templates  (app/[locale]/**/page.tsx or co-located *.template.tsx)
   Page-level compositions — fetch data, pass typed props to patterns
        ↓ compose
Patterns  (components/shell/ + patterns/ + forms/ + content/ + data/)
   Domain-specific components solving concrete user needs
        ↓ compose
Primitives  (components/ui/)
   shadcn/ui wrappers styled exclusively with semantic token classes
        ↓ consume
Design Tokens  (CSS custom properties via Tailwind utilities)
```

#### Directory-to-Layer Mapping

| Layer | Directory | Examples |
|-------|-----------|---------|
| Primitives | `components/ui/` | Button, Input, Select, Checkbox, RadioGroup, Textarea, Dialog, Sheet, Accordion, Tabs, Toast (Sonner), Table, Tooltip, Command |
| Shell patterns | `components/shell/` | Header (4 variants), DesktopNav, MobileNav, LanguageSelector, Footer |
| Product patterns | `components/patterns/` | TrustIndicator, PricingBlock, HelpContactModule, EmptyState, ErrorState, LoadingState, Breadcrumbs, Search, Pagination, Card (5 variants), FormStepper, ErrorSummary |
| Content patterns | `components/content/` | ContentSection, FAQAccordion, Tabs (content), StatusBadge, Alert, LiveRegion |
| Data patterns | `components/data/` | Table (with mobileRenderer), Filters (responsive Sheet/inline), ResultList |
| Form patterns | `components/forms/` | FormField (accessibility wrapper), FieldGroup, MultiStepController |
| Layout primitives | `components/content/layout/` | Stack, Cluster, Grid, Container |
| Accessibility utilities | `lib/accessibility/` | useFocusTrap, useReturnFocus, LiveRegion, SkipToContentLink |

**Composition rules**:
- Features import from `components/` wrappers only; raw shadcn defaults are never imported directly in feature code
- Every pattern is Server-renderable by default; interactivity is isolated into a small `"use client"` child
- Every pattern carrying a trust claim (`TrustIndicator`, `PricingBlock`) requires a typed Zod-validated schema; component will not render without required fields

#### Key Component Designs

**Button**:
```typescript
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'tertiary' | 'destructive' | 'icon';
  size: 'sm' (36px) | 'md' (44px, default) | 'lg' (52px);
  disabled?: boolean;
  loading?: boolean;
  loadingText?: string;   // Announced to screen readers during loading
  children: React.ReactNode;
}
// Tailwind: bg-action-primary text-content-on-primary hover:bg-action-primary-hover
//           min-h-[--size-control-height-md] rounded-md font-semibold
//           focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2
// Labels use outcome-stating verbs: "Review application", "Confirm payment" — never "Submit"
```

**Input** (with FormField wrapper):
```typescript
interface InputProps {
  type: 'text' | 'email' | 'password' | 'tel' | 'number' | 'date' | 'search';
  inputmode?: 'tel' | 'numeric' | 'email' | 'url' | 'text';  // Always set correctly per type
  autocomplete?: string;  // Always set; paste never blocked without documented security reason
}
// FormField wrapper automatically wires:
// <label htmlFor={id}>{label}{required && ' (required)'}</label>
// <input aria-describedby={`${id}-help ${id}-error`} aria-invalid={!!error} aria-required={required} />
// <p id="${id}-help">{helpText}</p>
// <p id="${id}-error" role="alert">{errorMessage}</p>
```

**TrustIndicator** (schema-enforced):
```typescript
interface TrustIndicatorData {
  operator: { name: string; logo?: string; affiliation?: string; };
  verification: {
    url: string;         // REQUIRED — component will not render without this
    lastReviewed: Date;  // REQUIRED — component will not render without this
  };
  regulatory?: { body: string; license: string; verificationUrl: string; };
  contact?: { phone?: string; email?: string; availability?: string; };
}
// Zod schema enforces required fields at runtime
// TypeScript interface enforces at compile time
// Build-time test verifies component returns null without verificationUrl/lastReviewed
```

**MobileNav**:
```typescript
interface MobileNavProps {
  items: Array<{ label: string; href: string; icon: React.ComponentType; }>;  // 3–5 max
  currentPath: string;
}
// Tailwind: fixed bottom-0 inset-x-0 z-sticky bg-bg-surface border-t border-border-default
//           pb-[env(safe-area-inset-bottom)]
// Every item: aria-current="page" when active, icon + text label (never icon-only)
// Min touch target: min-h-[--size-target-min] min-w-[--size-target-min]  (44×44px)
// Active state indicated by color AND text weight/underline — never color alone
```

**ResponsiveNav** (single component controlling both mobile and desktop nav):
```typescript
// DesktopNav renders at lg: and above
// MobileNav renders below lg:
// Controlled by ONE responsive component — never duplicated markup with hidden/block
```

**FormField** (accessibility auto-wiring):
```typescript
interface FormFieldProps {
  name: string;
  label: string;
  required?: boolean;
  helpText?: string;
  children: React.ReactElement;  // Input, Select, Textarea, etc.
  control: Control<any>;         // React Hook Form control
  rules?: RegisterOptions;
}
// Automatically generates and connects:
// - <label for={id}> association
// - aria-describedby={`${id}-help ${id}-error`}
// - aria-invalid={!!error}
// - aria-required={required}
// No raw <input> may appear in feature code outside this wrapper
```

---

### Responsive Design System

**Mobile-first authoring rule**: all Tailwind classes written unprefixed for smallest breakpoint; `sm:`, `md:`, `lg:`, `xl:` overrides added only where layout genuinely changes. Never `max-md:` desktop-first overrides.

**Breakpoint grid**:

| Breakpoint | Viewport | Columns | Outer Margin | Gutter |
|------------|----------|---------|--------------|--------|
| xs (default) | 320–479px | 4 | 16px | 12px |
| sm | 480–767px | 4 | 20px | 16px |
| md | 768–1023px | 8 | 32px | 20px |
| lg | 1024–1279px | 12 | 48px | 24px |
| xl | ≥1280px | 12 | 64px | 24px |

**Responsive patterns**:
- `Table` → stacked-record view below `md:` via `mobileRenderer` prop; same data model
- `Filters` → Sheet-based drawer below `lg:`, inline/sidebar at `lg:+`; shared state reducer as single source of truth
- `Tabs` (>6 items) → Select component fallback below `md:`
- `Select` (≤15 options) → native `<select>` (maximum mobile accessibility); searchable `Command`/`Popover` only for validated longer lists

**Sticky budget**: only Header (top) and optionally MobileNav (bottom) or a single task-decision action bar may be sticky simultaneously. `StickyRegion` registry prevents multiple sticky layers from obscuring content or focus rings.

**Safe-area insets**: `MobileNav` and sticky bottom action bars use `pb-[env(safe-area-inset-bottom)]` for iOS/Android home indicator clearance.

---

### Page Templates

Each template is a Server Component that fetches data and passes typed props to patterns. Only leaf interactive pieces are Client Components.

| Template | Route | Key Patterns | Data Strategy |
|----------|-------|-------------|---------------|
| `HomepageTemplate` | `/[locale]` | H1 service purpose, TrustIndicator, Card (task shortcuts ≤6), HelpContactModule, ContentSection | ISR |
| `ContentPageTemplate` | `(marketing)/[slug]` | Breadcrumbs, ContentSection, Card (related), HelpContactModule | ISR (MDX/CMS) |
| `ListingTemplate` | `/tasks` | Filters (responsive), ResultList, EmptyState, Pagination, URL-synced state | Dynamic (URL params) |
| `DetailTemplate` | `/tasks/[taskSlug]` | Breadcrumbs, ContentSection, PricingBlock, TrustIndicator, Tabs/FAQAccordion, HelpContactModule | ISR hybrid |
| `SearchTemplate` | `/search` | Search input (text + voice), grouped ResultList, EmptyState, Filters | Dynamic |
| `FormTemplate` | Task form routes | FormStepper, FormField, ErrorSummary, Alert (data-use), draft persistence | Dynamic |
| `HelpTemplate` | `/help`, `/help/[slug]` | Search (scoped), Card categories, FAQAccordion, HelpContactModule | Static + ISR |
| `AccountTemplate` | `/account/*` | AccountNav, Table (records), Preferences forms, HelpContactModule | Dynamic, no-store |
| `ErrorTemplate` | `error.tsx`, `not-found.tsx` | ErrorState, Alert (preserved context), HelpContactModule | Runtime error context |

**All templates must**:
- Render as Server Components with page-level data fetching
- Accept only typed props (no `any` at template-to-pattern boundaries)
- Start with H1 and maintain correct heading hierarchy
- Include `<main id="main-content">` as the skip-link target
- Export `generateMetadata` for locale-appropriate `<title>` and `<meta description>`

---

## Components and Interfaces

This section defines the TypeScript interfaces for all key components in the framework. Components are organized by layer: primitives → shell patterns → product patterns → form patterns.

### Primitive Components (`components/ui/`)

```typescript
// Button
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant: 'primary' | 'secondary' | 'tertiary' | 'destructive' | 'icon';
  size?: 'sm' | 'md' | 'lg';           // Default: 'md' (44px height)
  loading?: boolean;
  loadingText?: string;                 // Screen reader announcement during loading
  asChild?: boolean;                    // Render as child element via Radix Slot
}

// Input
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  type?: 'text' | 'email' | 'password' | 'tel' | 'number' | 'date' | 'search';
  inputMode?: 'text' | 'numeric' | 'decimal' | 'tel' | 'email' | 'url';
  showPasswordToggle?: boolean;         // Renders show/hide for password type
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}

// Select
interface SelectProps {
  options: Array<{ value: string; label: string; disabled?: boolean }>;
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  disabled?: boolean;
  searchable?: boolean;                 // Enables Command/Popover variant for long lists
  onValueChange?: (value: string) => void;
}

// Checkbox
interface CheckboxProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  checked?: boolean | 'indeterminate';
  defaultChecked?: boolean;
  disabled?: boolean;
  required?: boolean;
  description?: React.ReactNode;        // Optional supporting text below label
  onCheckedChange?: (checked: boolean | 'indeterminate') => void;
}

// RadioGroup
interface RadioGroupProps {
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  required?: boolean;
  orientation?: 'horizontal' | 'vertical';
  onValueChange?: (value: string) => void;
  children: React.ReactNode;            // RadioGroupItem children
}

interface RadioGroupItemProps {
  value: string;
  disabled?: boolean;
  label: string;
  description?: string;
}

// Textarea
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  maxLength?: number;
  showCharCount?: boolean;              // Displays remaining character count
  autoResize?: boolean;                 // Grows with content up to maxRows
  maxRows?: number;
}

// Accordion
interface AccordionProps {
  type: 'single' | 'multiple';
  defaultValue?: string | string[];
  collapsible?: boolean;               // Allows closing all items when type='single'
  className?: string;
  children: React.ReactNode;
}

interface AccordionItemProps {
  value: string;
  headingLevel?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';   // Default: 'h3'
  trigger: React.ReactNode;
  children: React.ReactNode;
}

// Tabs
interface TabsProps {
  defaultValue?: string;
  value?: string;
  orientation?: 'horizontal' | 'vertical';
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
}

interface TabsListProps {
  items: Array<{ value: string; label: string; disabled?: boolean }>;
  mobileSelectLabel?: string;          // Label for Select fallback below md: breakpoint
}

// Dialog
interface DialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

interface DialogContentProps {
  title: string;                        // Required for accessible name
  description?: string;
  className?: string;
  onInteractOutside?: (e: Event) => void;
  children: React.ReactNode;
}

// Sheet (Drawer)
interface SheetProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

interface SheetContentProps {
  side?: 'left' | 'right' | 'bottom';  // Default: 'right'
  title: string;
  description?: string;
  className?: string;
  children: React.ReactNode;
}

// Table
interface TableProps<TData> {
  data: TData[];
  columns: Array<{
    key: keyof TData;
    header: string;
    cell?: (row: TData) => React.ReactNode;
    sortable?: boolean;
  }>;
  mobileRenderer?: (row: TData) => React.ReactNode;   // Stacked card view below md:
  caption?: string;                     // Accessible table caption
  emptyState?: React.ReactNode;
}

// Tooltip
interface TooltipProps {
  content: React.ReactNode;             // Supplementary info only — never sole accessible label
  side?: 'top' | 'right' | 'bottom' | 'left';
  delayDuration?: number;
  children: React.ReactElement;
}
```

### Shell Pattern Components (`components/shell/`)

```typescript
// Header
interface HeaderProps {
  variant: 'default' | 'authenticated' | 'task-focused' | 'minimal-safe';
  currentPath: string;
}

// DesktopNav
interface DesktopNavProps {
  items: NavItem[];                     // 3–5 validated primary task links
  currentPath: string;
  className?: string;
}

// MobileNav
interface MobileNavProps {
  items: NavItem[];                     // 3–5 destinations maximum
  currentPath: string;
}

// NavItem (shared type)
interface NavItem {
  label: string;                        // Task-based verb label
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  ariaLabel?: string;
}

// LanguageSelector
interface LanguageSelectorProps {
  currentLocale: string;
  locales: Array<{ code: string; name: string; nativeName: string }>;
  onLocaleChange?: (locale: string) => void;
}

// Footer
interface FooterProps {
  links?: Array<{
    group: string;
    items: Array<{ label: string; href: string }>;
  }>;
}
```

### Product Pattern Components (`components/patterns/`)

```typescript
// TrustIndicator — will not render without verificationUrl and lastReviewed
interface TrustIndicatorData {
  operator: {
    name: string;
    logo?: string;                      // With text alternative required when present
    affiliation?: string;
  };
  verification: {
    url: string;                        // REQUIRED
    lastReviewed: Date;                 // REQUIRED
  };
  regulatory?: {
    body: string;
    license: string;
    verificationUrl: string;
  };
  contact?: {
    phone?: string;
    email?: string;
    availability?: string;
  };
}

interface TrustIndicatorProps {
  data: Partial<TrustIndicatorData>;    // Partial accepted; null rendered when required fields absent
  compact?: boolean;
}

// PricingBlock — will not render without taxNote and termsUrl
interface PricingData {
  amount: number;
  currency: string;                     // ISO 4217 (e.g., 'INR')
  taxNote: string;                      // REQUIRED — tax/fee disclosure
  termsUrl: string;                     // REQUIRED — link to terms and conditions
  eligibility?: string;
  breakdown?: Array<{ label: string; amount: number }>;
}

interface PricingBlockProps {
  data: Partial<PricingData>;           // Partial accepted; null rendered when required fields absent
  locale?: string;
}

// HelpContactModule
interface HelpContactModuleProps {
  channels: {
    selfService?: { helpUrl: string; label?: string };
    chat?: { available: boolean; humanEscalationVisible: boolean };
    phone?: { number: string; availability: string };
    email?: { address: string; responseTime: string };
  };
  contextConsent?: boolean;             // Whether to offer task context sharing
}

// EmptyState
interface EmptyStateProps {
  title: string;
  description?: string;
  action?: { label: string; href?: string; onClick?: () => void };
  illustration?: React.ReactNode;
}

// ErrorState
interface ErrorStateProps {
  title: string;                        // Specific — never "Something went wrong"
  description: string;                  // Non-blaming, actionable
  action?: { label: string; href?: string; onClick?: () => void };
  referenceNumber?: string;
  helpContact?: boolean;               // Whether to render HelpContactModule
}

// LoadingState
interface LoadingStateProps {
  variant?: 'skeleton' | 'spinner';    // skeleton for content, spinner for actions
  label?: string;                       // Screen reader announcement
  timeoutMs?: number;                   // Default: 3000ms before fallback shown
  fallback?: React.ReactNode;
}

// Breadcrumbs
interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  maxItemsMobile?: number;              // Default: 2 — intermediate items hidden on mobile
}

interface BreadcrumbItem {
  label: string;
  href?: string;                        // Omit for current page (last item)
}

// Search
interface SearchProps {
  onSearch: (query: string, locale: string) => void;
  placeholder?: string;
  voiceEnabled?: boolean;               // Shows microphone trigger when true
  suggestions?: string[];
  scope?: 'public' | 'help' | 'account';
  debounceMs?: number;                  // Default: 300ms
}

// Pagination
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

// Card
interface CardProps {
  variant: 'content' | 'task' | 'record' | 'status' | 'pricing';
  heading: string;
  headingLevel?: 'h2' | 'h3' | 'h4';
  description?: string;
  href?: string;                        // Single stretched link when card has one action
  actions?: React.ReactNode;            // Explicit buttons/links for multi-action cards
  status?: { label: string; type: 'success' | 'warning' | 'error' | 'info' | 'pending' };
  children?: React.ReactNode;
}
```

### Form Pattern Components (`components/forms/`)

```typescript
// FormField — accessibility auto-wiring wrapper; no raw <input> outside this wrapper
interface FormFieldProps<TFieldValues extends FieldValues = FieldValues> {
  control: Control<TFieldValues>;
  name: Path<TFieldValues>;
  label: string;                        // REQUIRED — never placeholder-only
  required?: boolean;
  helpText?: string;
  children: React.ReactElement;         // Input, Select, Textarea, Checkbox, etc.
  rules?: RegisterOptions;
}

// FormStepper
interface FormStepperProps {
  currentStep: number;                  // 1-indexed
  totalSteps: number;
  stepLabels?: string[];
  onBack?: () => void;
  onCancel?: () => void;
}

// ErrorSummary
interface ErrorSummaryProps {
  errors: Array<{ fieldId: string; message: string }>;
  heading?: string;                     // Default: "Please fix the following errors"
}
```

### Accessibility Utilities (`lib/accessibility/`)

```typescript
// useFocusTrap — used by Dialog, Sheet, and mobile menu; implemented once
function useFocusTrap(containerRef: React.RefObject<HTMLElement>, enabled: boolean): void;

// useReturnFocus — returns focus to trigger element on overlay close
function useReturnFocus(triggerRef: React.RefObject<HTMLElement>, isOpen: boolean): void;

// LiveRegion
interface LiveRegionProps {
  children: React.ReactNode;
  politeness?: 'polite' | 'assertive';  // Maps to role="status" | role="alert"
  atomic?: boolean;
  className?: string;
}
```

---

## Data Models

### Design Token Schema

```typescript
// Token JSON structure (in /tokens/*.json)
interface GlobalTokenFile {
  meta: { version: string; generated: string; };
  tokens: {
    [tokenPath: string]: {
      value: string;
      darkValue?: string;
      type: 'color' | 'typography' | 'spacing' | 'radius' | 'shadow' | 'motion' | 'layout';
      description?: string;
    };
  };
}

// Semantic token structure (resolved in tokens.css :root)
interface SemanticColorTokens {
  'color.bg.page': string;
  'color.bg.surface': string;
  'color.bg.surface-subtle': string;
  'color.bg.inverse': string;
  'color.text.primary': string;
  'color.text.secondary': string;
  'color.text.on-primary': string;
  'color.text.link': string;
  'color.border.default': string;
  'color.border.strong': string;
  'color.action.primary.bg': string;
  'color.action.primary.bg-hover': string;
  'color.action.secondary.border': string;
  'color.focus.ring': string;
  'color.status.success.bg': string; 'color.status.success.fg': string;
  'color.status.warning.bg': string; 'color.status.warning.fg': string;
  'color.status.error.bg': string;   'color.status.error.fg': string;
  'color.status.info.bg': string;    'color.status.info.fg': string;
  'color.status.pending.bg': string; 'color.status.pending.fg': string;
}
```

### Route Schema

```typescript
interface Route {
  path: string;
  localized: boolean;                       // Includes [locale] segment
  protected: boolean;                       // Requires authentication
  renderStrategy: 'static' | 'isr' | 'dynamic';
  revalidate?: number;                      // Seconds (ISR only)
  headerVariant: 'default' | 'task-focused' | 'authenticated' | 'minimal-safe';
  metadata: {
    titleKey: string;                       // i18n key
    descriptionKey: string;                 // i18n key
    robots?: 'index' | 'noindex';
  };
}

interface LocaleConfig {
  code: string;                             // 'en', 'hi', 'ta', etc.
  name: string;                             // Self-referential native name
  direction: 'ltr' | 'rtl';
  fontSubset: string[];                     // Noto Sans subset(s) to load
  dateLocale: string;                       // Intl.DateTimeFormat locale string
  currencyLocale: string;                   // Intl.NumberFormat locale string
}
```

### Component Props Schema

```typescript
// Trust Indicator — both fields required; component returns null without them
interface TrustIndicatorData {
  operator: { name: string; logo?: string; affiliation?: string; };
  verification: {
    url: string;          // REQUIRED
    lastReviewed: Date;   // REQUIRED
  };
  regulatory?: { body: string; license: string; verificationUrl: string; };
  contact?: { phone?: string; email?: string; availability?: string; };
}

// Pricing Block — both fields required; component returns null without them
interface PricingData {
  amount: number;
  currency: string;         // ISO 4217 (e.g., 'INR')
  taxNote: string;          // REQUIRED — tax/fee disclosure
  termsUrl: string;         // REQUIRED — terms and conditions link
  eligibility?: string;
  breakdown?: Array<{ label: string; amount: number; }>;
}

// Form Field Config (drives Zod schema generation)
interface FormFieldConfig {
  name: string;
  type: 'text' | 'email' | 'password' | 'tel' | 'number' | 'date' | 'select' | 'checkbox' | 'radio' | 'textarea';
  label: string;            // REQUIRED — never placeholder-only
  required: boolean;
  sensitive: boolean;       // true → excluded from all client-side persistence
  helpText?: string;
  validation: {
    pattern?: RegExp;
    minLength?: number;
    maxLength?: number;
    min?: number;
    max?: number;
    custom?: (value: unknown) => boolean | string;
  };
  conditional?: {
    dependsOn: string;      // Another field name
    condition: (value: unknown) => boolean;
  };
}

// Multi-step form state
interface FormState<T extends Record<string, unknown>> {
  currentStep: number;
  totalSteps: number;
  data: Partial<T>;
  errors: Partial<Record<keyof T, string[]>>;
  touched: Partial<Record<keyof T, boolean>>;
  isDraft: boolean;
  draftId?: string;         // Server-side draft reference (authenticated users)
  lastSavedAt?: Date;
}
```

### User and Session Schema

```typescript
interface User {
  id: string;
  email: string;
  name?: string;
  locale: string;           // Preferred language — persisted server-side
  createdAt: Date;
  lastLoginAt: Date;
  preferences: {
    notifications: {
      security: boolean;    // Account security alerts
      transactional: boolean;
      informational: boolean;
      marketing: boolean;   // Separate consent required — never pre-checked
    };
    accessibility: {
      reducedMotion: boolean;
      highContrast: boolean;
    };
  };
}

interface Session {
  user: User;
  expiresAt: Date;
  // accessToken never exposed to client — server-side only via NextAuth
}

interface AuthState {
  status: 'loading' | 'authenticated' | 'unauthenticated';
  session: Session | null;
}
```

### Search Schema

```typescript
interface SearchQuery {
  query: string;            // Accepts all 10 scripts + Romanized Hindi + code-mixed
  locale: string;           // Display language for results
  filters?: {
    type?: Array<'task' | 'help' | 'trust' | 'content'>;
    language?: string[];
    dateRange?: { start: Date; end: Date; };
  };
  pagination: {
    page: number;
    pageSize: number;       // Default: 10
  };
  scope?: 'public' | 'account';  // Public and personal record scopes are SEPARATE
}

interface SearchResult {
  id: string;
  type: 'task' | 'help' | 'trust' | 'content';   // Always stated in text on each result
  title: string;
  excerpt: string;
  url: string;
  language: string;         // Content language (may differ from display language)
  relevance: number;
  metadata?: { category?: string; lastUpdated?: Date; };
}

interface SearchResponse {
  results: SearchResult[];
  total: number;
  page: number;
  pageSize: number;
  query: string;            // Preserved in URL searchParams
  suggestions?: string[];   // Zero-result recovery: alternative queries
}
```

### Help and Support Schema

```typescript
interface HelpArticle {
  id: string;
  title: string;
  content: string;          // MDX content
  category: string;
  locale: string;
  availableLocales: string[];
  keywords: string[];
  lastUpdated: Date;
}

interface SupportCase {
  id: string;
  userId: string;
  subject: string;
  description: string;
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  channel: 'chat' | 'phone' | 'email';
  referenceNumber: string;  // Generated at first contact point — not on escalation
  createdAt: Date;
  updatedAt: Date;
  messages: Array<{
    id: string;
    sender: 'user' | 'agent' | 'bot';
    content: string;
    timestamp: Date;
  }>;
  context?: {               // Shared ONLY with explicit user consent; shown to user before transmitting
    page: string;
    error?: string;
    userAgent: string;
  };
}

interface FormDraft {
  formId: string;
  userId?: string;          // Present if authenticated
  data: Record<string, unknown>;   // NON-SENSITIVE fields only
  // Sensitive fields (password, paymentCard*, identityNumber, ssn, accountNumber) NEVER stored
  step: number;
  createdAt: Date;
  updatedAt: Date;
  expiresAt: Date;          // 30 days for authenticated, session end for guest
}
```

### Navigation Schema

```typescript
interface NavItem {
  label: string;            // Task-based verb label (validated, not organizational)
  href: string;
  icon?: React.ComponentType;
  ariaLabel?: string;       // For icon-supplemented items
}

interface BreadcrumbItem {
  label: string;
  href?: string;            // undefined for current page (last item)
}
```

---

## Error Handling

### Error Classification and Response Strategy

| Error Type | Severity | User Presentation | Recovery Action | Logging Level |
|------------|----------|-------------------|-----------------|---------------|
| Validation Error (field) | Recoverable | Inline field error + error summary on submit | User corrects; focus to summary | Warning |
| Network Timeout (>10s) | Recoverable | Toast + retry button | Auto-retry ×3 with exponential backoff | Info |
| Server Error 500 | Recoverable | ErrorState page with specific explanation | Retry action, preserved context, support link | Error |
| Authentication Expired | Recoverable | Modal with "Session expired" explanation | Redirect to sign-in with return URL preserved | Info |
| Permission Denied 403 | Semi-recoverable | ErrorState with explanation + sign-in CTA | Sign in with correct account; contact support | Warning |
| Not Found 404 | Non-recoverable | not-found.tsx with suggested alternatives | Search, home navigation, help link | Info |
| Client JS Exception | Potentially recoverable | Error boundary fallback UI | Page reload, error reference number | Error (Sentry) |
| Form Submit Failed | Recoverable | ErrorSummary + preserved form data | Review errors, retry; data never lost | Warning |
| Offline State | Recoverable | Offline banner; draft auto-saved | Resume on reconnect without re-entry | Info |

### Error Boundary Hierarchy

```
global-error.tsx          ← Root-level unrecoverable errors; full-page replacement
    ↓ composes
app/[locale]/error.tsx    ← Route-level recoverable errors; preserves header/footer
    ↓ composes
Component error boundaries ← Wraps critical Client Component islands; fails gracefully
```

**ErrorState component requirements** (no exceptions):
- Specific explanation — states what went wrong, not "something went wrong"
- Non-blaming — error copy never attributes fault to user action
- Recoverable — provides at least one concrete next action
- Preserved context — discloses current route, timestamp, error reference (when available)
- HelpContactModule — always present on page-level and route-level error states

### Form Error Handling Flow

```
1. On blur (individual field):
   → Validate via Zod schema for that field
   → Show checkmark (valid) or specific error message (invalid)
   → Bind via aria-describedby; set aria-invalid

2. On submit (comprehensive):
   → Validate all fields via Zod schema
   → Collect all errors
   → Display ErrorSummary at top of form with in-page anchor links to each field
   → Move focus to ErrorSummary
   → Announce via role="alert" live region
   → Set aria-invalid on all invalid fields

3. Server-side validation response:
   → Server echoes field-level errors in same structure as Zod
   → Client displays server errors identically to client validation errors
   → Server errors are authoritative and override client validation

Error message requirements:
   ✓ Specific: "Email address is required" — not "Invalid input"
   ✓ Non-blaming: "Date must be in the future" — not "You entered the wrong date"
   ✓ Actionable: "Password must be at least 8 characters" — not "Invalid password"
   ✓ Localized: all error messages in user's selected language
```

### Network Resilience

```typescript
// Retry and timeout strategy for all client-side fetches
async function fetchWithRetry<T>(url: string, options: RequestInit): Promise<T> {
  const MAX_RETRIES = 3;
  const TIMEOUT_MS = 10_000;

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const response = await fetch(url, { ...options, signal: controller.signal });
      clearTimeout(timeoutId);
      if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      return await response.json() as T;
    } catch (error) {
      clearTimeout(timeoutId);
      if (attempt === MAX_RETRIES) throw error;
      await sleep(1000 * Math.pow(2, attempt - 1));  // Exponential backoff: 1s, 2s, 4s
    }
  }
  throw new Error('Unreachable');
}

// User-facing feedback timeline:
// Attempt 1–3:  Loading indicator visible; no user-facing message
// After 3 fails: ErrorState with "Retry" button and support reference
// Offline:       "You appear to be offline. Your progress is saved. Sync on reconnect."
```

### Draft Persistence for Data Loss Prevention

```typescript
// Client-side persistence decision tree
function shouldPersistField(fieldName: string, sensitive: boolean): boolean {
  if (sensitive) return false;  // passwords, paymentCard*, identityNumber, ssn, accountNumber
  return true;                  // All other fields safe for sessionStorage (guest) or server (auth)
}

// Authenticated users: server-side draft via API, field-level encryption for sensitive values
// Guest users: sessionStorage only, non-sensitive fields only, cleared on tab close
// On reconnect after offline: form auto-resumes from draft without requiring re-entry
// On return to form: "Resume your progress?" prompt; user confirms or starts fresh
```

---

## Security Considerations

### Authentication Security

- **Session management**: NextAuth / Auth.js with server-side session verification on every authenticated request
- **Cookies**: HTTP-only, SameSite=Strict, Secure flag; session tokens never accessible to JavaScript
- **CSRF protection**: NextAuth built-in CSRF token on all state-mutating requests
- **Session expiration**: Configurable idle timeout; minimum 2-minute warning before expiry with option to extend
- **Concurrent sessions**: Multiple active sessions allowed; each listed with device/location in security settings; individual revocation available
- **Sign-out**: Server-side session invalidation + all session cookies cleared; redirect to safe public page

### Input Validation and Injection Prevention

- All form inputs validated via Zod schemas on both client (immediate feedback) and server (authoritative)
- Server-side validation always re-runs, even if client reports valid — client validation is UX-only
- Parameterized queries for all database interactions; no string interpolation of user input into SQL
- Content Security Policy headers configured in `next.config.ts` to prevent XSS
- HTML output escaped by React by default; `dangerouslySetInnerHTML` prohibited without security review

### Sensitive Data Handling

```typescript
// Fields that are NEVER persisted client-side beyond active session memory:
const SENSITIVE_FIELD_PATTERNS = [
  'password', 'passwordConfirm',
  'paymentCard', 'cardNumber', 'cvv', 'cvc',
  'identityNumber', 'aadhaar', 'pan',
  'ssn', 'accountNumber', 'ifsc',
  'otp', 'pin', 'secretQuestion',
];

// Draft persistence filters these out before any write to sessionStorage or API
// Server-side drafts for authenticated users: sensitive fields excluded entirely (not encrypted — excluded)
// All draft data cleared on successful form submission
```

### API Security

- All authenticated API routes verify session server-side before processing
- Rate limiting on `/api/search`, `/api/support-cases`, and auth routes
- Search API separates public scope from authenticated personal-record scope; personal records never appear in public search
- CORS configured explicitly for API routes in `next.config.ts`

### Security Headers (configured in `next.config.ts`)

```typescript
const securityHeaders = [
  { key: 'X-Frame-Options',        value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy',        value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy',     value: 'camera=(), microphone=(self), geolocation=()' },
  { key: 'Content-Security-Policy', value: buildCSP() },  // nonces for inline scripts
];
// account/session routes always: Cache-Control: no-store, no-cache, must-revalidate
```

### Analytics and Privacy

- Page views, flow completion rates, error rates, performance metrics collected
- **No PII in analytics events without explicit consent**
- Anonymized search query logging for search quality improvement
- Marketing consent checkbox: separate from required acknowledgments, never pre-checked, links to full privacy policy at point of consent

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### PBT Applicability Assessment

This framework is primarily infrastructure and UI. Per property-based testing best practices, most requirements — UI rendering, routing configuration, build tooling — are better served by snapshot tests, integration tests, and accessibility audits. However, a focused subset of **pure logic functions** within the framework have universal properties amenable to PBT.

After systematic analysis and redundancy consolidation, **12 distinct properties** apply. The property-based testing library used is **fast-check** (TypeScript-native).

---

### Property 1: Token Change Propagates Through Semantic Layer

*For any* global token value changed in the token JSON source files, rebuilding the token CSS pipeline SHALL produce an output where every semantic token referencing that global token reflects the updated value.

**Validates: Requirements 1.4**

**Test strategy**: Generate random hex color values; write to a global token; run `build-tokens.ts`; assert all semantic tokens referencing that global token now resolve to the new value.

---

### Property 2: Semantic Color Pair Contrast Compliance

*For any* semantic foreground/background color pair in the approved token system, the computed WCAG contrast ratio SHALL meet the minimum threshold: 4.5:1 for normal text pairs, 3:1 for large text and UI component pairs.

**Validates: Requirements 1.8**

**Test strategy**: Enumerate all semantic `text/bg` pairs; compute contrast ratio using the WCAG relative luminance formula; assert ratio ≥ 4.5:1 (normal text) or ≥ 3:1 (large text/UI). Run on every token file change.

---

### Property 3: Locale Detection Priority Invariant

*For any* combination of locale cookie value, Accept-Language header string, and default locale, the middleware's locale resolution SHALL always select the locale following the strict priority order: cookie → Accept-Language → default; and the resolved locale SHALL always be a member of the `supportedLocales` array.

**Validates: Requirements 2.7, 4.2**

**Test strategy** (fast-check):
```typescript
fc.assert(
  fc.property(
    fc.option(fc.constantFrom(...supportedLocales)),  // cookie
    fc.option(fc.string()),                            // Accept-Language header
    fc.constantFrom(...supportedLocales),              // default
    (cookie, acceptLanguage, defaultLocale) => {
      const resolved = detectLocale(cookie ?? null, acceptLanguage ?? null, defaultLocale);
      expect(supportedLocales).toContain(resolved);
      if (cookie && supportedLocales.includes(cookie)) expect(resolved).toBe(cookie);
    }
  ),
  { numRuns: 100 }
);
```

---

### Property 4: Locale Switch Preserves Route Path

*For any* valid localized route path in the current locale, switching to any other supported locale SHALL produce a route path that: (a) begins with the new locale prefix, (b) contains the same path segments after the locale prefix, (c) preserves safe query parameters, and (d) is a valid route in the framework.

**Validates: Requirements 2.8, 4.6**

**Test strategy**: Generate random path segments; construct a localized path; apply locale-switch transformation; assert the structural invariants above hold for all locale pair combinations.

---

### Property 5: URL State Serialization Round-Trip

*For any* valid filter/sort/pagination state object, serializing to URL `searchParams` and then deserializing back SHALL produce an object deeply equal to the original state object.

**Validates: Requirements 15.9, 16.5**

**Test strategy** (fast-check):
```typescript
fc.assert(
  fc.property(
    fc.record({
      filters: fc.record({
        category:  fc.option(fc.string({ maxLength: 50 })),
        status:    fc.option(fc.constantFrom('active', 'pending', 'completed')),
        language:  fc.option(fc.constantFrom(...supportedLocales)),
      }),
      sort: fc.record({
        field: fc.constantFrom('name', 'date', 'status', 'relevance'),
        order: fc.constantFrom('asc', 'desc'),
      }),
      page:     fc.nat({ max: 1000 }),
      pageSize: fc.constantFrom(10, 25, 50),
    }),
    (state) => {
      const params = serializeURLState(state);
      const parsed = parseURLState(params);
      expect(parsed).toStrictEqual(state);
    }
  ),
  { numRuns: 100 }
);
```

---

### Property 6: Sensitive Field Exclusion from Draft Persistence

*For any* form data object containing an arbitrary mix of sensitive and non-sensitive fields, applying the client-side draft persistence filter SHALL (a) exclude every field whose name matches a sensitive field pattern, and (b) preserve every non-sensitive field value unchanged.

**Validates: Requirements 10.9, 16.11**

**Test strategy** (fast-check):
```typescript
const sensitiveNames = fc.constantFrom(
  'password', 'paymentCardNumber', 'identityNumber', 'ssn', 'accountNumber', 'cvv', 'otp', 'pin'
);
const nonSensitiveNames = fc.constantFrom(
  'name', 'email', 'phone', 'address', 'city', 'state', 'postalCode', 'comments'
);

fc.assert(
  fc.property(
    fc.dictionary(fc.oneof(sensitiveNames, nonSensitiveNames), fc.anything()),
    (formData) => {
      const persisted = filterForClientPersistence(formData);
      const SENSITIVE_PATTERNS = ['password', 'payment', 'identity', 'ssn', 'account', 'cvv', 'otp', 'pin'];
      const persistedKeys = Object.keys(persisted);

      // No sensitive fields in persisted output
      persistedKeys.forEach(key => {
        const isSensitive = SENSITIVE_PATTERNS.some(p => key.toLowerCase().includes(p));
        expect(isSensitive).toBe(false);
      });

      // All non-sensitive fields preserved with original values
      Object.entries(formData).forEach(([key, value]) => {
        const isSensitive = SENSITIVE_PATTERNS.some(p => key.toLowerCase().includes(p));
        if (!isSensitive) expect(persisted[key]).toStrictEqual(value);
      });
    }
  ),
  { numRuns: 100 }
);
```

---

### Property 7: Zod Schema Validation Consistency

*For any* form field value and its corresponding Zod schema, the validation function SHALL produce a consistent result regardless of how many times it is called with the same input (idempotence), and the client-side schema SHALL produce the same verdict for a given input as the server-side schema.

**Validates: Requirements 10.1, 10.3**

**Test strategy**: Generate random values for each field type; validate twice with the same Zod schema; assert both results are identical (idempotence). Additionally, serialize a form data object, send it to the server validation endpoint (mocked), and assert the same errors are returned as Zod would produce client-side.

---

### Property 8: Locale-Aware Formatting Never Produces Empty or Undefined Output

*For any* valid numeric value (date, currency amount, or general number) and any supported locale, the centralized `Intl` formatting wrappers in `lib/utils/format.ts` SHALL return a non-empty string that does not equal `"undefined"`, `"null"`, or `"NaN"`.

**Validates: Requirements 4.11**

**Test strategy** (fast-check):
```typescript
fc.assert(
  fc.property(
    fc.float({ noNaN: true, noDefaultInfinity: true }),
    fc.constantFrom(...supportedLocales),
    (value, locale) => {
      const formatted = formatCurrency(value, 'INR', locale);
      expect(formatted).toBeTruthy();
      expect(formatted).not.toMatch(/undefined|null|NaN/);
    }
  ),
  { numRuns: 100 }
);
```

---

### Property 9: Trust Indicator Schema Enforcement

*For any* `TrustIndicatorData` object where `verification.url` or `verification.lastReviewed` is absent, null, or undefined, the `TrustIndicator` component SHALL return null (not render) rather than producing any DOM output.

**Validates: Requirements 8.7, 11.1**

**Test strategy** (fast-check):
```typescript
fc.assert(
  fc.property(
    fc.record({
      operator: fc.record({ name: fc.string() }),
      verification: fc.record({
        url:          fc.option(fc.webUrl(), { nil: undefined }),
        lastReviewed: fc.option(fc.date(),   { nil: undefined }),
      }),
    }),
    (data) => {
      const { container } = render(<TrustIndicator data={data} />);
      const hasRequiredFields = !!data.verification.url && !!data.verification.lastReviewed;
      if (!hasRequiredFields) {
        expect(container.firstChild).toBeNull();
      } else {
        expect(container.firstChild).not.toBeNull();
      }
    }
  ),
  { numRuns: 100 }
);
```

---

### Property 10: Pricing Block Schema Enforcement

*For any* `PricingData` object where `taxNote` or `termsUrl` is absent, empty, null, or undefined, the `PricingBlock` component SHALL return null (not render) rather than producing any DOM output.

**Validates: Requirements 8.8**

**Test strategy**: Same pattern as Property 9, applied to `PricingData` fields `taxNote` and `termsUrl`. 100 iterations over arbitrary PricingData objects with and without required fields.

---

### Property 11: Text Overflow Invariant Under String Expansion

*For any* component in the design system that accepts a string label prop, rendering it with a string approximately 40% longer than a baseline English string SHALL NOT cause visible text overflow, clipping, or container overflow (scrollWidth > offsetWidth on any wrapping element).

**Validates: Requirements 4.12, 17.12**

**Test strategy**: Generate English baseline strings; expand by ~40%; render Button, Card, NavItem, FormField label with each; assert no `scrollWidth > offsetWidth` on any relevant container. Use JSDOM measurements and Playwright visual checks at 375px / 768px / 1280px viewports.

---

### Property 12: Indian Script Letter-Spacing Invariant

*For any* component rendering text when the active locale is a non-Latin Indian script locale (hi, ta, te, bn, gu, kn, ml, pa, or), the computed letter-spacing on any text element in that component SHALL equal 0em (the `letter-spacing.normal` token value).

**Validates: Requirements 4.16, 1.9**

**Test strategy**: Render each text-containing component with each non-Latin locale; query computed styles for `letterSpacing`; assert value equals `0em` or `0px`. This prevents conjunct/matra distortion in Indian scripts.

---

### Test Configuration for PBT

```typescript
// vitest.config.ts — property test configuration
export default defineConfig({
  test: {
    include: ['**/*.property.test.ts'],
    // fast-check configuration
    globals: true,
  },
});

// Per property: minimum 100 iterations due to randomization
// Tag format for traceability in test output:
// Feature: indian-context-website-framework, Property {N}: {property_title}
```

---

## Testing Strategy

### Testing Philosophy

Multi-layered testing appropriate for an infrastructure and UI framework:

1. **Type Safety** (compile-time) — TypeScript strict mode catches type errors before runtime
2. **Unit Tests** (logic isolation) — Pure utility functions, custom hooks, formatters, validators
3. **Component Tests** (rendering) — All variants, props, accessibility, interactions
4. **Property-Based Tests** (universal invariants) — 12 properties verified via fast-check
5. **Integration Tests** (system interactions) — Middleware, auth flows, form submission, i18n
6. **E2E Tests** (user flows) — Critical paths in realistic browser environments via Playwright
7. **Visual Regression** (design system stability) — Storybook + Chromatic screenshot comparison
8. **Performance Tests** (budget enforcement) — Lighthouse CI + bundle analyzer
9. **Accessibility Tests** (WCAG 2.2 AA) — Automated axe-core + manual screen reader testing

### Test Coverage Requirements

| Layer | Target | Scope |
|-------|--------|-------|
| Unit (utility functions, hooks) | ≥80% line coverage | `lib/utils/`, `lib/accessibility/`, custom hooks |
| Component tests | 100% of primitives, patterns, templates rendered with all variants | `components/` |
| Accessibility (axe-core) | Zero critical/serious violations | All page templates and components |
| Integration | All critical flows covered | Middleware, auth, forms, i18n, search |
| E2E | All 8 critical user flows | Multiple locales, mobile + desktop viewports |
| Visual regression | All Storybook stories | Light + dark themes |

### Unit Testing Examples

**URL state serialization** (non-property):
```typescript
describe('serializeURLState', () => {
  it('serializes empty filters to empty params', () => {
    const result = serializeURLState({ filters: {}, sort: { field: 'date', order: 'asc' }, page: 1, pageSize: 10 });
    expect(result.get('page')).toBe('1');
    expect(result.get('sort')).toBe('date:asc');
  });
});
```

**Sensitive field detection**:
```typescript
it('identifies all sensitive field patterns', () => {
  expect(isSensitiveField('password')).toBe(true);
  expect(isSensitiveField('paymentCardNumber')).toBe(true);
  expect(isSensitiveField('name')).toBe(false);
  expect(isSensitiveField('email')).toBe(false);
});
```

### Component Testing Structure

```typescript
// Button.test.tsx — representative pattern for all primitives
describe('Button', () => {
  describe('Rendering', () => {
    it.each(['primary', 'secondary', 'tertiary', 'destructive'])
      ('renders %s variant', (variant) => { ... });
    it.each(['sm', 'md', 'lg'])
      ('renders %s size with correct height', (size) => { ... });
  });

  describe('Accessibility', () => {
    it('has no axe violations for each variant', async () => {
      // jest-axe on each variant; zero violations required
    });
    it('shows visible focus ring on focus-visible', () => { ... });
    it('announces loading state via aria-busy', () => {
      render(<Button loading loadingText="Saving...">Save</Button>);
      expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
    });
    it('has minimum 44px touch target height for md and lg sizes', () => { ... });
  });

  describe('Interactions', () => {
    it('calls onClick on click', async () => { ... });
    it('does not call onClick when disabled', async () => { ... });
    it('does not call onClick when loading', async () => { ... });
  });

  describe('Token consumption', () => {
    it('uses semantic token classes, not raw hex values', () => {
      const { container } = render(<Button variant="primary">Test</Button>);
      // Assert no style attributes with hex values
      expect(container.innerHTML).not.toMatch(/#[0-9A-Fa-f]{6}/);
    });
  });
});
```

### Integration Testing

**Locale middleware**:
```typescript
describe('Locale Middleware', () => {
  it('prefers cookie locale over Accept-Language', () => {
    const req = new NextRequest('http://localhost/about', {
      cookies: { NEXT_LOCALE: 'hi' },
      headers: { 'Accept-Language': 'ta-IN' },
    });
    const res = middleware(req);
    expect(res.url).toContain('/hi/about');
  });

  it('preserves safe query parameters during redirect', () => {
    const req = new NextRequest('http://localhost/search?q=test&page=2&sort=date:asc');
    const res = middleware(req);
    expect(res.url).toContain('?q=test&page=2&sort=date:asc');
  });

  it('resolves to supported locale only', () => {
    const req = new NextRequest('http://localhost/about', {
      headers: { 'Accept-Language': 'fr-FR' },  // unsupported
    });
    const res = middleware(req);
    expect(res.url).toContain('/en/about');  // falls back to default
  });
});
```

**Trust Indicator schema validation**:
```typescript
describe('TrustIndicator', () => {
  it('does not render without verificationUrl', () => {
    const { container } = render(<TrustIndicator data={{ operator: { name: 'Test' }, verification: { lastReviewed: new Date() } }} />);
    expect(container.firstChild).toBeNull();
  });

  it('does not render without lastReviewed', () => {
    const { container } = render(<TrustIndicator data={{ operator: { name: 'Test' }, verification: { url: 'https://example.com' } }} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders when both required fields present', () => {
    const { container } = render(<TrustIndicator data={{ operator: { name: 'Test' }, verification: { url: 'https://example.com', lastReviewed: new Date() } }} />);
    expect(container.firstChild).not.toBeNull();
  });
});
```

### End-to-End Tests (Playwright)

**Critical flows**:
1. Homepage → Task Form → Submission (with reference number)
2. Authentication: sign-in, session management, sign-out
3. Language switching: mid-task, route/state preservation
4. Search: multilingual query → results → detail navigation
5. Help: browse center, search, contact support
6. Account dashboard: view activity, change preferences, manage security
7. Form draft: partial entry → navigate away → return → resume draft
8. Error recovery: trigger error → use recovery actions → task continuation

**Viewport coverage**: 375px (mobile), 768px (tablet), 1280px (desktop)  
**Locale coverage**: en, hi, ta (minimum)  
**Browser coverage**: Chromium, Firefox, WebKit

### Accessibility Testing

**Automated (every PR touching `components/`)**:
```typescript
import { axe, toHaveNoViolations } from 'jest-axe';
expect.extend(toHaveNoViolations);

// Required for every component and every page template
it('has no accessibility violations', async () => {
  const { container } = render(<Component />);
  expect(await axe(container)).toHaveNoViolations();
});
```

**Manual testing checklist** (required before each release):

- [ ] Keyboard-only walkthrough: Header, MobileNav, Dialog, Sheet, Accordion, Tabs, multi-step forms
- [ ] VoiceOver (macOS) screen reader pass: Homepage, Form, Account templates
- [ ] NVDA (Windows) screen reader pass: same templates
- [ ] Color contrast: all token pairs re-verified after any token value change
- [ ] Zoom/reflow: 200% and 400% on Listing, Detail, and Form pages — no horizontal scroll

### Performance Testing

**Lighthouse CI** (run on every PR):

| Metric | Minimum Score | Pages Tested |
|--------|---------------|-------------|
| Performance | ≥80 | Homepage, Listing, Detail, Form |
| Accessibility | ≥95 | All templates |
| Best Practices | ≥90 | All templates |
| SEO | ≥90 | All templates |

**Bundle budget** (CI-enforced, merge blocked on violation):
- Initial JS: ≤150 KB gzipped per route
- PR comment posts bundle size delta vs. main branch baseline

**Slow-3G simulation** (400kbps down): verify loading states, error handling, draft persistence, and retry behaviors on form submission flows.

### CI Pipeline Order

```yaml
# Every PR — in this order (failure at any step blocks merge)
1. npm install
2. lint (ESLint + Stylelint token lint rule)
3. type-check (tsc --noEmit)
4. build-tokens (scripts/build-tokens.ts)
5. test:unit (Vitest — unit + component + property + integration)
6. build (next build)
7. analyze-bundle (@next/bundle-analyzer — hard budget gate)
8. lighthouse-ci (against built app — hard threshold gate)
9. test:e2e (Playwright)
10. storybook:build (for visual regression via Chromatic)
```

**Build fails if any of**: linting errors, TypeScript errors, test failures, axe-core critical/serious violations, bundle budget exceeded, Lighthouse thresholds not met.

---

## Staged Implementation Plan

### Stage Overview

| Stage | Focus | Key Deliverables |
|-------|-------|-----------------|
| 1 | Project Foundation | Scaffold, TypeScript, Tailwind, token pipeline, middleware, Husky |
| 2 | Core Primitives | shadcn/ui installation, themed primitives, accessibility utilities |
| 3 | Layout and Navigation | PageShell, Header (4 variants), DesktopNav, MobileNav, LanguageSelector, Footer, next-intl, layout primitives |
| 4 | Page Templates | All 9 templates wired to App Router routes with correct rendering strategies |
| 5 | Forms and Trust Patterns | FormField, FormStepper, ErrorSummary, TrustIndicator, PricingBlock, HelpContactModule, draft persistence |
| 6 | Data and Search Patterns | Filters, Table (responsive), ResultList, Pagination, Search API, Search component with voice |
| 7 | Authentication and Account | NextAuth integration, sign-in/recovery, account routes, session management |
| 8 | i18n Completion and QA | All 10 locales, font subsetting, ContentAvailability, full test suite, Lighthouse CI, manual testing |

### Implementation Rules

1. Build bottom-up: primitives → patterns → templates → routes. No route wired to a template depending on an unbuilt pattern.
2. No hardcoded user-facing strings from the first commit that renders text — all text through next-intl message system.
3. Run `axe-core` and token-lint locally before opening a PR. Never defer accessibility fixes to a later pass.
4. Every page template renders correctly as Server Component with zero client JavaScript for primary content before Client Component islands are added.
5. Every component ships with: TypeScript props interface, accessible markup, documented keyboard/focus behavior.
6. Git tags at each stage completion: `v0.1.0-stage1` through `v0.8.0-stage8`.
7. Main branch always deployable; stage development on feature branches with PRs before merge.

### First Files to Create

```
1. tokens/*.json                   (copy from approved token documentation)
2. scripts/build-tokens.ts         (token build script)
3. styles/tokens.css               (generated output)
4. tailwind.config.ts              (semantic token theme extension)
5. app/[locale]/layout.tsx         (root layout)
6. middleware.ts                   (locale detection)
7. lib/i18n/config.ts              (next-intl configuration)
8. components/shell/PageShell.tsx  (landmark structure + skip link)
9. components/ui/button.tsx        (first themed shadcn wrapper)
10. components/ui/input.tsx        (second themed shadcn wrapper)
```

### Component Build Order

```
1. Button, Link, Input, Select, Checkbox, RadioGroup, Textarea    (primitives)
2. LiveRegion, SkipLink, useFocusTrap, useReturnFocus              (a11y utilities)
3. Alert, Toast (Sonner), LoadingState, EmptyState, ErrorState     (status patterns)
4. Header (all 4 variants), DesktopNav, MobileNav, LanguageSelector, Footer   (shell)
5. TrustIndicator, HelpContactModule, PricingBlock                 (trust patterns)
6. ContentSection, Card (5 variants), Breadcrumbs, FAQAccordion, Tabs         (content)
7. Filters, Table (responsive), ResultList, Pagination             (data)
8. FormField, FormStepper, ErrorSummary                            (forms)
9. Dialog, Sheet                                                   (overlays — after focus-trap utility)
10. Search (with voice option), Search suggestions (Command)       (search)
```

### Page Build Order

```
1. ErrorTemplate (error.tsx, not-found.tsx)   — working failure boundary first
2. HomepageTemplate                           — validates shell + trust + cards together
3. ContentPageTemplate                        — validates Breadcrumbs + ContentSection + i18n flow
4. HelpTemplate                               — validates FAQAccordion + help-scoped Search
5. SearchTemplate                             — validates Search + grouped ResultList
6. ListingTemplate                            — validates Filters + Table/Card + Pagination
7. DetailTemplate                             — validates PricingBlock + TrustIndicator (detail)
8. FormTemplate                               — validates FormStepper + FormField + draft persistence
9. AccountTemplate                            — validates authenticated layout + AccountNav + Preferences
```

---

## Source Document Traceability

| Design Area | Primary Source Documents |
|-------------|--------------------------|
| Token system (all values, CSS variables, Tailwind config) | `design-tokens-documentation.md` — canonical hex values and config |
| Component specifications (anatomy, variants, states, behavior) | `indian-context-component-library.md` |
| App Router architecture, folder structure, build order | `kiro-implementation-blueprint.md` |
| Sitemap, navigation model, trust/support architecture | `indian-user-website-architecture.md` |
| Visual design (color palette, typography, grid, elevation) | `indian-context-visual-design-system.md` |
| UX principles (task-first, progressive disclosure, forms, help) | `indian-ux-framework.md` |
| Design philosophy (goals, trust hierarchy, anti-patterns) | `indian-context-website-design-philosophy.md` |
| Cultural context (behavioral foundations, evidence constraints) | `indian-digital-culture-framework.md` |
| Primary behavioral research | `Indian Digital Context Behavioural Foundations for Design.md` |

**Scope note**: This design covers the complete framework foundation. Individual feature implementations — specific payment flows, document verification, task-specific forms, or content management — are out of scope and should be specified separately using this framework as a foundation.
