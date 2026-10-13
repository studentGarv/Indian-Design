# Requirements Document

## Introduction

This requirements specification defines a comprehensive, production-ready website framework designed specifically for Indian digital contexts. The framework implements evidence-based design decisions derived from extensive research on Indian digital behavior, cultural patterns, UX principles, and visual design systems. It provides a complete Next.js/React/TypeScript/Tailwind CSS implementation with shadcn/ui components, optimized for mobile-first access, multilingual support across 10 Indian languages, low-bandwidth resilience, and WCAG 2.2 Level AA accessibility.

The framework addresses users across diverse digital literacy levels, language preferences, device capabilities, and network conditions. It prioritizes task completion, verifiable trust, language parity, contextual help, and operational certainty. Cultural intelligence is delivered through language parity, predictable interaction, readable hierarchy, low-bandwidth resilience, and accountable service information — not through cultural stereotypes or decorative localization.

**Source Documents:**
- `kiro-implementation-blueprint.md` — Build blueprint and component architecture
- `indian-context-component-library.md` — Component specifications and interaction contracts
- `design-tokens-documentation.md` — Complete token system with CSS variables and Tailwind config
- `indian-user-website-architecture.md` — Evidence-bounded sitemap, navigation, and trust architecture
- `indian-context-website-design-philosophy.md` — Design philosophy and behavioral foundations
- `indian-ux-framework.md` — UX framework with task-first navigation and accessibility patterns
- `indian-context-visual-design-system.md` — Visual design system specifications
- `indian-digital-culture-framework.md` — Cultural context and behavioral foundations
- `Indian Digital Context Behavioural Foundations for Design.md` — Primary behavioral research

---

## Glossary

- **Framework**: The complete website implementation system including design tokens, components, layouts, routing, and patterns
- **Design_Token**: A named decision representing a visual or behavioral attribute (color, spacing, typography, etc.)
- **Global_Token**: A raw value token (`color.primary.900`, `space.4`) — never referenced directly in components
- **Semantic_Token**: A purpose-based alias consumed by components (`color.text.primary`, `color.action.primary.bg`) — the only layer components reference
- **Component_Token**: A narrow alias scoped to a specific component when a semantic token is not precise enough (`button.primary.bg.hover`)
- **Token_System**: The three-layer hierarchy of global, semantic, and component-specific tokens
- **Component**: A reusable UI element built with React, TypeScript, and Tailwind CSS consuming semantic tokens
- **Pattern**: A composed component or interaction model solving a specific user need
- **Template**: A page-level composition of patterns and components
- **WCAG**: Web Content Accessibility Guidelines version 2.2 Level AA
- **Next.js**: The React framework with App Router used for routing and rendering
- **shadcn_ui**: The component library providing accessible primitives, wrapped in `components/ui/` with approved token classes
- **Locale**: A language and regional variant identifier (e.g., `en`, `hi`, `ta`, `te`, `bn`, `gu`, `kn`, `ml`, `pa`, `or`)
- **i18n**: Internationalization — the architecture for supporting multiple languages
- **Server_Component**: A React component that renders on the server without client-side JavaScript
- **Client_Component**: A React component marked with `"use client"` for interactivity
- **ISR**: Incremental Static Regeneration — Next.js rendering strategy for periodic content updates
- **Responsive_Design**: Layout adaptation across device sizes using mobile-first Tailwind breakpoints
- **Mobile_First**: Design and development starting with the 320px constraint, adding overrides upward
- **Trust_Indicator**: A component displaying typed, verifiable accountability information with `verificationUrl` and `lastReviewed`
- **ContentAvailability**: A component that renders an explicit disclosure when content is unavailable in the selected locale
- **Screen_Reader**: Assistive technology that reads screen content aloud (VoiceOver, NVDA)
- **Focus_Ring**: Visible 2px primary-navy ring with 2px offset indicating keyboard focus position
- **Live_Region**: ARIA region (`role="status"` or `role="alert"`) that announces dynamic content changes
- **Route**: A URL path mapped to a page component under `app/[locale]/`
- **PageShell**: The root layout wrapper providing `SkipToContentLink`, `Header`, `<main id="main-content">`, and `Footer` landmarks
- **Primitive**: A shadcn/ui-based component in `components/ui/` styled exclusively with semantic token classes
- **Draft_Persistence**: Server-side (authenticated) or `sessionStorage` (guest) storage of in-progress form data

---

## Requirements

### Requirement 1: Token-Driven Design System Foundation

**User Story:** As a developer, I want a complete, three-layer design token system, so that all visual decisions are consistent, maintainable, traceable to approved documentation, and change-propagate automatically without touching component code.

#### Acceptance Criteria

1. THE Token_System SHALL define global tokens for all visual dimensions: colors (primary navy, secondary teal, accents berry/amber/violet/sky, neutrals 0–950, semantic status colors success/warning/error/info/pending), typography (font families, sizes xs–4xl, line heights tight–loose, font weights regular–bold, letter spacing), spacing (4px-increment scale: space.0 through space.20), sizing (target minimum 44px, icon sizes sm/md/lg, control heights sm/md/lg, avatar sizes), radius (none/sm/md/lg/xl/full), borders (widths hairline/default/strong/focus, offset 2px), shadows (shadow.0 through shadow.3 with light and dark values), motion (durations instant/fast/standard/slow, easings standard/exit, reduced-motion override), breakpoints (xs 0px, sm 480px, md 768px, lg 1024px, xl 1280px), containers (xs/sm 100%, md 704px, lg 1184px, xl 1200px, reading 720px), and z-index (base 0 through tooltip 80)
2. THE Token_System SHALL define semantic tokens that alias global tokens for purpose-based use, including: `color.bg.page`, `color.bg.surface`, `color.bg.surface-subtle`, `color.bg.inverse`, `color.text.primary`, `color.text.secondary`, `color.text.on-primary`, `color.text.link`, `color.border.default`, `color.border.strong`, `color.action.primary.bg`, `color.action.primary.bg-hover`, `color.action.secondary.border`, all status pairs (bg/fg for success/warning/error/info/pending), and `color.focus.ring`
3. THE Token_System SHALL support light and dark themes via a single set of CSS variable names under `:root` (light defaults) and `[data-theme="dark"]` (dark overrides), so components never branch on mode
4. WHEN a global token value changes, THE Token_System SHALL propagate changes automatically through all consuming semantic tokens to all components without requiring component edits
5. THE Token_System SHALL store canonical token values in JSON files under `/tokens` directory: `color.json`, `typography.json`, `spacing.json`, `radius-border-shadow.json`, `motion.json`, `layout.json`
6. THE Token_System SHALL generate `styles/tokens.css` from `/tokens/*.json` source files via `scripts/build-tokens.ts`, executed as part of the build pipeline
7. THE Tailwind_Configuration SHALL extend theme with semantic token references using CSS custom properties, overriding default breakpoints (`sm: 480px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`), and adding `darkMode: ["selector", '[data-theme="dark"]']`
8. THE Token_System SHALL enforce minimum contrast ratios: 4.5:1 for normal text (verified: primary.900 on white ≈ 13.57:1, secondary.800 on white ≈ 7.60:1, neutral.600 on white ≈ 5.45:1) and 3:1 for large text and UI components (border.strong tokens independently verified)
9. WHEN components reference tokens, THE Component SHALL consume only semantic tokens via Tailwind utility classes (`bg-surface-default`, `text-content-primary`, `border-border-default`), never raw global token hex values or arbitrary `px` values in class strings
10. THE Token_System SHALL provide a lint rule (via `eslint-plugin-tailwindcss` or custom Stylelint check) that flags raw hex colors or arbitrary `px` spacing values in class strings, enforcing token-only usage
11. WHEN the build pipeline runs, THE Token_System SHALL import `tokens.css` first in `globals.css` before Tailwind base/components/utilities, ensuring CSS variables are resolved before utility classes
12. THE Token_System SHALL apply `prefers-reduced-motion: reduce` media query that overrides all motion duration tokens to 0ms–50ms, eliminating non-essential animation for users who require it
13. THE Token_System SHALL never derive color from national symbols, religious associations, festival hues (saffron, temple-associated colors), or flag-derived palettes; all palette decisions trace to the approved visual design system

### Requirement 2: Next.js App Router Architecture

**User Story:** As a developer, I want a properly structured Next.js App Router application, so that routing, rendering strategies, localization, and layout composition are correctly implemented from project initialization.

#### Acceptance Criteria

