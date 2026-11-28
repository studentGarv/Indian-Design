# Implementation Plan

## Overview

This implementation plan covers the full build of an Indian-context digital service website — a Next.js 14+ App Router application with a three-layer design token system, multi-script i18n support for 10 Indian languages, accessible UI components, a multi-step form system with draft persistence, and a comprehensive testing and CI pipeline. The plan is organized into 10 sequential stages, from project scaffold through design tokens, core infrastructure, components, page templates, API routes, and final testing/CI hardening.

---

## Tasks

## Stage 1: Project Scaffold and Build Tooling

- [x] 1. Initialize Next.js project with TypeScript strict mode
  - **Deliverable:** A working Next.js 14+ App Router project scaffold with TypeScript strict mode, path aliases, and complete npm scripts
  - **Verification:**
    - `npm run dev` starts development server without errors
    - `npm run build` completes successfully
    - `tsc --noEmit` exits with zero type errors
    - All 15 required scripts present in package.json: `dev`, `build`, `start`, `test`, `test:watch`, `test:coverage`, `lint`, `lint:fix`, `format`, `type-check`, `storybook`, `build-storybook`, `build-tokens`, `analyze`
  - **Acceptance Criteria:**
    - Next.js 14+ App Router project created with `create-next-app` or equivalent
    - `tsconfig.json` includes `"strict": true`, `"target": "ES2022"`, `"moduleResolution": "bundler"`, and path aliases `@/components`, `@/lib`, `@/styles`, `@/tokens`
    - `package.json` specifies `"engines": { "node": ">=18" }` and exact/tightly-pinned dependency versions (no open `^` ranges on direct dependencies)
    - `.gitignore` includes all `.env.*` files except `.env.example`
    - `.env.example` committed with every required environment variable documented (empty at this stage; populated in later stages)
    - Project runs `npm run dev` without errors on a clean install from fresh `node_modules`
  - **Requirements:** 18.1, 18.13, 20.1, 20.2, 20.4, 20.5, 20.13, 20.14, 20.15
  - **Priority:** required

  - [x] 1.1 Scaffold Next.js 14+ App Router project
    - **Action:** Run `npx create-next-app@latest` with options: TypeScript=yes, App Router=yes, Tailwind CSS=yes, ESLint=yes
    - **Verification:** `app/` directory exists; `app/layout.tsx` and `app/page.tsx` present; `npm run dev` starts without errors
    - **Requirements:** 18.1, 2.1

  - [x] 1.2 Configure tsconfig.json with strict mode and path aliases
    - **Action:** Edit `tsconfig.json` to set strict mode, ES2022 target, bundler resolution, and add four path alias mappings
    - **Verification:** Run `tsc --noEmit` with zero errors; import statement `import Button from '@/components/ui/button'` resolves correctly (even though file doesn't exist yet)
    - **Requirements:** 18.1, 20.9

  - [x] 1.3 Configure package.json scripts and engines field
    - **Action:** Add `"engines": { "node": ">=18" }` field; add all 15 script entries with placeholder commands where tools aren't installed yet
    - **Verification:** `npm run dev`, `npm run build` work; other scripts may exit with "command not found" until their tools are installed in subsequent tasks
    - **Requirements:** 20.13, 20.14, 20.15

- [x] 2. Configure Tailwind CSS with custom breakpoints and dark mode selector
  - **Deliverable:** A properly configured Tailwind CSS setup with custom breakpoints, dark mode support, and all source paths included
  - **Verification:**
    - `npx tailwindcss --help` runs without errors
    - `globals.css` imported in root layout compiles without errors
    - Applying `sm:`, `md:`, `lg:`, `xl:` breakpoint utilities in a test component works at the documented pixel widths
  - **Acceptance Criteria:**
    - `tailwind.config.ts` overrides default breakpoints: `xs: '0px'` (implied default), `sm: '480px'`, `md: '768px'`, `lg: '1024px'`, `xl: '1280px'`
    - `darkMode` set to `["selector", '[data-theme="dark"]']` for manual theme toggling
    - `content` array includes glob patterns: `'./app/**/*.{ts,tsx}'`, `'./components/**/*.{ts,tsx}'`, `'./lib/**/*.{ts,tsx}'`
    - `theme.extend` includes placeholder color object with comment: `// Semantic color tokens will be added in Stage 2 (Task 13)`
    - `styles/globals.css` includes three Tailwind directives: `@tailwind base;`, `@tailwind components;`, `@tailwind utilities;`
    - `styles/globals.css` includes a comment placeholder: `/* @import './tokens.css'; - Will be uncommented in Task 12 */`
  - **Requirements:** 1.7, 5.2, 18.8, 20.8
  - **Priority:** required

  - [x] 2.1 Override Tailwind breakpoints and set dark mode strategy
    - **Action:** Edit `tailwind.config.ts` to override `theme.screens` with five custom breakpoint values from token documentation; set `darkMode` array
    - **Verification:** Build succeeds; `sm:text-lg` class works in a test component at 480px viewport
    - **Requirements:** 1.7, 20.8

  - [x] 2.2 Create initial globals.css with Tailwind directives
    - **Action:** Create `styles/globals.css`; add three `@tailwind` directives in order (base, components, utilities); add placeholder comment for tokens.css import
    - **Verification:** Import `globals.css` in `app/layout.tsx`; dev server starts; no CSS compilation errors
    - **Requirements:** 1.11

- [x] 3. Set up shadcn/ui CLI and base configuration
  - `shadcn/ui` CLI initialized (`npx shadcn-ui@latest init`) with the project
  - `components.json` committed with correct `tailwind.config`, `aliases`, and `style` settings
  - `components/ui/` directory created and in `.gitignore`-safe state
  - Verified: no raw shadcn defaults are imported directly in feature code (only wrapped versions from `components/ui/`)
  - **Requirements:** 7.1, 21.2
  - **Priority:** required

- [x] 4. Configure ESLint and Prettier
  - `.eslintrc.json` includes `next/recommended`, `react/recommended`, `eslint-plugin-jsx-a11y` (all rules), `@typescript-eslint/recommended`
  - `.prettierrc` specifies `tabWidth: 2`, `singleQuote: true`, `trailingComma: "es5"`, `printWidth: 100`
  - `npm run lint` exits with zero errors on the clean scaffold
  - `npm run format` formats all files without conflict with ESLint rules
  - **Requirements:** 18.2, 18.3, 20.10
  - **Priority:** required

- [x] 5. Configure Husky pre-commit hooks and commitlint
  - Husky installed and `.husky/pre-commit` runs on staged files: `eslint --fix`, `prettier --write`, `tsc --noEmit`
  - `commitlint` configured with `@commitlint/config-conventional`; commit message linting fires on `commit-msg` hook
  - Pre-commit hook confirmed working on a test commit
  - **Requirements:** 18.4, 18.5
  - **Priority:** required

- [x] 6. Set up Vitest and React Testing Library
  - Vitest configured with TypeScript support, React Testing Library, and `jsdom` environment
  - `vitest.config.ts` includes coverage thresholds: statements ≥80%, branches ≥75%, functions ≥80%
  - A trivial passing test (`1 + 1 === 2`) confirms the test runner works end to end
  - `jest-axe` (or `@axe-core/react`) installed and importable in test files
  - **Requirements:** 17.1, 20.11
  - **Priority:** required

- [x] 7. Set up Playwright for E2E testing
  - Playwright installed and configured with Chromium, Firefox, WebKit browsers
  - `playwright.config.ts` sets baseURL, viewport sizes (375px, 768px, 1280px), and projects for each browser
  - A trivial smoke test navigating to localhost confirms the E2E runner starts correctly
  - `@axe-core/playwright` installed for E2E accessibility auditing
  - **Requirements:** 17.20, 17.21
  - **Priority:** required

- [x] 8. Set up fast-check for property-based testing
  - `fast-check` installed as a dev dependency
  - `vitest.config.ts` includes `**/*.property.test.ts` in the test glob pattern
  - A trivial fast-check property test (e.g., string reverse idempotence) runs successfully under Vitest
  - **Requirements:** 21 (design.md PBT section)
  - **Priority:** required

- [x] 9. Configure @next/bundle-analyzer and Lighthouse CI
  - `@next/bundle-analyzer` installed and wired into `next.config.ts` behind `ANALYZE=true` env flag
  - `npm run analyze` generates bundle report without build errors
  - `lighthouse-ci` (or `@lhci/cli`) installed with `lighthouserc.js` / `lighthouserc.json` specifying thresholds: Performance ≥80, Accessibility ≥95, Best Practices ≥90, SEO ≥90
  - CI pipeline step order documented in `README.md`
  - **Requirements:** 6.10, 6.11, 18.7, 18.9
  - **Priority:** required

---

## Stage 2: Design Token System

- [x] 10. Create global token JSON source files
  - `/tokens/color.json` defines primary navy ramp (50–950), secondary teal ramp, accents (berry, amber, violet, sky), neutrals (0–950), semantic status hues (success, warning, error, info, pending), each with `value`, `darkValue`, `type: "color"`, and `description`
  - `/tokens/typography.json` defines font families (multi-script Noto Sans stack + mono), sizes xs–4xl, line heights tight/normal/relaxed/loose, font weights 400/500/600/700, letter-spacing tokens with Indian-script restriction documented
  - `/tokens/spacing.json` defines 4px-base scale space.0–space.20, sizing (44px target min, icon sm/md/lg, control heights sm/md/lg, avatar sizes)
  - `/tokens/radius-border-shadow.json` defines radius none/sm/md/lg/xl/full, border widths hairline/default/strong/focus, focus-offset 2px, shadows shadow.0–shadow.3 with light and dark values
  - `/tokens/motion.json` defines durations instant/fast(120ms)/standard(180ms)/slow(240ms), standard and exit easings, reduced-motion override (0–50ms)
  - `/tokens/layout.json` defines breakpoints xs/sm/md/lg/xl, container widths (xs–xl + reading 720px), z-index base(0)–tooltip(80)
  - All hex values trace to `design-tokens-documentation.md` canonical source
  - **Requirements:** 1.1, 1.5, 1.13
  - **Priority:** required

  - [x] 10.1 Create /tokens/color.json
    - Primary navy: `#12304A` (900), full ramp 50–950 per approved documentation
    - Secondary teal ramp, berry/amber/violet/sky accent ramps
    - Neutrals 0–950; semantic status hue ramps for success/warning/error/info/pending
    - Each token includes `value`, `darkValue`, `type`, `description`
    - Zero colors derived from national symbols, religious associations, or flag palettes
    - **Requirements:** 1.1, 1.13

  - [x] 10.2 Create /tokens/typography.json
    - Multi-script font family stack as `font.family.base` token
    - Sizes xs–4xl, line heights, font weights 400–700
    - Letter-spacing tokens (`wide`: +0.02em, `tight`: -0.01em) with documented restriction to Latin-script only
    - **Requirements:** 1.1, 4.5, 4.16

  - [x] 10.3 Create /tokens/spacing.json, radius-border-shadow.json, motion.json, layout.json
    - Spacing: 4px-base scale (space.0 = 0, space.1 = 4px, …, space.20 = 80px)
    - Sizing: `size.target.min = 44px` enforced; icon sizes sm/md/lg; control heights sm/md/lg
    - Radius, border, shadow, motion, layout tokens per spec
    - Motion `reduced-motion` override produces 0–50ms durations
    - **Requirements:** 1.1, 3.5, 5.1

- [x] 11. Implement build-tokens.ts pipeline script
  - `scripts/build-tokens.ts` reads all JSON files from `/tokens/*.json` and emits `styles/tokens.css`
  - Generated `styles/tokens.css` contains `:root` block (light defaults) and `[data-theme="dark"]` block (dark overrides) using CSS custom property names matching semantic token naming convention
  - Script exits with non-zero code if a required token is missing or a value is malformed
  - `npm run build-tokens` runs the script successfully and produces a valid `styles/tokens.css`
  - Changing any global token value in JSON and re-running produces an updated CSS output reflecting the change
  - `scripts/build-tokens.ts` execution is a mandatory pre-step in `next build` (wired in `package.json` `prebuild` or `next.config.ts`)
  - **Requirements:** 1.4, 1.6, 18.6, 21.1
  - **Priority:** required

- [x] 12. Configure globals.css to import tokens.css before Tailwind
  - `globals.css` begins with `@import './tokens.css';` before all Tailwind directives
  - Verified: CSS variables are defined and resolved before Tailwind utility classes in the browser
  - No raw hex values or arbitrary `px` values in `globals.css` outside of the token system
  - **Requirements:** 1.11
  - **Priority:** required

- [x] 13. Extend tailwind.config.ts with semantic token CSS variable references
  - `theme.extend.colors` maps semantic token names (`action-primary`, `bg-surface`, `text-primary`, `border-default`, `focus-ring`, all status pairs, etc.) to `var(--css-variable-name)` references
  - `theme.extend.fontFamily`, `fontSizes`, `spacing`, `borderRadius`, `boxShadow`, `transitionDuration`, `zIndex` all extended with token CSS variable references
  - Utility classes like `bg-action-primary`, `text-content-primary`, `border-border-default`, `min-h-target` resolve correctly in a test component
  - No raw hex values or hardcoded `px` values in `tailwind.config.ts` theme extensions
  - **Requirements:** 1.2, 1.3, 1.7, 1.9, 20.8
  - **Priority:** required

- [x] 14. Implement token lint rule for raw hex and arbitrary px enforcement
  - Custom ESLint rule or `eslint-plugin-tailwindcss` configuration flags raw hex colors (e.g., `#12304A`) in `className` strings as a lint error
  - Rule also flags arbitrary `px` spacing values (e.g., `p-[14px]`, `w-[360px]`) in className strings
  - `npm run lint` fails on a test file containing a raw hex in a className; passes after replacing with a semantic token class
  - Rule documented in `tokens/README.md` with examples of violations and correct alternatives
  - **Requirements:** 1.10, 19.2
  - **Priority:** required

- [x] 15. Write property-based tests: token propagation and contrast compliance
  - **P1 — Token Propagation**: fast-check generates random valid hex color strings; test writes to a global token, runs build pipeline, asserts all semantic tokens referencing that global token reflect the updated value
  - **P2 — Contrast Compliance**: test enumerates all semantic foreground/background pairs; computes WCAG relative luminance formula contrast ratio; asserts ≥4.5:1 for normal text pairs and ≥3:1 for large text/UI component pairs; zero violations permitted
  - Both tests run in CI on every change to `/tokens/*.json`
  - **Requirements:** 1.4, 1.8
  - **Priority:** required

---

## Stage 3: Core Infrastructure

- [x] 16. Implement middleware.ts for locale detection
  - **Deliverable:** A Next.js middleware file that intercepts all requests and enforces locale routing with correct priority hierarchy
  - **Verification:**
    - Request to `/about` redirects to `/en/about` (default locale) when no cookie or Accept-Language header is present
    - Request to `/about` with `NEXT_LOCALE=hi` cookie redirects to `/hi/about`
    - Request to `/about` with `Accept-Language: ta-IN` header redirects to `/ta/about`
    - Request to `/en/about` (already localized) passes through without redirect
    - Request to `/search?q=test&page=2` preserves query params in redirect: `/en/search?q=test&page=2`
  - **Acceptance Criteria:**
    - `middleware.ts` at project root intercepts all requests without a locale prefix via `config.matcher`
    - Detection priority strictly enforced: locale cookie (`NEXT_LOCALE`) → `Accept-Language` header negotiation → explicit configured default locale constant
    - Default locale is `'en'` as a hard-coded fallback constant (never inferred from IP geolocation or other runtime data)
    - Resolved locale is always a member of the `supportedLocales` array: `['en', 'hi', 'ta', 'te', 'bn', 'gu', 'kn', 'ml', 'pa', 'or']`
    - Middleware redirects to `/{locale}{originalPath}` preserving safe query parameters: `q` (search query), `page`, `pageSize`, `sort`, `filters`, `category`
    - Auth tokens (`token`, `session`, `auth`) and sensitive query params (`password`, `otp`) are NOT forwarded in redirects
    - `NEXT_LOCALE` cookie persisted with: `HttpOnly=true`, `SameSite=Strict`, `maxAge=31536000` (1 year), `path=/`
    - Unit tests cover all three priority tiers and edge cases (unsupported locale in cookie falls back to Accept-Language, then default)
  - **Requirements:** 2.7, 4.2, 15.4
  - **Priority:** required

  - [x] 16.1 Implement locale extraction from URL pathname
    - **Action:** Create helper function `extractLocaleFromPathname(pathname: string): string | null` that returns matched locale code or null
    - **Verification:** Unit test: `extractLocaleFromPathname('/hi/about')` returns `'hi'`; `extractLocaleFromPathname('/about')` returns `null`; `extractLocaleFromPathname('/fr/about')` (unsupported) returns `null`
    - **Requirements:** 2.7

  - [x] 16.2 Implement Accept-Language header negotiation
    - **Action:** Create helper function `negotiateLocale(headerValue: string | null, supportedLocales: string[]): string | null` that parses quality values and returns best match
    - **Verification:** Unit test: `negotiateLocale('hi-IN,en;q=0.9', supportedLocales)` returns `'hi'`; `negotiateLocale('fr-FR', supportedLocales)` returns `null` (no match)
    - **Requirements:** 2.7, 4.2

  - [x] 16.3 Wire locale cookie persistence in middleware
    - **Action:** In middleware redirect response, set `NEXT_LOCALE` cookie using `NextResponse.cookies.set()` with all required security flags
    - **Verification:** After redirect, subsequent request includes `NEXT_LOCALE` cookie in headers; middleware reads it correctly and prioritizes it over Accept-Language
    - **Requirements:** 2.7, 4.2

- [ ] 17. Create i18n locale message files for all 10 supported locales
  - `lib/i18n/locales/{locale}.json` created for: `en`, `hi`, `ta`, `te`, `bn`, `gu`, `kn`, `ml`, `pa`, `or`
  - Each file contains namespaces: `common`, `nav`, `forms`, `errors`, `trust`, `help`
  - English (`en`) file fully populated with all required message keys
  - Non-English files contain the same key structure with placeholder values (language name + key) to enable layout testing before real translations arrive
  - No user-facing string hardcoded in any component file outside the i18n message system from the first rendered commit
  - `lib/i18n/config.ts` exports `supportedLocales`, `defaultLocale`, locale metadata (name, nativeName, direction, fontSubset, dateLocale, currencyLocale)
  - **Requirements:** 4.1, 4.2, 4.3, 4.4
  - **Priority:** required

- [~] 18. Implement ThemeProvider Client Component with FOUC prevention
  - `ThemeProvider` marked `"use client"` toggles `data-theme` attribute on `<html>` element
  - Theme preference persisted via cookie (read and applied on server before hydration)
  - Inline `<script>` injected into `<head>` synchronously reads cookie and applies `data-theme` before first paint, eliminating Flash of Unstyled Content (FOUC)
  - `toggleTheme()` function switches between light and dark; preference written to cookie
  - Components never branch on theme mode; only CSS variable values change, class names remain identical
  - **Requirements:** 2.14, 1.3
  - **Priority:** required

- [~] 19. Implement app/[locale]/layout.tsx root layout
  - Root layout sets `<html lang={locale} dir={dir} data-theme={resolvedTheme}>`
  - Wraps with `ThemeProvider`, `LocaleProvider` (next-intl), `ToastProvider` (Sonner), and `PageShell`
  - `next-intl` messages loaded per-locale at the server layout level via `getMessages()`
  - `next/font` loads Noto Sans with `font-display: swap`; locale-specific script subset loaded based on active locale
  - Only the required Noto Sans subset(s) for the active locale are loaded (e.g., Devanagari for `hi` only)
  - `generateMetadata` export provides locale-appropriate default title and description
  - **Requirements:** 2.1, 4.1, 4.9, 4.14, 6.4
  - **Priority:** required

- [~] 20. Implement lib/utils/format.ts for locale-aware Intl formatting
  - `formatDate(date, locale, options?)` wraps `Intl.DateTimeFormat`; returns non-empty string for any valid Date and any supported locale
  - `formatCurrency(amount, currency, locale, options?)` wraps `Intl.NumberFormat`; returns non-empty string for any finite number
  - `formatNumber(value, locale, options?)` wraps `Intl.NumberFormat`
  - All three functions throw a typed error (not return `undefined`) for invalid inputs
  - Direct string construction of formatted values is prohibited throughout the codebase
  - Unit tests cover all 10 supported locales with representative values
  - **Requirements:** 4.11, 17.14
  - **Priority:** required

- [~] 21. Implement lib/utils/getHeaderVariant.ts route resolver
  - `getHeaderVariant(pathname: string)` returns `'default' | 'task-focused' | 'authenticated' | 'minimal-safe'`
  - Public routes (homepage, tasks, search, help, trust, content) → `default`
  - Form flows, sign-in, recover-access → `task-focused`
  - `/account/*` routes → `authenticated`
  - `error.tsx`, `not-found.tsx` → `minimal-safe`
  - Unit tests cover all four variant categories and edge cases (unknown routes default to `default`)
  - **Requirements:** 2.11, 15.14
  - **Priority:** required

- [~] 22. Implement lib/accessibility/ utilities
  - `useFocusTrap(containerRef, enabled)`: traps Tab/Shift+Tab within the container when enabled; releases on disable; implemented once, shared by Dialog, Sheet, and mobile menu
  - `useReturnFocus(triggerRef, isOpen)`: when `isOpen` transitions from `true` to `false`, returns focus to the element referenced by `triggerRef`
  - `LiveRegion` component: renders `role="status"` (polite) or `role="alert"` (assertive) based on `politeness` prop; `atomic` prop supported
  - `SkipToContentLink` component: first focusable element in PageShell; navigates to `#main-content`; visible only on keyboard focus via CSS (not `display: none`)
  - All utilities have TypeScript interfaces and unit tests
  - **Requirements:** 3.2, 3.8, 3.15, 3.17
  - **Priority:** required

- [~] 23. Write property-based tests: locale detection priority and locale switch path preservation
  - **P3 — Locale Detection Priority**: fast-check generates arbitrary combinations of (cookie value, Accept-Language header, default locale); asserts resolved locale is always in `supportedLocales` AND priority order is strictly respected (cookie > Accept-Language > default)
  - **P4 — Locale Switch Path Preservation**: fast-check generates random valid path segment arrays; constructs localized paths; applies locale-switch transformation for all locale pairs; asserts new path starts with new locale prefix, retains original path segments, preserves safe query params, and is a valid route
  - Minimum 100 iterations per property
  - **Requirements:** 2.7, 2.8, 4.2, 4.6
  - **Priority:** required

---

## Stage 4: Primitive Components

- [~] 24. Implement Button component
  - Variants: `primary`, `secondary`, `tertiary`, `destructive`, `icon` — each with distinct token-based styles using semantic token class names only
  - Sizes: `sm` (36px height), `md` (44px height, default), `lg` (52px height)
  - States: default, hover, `focus-visible` (2px ring with `ring-focus` token and 2px offset), pressed, `disabled` (cursor-not-allowed, reduced opacity, adjacent reason text supported), `loading` (retains accessible name, `aria-busy="true"`, announces via `loadingText` prop)
  - `icon` variant requires `aria-label` prop; build-time TypeScript enforces this
  - Labels in all stories use outcome-stating verbs ("Review application", "Confirm payment") — never "Submit" or "Click here"
  - `asChild` prop supported via Radix Slot for polymorphic rendering
  - axe-core test: zero critical/serious violations for every variant at every size
  - Touch target test: rendered height ≥44px for `md` and `lg` sizes
  - Token test: rendered `innerHTML` contains zero raw hex values
  - **Requirements:** 7.2, 3.4, 3.5
  - **Priority:** required

- [~] 25. Implement Input component
  - Types: `text`, `email`, `password`, `tel`, `number`, `date`, `search`
  - Password type includes show/hide toggle button (eye icon with accessible label)
  - `inputMode` prop correctly set per type (e.g., `tel` → `inputmode="tel"`, number fields → `inputmode="numeric"`)
  - `autoComplete` prop always settable; paste is never blocked for identifier or OTP fields unless a documented security requirement is provided
  - Supports `prefix` and `suffix` slots
  - Component renders without FormField wrapper in isolation tests; full accessibility wiring provided when used inside `FormField`
  - axe-core test: zero violations for all types
  - **Requirements:** 7.3
  - **Priority:** required

- [~] 26. Implement Select component
  - Default: native `<select>` element for ≤15 simple options (maximum mobile accessibility, no custom JS)
  - `searchable` prop enables `Command`/`Popover` variant for validated longer lists where typing genuinely helps
  - Native select is the default; `searchable` must be explicitly opted into
  - Keyboard navigation works correctly on both variants: Arrow keys through options, Enter to select, Escape to close popover
  - `disabled`, `placeholder`, `required` props supported
  - axe-core test: zero violations for both variants
  - **Requirements:** 7.4
  - **Priority:** required

- [~] 27. Implement Checkbox and RadioGroup components
  - `Checkbox`: states `unchecked`, `checked`, `indeterminate` (programmatically settable); includes visible label, optional `description`/link, error text; consent checkboxes are NEVER pre-checked by default
  - `RadioGroup`: wraps options in `<fieldset>`/`<legend>`; Arrow keys move between options; error state rendered at group level; used for 2–5 mutually exclusive choices
  - `RadioGroupItem` includes `label` and optional `description` props
  - Marketing consent checkbox: separate component story demonstrating it must not be pre-checked; separate from required acknowledgment checkboxes
  - axe-core tests: zero violations for both components including error states
  - **Requirements:** 7.5, 7.6, 10.16, 11.10, 11.11
  - **Priority:** required

- [~] 28. Implement Textarea component
  - `showCharCount` prop displays remaining character count (e.g., "123 / 500") updated on every keystroke
  - `autoResize` prop grows the textarea with content up to `maxRows`
  - `aria-describedby` correctly wired to help text and error message when used inside `FormField`
  - `label` association via `for`/`id` enforced
  - axe-core test: zero violations
  - **Requirements:** 7.7
  - **Priority:** required

- [~] 29. Implement Accordion component
  - `type: 'single' | 'multiple'` controls whether one or many panels can be open
  - Trigger uses heading-button pattern: a `<hN>` element wrapping the `<button>` trigger (not a `<div>`)
  - `headingLevel` prop (`h2`–`h6`) defaults to `h3`; configurable per usage context to maintain document hierarchy
  - Keyboard: Enter/Space toggles panel; Arrow Up/Down moves between items; Escape closes when `type='single'`
  - `collapsible` prop allows closing all panels when `type='single'`
  - axe-core test: zero violations; heading hierarchy test confirms trigger is a heading element
  - **Requirements:** 7.8, 3.3, 3.9
  - **Priority:** required

- [~] 30. Implement Tabs component
  - Horizontal tab list with Arrow Left/Right navigation between tabs; Tab key moves focus out of tab list
  - `mobileSelectLabel` prop enables `Select` component fallback when `items.length > 6` below the `md:` breakpoint
  - `aria-selected`, `role="tab"`, `role="tabpanel"`, `role="tablist"` correctly applied
  - `value`/`defaultValue` controlled and uncontrolled modes supported
  - axe-core test: zero violations for both tab and Select-fallback rendering
  - **Requirements:** 7.9, 3.14
  - **Priority:** required

- [~] 31. Implement Dialog component
  - Focus trap active when open (uses `useFocusTrap` from `lib/accessibility/`)
  - Escape key closes dialog; focus returns to trigger element on close (uses `useReturnFocus`)
  - Default `max-width: 560px`; renders as full-screen sheet on mobile below `sm:` breakpoint
  - `title` prop required for accessible name (`aria-labelledby`); `description` optional
  - `onInteractOutside` callback for click-outside behavior
  - State change announced via `LiveRegion`
  - axe-core test: zero violations in open state
  - **Requirements:** 7.10, 3.15
  - **Priority:** required

- [~] 32. Implement Sheet component
  - Side variants: `left`, `right`, `bottom` — default `right`
  - Bottom sheet applies `pb-[env(safe-area-inset-bottom)]` for iOS/Android home indicator clearance
  - Focus trap using `useFocusTrap`; Escape to close; focus returns to trigger via `useReturnFocus`
  - `title` prop required for accessible name
  - Used for mobile filters drawer and mobile navigation; not a general-purpose overlay replacement for Dialog
  - axe-core test: zero violations for all side variants in open state
  - **Requirements:** 7.11, 3.15, 5.7
  - **Priority:** required

- [~] 33. Implement Table component
  - `data`, `columns`, `mobileRenderer`, `caption`, `emptyState` props
  - Renders standard `<table>` with `<caption>` at `md:` and above
  - Below `md:`: renders stacked-card view using `mobileRenderer` prop; same data model, no data duplication
  - Sortable columns: `sortable: true` on column definition enables clickable header with `aria-sort` attribute
  - `emptyState` prop renders `EmptyState` component when `data.length === 0`
  - axe-core test: zero violations for both table and stacked-record rendering
  - **Requirements:** 7.13, 5.6
  - **Priority:** required

- [~] 34. Implement Tooltip component
  - Renders supplementary information only; never the sole source of an accessible label for any interactive element
  - `side` prop: `top`, `right`, `bottom`, `left`
  - `delayDuration` prop for hover delay
  - Tooltip content is never the only way to understand a UI element (TypeScript prop doc enforces this via JSDoc warning)
  - axe-core test: zero violations; test confirms interactive trigger always has an accessible name independent of Tooltip content
  - **Requirements:** 7.14
  - **Priority:** required

- [~] 35. Add axe-core accessibility tests for all primitives
  - Every primitive component in `components/ui/` has a corresponding `*.test.tsx` file running `jest-axe` (or equivalent) on every variant and state combination
  - Zero critical or serious violations permitted; test suite fails the CI build if any are found
  - Tests also verify: min-h-target (44px) on Button md/lg, visible focus ring on focus-visible, correct ARIA roles and attributes per component
  - **Requirements:** 3.18, 17.2, 17.3, 17.5
  - **Priority:** required

---

## Stage 5: Layout Primitives and Shell Patterns

- [~] 36. Implement Stack, Cluster, Grid, Container layout primitives
  - `Stack`: vertical flex container with configurable `gap` (token-based), `align`, `justify`; uses `flex-col` with logical spacing utilities (`gap-*`, `ps-*`, `pe-*`)
  - `Cluster`: horizontal flex container with wrapping, configurable `gap`, `align`, `justify`
  - `Grid`: CSS grid container with responsive column counts matching the 4/8/12-column breakpoint grid; column span props
  - `Container`: max-width wrapper with token-mapped sizes: `sm` (100%), `md` (704px), `lg` (1184px), `xl` (1200px), `reading` (720px for prose)
  - All primitives use Tailwind logical properties (`ms-`, `me-`, `ps-`, `pe-`) instead of directional `ml-`/`mr-` for RTL readiness
  - All primitives use `min-height` instead of fixed `height` where text content is present
  - No raw `px` values in className strings; all spacing from token-mapped utilities
  - **Requirements:** 5.12, 4.10, 5.11
  - **Priority:** required

- [~] 37. Implement PageShell component
  - Renders in order: `SkipToContentLink` → `Header` (variant from `getHeaderVariant`) → `<main id="main-content">` → `Footer` → conditional `MobileNav`
  - `<header>`, `<nav>`, `<main>`, `<footer>` are actual semantic HTML elements (not ARIA roles on `<div>`)
  - `MobileNav` rendered conditionally only when current route is in a validated task-destination config map (not unconditionally on every route)
  - `SkipToContentLink` is the first focusable element; navigates to `#main-content`; visible only on keyboard focus
  - axe-core landmark test: confirms all four landmark regions present and correctly labeled on every page
  - **Requirements:** 2.13, 3.1, 3.2, 5.5
  - **Priority:** required

- [ ] 38. Implement Header component (all four variants)
  - `default`: service identity (logo/wordmark), `LanguageSelector`, help link, optional `DesktopNav`
  - `authenticated`: adds account summary entry point (avatar/name + dropdown) to `default`
  - `task-focused`: back/cancel navigation + help link only; persistent navigation removed to prevent distraction during form flows
  - `minimal-safe`: service identity + help link only; used on error and 404 pages
  - Height: 56–64px mobile, 64–72px desktop (via control height tokens)
  - `LanguageSelector` and help link never placed in an overflow-only or desktop-only menu; always reachable in all four variants
  - Sticky on scroll; `z-sticky` token applied; focus rings on contained elements never obscured by sticky header
  - axe-core test: zero violations for all four variants; landmark test confirms `<header>` element present
  - **Requirements:** 8.1, 15.4, 15.12
  - **Priority:** required

  - [~] 38.1 Implement default and authenticated variants
    - Service identity, LanguageSelector, help link, DesktopNav slot
    - `authenticated` variant adds account entry point
    - **Requirements:** 8.1

  - [~] 38.2 Implement task-focused and minimal-safe variants
    - task-focused: back/cancel + help only; no DesktopNav, no LanguageSelector in overflow
    - minimal-safe: identity + help only
    - **Requirements:** 8.1, 2.11

- [~] 39. Implement DesktopNav component
  - Renders 3–5 validated primary task links as text labels with optional supplemental icons
  - `aria-current="page"` applied to the active route item
  - Disclosure sub-menus activated on click/tap (not hover-only); Escape closes open menus; focus management returns to trigger on close
  - Keyboard: Tab/Shift+Tab between top-level items; Enter/Space opens disclosure; Arrow keys within open disclosure; Escape to close
  - Uses shadcn `NavigationMenu` or semantic `<nav><ul>` with explicit focus management
  - Renders at `lg:` breakpoint and above; hidden below `lg:` (controlled by `ResponsiveNav`)
  - axe-core test: zero violations; `aria-current` test confirms only one item has it at a time
  - **Requirements:** 8.2, 3.9, 15.15
  - **Priority:** required

- [~] 40. Implement MobileNav component
  - Fixed bottom bar using `fixed bottom-0 inset-x-0`; `z-sticky` token applied
  - 3–5 icon + text label items (minimum; icon-only is not permitted)
  - `pb-[env(safe-area-inset-bottom)]` applied to account for iOS/Android home indicator
  - `aria-current="page"` on active item; active state indicated by color AND text weight/underline — never color alone
  - Minimum 44×44px touch target per item (`min-h-target min-w-target`)
  - Renders below `lg:` breakpoint only (controlled by `ResponsiveNav`)
  - axe-core test: zero violations; touch target size test confirms 44px minimum
  - **Requirements:** 8.3, 5.5, 5.13, 3.7
  - **Priority:** required

- [~] 41. Implement ResponsiveNav (single orchestrating component)
  - Single `<ResponsiveNav>` component renders `MobileNav` below `lg:` and `DesktopNav` at `lg:` and above
  - Implementation uses CSS responsive visibility (Tailwind breakpoint classes) — NOT duplicated markup with `hidden`/`block` sprinkled across templates
  - Accepts a single `items` prop array; both nav surfaces share the same config
  - Storybook story demonstrates both surfaces from one component with responsive viewport switching
  - **Requirements:** 5.4
  - **Priority:** required

- [~] 42. Implement LanguageSelector component
  - Displays current language name in its own native script (e.g., "हिन्दी" for Hindi, "தமிழ்" for Tamil)
  - For lists of >5 languages: searchable dropdown menu; for ≤5: simple list
  - Language preference persisted server-side for authenticated users; cookie-based for visitors
  - On selection: `router.replace()` to equivalent localized path (no full app reset)
  - Explicitly shows unavailable translation state using `ContentAvailability` disclosure; provides user control to continue rather than silently falling back
  - Country flags NOT used as language identifiers (flag = country, not language)
  - Always visible before and after authentication on every route; never placed exclusively in overflow/More menu or desktop-only location
  - **Requirements:** 8.4, 4.6, 4.8, 15.4
  - **Priority:** required

- [~] 43. Implement Footer component
  - Secondary links organized in logical groups: verification/legal, help/contact, accessibility statement, language selector
  - All required secondary routes accessible without authentication
  - Semantic `<footer>` element with `<nav>` inside for link groups
  - `LanguageSelector` present in footer as a secondary access point (primary is in Header)
  - axe-core test: zero violations; landmark test confirms `<footer>` element present
  - **Requirements:** 8.5
  - **Priority:** required

- [~] 44. Add axe-core tests and sticky budget invariant property test
  - axe-core tests run for PageShell and all Header variants, verifying correct landmark structure (header, nav, main, footer) and zero violations
  - **P11 (Sticky Budget)**: Test asserts at any given time, at most two sticky elements are present simultaneously (Header top + optional MobileNav bottom); a `StickyRegion` registry component (or hook) prevents additional sticky layers
  - `StickyRegion` registry implemented in `lib/layout/StickyRegion.ts` and consumed by `PageShell`
  - **Requirements:** 5.8, 3.18
  - **Priority:** required

---

## Stage 6: Product Pattern Components

- [~] 45. Implement TrustIndicator component
  - TypeScript interface `TrustIndicatorData` with `verification.url` (required) and `verification.lastReviewed` (required) enforced at compile time
  - Zod schema validates at runtime; component returns `null` when `verification.url` or `verification.lastReviewed` is absent, null, or undefined — zero DOM output
  - Displays: operator name, optional logo (with required `alt` text), optional affiliation, verification link (opens in new tab with accessible warning text), `lastReviewed` date, optional regulatory info, optional contact channels with availability
  - Generic padlock icons, star ratings, and "Secured by" badges: prohibited and enforced via TypeScript schema (no such field exists)
  - `compact` prop for inline usage
  - axe-core test: zero violations; schema enforcement test confirms null rendering without required fields
  - **Requirements:** 8.7, 11.1, 11.2, 11.9
  - **Priority:** required

- [~] 46. Implement PricingBlock component
  - TypeScript interface `PricingData` with `taxNote` (required) and `termsUrl` (required)
  - Zod schema validates at runtime; component returns `null` when `taxNote` or `termsUrl` is absent, empty, null, or undefined
  - Displays: formatted amount using `formatCurrency()` (locale-aware), currency, tax note text, link to terms (`termsUrl`), optional eligibility criteria, optional fee breakdown
  - `amount` and `currency` always formatted via `lib/utils/format.ts`; no direct string construction
  - axe-core test: zero violations; schema enforcement test confirms null rendering without required fields
  - **Requirements:** 8.8, 11.6
  - **Priority:** required

- [~] 47. Implement HelpContactModule component
  - Layered channels rendered in order: self-service help articles link → chat (with visible human escalation option always present) → phone (with availability hours) → email (with expected response time)
  - Chatbot/AI is never the sole channel; human escalation path always visible when chat is enabled
  - Channel availability displayed: hours of operation, expected response time, current wait time where available
  - `contextConsent` prop: when true, shows a consent disclosure to the user before passing task context to support
  - Channels with no availability or contact info are removed or marked "currently unavailable" (never displayed as unreachable dead links)
  - axe-core test: zero violations
  - **Requirements:** 8.9, 12.1, 12.5, 12.6, 12.7
  - **Priority:** required

- [~] 48. Implement EmptyState, ErrorState, and LoadingState components
  - `EmptyState`: title, optional description, optional recovery action button/link, optional illustration slot; used for zero-result lists and uninitialized content sections
  - `ErrorState`: specific title (never "Something went wrong"), non-blaming description, recovery action, optional reference number, optional `HelpContactModule` integration; generic messages without recovery action prohibited
  - `LoadingState`: `variant: 'skeleton' | 'spinner'`; `LiveRegion` announces loading start and completion; `timeoutMs` (default 3000ms) triggers `fallback` render after timeout; infinite spinner states prohibited
  - Error message content test: each error state in Storybook verified against the "specific, non-blaming, recoverable" standard
  - axe-core tests: zero violations for all variants and states
  - **Requirements:** 8.10, 8.11, 8.12, 6.7, 6.12, 17.19
  - **Priority:** required

- [~] 49. Implement Breadcrumbs component
  - Semantic `<nav aria-label="Breadcrumb">` with `<ol>` containing `<li>` items
  - Last item has `aria-current="page"` and is not a link
  - Mobile truncation: shows maximum `maxItemsMobile` items (default 2); intermediate items hidden on mobile with accessible indication
  - Uses logical spacing properties for RTL readiness
  - axe-core test: zero violations; `aria-current` test confirms exactly one item per render
  - **Requirements:** 8.13, 15.6, 3.14
  - **Priority:** required

- [ ] 50. Implement Search component
  - Text input accepting all 10 supported scripts plus Romanized Hindi and code-mixed Hinglish
  - Search suggestions appear after 300ms debounce; keyboard navigation via Arrow keys; Enter selects suggestion
  - `voiceEnabled` prop: renders microphone button trigger; shows listening state indicator; displays editable transcript in an `Input` field; shows retry on transcription failure; typed input remains the primary equivalent path (voice is never the only completion path)
  - Zero-result state renders `EmptyState` with: alternative query suggestions, browse-by-category shortcut, direct help contact link
  - Result count announced via `LiveRegion` when results load: "N results for [query]"
  - `scope` prop: `public`, `help`, `account` — scope clearly labeled in UI
  - Personal account records never appear in public search scope
  - **Requirements:** 8.6, 13.1, 13.2, 13.5, 13.10, 13.11, 13.14
  - **Priority:** required

  - [~] 50.1 Implement text input, debouncing, and suggestions
    - 300ms debounce; Command/Combobox for suggestions; Arrow key + Enter navigation
    - **Requirements:** 13.9, 13.12

  - [~] 50.2 Implement voice input option
    - Microphone trigger button with `aria-label`; listening state indicator; editable transcript Input; retry on failure
    - Typed input always works independently of voice
    - **Requirements:** 13.5, 10.7

  - [~] 50.3 Implement zero-result recovery and LiveRegion announcement
    - EmptyState with alternative query suggestions and task shortcuts
    - LiveRegion result count announcement on load
    - **Requirements:** 13.10, 13.11

- [~] 51. Implement Pagination component
  - Page number buttons with `aria-label="Page N"` for each
  - Previous/Next controls with accessible labels
  - Current page indicated via `aria-current="page"` and distinct visual treatment (color + shape/underline, never color alone)
  - Screen reader accessible: each button's purpose is clear independent of visual position
  - axe-core test: zero violations
  - **Requirements:** 8.18, 3.7
  - **Priority:** required

- [~] 52. Implement Card component (all five variants)
  - `content`: article/service summary with heading; heading level configurable via `headingLevel` prop
  - `task`: direct goal entry with a primary action button; clearly communicates the task outcome
  - `record`: user activity or receipt card; displays status badge
  - `status`: bounded explanation with `StatusBadge`; status shown via color AND icon AND text label (never color alone)
  - `pricing`: delegates to `PricingBlock` component for amount display
  - Single-action cards use one stretched link (`after:absolute after:inset-0`); multi-action cards use explicit heading + separate button elements
  - `min-height` used instead of fixed height to accommodate string length variation
  - axe-core test: zero violations for all five variants; color-alone test confirms status always has icon + text
  - **Requirements:** 8.14, 3.7
  - **Priority:** required

- [~] 53. Implement ContentSection, FAQAccordion, StatusBadge, Alert, ContentAvailability
  - `ContentSection`: `<section aria-labelledby={headingId}>` with optional eyebrow, required title, optional description, children slot, optional action; heading level maintained by consuming template
  - `FAQAccordion`: wraps `Accordion` with question/answer structure; heading level configurable via prop; heading-button pattern enforced
  - `StatusBadge`: always pairs color with an icon AND text label; never color alone; variants: success/warning/error/info/pending
  - `Alert`: `role="alert"` or `role="status"` variants; never relies on color alone for meaning; includes icon + text
  - `ContentAvailability`: renders `"This information is not yet available in [language]. Showing [fallback language]."` whenever content lacks a locale variant; never silently falls back to English
  - axe-core tests: zero violations for all components
  - **Requirements:** 8.15, 8.16, 3.7, 4.8, 12.11
  - **Priority:** required

- [~] 54. Implement Filters component
  - Below `lg:`: renders in a `Sheet` bottom/side drawer (uses `Sheet` component); toggle button in page header area
  - At `lg:+`: renders inline or as a sidebar
  - Shared filter state managed by a single reducer (same state regardless of rendering surface; never duplicated)
  - URL-synchronized state: filter changes update `searchParams`; results are shareable and back-button safe
  - Clear-all action resets all filters and updates URL
  - Filter state preserved across language switches (safe query params)
  - axe-core test: zero violations for both Sheet and inline rendering
  - **Requirements:** 8.17, 5.7, 15.9, 16.5
  - **Priority:** required

- [~] 55. Add schema enforcement tests for TrustIndicator and PricingBlock
  - `TrustIndicator.test.tsx`: Vitest tests confirm component renders `null` for every combination of missing required fields (no `url`, no `lastReviewed`, neither); renders non-null when both are present
  - `PricingBlock.test.tsx`: same pattern for `taxNote` and `termsUrl`
  - Both test files also verify that when rendered with valid data, zero axe-core violations occur
  - **Requirements:** 17.17, 17.18
  - **Priority:** required

---

## Stage 7: Form System

- [~] 56. Implement FormField wrapper component
  - **Deliverable:** A reusable FormField wrapper component that automatically wires all accessibility attributes for form inputs
  - **Verification:**
    - Render `<FormField control={control} name="email" label="Email Address" required><Input type="email" /></FormField>` and inspect DOM
    - Verify `<label for="email">Email Address (required)</label>` is present
    - Verify input has `id="email"`, `aria-describedby="email-help email-error"`, `aria-invalid="false"`, `aria-required="true"`
    - Trigger validation error; verify `aria-invalid` toggles to `"true"` and error message appears with `id="email-error"`
  - **Acceptance Criteria:**
    - Component automatically generates: `<label for={id}>{label}{required && ' (required)'}{!required && ' (optional)'}</label>`
    - `aria-describedby` attribute references both `${id}-help` (help text) and `${id}-error` (error message) IDs simultaneously when both are present; references only present IDs when one is absent
    - `aria-invalid={!!error}` dynamically toggled on the wrapped input based on validation state from React Hook Form
    - `aria-required={required}` set on the wrapped input when `required` prop is true
    - Component accepts `control` prop (React Hook Form Control), `name` prop (field path), `label` (required), `helpText` (optional), `children` (the input element), `rules` (React Hook Form validation rules)
    - Placeholder text in the child input is supplementary only; the `FormField` enforces that `label` prop is always required via TypeScript
    - Required fields show "(required)" suffix in label; optional fields show "(optional)" suffix; never ambiguous which fields are required
    - ESLint rule or code review checklist enforces: no raw `<input>`, `<select>`, or `<textarea>` elements appear in feature code outside this wrapper
    - Component works with all primitive input types: Input, Select, Textarea, Checkbox, RadioGroup
    - Unit test confirms all ARIA wiring is correct in: valid state, invalid state, disabled state, with helpText, without helpText
  - **Requirements:** 8.20, 3.11, 3.12, 3.13, 10.12, 10.13, 17.3
  - **Priority:** required

- [~] 57. Implement FormStepper component
  - Step indicator displays: current step number, total steps, optional step labels
  - Visual progress bar using token-mapped colors
  - Back navigation preserves all previous step data
  - Next navigation is gated: cannot advance with invalid fields in the current step (per-step Zod validation fires on Next click)
  - Step change announced via `LiveRegion` (e.g., "Step 2 of 4: Personal Details")
  - Cancel action with confirmation dialog if unsaved data is present
  - axe-core test: zero violations; live region announcement test confirms step change is announced
  - **Requirements:** 8.19, 10.8, 15.7, 15.8
  - **Priority:** required

- [~] 58. Implement ErrorSummary component
  - Renders at the top of the form on failed submit attempt
  - Lists all invalid fields with in-page anchor links (`href="#${fieldId}"`) to each field
  - Focus moves to the ErrorSummary container on submit attempt (via `ref.focus()` in the form submit handler)
  - Errors announced via `role="alert"` live region for screen readers
  - All error messages in ErrorSummary are specific, non-blaming, and actionable (e.g., "Email address is required" not "Invalid input")
  - **Requirements:** 10.4, 17.19
  - **Priority:** required

- [ ] 59. Implement MultiStepController with React Hook Form and Zod
  - `MultiStepController` uses XState or a custom reducer tracking: `currentStep`, per-step validation status, draft data, save/resume status
  - React Hook Form provides field-level state; Zod schemas provide per-step validation
  - Inline validation fires on blur (not on keystroke): valid shows checkmark, invalid shows specific error message
  - Server-side validation echoes field-level errors in the same structure as Zod; server errors are authoritative
  - Form state managed in `FormState<T>` typed interface; no `any` types
  - **Requirements:** 10.1, 10.2, 10.3, 16.7, 16.8
  - **Priority:** required

  - [~] 59.1 Implement React Hook Form + Zod integration
    - Zod schemas for all field types: text, email, phone (Indian formats), date, file, multi-step
    - Client-side validation on blur; server-side re-validation on submit
    - **Requirements:** 10.1, 10.3

  - [~] 59.2 Implement multi-step form state machine
    - XState or custom reducer; tracks currentStep, per-step validity, draft ID
    - Per-step validation gate on Next; back preserves data
    - Review/confirmation step before irreversible final submission
    - **Requirements:** 10.8, 10.14

- [ ] 60. Implement draft persistence
  - **Deliverable:** A complete form draft persistence system with separate implementations for guest (sessionStorage) and authenticated users (server-side API)
  - **Verification:**
    - Guest user: Enter data in form fields, refresh page, verify data restored from sessionStorage
    - Authenticated user: Enter data, navigate away, return to form, verify "Resume your progress?" prompt appears, confirm resume, verify all non-sensitive fields restored from server
    - Both users: Sensitive field (password, payment card number) entered but NOT persisted; refresh page; verify sensitive fields are empty
    - Offline: Disconnect network, enter form data, reconnect, verify data preserved and form allows submission
  - **Acceptance Criteria:**
    - `sessionStorage` persistence for guest users: writes non-sensitive fields only using `sessionStorage.setItem('draft-{formId}', JSON.stringify(filteredData))`; sensitive fields (matching `SENSITIVE_FIELD_PATTERNS` constant) never written; storage clears on tab close automatically
    - Server-side draft API for authenticated users: `POST /api/drafts` creates draft with `{ formId, userId, data, step, expiresAt }` payload; `GET /api/drafts/{formId}` retrieves; `DELETE /api/drafts/{formId}` clears on successful submission
    - Sensitive field patterns constant defined: `['password', 'passwordConfirm', 'paymentCard', 'cardNumber', 'cvv', 'cvc', 'identityNumber', 'aadhaar', 'pan', 'ssn', 'accountNumber', 'ifsc', 'otp', 'pin', 'secretQuestion']` — fields matching any of these substrings excluded from all persistence
    - Function `filterForClientPersistence(formData: Record<string, unknown>): Record<string, unknown>` implemented; filters out sensitive fields before any write to sessionStorage or API call
    - Draft expiry: authenticated user drafts expire after 30 days (`expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)`); guest sessionStorage clears on tab/browser close automatically
    - On return to form: if draft exists, modal displays "Resume your progress?" with two buttons: "Resume" (loads draft) and "Start Fresh" (clears draft and starts empty form)
    - On successful form submission: all draft data cleared via `sessionStorage.removeItem('draft-{formId}')` or `DELETE /api/drafts/{formId}`
    - Offline detection: `navigator.onLine` checked; `window` `offline` and `online` event listeners added; offline banner component shown/hidden based on connection state
    - Offline behavior: form data auto-saved to local draft on every field blur when offline; form submission queued and retried automatically on `online` event; user never loses entered data
    - `FormDraft` TypeScript interface: `{ formId: string; userId?: string; data: Record<string, unknown>; step: number; createdAt: Date; updatedAt: Date; expiresAt: Date; }`
    - Unit tests: `filterForClientPersistence()` tested with arbitrary mixes of sensitive/non-sensitive field names; asserts zero sensitive fields in output, all non-sensitive preserved
  - **Requirements:** 6.8, 10.9, 10.10, 16.9, 16.10, 14.11, 14.14
  - **Priority:** required

  - [~] 60.1 Implement sessionStorage draft for guest users
    - **Action:** Create `lib/forms/draft-persistence-client.ts` with functions: `saveDraftLocal(formId, data)`, `loadDraftLocal(formId)`, `clearDraftLocal(formId)` using sessionStorage; apply sensitive field filter before every write
    - **Verification:** Unit test: call `saveDraftLocal('test-form', { name: 'Test', password: 'secret123' })`; read raw sessionStorage; verify `password` key is absent, `name` present
    - **Requirements:** 10.9, 16.10

  - [~] 60.2 Implement server-side draft API for authenticated users
    - **Action:** Create `app/api/drafts/route.ts` (POST/GET) and `app/api/drafts/[formId]/route.ts` (DELETE); verify session on every request; store drafts in database with sensitive fields excluded from payload before insert
    - **Verification:** Integration test: POST draft with authenticated session → 201 Created; GET returns draft; POST with unauthenticated request → 401 Unauthorized
    - **Requirements:** 10.9, 16.9

  - [~] 60.3 Implement offline detection and reconnection resume
    - **Action:** Create `lib/forms/offline-manager.ts` with `useOfflineDetection()` hook; listen to `window` offline/online events; expose `isOffline` state; create `OfflineBanner` component shown when `isOffline === true`
    - **Verification:** Manual test: disconnect network, verify banner appears; enter form data, verify auto-saved locally; reconnect, verify banner disappears and form data intact
    - **Requirements:** 10.10, 6.8

- [~] 61. Write property-based test: sensitive field exclusion from draft persistence
  - **P6 — Sensitive Field Exclusion**: fast-check generates arbitrary form data dictionaries with random mixes of sensitive and non-sensitive field names; applies `filterForClientPersistence()`; asserts: (a) zero sensitive fields in output, (b) all non-sensitive fields preserved with original values
  - **P7 — Zod Schema Idempotence**: fast-check generates random field values for each Zod schema; validates twice with the same schema; asserts both results are identical (same errors or same success)
  - Minimum 100 iterations per property
  - **Requirements:** 10.9, 10.1
  - **Priority:** required

---

## Stage 8: Page Templates and Routes

- [~] 62. Implement error boundaries: error.tsx, not-found.tsx, global-error.tsx
  - `app/[locale]/error.tsx`: route-level recoverable error boundary; renders `ErrorState` with preserved context; `Header` and `Footer` landmarks remain visible
  - `app/[locale]/not-found.tsx`: 404 state; renders `ErrorState` with alternative navigation suggestions and `HelpContactModule`; uses `minimal-safe` header variant
  - `app/global-error.tsx`: root-level unrecoverable error; full-page replacement; includes essential navigation back to home
  - All error templates start with H1, include `<main id="main-content">`, and export `generateMetadata`
  - axe-core test: zero violations on each boundary template
  - **Requirements:** 2.10, 9.9, 9.12, 17.6
  - **Priority:** required

- [~] 63. Implement HomepageTemplate (app/[locale]/page.tsx)
  - Server Component with ISR (`revalidate: 3600`)
  - H1: plain-language service purpose statement (from `common.purpose` i18n key)
  - Primary validated task entry (most frequent task shortcut, above the fold)
  - Maximum 5–6 `Card (task variant)` shortcuts; order determined by task frequency data, not organizational preference
  - Resume-existing-task section (authenticated users only, rendered conditionally)
  - `TrustIndicator` with task-relevant verifiable trust information
  - `HelpContactModule`
  - `ContentSection` for requirements/how-it-works (collapsed by default, on-demand)
  - `generateMetadata` export with locale-appropriate title and description
  - axe-core E2E test: zero violations; heading hierarchy test confirms single H1
  - **Requirements:** 9.1, 9.10, 9.11, 9.12, 9.13
  - **Priority:** required

- [~] 64. Implement ContentPageTemplate (app/[locale]/(marketing)/[slug]/page.tsx)
  - Server Component with ISR (`revalidate: 3600`); content from CMS/MDX
  - `Breadcrumbs` at top of page
  - `ContentSection` blocks for structured content
  - Related content `Card` grid (minimum 2 related items)
  - `HelpContactModule` with feedback section
  - Correct `lang` attribute on mixed-language content fragments
  - `ContentAvailability` disclosure when content unavailable in active locale
  - `generateMetadata` from CMS content
  - **Requirements:** 9.2, 4.8, 4.9
  - **Priority:** required

- [~] 65. Implement ListingTemplate (app/[locale]/tasks/page.tsx)
  - Server Component shell; `Filters` as URL-param-driven Client island
  - `Filters` component: responsive (Sheet below `lg:`, inline at `lg:+`); URL-synchronized state
  - Result list using `Card` or `Table` (responsive)
  - `EmptyState` for zero results with recovery actions
  - `Pagination` with `aria-current="page"`; page/sort/filter state in `searchParams`
  - Changing filters updates URL without full page reload; back button restores previous filter state
  - `generateMetadata` with current filter state reflected in title
  - **Requirements:** 9.3, 15.9, 16.5
  - **Priority:** required

- [~] 66. Implement DetailTemplate (app/[locale]/tasks/[taskSlug]/page.tsx)
  - ISR static shell with dynamic Client island for task form initiation
  - `Breadcrumbs`, `ContentSection` blocks, `PricingBlock` (when applicable), `TrustIndicator`
  - `Tabs` or `FAQAccordion` for organized information sections
  - Related content cards, `HelpContactModule`
  - Decision-time transparency: fees, eligibility, terms, limitations displayed before user's final commitment action
  - `generateMetadata` with task name in title
  - **Requirements:** 9.4, 11.6
  - **Priority:** required

- [~] 67. Implement SearchTemplate (app/[locale]/search/page.tsx)
  - `Search` Client island with text input + optional voice
  - Grouped result list by type: tasks/actions ranked first (when query indicates goal intent), then help articles, trust/policy, general content
  - Result type stated in text on each result card (not indicated by position or icon alone)
  - `EmptyState` with alternative query suggestions, task shortcuts, and direct help contact
  - Progressive filter options (language filter for results in other available languages)
  - Search query preserved in URL `searchParams`; state not lost on language change
  - `generateMetadata` with active query in title
  - **Requirements:** 9.5, 13.6, 13.7, 13.8, 13.13
  - **Priority:** required

- [~] 68. Implement HelpTemplate (app/[locale]/help/ routes)
  - `app/[locale]/help/page.tsx`: static + ISR; help-scoped `Search`, category `Card` grid, `FAQAccordion` sections, `HelpContactModule`
  - `app/[locale]/help/[articleSlug]/page.tsx`: static + ISR; article content, `Breadcrumbs`, article feedback ("Was this helpful?" + optional comment), downloadable/printable option
  - Help center accessible without authentication at `/[locale]/help`
  - Authenticated support case list shown conditionally when user is signed in
  - `ContentAvailability` disclosure when article unavailable in active locale
  - Zero-result help search recovery: alternative queries, browse-by-category, direct help contact
  - **Requirements:** 9.7, 12.3, 12.11, 12.12, 12.13, 12.14
  - **Priority:** required

- [~] 69. Implement TrustTemplate (app/[locale]/trust/page.tsx)
  - Static + ISR (`revalidate: 86400`)
  - Structured sections: operator/affiliation verification (with `TrustIndicator`), privacy and data-use plain-language explanation, fees/eligibility/terms, security posture and service status, complaint/recourse path
  - All trust claims backed by verifiable information in `TrustIndicator` schema
  - `generateMetadata` with trust-specific title
  - **Requirements:** 9 (trust route), 11.3
  - **Priority:** required

- [ ] 70. Implement AccountTemplate (app/[locale]/account/ routes)
  - `app/[locale]/account/layout.tsx`: authenticated shell with `AccountOverviewBanner` + `AccountNav` + content slot; all routes require authentication; unauthenticated access redirects to sign-in with purpose explanation and `returnUrl`
  - `app/[locale]/account/page.tsx`: overview — activity summary, recent records
  - `app/[locale]/account/activity/page.tsx`: full activity and records with `Table` (responsive)
  - `app/[locale]/account/security/page.tsx`: login history, active sessions list (device/location), individual session revocation, optional 2FA setup
  - `app/[locale]/account/privacy/page.tsx`: data collected with plain-language purpose descriptions; granular opt-in/opt-out controls by data category; data export action; account deletion action (with confirmation step and irreversibility warning)
  - `app/[locale]/account/preferences/page.tsx`: language selection, notification preferences (security/transactional/informational/marketing — each granular; marketing separate), accessibility preferences
  - `app/[locale]/account/support/page.tsx`: support case list with status, full history per case, reference numbers, next-step instructions
  - All routes: `cache: 'no-store'`; dynamic rendering; `generateMetadata` per section
  - **Requirements:** 9.8, 14.9, 14.10, 14.12, 14.13, 11.4
  - **Priority:** required

  - [~] 70.1 Implement account layout, overview, and activity pages
    - Auth gate with purpose explanation; AccountNav; overview and activity pages
    - **Requirements:** 9.8, 14.2, 14.3, 14.4

  - [~] 70.2 Implement security and privacy pages
    - Security: session management, auth event log; Privacy: data controls, export, deletion
    - **Requirements:** 14.9, 14.10, 14.13, 11.4

  - [~] 70.3 Implement preferences and support case pages
    - Preferences: language, notifications, accessibility; Support: case list, history
    - **Requirements:** 14.10, 12.4, 12.8
  
- [~] 71. Implement auth routes (app/[locale]/(auth)/ pages)
  - `app/[locale]/(auth)/sign-in/page.tsx`: task-focused header variant; explains purpose of authentication gate before form; `returnUrl` preserved as safe query param; NextAuth sign-in form
  - `app/[locale]/(auth)/recover-access/page.tsx`: identity verification via email or phone; secure reset mechanism; confirmation on successful reset; returns to `returnUrl` after recovery
  - Both routes: dynamic rendering (`cache: 'no-store'`); static HTML shell with no user-specific data in UI
  - Auth form inputs: password input with show/hide toggle, correct `autocomplete` attributes (`current-password`, `new-password`), `inputmode` set correctly
  - **Requirements:** 14.1, 14.6, 14.7, 2.12
  - **Priority:** required

---

## Stage 9: API Routes

- [~] 72. Implement app/api/search/route.ts
  - Accepts: `query` (string), `locale` (display language), `filters` (type, language, dateRange), `pagination` (page, pageSize)
  - Normalizes input query: script detection, Romanized Hindi transliteration support, fuzzy matching implementation
  - Returns `SearchResponse` typed interface: `results`, `total`, `page`, `pageSize`, `query`, `suggestions`
  - Public scope and authenticated personal-record scope are SEPARATE; personal records never appear in public search results
  - Rate limiting applied to prevent abuse
  - Zero authentication required for public scope; session verified for `scope: 'account'`
  - `SearchResult.type` always populated (task/help/trust/content); result type stated in text in the response
  - **Requirements:** 13.4, 13.14, 16.1
  - **Priority:** required

- [~] 73. Implement app/api/support-cases/route.ts
  - `GET`: lists authenticated user's support cases with status, reference numbers, channel, timestamps
  - `POST`: creates a new case; generates `referenceNumber` at first contact (not on escalation)
  - `PATCH /api/support-cases/:id`: updates case (adds message, changes status)
  - Consented task context passed only with explicit user consent; context shown to user before transmission
  - Server-side session verification on every request; unauthenticated requests return 401
  - `SupportCase` TypeScript interface matches the design document data model
  - **Requirements:** 12.7, 12.8, 16.1
  - **Priority:** required

- [~] 74. Implement app/api/locale/route.ts
  - `POST /api/locale`: accepts `{ locale: string }`; validates against `supportedLocales`; sets `NEXT_LOCALE` HTTP-only cookie; returns 200
  - Used by `LanguageSelector` to persist server-side preference for authenticated users
  - Rate limiting applied; rejects unsupported locale codes with 400
  - **Requirements:** 4.2, 16.12
  - **Priority:** required

- [~] 75. Implement app/api/health/route.ts
  - `GET /api/health`: returns JSON `{ status: 'ok' | 'degraded', version: string, timestamp: string }`
  - No authentication required
  - Response always includes `Cache-Control: no-store`
  - Used by monitoring and deployment health checks
  - **Requirements:** 18.15
  - **Priority:** required

- [~] 76. Implement app/sitemap.ts and app/robots.ts
  - `app/sitemap.ts`: generates sitemap entries for all public localized routes; excludes authenticated routes (`/account/*`, `/sign-in`, `/recover-access`)
  - `app/robots.ts`: disallows crawling of authenticated routes and API routes; allows all public routes
  - Sitemap and robots.txt verified accessible at `/sitemap.xml` and `/robots.txt`
  - **Requirements:** 2.3, 18
  - **Priority:** required

- [~] 77. Configure security headers in next.config.ts
  - `X-Frame-Options: SAMEORIGIN`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(self), geolocation=()`
  - `Content-Security-Policy`: nonces for inline scripts; `next.config.ts` `buildCSP()` helper generates the policy
  - `Cache-Control: no-store, no-cache, must-revalidate` on all account and session routes
  - CORS configured explicitly for all API routes
  - **Requirements:** 20.7, 14.5
  - **Priority:** required

---

## Stage 10: Testing, CI, and Performance

- [~] 78. Configure Vitest coverage thresholds and full unit/component test suite
  - Coverage thresholds enforced: statements ≥80%, branches ≥75%, functions ≥80%
  - Unit tests for all `lib/utils/` functions: `formatDate`, `formatCurrency`, `formatNumber`, `getHeaderVariant`, sensitive field filter, URL state serializer/deserializer
  - Component tests for all 12 primitives: every variant, every size, disabled state, loading state, error state
  - Component tests verify token consumption: zero raw hex values in rendered HTML
  - Snapshot tests for all token-consuming components in both light and dark themes; re-run on any token file change
  - Color contrast verification tests re-run automatically on every `/tokens/*.json` change
  - `npm run test:coverage` exits with zero failures and meets all thresholds
  - **Requirements:** 17.1, 17.2, 17.4, 17.9
  - **Priority:** required

- [ ] 79. Configure Playwright E2E test suite for critical user flows
  - 8 critical flow E2E tests implemented:
    1. Homepage → task form → multi-step submission → reference number displayed
    2. Sign-in → session active → sign-out → session cleared → redirected to public page
    3. Language switching mid-task → route preserved → query params preserved → form draft preserved
    4. Multilingual search (Devanagari + Latin) → result grouping → detail navigation
    5. Help center → search → zero-result recovery → contact support channel
    6. Account dashboard → view activity → change language preference → preference persisted
    7. Partial form entry → navigate away → return → resume draft prompt → resume confirmed
    8. Error state triggered → use recovery action → task continuation
  - Each flow tested at 375px, 768px, and 1280px viewports
  - Each flow tested with English and Hindi locales minimum; Tamil for a third locale
  - Cross-browser: Chromium, Firefox, WebKit
  - **Requirements:** 17.20, 17.21, 17.22
  - **Priority:** required

  - [~] 79.1 Implement form submission and authentication E2E flows (flows 1–2)
    - **Requirements:** 17.20

  - [~] 79.2 Implement language switching and search E2E flows (flows 3–4)
    - **Requirements:** 17.13, 17.20

  - [~] 79.3 Implement help, account, draft, and error recovery E2E flows (flows 5–8)
    - **Requirements:** 17.20

- [~] 80. Configure Lighthouse CI with score gates
  - `lighthouserc.json` (or `lighthouserc.js`) configured to run on built app against: Homepage, Listing, Detail, Form page URLs
  - Score thresholds enforced: Performance ≥80, Accessibility ≥95, Best Practices ≥90, SEO ≥90
  - CI build fails if any page falls below any threshold; no override without explicit approval
  - Lighthouse CI results posted as PR comment showing per-page score delta vs. main branch
  - **Requirements:** 6.11, 18.7, 18.8
  - **Priority:** required

- [~] 81. Configure @next/bundle-analyzer CI gate (≤150KB per route)
  - `@next/bundle-analyzer` runs on every PR via `npm run analyze`
  - Hard budget: ≤150KB gzipped initial JavaScript per route; merge blocked if exceeded
  - CI step posts bundle size report as PR comment comparing to main branch baseline
  - Verified: shadcn/ui components imported individually from direct paths (not barrel imports) enabling tree-shaking
  - Heavy client-side libraries prohibited: no full animation libraries, no client-side carousels, no autoplay video, no unnecessary state management libraries
  - **Requirements:** 6.2, 6.5, 6.13, 18.9
  - **Priority:** required

- [~] 82. Configure slow-3G simulation tests (400kbps)
  - Playwright network throttling set to 400kbps down for a dedicated slow-network test suite
  - Tests verify: loading state appears within 200ms of navigation initiation; skeleton screens displayed; 3-second timeout triggers fallback message with retry action; no infinite spinner
  - Form submission flow: offline state detected; draft preserved; online recovery auto-resumes submission
  - Test results confirm: zero infinite spinner states; zero data loss on reconnect
  - **Requirements:** 6.14, 6.7, 17.23
  - **Priority:** required

- [~] 83. Configure pseudo-locale tests for text overflow at ~40% string expansion
  - Test utility `expandString(s, ratio = 1.4)` generates a string ~40% longer than input
  - Rendered tests at 375px, 768px, 1280px viewports confirm: `scrollWidth <= offsetWidth` on Button, Card, NavItem, FormField label containers (no clipping or overflow)
  - Tests run in both JSDOM (unit) and Playwright (visual) to catch both computed style and rendered pixel overflow
  - All components use `min-height` instead of fixed `height` where text content is present
  - **Requirements:** 4.12, 5.14, 17.11, 17.12
  - **Priority:** required

- [ ] 84. Write all 12 fast-check property-based tests
  - **P1** — Token change propagation through semantic layer (validates: Req 1.4)
  - **P2** — Semantic color pair WCAG contrast compliance ≥4.5:1 / ≥3:1 (validates: Req 1.8)
  - **P3** — Locale detection priority invariant: cookie > Accept-Language > default; result always in supportedLocales (validates: Req 2.7, 4.2)
  - **P4** — Locale switch preserves route path, safe query params, and produces valid route (validates: Req 2.8, 4.6)
  - **P5** — URL state serialization round-trip: filter/sort/pagination serialize → deserialize → deeply equal (validates: Req 15.9, 16.5)
  - **P6** — Sensitive field exclusion: arbitrary form data → persistence filter → zero sensitive fields, all non-sensitive preserved (validates: Req 10.9, 16.11)
  - **P7** — Zod schema validation idempotence: same input → same result regardless of call count (validates: Req 10.1, 10.3)
  - **P8** — Locale-aware formatting never returns empty, "undefined", "null", or "NaN" for any finite value and any supported locale (validates: Req 4.11)
  - **P9** — TrustIndicator returns null for any input missing `verification.url` or `verification.lastReviewed`; renders non-null when both present (validates: Req 8.7, 11.1)
  - **P10** — PricingBlock returns null for any input missing `taxNote` or `termsUrl`; renders non-null when both present (validates: Req 8.8)
  - **P11** — Text overflow invariant: ~40% expanded strings cause no `scrollWidth > offsetWidth` on Button, Card, NavItem, FormField (validates: Req 4.12, 17.12)
  - **P12** — Indian script letter-spacing invariant: any text-containing component with a non-Latin locale (hi/ta/te/bn/gu/kn/ml/pa/or) computes `letterSpacing: 0em` on all text elements (validates: Req 4.16, 1.9)
  - All properties: minimum 100 iterations; tagged with `Feature: indian-context-website-framework, Property {N}: {title}` in test output
  - **Requirements:** Design.md PBT section (Properties 1–12)
  - **Priority:** required

  - [~] 84.1 Implement P1 and P2: token system properties
    - P1: token propagation through pipeline; P2: contrast compliance enumeration
    - **Requirements:** 1.4, 1.8

  - [~] 84.2 Implement P3 and P4: locale detection and path preservation properties
    - P3: locale priority invariant; P4: locale switch path invariant
    - **Requirements:** 2.7, 2.8, 4.2, 4.6

  - [~] 84.3 Implement P5 and P6: URL state and sensitive field properties
    - P5: URL state round-trip; P6: sensitive field exclusion
    - **Requirements:** 15.9, 16.5, 10.9

  - [~] 84.4 Implement P7 and P8: Zod idempotence and formatting properties
    - P7: Zod validation idempotence; P8: locale formatting non-empty output
    - **Requirements:** 10.1, 4.11

  - [~] 84.5 Implement P9 and P10: schema enforcement properties
    - P9: TrustIndicator null-render enforcement; P10: PricingBlock null-render enforcement
    - **Requirements:** 8.7, 8.8, 11.1

  - [~] 84.6 Implement P11 and P12: text overflow and Indian script letter-spacing properties
    - P11: text overflow under string expansion; P12: letter-spacing invariant for Indian scripts
    - **Requirements:** 4.12, 4.16, 1.9, 17.12

- [~] 85. Configure keyboard navigation and accessibility test suite
  - Keyboard navigation tests for: `Header` mobile menu (open/close/focus trap/Escape), `MobileNav` (keyboard activation), `Dialog` (focus trap/Escape/return focus), `Sheet` (focus trap/Escape/return focus), `Accordion` (Arrow keys/Enter/Escape), `Tabs` (Arrow keys), multi-step forms (Tab through fields/Enter submit/Escape cancel)
  - Responsive tests: each page template verified at 375px, 768px, 1280px — no horizontal scrolling at any breakpoint
  - Zoom and reflow tests: 200% and 400% equivalent on Listing, Detail, and Form templates — no horizontal scroll
  - Language switching tests: verify route preservation, query param preservation, safe form draft preservation
  - Manual screen reader testing procedure documented in `docs/accessibility-testing.md` for VoiceOver and NVDA covering HomepageTemplate, FormTemplate, AccountTemplate — required before each release
  - **Requirements:** 3.9, 3.10, 17.7, 17.8, 17.10, 17.11, 17.13
  - **Priority:** required

- [ ] 86. Configure CI pipeline and write documentation
  - CI pipeline YAML (GitHub Actions or equivalent) implements step order: install → lint → type-check → build-tokens → test:unit → build → analyze-bundle → lighthouse-ci → test:e2e → storybook:build
  - Build fails on: linting errors, TypeScript errors, test failures, axe-core violations, bundle budget exceeded, Lighthouse thresholds not met
  - Storybook static build generated on every PR; deployed to preview URL
  - Preview builds deployed for every PR at unique URLs
  - `README.md` at project root: overview, setup, development commands, architecture summary, contribution guidelines
  - `tokens/README.md`: three-layer token structure, usage rules, how to add/change tokens, JSON-to-CSS regeneration
  - `docs/adr/` directory with Architecture Decision Records for: Next.js App Router, next-intl, shadcn/ui, React Hook Form + Zod, three-layer token system
  - `CHANGELOG.md` initialized following Keep a Changelog format
  - **Requirements:** 18.7, 18.8, 18.10, 18.11, 18.12, 19.1, 19.2, 19.11, 19.14
  - **Priority:** required

  - [~] 86.1 Configure CI YAML pipeline
    - Full step order with failure gates at each step
    - Bundle size PR comment; Lighthouse score PR comment; Storybook preview deploy
    - **Requirements:** 18.7, 18.9, 18.10, 18.11

  - [~] 86.2 Write project documentation
    - README.md, tokens/README.md, ADRs, CHANGELOG.md, accessibility testing procedure, contribution guide
    - **Requirements:** 19.1, 19.2, 19.8, 19.11, 19.12, 19.14

---

## Task Dependency Graph

```mermaid
graph TD
  T1[1. Init Next.js + TypeScript] --> T2[2. Configure Tailwind]
  T1 --> T3[3. Set up shadcn/ui]
  T1 --> T4[4. ESLint + Prettier]
  T1 --> T5[5. Husky + commitlint]
  T1 --> T6[6. Vitest + RTL]
  T1 --> T7[7. Playwright]
  T1 --> T8[8. fast-check]
  T1 --> T9[9. Bundle Analyzer + Lighthouse CI]

  T2 --> T10[10. Global Token JSON files]
  T10 --> T11[11. build-tokens.ts pipeline]
  T11 --> T12[12. globals.css imports tokens.css]
  T11 --> T13[13. Tailwind config semantic token references]
  T13 --> T14[14. Token lint rule for raw hex/px]
  T10 --> T15[15. PBT: P1 token propagation + P2 contrast]

  T12 --> T16[16. middleware.ts locale detection]
  T12 --> T17[17. i18n locale message files]
  T12 --> T18[18. ThemeProvider + FOUC prevention]
  T16 --> T19[19. app/locale/layout.tsx root layout]
  T17 --> T19
  T18 --> T19

  T16 --> T20[20. lib/utils/format.ts Intl wrappers]
  T16 --> T21[21. lib/utils/getHeaderVariant.ts]
  T6 --> T22[22. lib/accessibility/ utilities]
  T16 --> T23[23. PBT: P3 locale detection + P4 path preservation]

  T3 --> T24[24. Button component]
  T3 --> T25[25. Input component]
  T3 --> T26[26. Select component]
  T3 --> T27[27. Checkbox + RadioGroup]
  T3 --> T28[28. Textarea]
  T3 --> T29[29. Accordion]
  T3 --> T30[30. Tabs]
  T22 --> T31[31. Dialog]
  T22 --> T32[32. Sheet]
  T3 --> T33[33. Table]
  T3 --> T34[34. Tooltip]
  T24 --> T35[35. axe-core tests for all primitives]
  T25 --> T35
  T26 --> T35
  T27 --> T35
  T28 --> T35
  T29 --> T35
  T30 --> T35
  T31 --> T35
  T32 --> T35
  T33 --> T35
  T34 --> T35

  T13 --> T36[36. Stack, Cluster, Grid, Container layout primitives]
  T22 --> T37[37. PageShell]
  T36 --> T37
  T21 --> T38[38. Header 4 variants]
  T37 --> T38
  T22 --> T39[39. DesktopNav]
  T22 --> T40[40. MobileNav]
  T39 --> T41[41. ResponsiveNav]
  T40 --> T41
  T17 --> T42[42. LanguageSelector]
  T36 --> T43[43. Footer]
  T38 --> T44[44. axe-core tests + sticky budget invariant]
  T40 --> T44

  T45[45. TrustIndicator] --> T55[55. Schema enforcement tests]
  T46[46. PricingBlock] --> T55
  T22 --> T47[47. HelpContactModule]
  T22 --> T48[48. EmptyState + ErrorState + LoadingState]
  T36 --> T49[49. Breadcrumbs]
  T22 --> T50[50. Search component]
  T48 --> T50
  T36 --> T51[51. Pagination]
  T45 --> T52[52. Card 5 variants]
  T46 --> T52
  T29 --> T53[53. ContentSection + FAQAccordion + StatusBadge + Alert + ContentAvailability]
  T32 --> T54[54. Filters component]
  T51 --> T54

  T22 --> T56[56. FormField wrapper]
  T25 --> T56
  T56 --> T57[57. FormStepper]
  T56 --> T58[58. ErrorSummary]
  T56 --> T59[59. MultiStepController + React Hook Form + Zod]
  T57 --> T59
  T58 --> T59
  T59 --> T60[60. Draft persistence]
  T60 --> T61[61. PBT: P6 sensitive field + P7 Zod idempotence]

  T37 --> T62[62. error.tsx + not-found.tsx + global-error.tsx]
  T48 --> T62
  T52 --> T63[63. HomepageTemplate]
  T45 --> T63
  T47 --> T63
  T38 --> T63
  T49 --> T64[64. ContentPageTemplate]
  T53 --> T64
  T54 --> T65[65. ListingTemplate]
  T51 --> T65
  T33 --> T65
  T49 --> T66[66. DetailTemplate]
  T45 --> T66
  T46 --> T66
  T47 --> T66
  T50 --> T67[67. SearchTemplate]
  T48 --> T67
  T50 --> T68[68. HelpTemplate]
  T47 --> T68
  T29 --> T68
  T45 --> T69[69. TrustTemplate]
  T31 --> T70[70. AccountTemplate]
  T59 --> T70
  T20 --> T70
  T31 --> T71[71. Auth routes sign-in + recover-access]
  T38 --> T71

  T63 --> T72[72. API: search route]
  T60 --> T73[73. API: support-cases route]
  T42 --> T74[74. API: locale route]
  T72 --> T76[76. sitemap.ts + robots.ts]
  T77[77. Security headers in next.config.ts] --> T86[86. CI pipeline + documentation]

  T78[78. Vitest coverage + unit/component tests]
  T35 --> T78
  T55 --> T78
  T61 --> T78
  T78 --> T79[79. Playwright E2E critical flows]
  T79 --> T80[80. Lighthouse CI score gates]
  T79 --> T81[81. Bundle analyzer CI gate]
  T79 --> T82[82. Slow-3G simulation tests]
  T78 --> T83[83. Pseudo-locale text overflow tests]
  T15 --> T84[84. All 12 PBT properties]
  T23 --> T84
  T61 --> T84
  T45 --> T84
  T46 --> T84
  T20 --> T84
  T83 --> T84
  T35 --> T85[85. Keyboard nav + a11y test suite]
  T79 --> T85
  T80 --> T86
  T81 --> T86
  T84 --> T86
  T85 --> T86
```

```json
{
  "waves": [
    { "id": "wave-1", "label": "Stage 1: Project Scaffold and Build Tooling", "taskIds": ["1", "2", "3", "4", "5", "6", "7", "8", "9"] },
    { "id": "wave-2", "label": "Stage 2: Design Token System", "taskIds": ["10", "11", "12", "13", "14", "15"] },
    { "id": "wave-3", "label": "Stage 3: Core Infrastructure", "taskIds": ["16", "17", "18", "19", "20", "21", "22", "23"] },
    { "id": "wave-4", "label": "Stage 4: Primitive Components", "taskIds": ["24", "25", "26", "27", "28", "29", "30", "31", "32", "33", "34", "35"] },
    { "id": "wave-5", "label": "Stage 5: Layout Primitives and Shell Patterns", "taskIds": ["36", "37", "38", "39", "40", "41", "42", "43", "44"] },
    { "id": "wave-6", "label": "Stage 6: Product Pattern Components", "taskIds": ["45", "46", "47", "48", "49", "50", "51", "52", "53", "54", "55"] },
    { "id": "wave-7", "label": "Stage 7: Form System", "taskIds": ["56", "57", "58", "59", "60", "61"] },
    { "id": "wave-8", "label": "Stage 8: Page Templates and Routes", "taskIds": ["62", "63", "64", "65", "66", "67", "68", "69", "70", "71"] },
    { "id": "wave-9", "label": "Stage 9: API Routes and Backend", "taskIds": ["72", "73", "74", "75", "76", "77"] },
    { "id": "wave-10", "label": "Stage 10: Testing, CI, and Performance", "taskIds": ["78", "79", "80", "81", "82", "83", "84", "85", "86"] }
  ]
}
```

---

## Notes

- All tasks marked **required** in their priority field are blocking — the CI pipeline will not pass without them.
- Property-based tests (P1–P12) are distributed across stages and consolidated in task 84; individual PBT tasks in earlier stages (15, 23, 61) are prerequisites for 84.
- Sensitive field patterns must be agreed upon and documented before task 60 (draft persistence) begins.
- The `build-tokens` script (task 11) must complete before any component work starts, as all components consume CSS custom properties generated by it.
- Manual screen reader testing (VoiceOver + NVDA) documented in task 85 is required before each release, not just in CI.
- ADRs in `docs/adr/` should be written as decisions are made during implementation, not retroactively at the end.
- All locale message files start with placeholder values; real translations should be coordinated with translators in parallel with Stage 4 component work so they are ready by Stage 8.
- The task dependency graph above reflects the minimum required sequencing; teams may parallelize work within a stage where dependencies allow.
