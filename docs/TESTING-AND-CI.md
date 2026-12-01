# Testing & CI Pipeline Guide

This document describes the quality assurance, automated testing, performance budgeting, and CI pipeline for the Indian Context Website Framework.

## 1. Test Suites & Commands

| Command                   | Purpose                                                                               |
| ------------------------- | ------------------------------------------------------------------------------------- |
| `npm test`                | Run all Vitest unit, property-based, and component a11y tests                         |
| `npm run test:coverage`   | Run Vitest with V8 coverage thresholds (80% statements/functions/lines, 75% branches) |
| `npm run test:properties` | Run all 12 `fast-check` property-based test suites                                    |
| `npm run test:a11y`       | Run `jest-axe` and keyboard navigation tests under `tests/a11y/`                      |
| `npm run test:e2e`        | Run Playwright E2E, slow-3G, pseudo-locale, and `@axe-core/playwright` suites         |
| `npm run analyze:check`   | Enforce per-route (180 KB gzip) and per-chunk (120 KB gzip) JS budgets on `.next/`    |
| `npm run lhci`            | Run Lighthouse CI mobile audits against `lighthouserc.json` budgets                   |

## 2. Property-Based Tests (12 Invariants)

All 12 properties run 100+ `fast-check` iterations per test:

1. **P1 — Token Propagation** (`tests/unit/tokens.property.test.ts`): Primitive token updates propagate through semantic CSS variables.
2. **P2 — WCAG 2.2 AA Contrast** (`tests/unit/tokens.property.test.ts`): Light and dark semantic pairs meet >= 4.5:1 (normal text) and >= 3.0:1 (UI/focus).
3. **P3 — Locale Detection Priority** (`tests/unit/middleware-locale.property.test.ts`): Cookie > `Accept-Language` > default (`en`).
4. **P4 — Locale Switch Path Preservation** (`tests/unit/middleware-locale.property.test.ts`): Switching locales preserves path segments and query strings.
5. **P5 — Locale-Aware Formatting** (`tests/unit/framework-invariants.property.test.ts`): `formatDate`, `formatCurrency`, `formatNumber`, and `formatRelativeTime` produce valid output across all 10 Indian locales and throw `FormatError` on invalid inputs.
6. **P6 — Header Variant Determinism** (`tests/unit/framework-invariants.property.test.ts`): `getHeaderVariant` and `shouldShowMobileNav` deterministically enforce priority and mobile nav visibility.
7. **P7 — I18n Parity & Placeholders** (`tests/unit/framework-invariants.property.test.ts`): All 10 locale JSON files match `en.json` keys and preserve `{placeholder}` tokens.
8. **P8 — Sticky Element Budget** (`tests/unit/framework-invariants.property.test.ts`): At most 2 sticky chrome elements (`<= 140px` total height).
9. **P9 — Sensitive Field Exclusion** (`tests/unit/framework-invariants.property.test.ts`): Sensitive fields (`password`, `otp`, `pin`, `aadhaar`, `pan`, `cvv`, `token`, `secret`) are never persisted in form drafts.
10. **P10 — Trust & Pricing Schema Enforcement** (`tests/unit/framework-invariants.property.test.ts`): `taxNote`/`termsUrl` and `verifiedBy`/`lastReviewed` are strictly required.
11. **P11 — Touch Target & Scale Monotonicity** (`tests/unit/framework-invariants.property.test.ts`): Minimum interactive target >= 44px; spacing and z-index scales are strictly monotonic.
12. **P12 — Security Headers & CSP** (`tests/unit/framework-invariants.property.test.ts`): `next.config.mjs` enforces `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy`, and `Cache-Control: no-store` on account routes.

## 3. E2E, Slow-3G, Pseudo-Locale & Accessibility

- **Playwright Projects** (`playwright.config.ts`): `chromium-mobile-375`, `chromium-tablet-768`, `chromium-desktop-1280`, `firefox`, `webkit`.
- **Critical Flows** (`tests/e2e/critical-flows.spec.ts`): Root locale redirect, language switching, route availability, 400% zoom (320px) reflow, `/api/health`.
- **Slow-3G Simulation** (`tests/e2e/slow-3g.spec.ts`): CDP 400kbps / 400ms RTT throttling and 503 error recovery.
- **Pseudo-Locale Overflow** (`tests/unit/pseudo-locale.test.ts`, `tests/e2e/pseudo-locale.spec.ts`): Simulates ~40% string expansion while preserving placeholders and checking for horizontal overflow.
- **Keyboard & Axe A11y** (`tests/a11y/keyboard-navigation.test.tsx`, `tests/e2e/a11y-keyboard.spec.ts`): Skip-to-content link, focus trap, return focus, live regions, and WCAG 2.2 AA `axe-core` scans.

## 4. CI Pipeline & Budgets

`.github/workflows/ci.yml` runs five gates:

1. `lint-and-typecheck`: ESLint, `tsc --noEmit`, Prettier check.
2. `unit-and-coverage`: Vitest with 80/75/80/80 coverage thresholds.
3. `build-and-bundle-gate`: `next build` + `scripts/check-bundle-budget.ts`.
4. `e2e-and-a11y`: Playwright cross-viewport/browser E2E + axe audits.
5. `lighthouse-ci`: `lighthouserc.json` mobile budgets (Performance >= 0.80, Accessibility >= 0.95, Best Practices >= 0.90, SEO >= 0.90).