1. THE Framework SHALL use Next.js App Router with `[locale]` as the top-level route segment, making internationalization a routing-level concern rather than a per-component afterthought
2. THE Framework SHALL implement the complete route structure: `app/[locale]/layout.tsx`, `app/[locale]/page.tsx`, `app/[locale]/(marketing)/[slug]/page.tsx`, `app/[locale]/tasks/page.tsx`, `app/[locale]/tasks/[taskSlug]/page.tsx`, `app/[locale]/search/page.tsx`, `app/[locale]/help/page.tsx`, `app/[locale]/help/[articleSlug]/page.tsx`, `app/[locale]/account/layout.tsx` with sub-routes (page, activity, security, privacy, preferences, support), `app/[locale]/trust/page.tsx`, `app/[locale]/(auth)/sign-in/page.tsx`, `app/[locale]/(auth)/recover-access/page.tsx`, plus `error.tsx`, `not-found.tsx`, `global-error.tsx` boundaries
3. THE Framework SHALL implement API routes: `app/api/search/route.ts`, `app/api/support-cases/route.ts`, `app/api/locale/route.ts`, `app/api/health/route.ts`, and `app/sitemap.ts`, `app/robots.ts`
4. THE Framework SHALL use Server Components as the default rendering strategy; Client Components are isolated to small interactive islands using `"use client"` directive
5. THE Framework SHALL implement rendering strategies per route type: ISR with `cache: 'force-cache'` for public CMS content (homepage, help articles, marketing pages, trust page), dynamic with `cache: 'no-store'` for authenticated account routes and session-dependent data, and static generation for infrequently changing pages (help/trust)
6. THE Framework SHALL use route groups `(marketing)` for content pages and `(auth)` for authentication flows, enabling distinct minimal layouts without adding URL segments
7. THE Framework SHALL implement `middleware.ts` for locale detection using the priority hierarchy: locale cookie → `Accept-Language` header → configured default locale; middleware performs redirect to the correct `[locale]` prefix
8. WHEN locale changes, THE Framework SHALL perform a route replace preserving the current path and safe query parameters; language change SHALL NOT trigger a full application reset
9. THE Framework SHALL implement `app/[locale]/account/layout.tsx` rendering `AccountOverviewBanner` + `AccountNav` + content slot for the authenticated account shell
10. THE Framework SHALL implement proper error boundaries: `error.tsx` for recoverable runtime errors, `not-found.tsx` for 404 states, `global-error.tsx` for root-level unrecoverable errors
11. THE Framework SHALL resolve header variant per route context via a centralized `getHeaderVariant(pathname)` utility: `default` for public routes, `task-focused` for form flows and auth routes, `authenticated` for account routes, `minimal-safe` for error/not-found routes
12. WHEN a route requires authentication, THE Framework SHALL explain the purpose before redirecting to sign-in and SHALL return the user to the interrupted task with preserved state after authentication succeeds
13. THE Framework SHALL implement `PageShell` as the root layout wrapper providing `SkipToContentLink`, `Header` (variant resolved by route), `<main id="main-content">`, and `Footer` — with `MobileNav` rendered conditionally only for routes configured as task destinations
14. THE Framework SHALL implement `ThemeProvider` as a Client Component that toggles `data-theme` on `<html>` with cookie persistence and a small inline `<head>` script to prevent FOUC before hydration

### Requirement 3: Accessibility Foundation (WCAG 2.2 AA)

**User Story:** As a user with disabilities, I want the framework to meet WCAG 2.2 Level AA standards throughout, so that I can access all functionality using assistive technologies including keyboard, screen readers, and zoom.

#### Acceptance Criteria

1. THE Framework SHALL implement semantic HTML landmarks on every page: `<header>`, `<nav aria-label>`, `<main id="main-content">`, `<footer>`, using actual semantic elements rather than ARIA roles on generic `<div>` elements
2. THE Framework SHALL provide a skip-to-content link as the first focusable element on every page, navigating to `#main-content` and visible on keyboard focus
3. THE Framework SHALL implement proper heading hierarchy (H1 through H6) without skipping levels; every page template SHALL begin with an H1 and headings SHALL reflect logical document structure, not visual size preferences
4. WHEN an interactive element receives keyboard focus, THE Framework SHALL display a visible focus indicator with minimum 2px ring width, 2px offset, using `color.focus.ring` (primary.900 light / primary.300 dark) — focus ring SHALL never be obscured by sticky layers
5. THE Framework SHALL ensure minimum touch/click target size of 44×44 CSS pixels for all interactive elements, enforced via Tailwind utility `min-h-target min-w-target` mapped to `--size-target-min: 44px`
6. THE Framework SHALL provide text alternatives for all non-text content via `alt` attributes (descriptive for informational images, `alt=""` for decorative), `aria-label`, or accessible names on icon-only buttons
7. THE Framework SHALL ensure color is never the sole means of conveying information, status, or requiring action; every status indicator SHALL pair color with an icon and text label, enforced via a shared `StatusBadge`/`Alert` pattern
8. THE Framework SHALL implement ARIA live regions using a shared `<LiveRegion>` component with `role="status"` for non-urgent announcements (result counts, loading complete) and `role="alert"` for urgent announcements (errors, connection loss)
9. THE Framework SHALL support full keyboard navigation for all interactive functionality: Tab/Shift+Tab between focusable elements, Enter/Space to activate buttons and links, Escape to close overlays and dismiss menus, Arrow keys for navigation within composite widgets (menus, tabs, accordions)
10. THE Framework SHALL ensure content remains accessible and usable at 200% browser zoom and equivalent 400% text size without horizontal scrolling on any route except explicitly horizontal data tables
11. THE Framework SHALL provide visible `<label>` elements for all form inputs with programmatic association via `for`/`id` matching or `aria-labelledby`; placeholder text SHALL be supplementary only and SHALL never serve as the sole label
12. THE Framework SHALL implement `aria-describedby` connecting both help text and error messages to their associated form fields; a single `aria-describedby` value SHALL reference both IDs when both are present
13. THE Framework SHALL implement `aria-invalid="true"` and a visible error state on invalid form inputs; error text SHALL state what is wrong and how to correct it
14. THE Framework SHALL use `role`, `aria-expanded`, `aria-controls`, `aria-current="page"`, `aria-haspopup`, and `aria-selected` attributes appropriately on navigation and interactive composite patterns
15. THE Framework SHALL implement focus management for modals (`Dialog`), drawers (`Sheet`), and mobile menus: trap focus within the open overlay, return focus to the trigger element on close, and announce the component state change via live region
16. THE Framework SHALL provide equivalent accessible alternatives for all gesture-based interactions; no action SHALL require a hover, swipe, or pinch gesture as its only completion path
17. THE Framework SHALL implement a shared `useFocusTrap` and `useReturnFocus` hook in `lib/accessibility/` reused by `Dialog`, `Sheet`, and mobile menu — implemented once, not per-component
18. THE Framework SHALL integrate `axe-core` automated accessibility testing in component tests using `jest-axe` or `@axe-core/playwright`, running on every PR touching `components/`, with zero critical or serious violations permitted

### Requirement 4: Internationalization Architecture

**User Story:** As a multilingual user, I want complete language support across all features and routes, so that I can use the entire application in my preferred language including Hindi, Tamil, Telugu, Bengali, Gujarati, Kannada, Malayalam, Punjabi, Odia, and English.

#### Acceptance Criteria

1. THE Framework SHALL use `next-intl` library for internationalization with native App Router support, server component message loading, and route-based locale segments
2. THE Framework SHALL implement locale routing via `[locale]` segment with `middleware.ts`-based detection using the priority hierarchy: locale cookie → `Accept-Language` header → configured default locale; default locale SHALL be explicit, never inferred solely from geography
3. THE Framework SHALL support the 10 locales: `en` (English), `hi` (Hindi/Devanagari), `ta` (Tamil), `te` (Telugu), `bn` (Bengali), `gu` (Gujarati), `kn` (Kannada), `ml` (Malayalam), `pa` (Punjabi/Gurmukhi), `or` (Odia)
4. THE Framework SHALL store translation messages in namespaced JSON files at `lib/i18n/locales/{locale}.json` with namespaces: `common`, `nav`, `forms`, `errors`, `trust`, `help`; namespaced files allow translators and engineers to work on isolated scopes
5. THE Framework SHALL implement the multi-script font stack as the global `font-family.base` token: `"Noto Sans", "Noto Sans Devanagari", "Noto Sans Tamil", "Noto Sans Telugu", "Noto Sans Bengali", "Noto Sans Gujarati", "Noto Sans Kannada", "Noto Sans Malayalam", "Noto Sans Gurmukhi", "Noto Sans Oriya", system-ui, sans-serif` — applied at the root layout, requiring no per-locale font switching logic
6. WHEN user switches language, THE Framework SHALL preserve the current route path and safe query parameters (filters, pagination, sort) via route replace, not a full application reset
7. WHEN user switches language during form entry, THE Framework SHALL preserve safe (non-sensitive) form state via the draft persistence mechanism
8. WHEN content is unavailable in the selected locale, THE Framework SHALL render the `ContentAvailability` component displaying: "This information is not yet available in [language]. Showing [fallback language]." — never a silent fallback to English
9. THE Framework SHALL set the correct `lang` attribute on the `<html>` element matching the active locale, and on mixed-language content fragments using inline `lang` attributes
10. THE Framework SHALL use Tailwind logical CSS properties (`ms-`, `me-`, `ps-`, `pe-` spacing utilities) instead of directional `ml-`/`mr-` for layout primitives, ensuring future RTL language support without architectural changes
11. THE Framework SHALL format all dates, currency, and numbers using centralized `Intl.DateTimeFormat` and `Intl.NumberFormat` wrappers in `lib/utils/format.ts` keyed to the active locale; direct string construction of formatted values is prohibited
12. THE Framework SHALL test component layouts with a pseudo-locale (artificially lengthened strings, approximately 40% longer) to prevent text clipping in Buttons, Cards, Navigation labels, and Form labels before real translations arrive
13. THE Framework SHALL use `min-height` instead of fixed `height` on all components that contain text, accommodating string length variation and multi-line rendering across locales
14. THE Framework SHALL self-host locale-specific Noto Sans font subsets via `next/font` with `font-display: swap`, loading only the script subset required for the active locale (e.g., Devanagari subset only for Hindi users) to reduce font payload
15. THE Framework SHALL implement `Language_Selector` component visible before and after authentication on every route; the selector SHALL never be placed exclusively in an overflow/More menu or desktop-only location
16. THE Framework SHALL never apply positive or negative `letter-spacing` to Devanagari or other Indian script text; letter-spacing tokens (`letter-spacing.wide`, `letter-spacing.tight`) SHALL be restricted to explicitly Latin-script labels only via code enforcement

### Requirement 5: Responsive Mobile-First Design

**User Story:** As a mobile user, I want the framework to function completely on a phone, so that I can accomplish all tasks without requiring a desktop, larger screen, or horizontal scrolling.

#### Acceptance Criteria

1. THE Framework SHALL implement mobile-first responsive design starting at 320px minimum viewport width as the base constraint
2. THE Framework SHALL define and enforce five breakpoints via overridden Tailwind screens: `xs` (0–479px, default no prefix), `sm` (480–767px), `md` (768–1023px), `lg` (1024–1279px), `xl` (1280px+), with 4-column grid at xs/sm, 8-column at md, 12-column at lg/xl
3. THE Framework SHALL author all Tailwind classes unprefixed for mobile first, adding `sm:`, `md:`, `lg:`, `xl:` overrides only where a layout genuinely changes; classes SHALL NOT be written desktop-first with `max-md:` overrides
4. THE Framework SHALL implement responsive navigation via a single `<ResponsiveNav>` component: `MobileNav` (bottom bar) renders below `lg:`, `DesktopNav` (horizontal) renders at `lg:` and above — controlled via one responsive component, not duplicated markup with `hidden`/`block` sprinkled across templates
5. THE Framework SHALL ensure primary task actions remain within one-handed thumb reach on mobile devices; bottom-bar navigation and sticky primary action buttons SHALL account for safe-area insets
6. THE Framework SHALL implement responsive table pattern: `Table` pattern component accepts a `mobileRenderer` prop and renders stacked-record view below `md:`, sharing the same data model
7. THE Framework SHALL implement responsive filters pattern: `Filters` renders inline/sidebar at `lg:` and above, `Sheet`-based drawer below `lg:`, using a shared filter state/reducer as a single source of truth regardless of rendering surface
8. THE Framework SHALL enforce a sticky element budget: only `Header` (top) and optionally `MobileNav` (bottom) or a single task-decision action bar MAY be sticky simultaneously; a shared `StickyRegion` registry prevents multiple sticky layers from obscuring content or focus
9. THE Framework SHALL test layouts at three required viewport widths: 375px (mobile baseline), 768px (tablet), and 1280px (desktop)
10. THE Framework SHALL ensure zero horizontal scrolling occurs at any breakpoint on any route, except explicitly horizontal data tables that provide accessible alternatives
11. THE Framework SHALL implement `Container` components with max-widths mapped to tokens: `sm` (100%), `md` (704px), `lg` (1184px), `xl` (1200px), `reading` (720px for prose content)
12. THE Framework SHALL provide layout primitives — `Stack`, `Cluster`, `Grid`, `Container` — in `components/content/layout/` using Tailwind flex/grid utilities so page templates compose layout declaratively without re-deriving breakpoint logic per page
13. WHEN mobile bottom navigation is rendered, THE Component SHALL apply `env(safe-area-inset-bottom)` padding to account for iOS and Android home indicator insets
14. THE Framework SHALL ensure touch targets maintain minimum 44px height with adequate spacing between adjacent interactive elements; primary mobile CTA buttons SHALL use `size.control.height.lg` (52px)

### Requirement 6: Performance Optimization for Low-End Devices and Slow Networks

**User Story:** As a user with a low-end device and slow or unreliable network connection, I want the framework to load quickly and work reliably, so that I can complete tasks despite connectivity constraints without losing entered data.

#### Acceptance Criteria

1. THE Framework SHALL default to Server Components and ISR to minimize client JavaScript bundles; interactivity SHALL be isolated to small Client Component islands (forms, filters, language selector, search input)
2. THE Framework SHALL enforce a bundle size budget of ≤150KB gzipped initial JavaScript per route, checked in CI via `@next/bundle-analyzer` with hard budget enforcement; merge SHALL be blocked if budget is exceeded without explicit override approval
3. THE Framework SHALL use `next/image` for all raster images with explicit `sizes` attribute, `loading="lazy"` default for below-fold content, and responsive `srcset` generation; `next/image` usage is mandatory on all image elements
4. THE Framework SHALL self-host all font files using `next/font` with `font-display: swap` and locale-specific subsetting — only the Noto Sans subset(s) required for the active locale are loaded, avoiding shipping every script's glyphs to every user
5. THE Framework SHALL implement code splitting by importing shadcn/ui components individually from their direct paths, never via barrel imports, to enable tree-shaking
6. THE Framework SHALL serve ISR pages and static assets via CDN with long `Cache-Control` max-age; account and session routes SHALL be explicitly excluded from CDN caching via `Cache-Control: no-store`
7. THE Framework SHALL implement timeout (maximum 3 seconds before fallback message), retry logic, and explicit offline/error UI for all client-side data fetches; infinite spinner states are prohibited
8. THE Framework SHALL cache form input data locally via the draft persistence mechanism so that a dropped network connection does not erase user-entered data; on reconnect, the form resumes rather than restarts
9. THE Framework SHALL provide progressive enhancement: core forms work with server-rendered HTML using `<form action>` and `method` attributes as a functional JavaScript-disabled fallback, consistent with resilience for unreliable networks
10. THE Framework SHALL run `@next/bundle-analyzer` in CI on every PR with hard budget enforcement per route; Lighthouse CI SHALL also run on every PR against Homepage, Listing, Detail, and Form pages
11. THE Framework SHALL achieve Lighthouse mobile scores: Performance ≥80, Accessibility ≥95, Best Practices ≥90, SEO ≥90 on Homepage, Listing, Detail, and Form pages; build SHALL fail if scores fall below these thresholds
12. THE Framework SHALL implement skeleton screen loading states for content regions and spinner states for actions, with a maximum 3-second timeout before displaying a fallback message with recovery action
13. THE Framework SHALL avoid heavy client-side libraries: no full animation libraries beyond `tailwindcss-animate`, no client-side carousels, no autoplay video, and no state management libraries beyond what is specified in the state management requirement
14. THE Framework SHALL simulate slow-3G network conditions (400kbps down) in CI testing for form submission and navigation flows to verify loading states, error handling, and retry behaviors
15. THE Framework SHALL avoid decorative imagery on critical task paths; below-fold imagery SHALL use `loading="lazy"` and conditional rendering on constrained connections per imagery guidelines

### Requirement 7: Component Library Primitives

**User Story:** As a developer, I want a complete library of accessible, token-styled primitive components, so that I can compose features without rebuilding foundational UI elements and without introducing visual inconsistency.

#### Acceptance Criteria

1. THE Framework SHALL install and configure `shadcn/ui` CLI for component generation; every shadcn primitive SHALL be wrapped once in `components/ui/` with token-based Tailwind classes baked in; feature code SHALL never import raw shadcn defaults directly
2. THE Framework SHALL implement `Button` component wrapping shadcn `Button` with variants: `primary` (bg-action-primary, text-content-on-primary), `secondary` (outlined, border-action-secondary), `tertiary` (low-emphasis), `destructive` (for delete/cancel after consequence clarity), `icon` (universally understood icon with accessible label); sizes: `sm` (36px height), `md` (44px height, default), `lg` (52px height); states: default, hover, focus-visible (2px ring), pressed, disabled (with adjacent reason text), loading (retains accessible name, announces busy state); labels SHALL use outcome-stating verbs ("Review application", "Confirm payment") not vague "Submit"
3. THE Framework SHALL implement `Input` component with types: text, email, password (with show/hide toggle), tel, number (with correct `inputmode`), date, search; each instance SHALL include visible persistent label, required/optional marker, optional prefix/suffix, help text, and error message slots; `inputmode` and `autocomplete` attributes SHALL be set correctly per input type; paste SHALL not be blocked for identifier or OTP fields unless a documented security requirement exists
4. THE Framework SHALL implement `Select` component defaulting to native `<select>` for ≤15 simple options (maximum accessibility on mobile), with a searchable `Command`/`Popover` variant only for validated longer lists where typing genuinely helps; native select is the default, not an afterthought
5. THE Framework SHALL implement `Checkbox` component with states: unchecked, checked, indeterminate (programmatically settable); with visible label, optional description/link, and error text; consent checkboxes SHALL never be pre-checked; marketing consent SHALL be a separate checkbox from required acknowledgments
6. THE Framework SHALL implement `RadioGroup` component with `<fieldset>`/`<legend>` wrapper, proper keyboard navigation (Arrow keys move between options), and error state at group level; RadioGroup SHALL be used for 2–5 mutually exclusive choices, not Select
7. THE Framework SHALL implement `Textarea` component with visible character count, optional auto-resize, accessible error binding via `aria-describedby`, and label association
8. THE Framework SHALL implement `Accordion` component with heading-button pattern (heading element wrapping the trigger button, not a `<div>`), keyboard support (Enter/Space to toggle, Arrow keys to move between items), and Escape to close behavior
9. THE Framework SHALL implement `Tabs` component with maximum 5–6 tabs displayed as tabs; when a tab list exceeds 6 items, a mobile fallback using a Select component SHALL be rendered below the `md:` breakpoint
10. THE Framework SHALL implement `Dialog` (modal) component with focus trap, Escape to close, default max-width 560px, full-screen sheet variant on mobile; modal SHALL always return focus to trigger on close
11. THE Framework SHALL implement `Sheet` (drawer) component with side variants (left, right, bottom), mobile-optimized bottom sheet with `env(safe-area-inset-bottom)` padding, focus trap, and Escape to close
12. THE Framework SHALL implement `Toast` component using Sonner with variants: default, success, error, warning, info; maximum 3 stacked toasts; Toast state is ephemeral UI only and SHALL never represent the source of truth for a consequential outcome
13. THE Framework SHALL implement `Table` component with responsive stacked-record fallback below `md:` breakpoint via a `mobileRenderer` prop; the stacked view and table view share the same data model
14. THE Framework SHALL implement `Tooltip` component for supplementary information only; Tooltip SHALL never be the sole source of an accessible label for any interactive or meaningful element
15. THE Framework SHALL implement `Form` component wrapper integrating React Hook Form with automatic `aria-describedby` wiring for help and error; the `FormField` wrapper is the only approved way to render form inputs in feature code
16. THE Framework SHALL ensure all primitive components export TypeScript interfaces for props including `variant`, `size`, `disabled`, `isLoading`, `loadingText`, and all relevant ARIA attribute overrides

### Requirement 8: Pattern Components

**User Story:** As a developer, I want domain-specific pattern components composed from primitives and tokens, so that I can implement common website features consistently without re-deriving interaction logic or accessibility wiring.

#### Acceptance Criteria

1. THE Framework SHALL implement `Header` component with four variants: `default` (public service header with identity, language, help, optional desktop nav), `authenticated` (adds account summary/entry), `task-focused` (back/cancel + help only, removes distracting navigation for form flows), `compact-sticky` (retains identity, help, language, and safe navigation); header height SHALL be 56–64px mobile, 64–72px desktop; language selector and Help SHALL never be placed in an overflow-only menu
2. THE Framework SHALL implement `DesktopNav` component displaying 3–5 validated primary task links as text labels (icons supplemental), optional Tasks directory link, `aria-current="page"` on active route, keyboard-operable disclosure menus (click/tap activated, not hover-only) with Escape to close; component uses shadcn `NavigationMenu` or semantic `<nav><ul>` with focus management
3. THE Framework SHALL implement `MobileNav` component as a fixed bottom bar with 3–5 icon+text destination items (maximum 5 destinations), `aria-current` on selected route, safe-area padding, 44px minimum target per item, selected state indicated by color AND text/shape (never color alone); component uses `fixed bottom-0 inset-x-0` with `env(safe-area-inset-bottom)` padding
4. THE Framework SHALL implement `Language_Selector` component with current language displayed in its own script, searchable menu for lists of >5 languages, preference persisted server-side for authenticated users and in a cookie for visitors; the selector SHALL explicitly show unavailable translation state and provide user control to continue rather than silently falling back; country flags SHALL NOT be used as language selectors
5. THE Framework SHALL implement `Footer` component with secondary links organized in logical groups: verification/legal, help/contact, accessibility, language selector; Footer SHALL include all required secondary routes accessible without authentication
6. THE Framework SHALL implement `Search` component with multilingual text input (all 10 supported scripts plus Romanized Hindi and Hinglish/code-mixed), optional voice input (with visible microphone trigger, listening indicator, editable transcript display, retry on error — voice is never the only completion path), suggestions with keyboard navigation, zero-result recovery actions, and result type labels (Task, Help, Policy, Article)
7. THE Framework SHALL implement `Trust_Indicator` component requiring a typed schema with mandatory fields: `operator` (name), `verificationUrl` (string, required), `lastReviewed` (ISO date, required), plus optional `affiliation`, `logo`, `regulatoryInfo`; the component SHALL NOT render without `verificationUrl` and `lastReviewed`; generic security badges or unverifiable lock icons SHALL NOT be used
8. THE Framework SHALL implement `Pricing_Block` component requiring typed schema with mandatory fields: `amount` (number), `currency` (string), `taxNote` (string, required), `termsUrl` (string, required), plus optional `eligibilityCriteria`; the component SHALL NOT render without `taxNote` and `termsUrl`
9. THE Framework SHALL implement `Help_Contact_Module` component with layered support channels: self-service help articles, chat with human escalation path, phone (with availability hours), email (with expected response time); the module SHALL pass consented task context when user initiates contact; chatbot SHALL never be the sole channel — human escalation path SHALL always be visible
10. THE Framework SHALL implement `Empty_State` component with descriptive message, suggested recovery action, and optional illustration; the component SHALL be used for zero-result states, empty lists, and uninitialized content sections
11. THE Framework SHALL implement `Error_State` component with specific error explanation (non-blaming, recoverable framing), recovery action, help contact option, and preserved context disclosure; generic "something went wrong" messages without recovery action are prohibited
12. THE Framework SHALL implement `Loading_State` component with skeleton screens for content regions, spinner for actions, `<LiveRegion>` announcement of loading start and completion, and maximum 3-second timeout before displaying a fallback message
13. THE Framework SHALL implement `Breadcrumbs` component using semantic `<nav aria-label="Breadcrumb">` with `<ol>`, `aria-current="page"` on the last item, and responsive truncation that hides intermediate items on mobile (maximum 2 crumbs visible)
14. THE Framework SHALL implement `Card` component with variants: `content` (article/service summary with heading), `task` (direct goal entry with primary action), `record` (user activity/receipt), `status` (bounded explanation with status indicator), `pricing` (delegates to `Pricing_Block`); entire-card click targets SHALL use a single stretched link when the card has one action; cards with multiple actions SHALL use explicit heading/button elements
15. THE Framework SHALL implement `Content_Section` component accepting props: optional `eyebrow` (string), required `title` (string), optional `description` (string), `children` slot, optional `action` (button/link); uses semantic `<section aria-labelledby>` with heading hierarchy maintained by the consuming template
16. THE Framework SHALL implement `FAQ_Accordion` component wrapping `Accordion` with question/answer structure using the heading-button pattern; heading level SHALL be configurable via prop to maintain correct hierarchy in any template context
17. THE Framework SHALL implement `Filters` component with form state management, responsive `Sheet`-based drawer below `lg:`, clear-all action, and URL-synchronized state so filter results are shareable and back-button safe
18. THE Framework SHALL implement `Pagination` component with page number buttons, previous/next controls, current page indication via `aria-current="page"`, and screen reader accessible labels for all controls
19. THE Framework SHALL implement `Form_Stepper` component with step indicator (current/total count), visual progress bar, back/next actions with per-step validation gate, and accessible step announcement via live region on step change
20. THE Framework SHALL implement `Form_Field` component wrapper that automatically wires: `<label for>` association, `aria-describedby` referencing both help text and error message IDs, `aria-invalid` toggled on validation state, and `aria-required` — no raw `<input>` element SHALL appear in feature code outside this wrapper

### Requirement 9: Page Templates

**User Story:** As a developer, I want complete, server-rendered page templates following approved wireframes, so that I can implement consistent page types across the application by wiring real data to typed props.

#### Acceptance Criteria

1. THE Framework SHALL implement `Homepage_Template` as a Server Component rendering: plain-language service purpose (H1), primary validated task entry, prioritized goal shortcuts (maximum 5–6 cards), resume-existing-task section (when relevant, authenticated), task-relevant verifiable trust information with `Trust_Indicator`, requirements/how-it-works on demand, help access via `Help_Contact_Module`; the homepage SHALL be a task-routing and orientation layer, not an organizational index or promotional feed
2. THE Framework SHALL implement `Content_Page_Template` with: `Breadcrumbs`, structured `Content_Section` blocks, related `Card` grid, `Help_Contact_Module` feedback section; page content served from CMS/MDX with ISR
3. THE Framework SHALL implement `Listing_Template` with: `Filters` (responsive drawer/inline), result list using `Card` or `Table`, `Empty_State` for zero results, `Pagination`, URL-synchronized filter/sort/page state
4. THE Framework SHALL implement `Detail_Template` with: `Breadcrumbs`, `Content_Section` blocks, `Pricing_Block` (when applicable), `Trust_Indicator`, `Tabs`/`FAQ_Accordion` for organized information sections, related content cards, `Help_Contact_Module`
5. THE Framework SHALL implement `Search_Template` with: `Search` input component (text + optional voice), grouped result list by type (direct tasks/actions ranked first, then help articles, trust/policy, public content), `Empty_State` with alternative query suggestions and task shortcuts, progressive filter options
6. THE Framework SHALL implement `Form_Template` with: form title and plain-language purpose, data-use explanation at the point of sensitive data request, fields grouped with `<fieldset>`/`<legend>`, `Form_Field` wrappers, inline validation (validate on blur), `Error_Summary` on submit with focus moved to summary, `Form_Stepper` for multi-step flows, review/confirmation step before irreversible submission, draft save/resume/cancel controls; success state with reference number, timestamp, and receipt option
7. THE Framework SHALL implement `Help_Template` with: `Search` (help-scoped), category `Card` grid, `FAQ_Accordion` sections, `Help_Contact_Module`, authenticated support case list (when signed in); help center SHALL be accessible without authentication at `/[locale]/help`
8. THE Framework SHALL implement `Account_Template` with: account navigation sidebar, overview banner, activity/records section, security section, privacy/data controls section, preferences section (language, notifications, accessibility), support case history section; all account routes require authentication with redirect to sign-in
9. THE Framework SHALL implement `Error_Template` with: `Error_State` component (specific explanation, recovery action), preserved-context `Alert` (current route and task state), `Help_Contact_Module`, safe navigation back to home or previous route
10. THE Framework SHALL ensure all templates render as Server Components with data fetching at the page level using appropriate caching strategy per route type
11. THE Framework SHALL ensure all templates pass typed props to pattern components via TypeScript interfaces; no untyped `any` props permitted in template-to-pattern boundaries
12. THE Framework SHALL ensure all templates implement correct heading hierarchy starting with H1 and render a `<main id="main-content">` target for the skip-to-content link
13. THE Framework SHALL ensure all templates include `<title>` and `<meta description>` via Next.js `generateMetadata` export with locale-appropriate content

### Requirement 10: Form Design and Validation

**User Story:** As a user, I want forms that are clear, validate my input progressively, preserve my progress across interruptions, and help me recover from errors with specific guidance, so that I can complete tasks without frustration or data loss.

#### Acceptance Criteria

1. THE Framework SHALL use React Hook Form for form state management with Zod schemas for both client-side and server-echoed field-level validation
2. THE Framework SHALL implement progressive disclosure: show only essential fields first; advanced or conditional fields appear only when they become relevant
3. THE Framework SHALL implement inline validation on blur (not on keystroke): valid state shows a checkmark, invalid state shows a specific error message stating what is wrong and how to correct it
4. THE Framework SHALL implement error summary at the top of the form on failed submit: focus moves to the summary on submit attempt, the summary lists all invalid fields with in-page anchor links, and errors are announced via live region to screen readers
5. THE Framework SHALL provide clear input constraints via: `placeholder` showing format examples (e.g., "DD/MM/YYYY"), help text below the label explaining requirements, and `aria-describedby` connecting help and error to the input
6. THE Framework SHALL implement auto-fill and smart defaults where possible: pre-fill known values from session/account, correct `autocomplete` attribute set on all relevant inputs, detect locale/script from active language preference
7. THE Framework SHALL support multiple input methods: text keyboard, voice input with editable transcript, camera for document capture (where applicable), and selection from lists; no input method SHALL be the only completion path
8. THE Framework SHALL implement multi-step forms with: `Form_Stepper` step indicator, per-step validation gate (cannot advance with invalid fields), back navigation preserving previous step data, review/confirmation step before final irreversible submission
9. THE Framework SHALL implement draft persistence: server-side storage for authenticated users (with encryption for sensitive fields), `sessionStorage` for guest users (non-sensitive fields only); sensitive fields (payment details, government identity numbers, passwords) SHALL never be persisted client-side beyond the active session
10. WHEN network connection drops during form entry, THE Framework SHALL detect the offline state, preserve entered data in the draft mechanism locally, display an offline indicator, and resume submission on reconnection without requiring re-entry
11. THE Framework SHALL implement just-in-time data-use explanations: at the exact moment sensitive data (permissions, identity numbers, financial data) is requested, display a plain-language explanation of why it is needed and how it will be used
12. THE Framework SHALL never use placeholder text as the sole label for any input; every input SHALL have a visible persistent `<label>` element
13. THE Framework SHALL mark required fields explicitly in label text (e.g., "(required)" or via `aria-required`); optional fields SHALL be identified as "(optional)"; never assume users know which fields are required by convention
14. THE Framework SHALL implement confirmation/review step before all irreversible actions (payment authorization, final submission, account deletion); the review step SHALL display all entered data in readable format before the final commit action
15. THE Framework SHALL display a clear success state after submission: success message, unique reference number or case ID, submission timestamp, and option to download/print a receipt or record where applicable
16. THE Framework SHALL implement consent separation: marketing consent checkboxes SHALL be separate from required acknowledgment checkboxes and SHALL never be pre-checked; links to full privacy policy and terms SHALL appear at the point of consent, not only in the footer

### Requirement 11: Trust and Verification Features

**User Story:** As a user, I want to verify the legitimacy of the service and understand who is accountable, so that I can trust the service with my personal data and make informed decisions.

#### Acceptance Criteria

1. THE Framework SHALL implement `Trust_Indicator` component with typed schema enforcing required fields `verificationUrl` and `lastReviewed`; the component SHALL NOT render without these fields so no unverifiable claim can appear by accident
2. WHEN institutional affiliation exists, THE Trust_Indicator SHALL display affiliation name, logo (where permitted with text alternative), and a direct verification link opening in a new tab with accessible warning
3. THE Framework SHALL implement a public trust route at `/[locale]/trust` with structured sections: operator/affiliation verification, privacy and data-use plain-language explanation, fees/eligibility/terms (where applicable), security posture and service status (where applicable), complaint/recourse path (where the service provides one)
4. THE Framework SHALL implement a privacy dashboard for authenticated users at `/[locale]/account/privacy` with: list of data collected with plain-language purpose descriptions, granular opt-in/opt-out controls by data category, data export action, and account deletion action with confirmation step
5. THE Framework SHALL display data-use explanations at the point of collection in forms; these SHALL appear adjacent to the relevant field as just-in-time help text, not only in a distant privacy policy link
6. THE Framework SHALL implement decision-time transparency: fees, eligibility criteria, terms, limitations, and consequences SHALL be presented before the user's final commitment action in a form or task flow
7. THE Framework SHALL provide progress indicators during task execution: loading states, step completion confirmation, estimated wait time where relevant
8. THE Framework SHALL provide clear outcome confirmation: success message with reference number, timestamp, and receipt/record access where the action creates one
9. THE Framework SHALL never use generic security badges (padlock icons, "Secured by" badges, star ratings) as sole trust indicators; all trust claims SHALL be backed by verifiable information in the `Trust_Indicator` schema
10. THE Framework SHALL never pre-check consent checkboxes; every consent action requires an explicit user gesture
11. THE Framework SHALL separate marketing communications consent from required legal acknowledgments on distinct labeled checkboxes
12. THE Framework SHALL link to the full privacy policy and terms at the point of consent collection; these links SHALL not be deferred to the footer only
13. THE Framework SHALL implement verified contact channel display: phone number, email address, or chat with stated availability hours and expected response time; uncontactable or unavailable channels SHALL be removed or marked as unavailable
14. WHEN social proof is used, THE Framework SHALL ensure content is authentic (real users with consent), relevant to the current task context, and accompanied by verifiable source information; social proof SHALL never be the sole trust mechanism

### Requirement 12: Help and Support System

**User Story:** As a user, I want contextual, layered help and multiple support channels reachable from any point in my journey, so that I can resolve issues without abandonment and without repeating myself across support interactions.

#### Acceptance Criteria

1. THE Framework SHALL implement layered support following the hierarchy: inline task help (definitions, examples, explanations adjacent to fields) → self-service help articles → assisted channels (chat, phone, email) → case tracking with reference number; each layer provides a clear path to the next
2. THE Framework SHALL provide contextual inline help via `Tooltip` (info icon trigger for field definitions), input example text, and inline `Form_Field` help text; inline help SHALL use accessible `aria-describedby` association
3. THE Framework SHALL implement a public help center accessible without authentication at `/[locale]/help` with search, category cards, `FAQ_Accordion` sections, and `Help_Contact_Module`
4. THE Framework SHALL implement authenticated support case tracking at `/[locale]/account/support` with: case list, status indicators, full history per case, reference numbers, and next-step instructions
5. THE Framework SHALL offer multiple support channels in `Help_Contact_Module`: self-service (help articles, FAQs), chat (with visible human escalation option), phone (with availability hours), email (with expected response time); chatbot/AI SHALL never be the sole channel
6. THE Framework SHALL display channel availability information: hours of operation, expected response time, and current wait time where technically available
7. WHEN user initiates support contact, THE Framework SHALL pass consented task context: current route, error encountered, relevant prior actions; the user SHALL explicitly consent to sharing this context and be shown what will be shared before it is transmitted
8. THE Framework SHALL prevent users from repeating information across support channel switches by preserving case context server-side; case reference numbers SHALL be generated at the first contact point
9. WHEN a support interaction resolves, THE Framework SHALL return the user to the interrupted task or a safe recovery state via deep link preservation
10. THE Framework SHALL implement help search accepting: Devanagari, Tamil, Telugu, Bengali, Gujarati, Kannada, Malayalam, Gurmukhi, Odia, Latin scripts; Romanized Hindi; code-mixed queries; spelling variations via fuzzy matching
11. THE Framework SHALL display help content in the user's selected language; WHEN content is unavailable in that language, THE Framework SHALL render the `ContentAvailability` disclosure rather than silently displaying English
12. THE Framework SHALL implement zero-result help recovery: suggest alternative search queries, provide browse-by-category option, and display direct help contact link when no articles match
13. THE Framework SHALL implement help article feedback: "Was this helpful?" with optional free-text comment; feedback data is collected for continuous improvement
14. THE Framework SHALL provide downloadable or printable help content for articles that users may need offline reference for (task requirements, document checklists)

### Requirement 13: Search Functionality

**User Story:** As a user, I want to search using natural language in my own language and script, so that I can find tasks and information quickly without requiring perfect spelling, English proficiency, or script switching.

#### Acceptance Criteria

1. THE Framework SHALL implement search accepting text input in all 10 supported scripts: Devanagari, Tamil, Telugu, Bengali, Gujarati, Kannada, Malayalam, Gurmukhi, Odia, and Latin
2. THE Framework SHALL implement Romanized Hindi (transliterated Devanagari in Latin script) and code-mixed Hinglish queries; the search API SHALL normalize inputs before retrieval
3. THE Framework SHALL implement fuzzy matching to handle common spelling variations, phonetic approximations, and typing errors
4. THE Framework SHALL implement search API endpoint at `app/api/search/route.ts` accepting `query`, `locale` (display language), `filters` (content type, language), and `pagination` parameters; authenticated personal record search SHALL be a separate scoped endpoint
5. THE Framework SHALL implement voice search option with: microphone trigger button, visual listening state indicator, transcription display in an editable `Input` field, explicit retry on transcription failure; typed input SHALL remain the primary/equivalent path
6. THE Framework SHALL display search results in the user's selected display language; results that exist only in another language SHALL be labeled with the actual content language
7. THE Framework SHALL provide a language filter on the results page to show results in other available languages
8. THE Framework SHALL group search results by type: direct tasks/actions (ranked first when query indicates goal intent), help articles, trust/policy information, general public content; result type SHALL be stated in text on each result, not indicated by position or icon alone
9. THE Framework SHALL implement search suggestions (as-you-type after 300ms debounce) with keyboard navigation using Arrow keys and Enter to select, implemented via shadcn `Command`/`Combobox` or equivalent accessible pattern
10. THE Framework SHALL announce result count to screen readers via `<LiveRegion>` immediately after results load, e.g., "12 results for [query]"
11. THE Framework SHALL implement zero-result recovery: alternative spelling suggestions, browse Tasks shortcut, and direct help contact link
12. THE Framework SHALL implement search debouncing at 300ms minimum to reduce API calls during typing
13. THE Framework SHALL preserve search query and results state (in URL `searchParams`) when user switches display language, so results are not lost on language change
14. THE Framework SHALL separate public search scope from authenticated personal-record search scope with clear labeling; personal records SHALL never appear in public search results
15. THE Framework SHALL implement search within specific contexts (help articles, tasks, account records) with scoped search UI clearly labeled with its scope
16. THE Framework SHALL log search queries in anonymized form for analytics and search quality improvement, compliant with the service privacy policy

### Requirement 14: Authentication and Account Management

**User Story:** As a user, I want secure account access with clear purpose explanation, multiple recovery options, and fine-grained preference controls, so that I can safely access my data and manage my experience without losing task context.

#### Acceptance Criteria

1. THE Framework SHALL implement authentication using NextAuth/Auth.js or equivalent with server-verified sessions; client components SHALL read session state via a typed `useSession` hook and SHALL never trust client-stored tokens for authorization decisions
2. THE Framework SHALL gate account access only when the specific step genuinely requires identity, history, or a protected action; public content, help, language selection, and account recovery SHALL remain accessible without authentication
3. WHEN authentication is required, THE Framework SHALL explain the specific purpose of the gate before redirecting to sign-in (e.g., "Sign in to see your application history")
4. WHEN authentication completes, THE Framework SHALL return the user to the exact interrupted route and task state that was preserved before the redirect
5. THE Framework SHALL implement secure session management: server-side session verification on every authenticated request, HTTP-only cookies, CSRF protection, and explicit session expiration
6. THE Framework SHALL implement account access methods as configured per deployment (the framework provides the architecture for): password (with strength indicator and show/hide toggle), OTP via email/phone, biometric (where device supports), SSO
7. THE Framework SHALL implement account recovery flow: identity verification via email or phone, secure reset mechanism, clear confirmation of successful reset, return to intended destination
8. THE Framework SHALL implement session timeout for inactive authenticated users with a warning notification (minimum 2 minutes before expiry) and the option to extend the session
9. THE Framework SHALL implement account dashboard at `/[locale]/account` with sections: overview (activity summary), activity/records, security (login history, active sessions, 2FA where applicable), privacy/data controls, preferences, support cases
10. THE Framework SHALL implement preference controls: language selection (persisted server-side), notification preferences (granular by type: account security, transactional, informational, marketing — marketing requires separate explicit consent), accessibility preferences (where supported)
11. THE Framework SHALL never store sensitive credentials (passwords, payment details, government identity numbers) client-side beyond the active session; `sessionStorage` is permitted only for non-sensitive draft form data
12. THE Framework SHALL implement secure sign-out: clear session server-side, clear all session cookies, redirect to a safe public page; sign-out SHALL be accessible from every authenticated route
13. THE Framework SHALL implement concurrent session management: allow multiple active sessions, display active sessions list with device/location information in security settings, provide individual session revocation
14. THE Framework SHALL preserve form drafts server-side for authenticated users through session expiration, retrievable on next sign-in
15. THE Framework SHALL log authentication events (sign-in, sign-out, failed attempts, password change, recovery) for security audit; this log SHALL be accessible to the user in account security settings

### Requirement 15: Routing and Navigation Architecture

**User Story:** As a user, I want clear task-organized navigation that helps me start tasks, switch languages, find help, and recover from errors, so that I never feel lost and can always escape to safety.

#### Acceptance Criteria

1. THE Framework SHALL organize routes by user goal, not internal organizational structure; navigation labels SHALL use task-based verbs (e.g., "Check Status", "Pay Bill", "Renew") not department or product-line names
2. THE Framework SHALL implement persistent mobile navigation (bottom bar) with 3–5 validated high-frequency task destinations; destinations SHALL be determined by product usage research, not organizational preference
3. THE Framework SHALL implement desktop navigation (horizontal) with the same 3–5 task destinations plus global utilities (language selector, help, account access) in a persistent utility layer
4. THE Framework SHALL never place language selector, help, or account recovery exclusively in an overflow/More menu or in a desktop-only location; these SHALL be reachable from every route including mobile
5. THE Framework SHALL implement a tasks directory at `/[locale]/tasks` as a stable "find my goal" route when the service has more validated destinations than the persistent navigation slots can accommodate
6. THE Framework SHALL implement `Breadcrumbs` on all detail and nested pages showing the path: Home > Category > Current Page; breadcrumbs SHALL use `aria-current="page"` on the last item
7. THE Framework SHALL implement a back button within task flows that returns to the previous logical step in the flow, not to the browser history stack (which may point outside the task)
8. THE Framework SHALL implement cancel action on forms with a confirmation dialog if unsaved data is present: "Are you sure? Your progress will be lost." with explicit confirm and keep-editing actions
9. THE Framework SHALL preserve URL state for filters, sort, and pagination on listing pages via `searchParams` so results are shareable, back-button safe, and language-switch safe
10. THE Framework SHALL implement current page indication in navigation via `aria-current="page"` and a distinct visual treatment using the active/selected token (color AND shape/underline, not color alone)
11. THE Framework SHALL implement skip-to-content link as the first focusable element on every page, targeting `<main id="main-content">`
12. THE Framework SHALL implement sticky header on scroll that preserves service identity, language selector, help link, and safe navigation at all scroll positions
13. THE Framework SHALL implement mobile menu (when used) with: clear visible open/close toggle, focus trap while open, Escape to close, focus returned to trigger on close
14. THE Framework SHALL implement task-focused header variant for form flows: minimal header with back/cancel navigation and help link, removing persistent navigation that would distract from the form task
15. THE Framework SHALL ensure no navigation pattern requires hover-only interaction; all disclosure menus and dropdowns SHALL activate on click/tap, with keyboard Enter/Space as equivalent
16. THE Framework SHALL implement focus management on route change: move focus to the main heading or the skip-to-content link after each client-side navigation
17. THE Framework SHALL implement loading states during navigation: skeleton screens or a progress indicator visible within 200ms of navigation initiation

### Requirement 16: State Management and Data Fetching

**User Story:** As a developer, I want clear, consistent patterns for managing state and fetching data, so that the application is predictable, testable, and maintainable without unnecessary client-side complexity.

#### Acceptance Criteria

1. THE Framework SHALL fetch data in Server Components using native `fetch` with Next.js caching directives as the default; React Query is used only in Client Component islands requiring optimistic updates or real-time polling
2. THE Framework SHALL use `cache: 'force-cache'` for static CMS content (help articles, homepage content, marketing pages)
3. THE Framework SHALL use `cache: 'no-store'` for authenticated user data, account information, and session-dependent content
4. WHEN client-side data fetching is required, THE Framework SHALL use React Query with explicit `staleTime`, `retry`, and `timeout` configuration; React Query SHALL not be used as a general state management solution
5. THE Framework SHALL store filters, sort, and pagination state in URL `searchParams`, not in component state; these values SHALL never be in-memory-only
6. THE Framework SHALL preserve URL search parameter state across language changes where the parameters are safe to retain
7. THE Framework SHALL use React Hook Form for all form state management with Zod validation schemas; no form SHALL manage its own validation logic outside Zod
8. THE Framework SHALL implement multi-step form state using XState or a custom reducer tracking: current step index, per-step validation status, draft data, save/resume status
9. THE Framework SHALL persist form drafts server-side for authenticated users with field-level encryption for sensitive values; sensitive fields (payment, identity numbers, passwords) are excluded from persistence entirely
10. THE Framework SHALL persist non-sensitive form draft fields in `sessionStorage` for guest users; `sessionStorage` is cleared on tab close and SHALL NOT be used for sensitive data
11. THE Framework SHALL never use client-side state as the source of truth for consequential outcomes; final state (submission receipts, payment confirmations, case IDs) SHALL always be fetched from the server
12. THE Framework SHALL manage locale state via the `[locale]` route segment plus a cookie for persistence; locale state SHALL not be stored in React context or component state
13. WHEN user changes language, THE Framework SHALL execute a `router.replace()` to the equivalent localized path preserving safe query params, not a full page reload or app reset
14. THE Framework SHALL manage authentication state via NextAuth session with server-side verification; client components access session via `useSession` typed hook
15. THE Framework SHALL manage toast and alert state using Sonner's internal store for ephemeral UI only; toast notifications SHALL never represent durable application state
16. THE Framework SHALL implement optimistic updates via React Query for non-critical user actions (likes, preferences) with automatic rollback and error toast on failure
17. THE Framework SHALL implement error boundaries as React error boundary components catching render-time errors and displaying the `Error_State` component

### Requirement 17: Testing Infrastructure

**User Story:** As a developer, I want comprehensive, automated testing infrastructure covering unit, component, accessibility, responsive, performance, and end-to-end scenarios, so that I can ensure quality and prevent regressions across the entire framework.

#### Acceptance Criteria

1. THE Framework SHALL implement unit tests for all utility functions in `lib/utils/` and all custom hooks using Jest or Vitest with TypeScript support
2. THE Framework SHALL implement component tests for all primitives in `components/ui/` testing: rendering per variant, prop-driven behavior, disabled states, loading states
3. THE Framework SHALL implement component tests for `Form_Field` wrapper specifically testing: label association, `aria-describedby` wiring to help and error, `aria-invalid` toggling, required state
4. THE Framework SHALL implement snapshot tests for token-consuming components in both light and dark themes, re-running on any token value change
5. THE Framework SHALL integrate `axe-core` automated accessibility testing in component tests using `jest-axe` or `@axe-core/playwright` for every component and page template; zero critical or serious violations permitted
6. THE Framework SHALL implement accessibility tests for every page template verifying zero critical/serious axe violations, correct heading hierarchy, presence of skip link, and landmark structure
7. THE Framework SHALL implement keyboard navigation tests for: `Header` (mobile menu open/close/focus), `MobileNav` (keyboard activation), `Dialog` (focus trap, Escape), `Sheet` (focus trap, Escape), `Accordion` (Arrow keys, Enter), `Tabs` (Arrow keys), multi-step forms (Tab between fields, Enter submit, Escape cancel)
8. THE Framework SHALL document a manual screen reader testing procedure for VoiceOver and NVDA covering: `Homepage_Template`, `Form_Template`, `Account_Template`; this procedure SHALL be executed before each release
9. THE Framework SHALL implement color contrast verification tests that re-run automatically when any token value changes in `/tokens/*.json`
10. THE Framework SHALL implement zoom and reflow tests at 200% and 400% browser zoom equivalents on Listing, Detail, and Form page templates
11. THE Framework SHALL implement responsive tests at three required viewports: 375px (mobile), 768px (tablet), 1280px (desktop) for each page template
12. THE Framework SHALL implement pseudo-locale tests using artificially lengthened strings (approximately 40% expansion) on: `Button`, `Card`, `NavItem`, and `Form_Field` labels, verifying no text clipping or overflow
13. THE Framework SHALL test language switching: verify route preservation, query parameter preservation, and safe form draft state preservation across locale changes
14. THE Framework SHALL verify date, currency, and number formatting per locale using the centralized `Intl` wrapper utilities
15. THE Framework SHALL implement visual regression tests for the component library using Storybook combined with Chromatic or Percy; PR snapshots are compared against approved baseline
16. THE Framework SHALL implement Lighthouse CI in the build pipeline enforcing: Performance ≥80, Accessibility ≥95, Best Practices ≥90, SEO ≥90 on Homepage, Listing, Detail, and Form pages; build fails if scores fall below these thresholds
17. THE Framework SHALL validate `Trust_Indicator` content schema in tests: verify the component does not render when `verificationUrl` or `lastReviewed` is absent
18. THE Framework SHALL validate `Pricing_Block` content schema in tests: verify the component does not render when `taxNote` or `termsUrl` is absent
19. THE Framework SHALL review all user-facing error messages in tests against the "specific, non-blaming, recoverable" content standard — each error message must identify the problem, avoid attributing blame to the user, and provide a recovery action
20. THE Framework SHALL implement E2E tests via Playwright for critical user flows: sign-up/onboarding, authentication and recovery, multi-step form submission, language switching mid-task, help search and contact, account preference changes
21. THE Framework SHALL implement cross-browser testing: Chrome, Firefox, Safari, and Edge (latest 2 versions each)
22. THE Framework SHALL implement device testing on iOS Safari and Android Chrome using either physical devices or BrowserStack for final release validation
23. THE Framework SHALL implement slow-3G network simulation tests (400kbps) for form submission flows, verifying offline detection, draft preservation, and reconnection resume behavior

### Requirement 18: Build and Deployment Infrastructure

**User Story:** As a developer, I want automated build, test, and deployment pipelines with enforced quality gates, so that releases are consistent, regressions are caught before merge, and production deployments are safe.

#### Acceptance Criteria

1. THE Framework SHALL use TypeScript with `"strict": true` enabled in `tsconfig.json` for all source files, including `paths` aliases (`@/components`, `@/lib`, `@/styles`, `@/tokens`) and `target: "ES2022"`
2. THE Framework SHALL use ESLint with `next/recommended`, `react/recommended`, `eslint-plugin-jsx-a11y` (all rules), and `@typescript-eslint/recommended` configurations committed in `.eslintrc.json`
3. THE Framework SHALL use Prettier for code formatting with configuration committed in `.prettierrc` specifying: `tabWidth: 2`, `singleQuote: true`, `trailingComma: "es5"`, `printWidth: 100`
4. THE Framework SHALL implement pre-commit hooks via Husky running on staged files: lint with `eslint --fix`, format with `prettier --write`, and type check with `tsc --noEmit`
5. THE Framework SHALL implement Git commit message linting using `commitlint` with `@commitlint/config-conventional` enforcing the Conventional Commits specification
6. THE Framework SHALL generate design token CSS from JSON sources via `scripts/build-tokens.ts` as a mandatory step in the build pipeline executed before any component code is compiled
7. THE Framework SHALL execute the full build pipeline on every pull request in this order: `npm install`, lint, type-check, test (all tests), build, analyze bundle size, Lighthouse CI; failure at any step blocks merge
8. THE Framework SHALL fail the build if any of: linting errors, TypeScript type errors, test failures, axe-core accessibility violations, bundle budget exceeded, Lighthouse thresholds not met
9. THE Framework SHALL analyze bundle size using `@next/bundle-analyzer` on every PR; results SHALL be posted as a PR comment comparing to the main branch baseline
10. THE Framework SHALL generate a Storybook static build for component library documentation as part of the CI pipeline, deployed to a preview URL on each PR
11. THE Framework SHALL deploy preview builds for every pull request at unique URLs for visual and functional testing
12. THE Framework SHALL implement semantic versioning for releases following `MAJOR.MINOR.PATCH` with automated changelog generation from conventional commit messages
13. THE Framework SHALL deploy to a staging environment automatically on merge to the main branch; production deployment SHALL require explicit manual approval after staging validation
14. THE Framework SHALL implement environment-specific configuration: `development` (`.env.development.local`), `staging` (`.env.staging`), `production` (`.env.production`)
15. THE Framework SHALL implement a health check endpoint at `app/api/health/route.ts` returning JSON with service status, version, and timestamp
16. THE Framework SHALL implement monitoring and error tracking using Sentry, Datadog, or equivalent, configured per environment
17. THE Framework SHALL implement privacy-compliant analytics tracking: page views, user flow completion rates, error rates, performance metrics — no personally identifiable information in analytics events without explicit consent

### Requirement 19: Documentation and Developer Experience

**User Story:** As a developer joining the project or extending the framework, I want comprehensive, maintained documentation, so that I can understand design decisions, contribute correctly, and extend the framework without introducing regressions.

#### Acceptance Criteria

1. THE Framework SHALL include a `README.md` at the project root with: project overview, setup instructions, development commands, architecture summary, and contribution guidelines
2. THE Framework SHALL document the token system in `/tokens/README.md` covering: three-layer structure (global/semantic/component), usage rules (components consume semantic tokens only), how to add or change tokens, and the JSON-to-CSS regeneration process
3. THE Framework SHALL document all components in Storybook with: all variant stories with controls, prop documentation (TypeScript `ArgsTable`), accessibility notes, and usage examples showing do/don't patterns
4. THE Framework SHALL document every component with its TypeScript props interface, required and optional props with default values, all accessibility requirements, and documented keyboard interaction behaviors (Tab, Enter, Escape, Arrow keys)
5. THE Framework SHALL document form validation patterns with complete Zod schema examples for common cases: text input, email, phone (Indian formats), date, file upload, multi-step form state
6. THE Framework SHALL document internationalization patterns: message namespace organization, translation workflow for adding a new locale, `next-intl` usage with Server Components, `ContentAvailability` usage
7. THE Framework SHALL document responsive patterns: breakpoint usage philosophy, mobile-first authoring rules, layout component (`Stack`/`Cluster`/`Grid`/`Container`) API
8. THE Framework SHALL document accessibility testing procedures: `axe-core` integration examples, manual keyboard testing checklist per component type, VoiceOver and NVDA screen reader testing checklist
9. THE Framework SHALL document performance optimization patterns: when to use Server Components vs Client Components, bundle splitting rules, image optimization checklist, font subsetting configuration
10. THE Framework SHALL document deployment and environment configuration: required environment variables, staging and production deployment process, pre-production checklist
11. THE Framework SHALL include Architecture Decision Records (ADRs) for major technical choices: why Next.js App Router, why `next-intl`, why `shadcn/ui`, why React Hook Form + Zod, why the three-layer token system
12. THE Framework SHALL include a contribution guide: code style rules, commit message format, PR process, testing requirements before merge, how to add a new component
13. THE Framework SHALL include a troubleshooting guide: common setup errors, known issues, debugging tips for i18n, token build, and accessibility test failures
14. THE Framework SHALL maintain a `CHANGELOG.md` following the Keep a Changelog format, generated from conventional commit messages on each release

### Requirement 20: Configuration and Environment Management

**User Story:** As a developer, I want clear configuration management with validated environment variables and committed tooling configuration, so that I can run the application safely across development, staging, and production environments.

#### Acceptance Criteria

1. THE Framework SHALL use environment variables for all configuration that varies by environment: API endpoints, feature flags, third-party service keys, secrets, analytics IDs
2. THE Framework SHALL provide `.env.example` with every required and optional environment variable documented with: name, description, example value, and whether it is required or optional
3. THE Framework SHALL validate environment variables at startup using Zod schema or `@t3-oss/env-nextjs`; the application SHALL fail to start if required variables are missing or malformed
4. THE Framework SHALL never commit secrets, API keys, or private tokens to version control; `.gitignore` SHALL include all `.env.*` files except `.env.example`
5. THE Framework SHALL use separate configuration files per environment: `.env.development.local` (gitignored), `.env.staging` (gitignored), `.env.production` (gitignored); `.env.example` is the only committed environment file
6. THE Framework SHALL implement feature flags for experimental features using environment variables or an integrated feature flag service; feature flags allow shipping incomplete features safely behind a disabled flag
7. THE Framework SHALL configure Next.js in `next.config.ts` with: image domains, `@next/bundle-analyzer` integration, security headers (Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy), and CORS configuration for API routes
8. THE Framework SHALL configure Tailwind in `tailwind.config.ts` per the approved token documentation verbatim: overridden breakpoints, semantic color aliases, token-based font sizes, spacing, radius, shadow, motion, z-index, and `darkMode: ["selector", '[data-theme="dark"]']`
9. THE Framework SHALL configure TypeScript in `tsconfig.json` with: `"strict": true`, path aliases for `@/components`, `@/lib`, `@/styles`, `@/tokens`, `target: "ES2022"`, and `moduleResolution: "bundler"`
10. THE Framework SHALL configure ESLint in `.eslintrc.json` with Next.js recommended, React recommended, `eslint-plugin-jsx-a11y` (all rules), and `@typescript-eslint/recommended`
11. THE Framework SHALL configure test framework (Jest or Vitest) with: TypeScript support via `ts-jest` or Vite TypeScript plugin, React Testing Library, coverage thresholds (statements ≥80%, branches ≥75%, functions ≥80%)
12. THE Framework SHALL lock all dependencies using `package-lock.json` (npm), `yarn.lock` (Yarn), or `pnpm-lock.yaml` (pnpm); the lock file SHALL be committed and updated only intentionally
13. THE Framework SHALL specify the required Node.js version in `package.json` `engines` field (minimum Node.js 18) and optionally in `.nvmrc` or `.node-version`
14. THE Framework SHALL use exact or tightly pinned dependency versions rather than open semver ranges (`^`, `~`) for all direct dependencies to ensure reproducible builds
15. THE Framework SHALL define complete `package.json` scripts: `dev`, `build`, `start`, `test`, `test:watch`, `test:coverage`, `lint`, `lint:fix`, `format`, `type-check`, `storybook`, `build-storybook`, `build-tokens`, `analyze`

### Requirement 21: Staged Implementation Plan

**User Story:** As a developer, I want a clear staged implementation plan with working checkpoints, so that I can build the framework incrementally with verified, releasable increments and maintain a working main branch throughout.

#### Acceptance Criteria

1. THE Framework SHALL implement Stage 1 (Project Foundation) including: Next.js App Router project scaffold, TypeScript `strict` configuration, Tailwind configuration with token references, token system JSON files in `/tokens`, `scripts/build-tokens.ts`, generated `styles/tokens.css`, initial folder structure per the blueprint, `middleware.ts` for locale detection, and git repository initialization with Husky hooks
2. THE Framework SHALL implement Stage 2 (Core Primitives) including: `shadcn/ui` installation and CLI setup, themed `Button`, `Input`, `Select`, `Checkbox`, `RadioGroup`, `Textarea`, `Link` components in `components/ui/`; shared accessibility utilities (`useFocusTrap`, `useReturnFocus`, `LiveRegion`, skip-to-content link); status components (`Alert`, `Toast`/Sonner, `LoadingState`, `EmptyState`, `ErrorState`)
3. THE Framework SHALL implement Stage 3 (Layout and Navigation) including: `PageShell` with landmark structure, `Header` all four variants, `DesktopNav`, `MobileNav` with safe-area padding, `Language_Selector`, `Footer`; `next-intl` configuration, message loading, locale middleware; layout primitives (`Stack`, `Cluster`, `Grid`, `Container`)
4. THE Framework SHALL implement Stage 4 (Page Templates) including: all nine page templates (`Homepage`, `Content_Page`, `Listing`, `Detail`, `Search`, `Form`, `Help`, `Account`, `Error`) wired to the correct App Router routes under `app/[locale]/`; each template with correct rendering strategy and typed props
5. THE Framework SHALL implement Stage 5 (Forms and Trust Patterns) including: `FormField` wrapper with full accessibility wiring, `FormStepper`, `ErrorSummary`, React Hook Form + Zod integration; `TrustIndicator` with schema enforcement, `PricingBlock` with schema enforcement, `HelpContactModule`, draft persistence (server-side + sessionStorage); `Breadcrumbs`, `Card` variants, `Content_Section`, `FAQ_Accordion`
6. THE Framework SHALL implement Stage 6 (Data and Search Patterns) including: `Filters` with URL-synchronized state, `Table` with responsive stacked-record, `ResultList`, `Pagination`; search API endpoint, `Search` component with voice option, search suggestions, result grouping, zero-result recovery; `Trust` route with public verification content
7. THE Framework SHALL implement Stage 7 (Authentication and Account) including: NextAuth/Auth.js integration, sign-in and recovery-access routes, authenticated account routes (overview, activity, security, privacy, preferences, support cases), session management, draft persistence for authenticated users
8. THE Framework SHALL implement Stage 8 (i18n Completion and QA) including: complete message namespaces for all 10 locales, locale-specific font subset loading, `ContentAvailability` component, pseudo-locale testing; full test suite setup (unit, component, accessibility, responsive, performance); Lighthouse CI, bundle analyzer, manual testing procedures, accessibility checklist
9. WHEN each stage completes, THE Framework SHALL have working, tested, releasable functionality for that stage before proceeding to the next
10. THE Framework SHALL implement components in dependency order: primitives before patterns, patterns before templates, templates before routes; no route SHALL be wired to a template depending on an unbuilt pattern
11. THE Framework SHALL run automated tests after each stage commit to verify no regressions in previously completed stages
12. THE Framework SHALL create git tags for each stage completion: `v0.1.0-stage1` through `v0.8.0-stage8`
13. THE Framework SHALL demonstrate each stage's components and patterns in Storybook with working interactive examples before the stage is tagged
14. THE Framework SHALL maintain a working, deployable main branch at all times; stage development occurs on feature branches with PRs reviewed before merge to main

---

## Implementation Notes

### Traceability to Source Documents

- **Token System**: Fully specified in `design-tokens-documentation.md` — exact hex values, CSS variable names, and Tailwind config are canonical
- **Architecture**: Defined in `kiro-implementation-blueprint.md` (folder structure, component layers, build order) and `indian-user-website-architecture.md` (sitemap, navigation model, trust/support architecture)
- **Component Library**: Specified in `indian-context-component-library.md` — component anatomy, variants, states, behavior by breakpoint, accessibility and trust requirements
- **Visual Design**: Detailed in `indian-context-visual-design-system.md`
- **UX Principles**: Documented in `indian-ux-framework.md` — task-first navigation, progressive disclosure, form design, help and support patterns
- **Design Philosophy**: Articulated in `indian-context-website-design-philosophy.md`
- **Cultural Context**: Researched in `indian-digital-culture-framework.md` and `Indian Digital Context Behavioural Foundations for Design.md`

### Scope Constraints

This specification covers the complete framework foundation: token system, component library (primitives and patterns), page templates, routing architecture, form design, trust features, help system, authentication, and testing infrastructure. Individual feature implementations — specific payment flows, document verification, task-specific forms, or content management — are out of scope and should be specified separately using this framework as a foundation.

### Acceptance Testing Strategy

Each requirement is verified through:
1. **Automated tests**: Unit, component, accessibility (axe-core), and integration tests run on every PR
2. **Manual verification**: Visual inspection, keyboard-only navigation walkthrough, screen reader testing (VoiceOver + NVDA)
3. **Performance testing**: Lighthouse CI, bundle analyzer, slow-3G network simulation
4. **Compliance validation**: WCAG 2.2 AA audit, token contrast verification, security header review
5. **User acceptance**: Testing with representative users across diverse devices, language preferences, and accessibility needs

### Technology Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Next.js (App Router) | 14+ |
| Language | TypeScript | 5+ |
| UI Library | React | 18+ |
| Styling | Tailwind CSS | 3+ |
| Component Primitives | shadcn/ui | Latest |
| i18n | next-intl | Latest |
| Forms | React Hook Form + Zod | Latest |
| Auth | NextAuth/Auth.js | Latest |
| Testing (unit/component) | Jest or Vitest + React Testing Library | Latest |
| Testing (E2E) | Playwright | Latest |
| Testing (a11y) | axe-core (jest-axe / @axe-core/playwright) | Latest |
| Component Docs | Storybook | Latest |
| Runtime | Node.js | 18+ |

### Compliance Standards

- **Accessibility**: WCAG 2.2 Level AA (automated via axe-core, manual via VoiceOver + NVDA)
- **Internationalization**: Unicode 15+ support, Intl API for formatting, 10-script font coverage
- **Performance**: Core Web Vitals (LCP, CLS, FID/INP), Lighthouse thresholds
- **Security**: OWASP Top 10 mitigations, CSP headers, HTTP-only cookies, CSRF protection, input validation
- **Privacy**: Explicit consent collection, data minimization, user-controlled data deletion, privacy-compliant analytics
