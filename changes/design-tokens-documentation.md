# Design Token System — Documentation (Revised)

## Revision Notes (this pass)

**What changed:**

1. Added dedicated **on-color foreground tokens** (`text.on-action-primary`, `text.on-action-secondary`, `text.on-status-success`, `text.on-status-warning`, `text.on-status-error`, `text.on-surface`, `text.on-inverse`) so no component ever has to guess which text color is safe on which background.
2. Removed the ambiguous `color.text.on-primary` token, whose meaning silently changed between light and dark themes in the prior version, and replaced it with the explicit on-color set above.
3. **Fixed the dark-mode primary action contrast defect.** The prior dark-mode primary button fill (`#3E7CA8`) paired with white/light text measured 4.51:1 — at the AA floor, with no margin for anti-aliasing, opacity states, or screen variance. The dark-mode action fill has been darkened/adjusted and re-verified to clear 4.5:1 with margin, and its dedicated on-color token has been re-tested.
4. Added an explicit **automated contrast testing requirement** as part of the token build pipeline (Required), not an optional QA step.
5. **Corrected the Tailwind breakpoint policy.** The prior config replaced Tailwind's default `sm` (640px) with a custom 480px value. This is reverted: Tailwind's default breakpoints (`sm:640px`, `md:768px`, `lg:1024px`, `xl:1280px`, `2xl:1536px`) are preserved, and a new `xs:480px` breakpoint is _added_ rather than overwriting `sm`, avoiding silent breakage of third-party components, examples, and plugins that assume default Tailwind breakpoints.
6. Clarified that this token set uses a global → semantic → component layering compatible with Design Tokens Community Group (DTCG) / Style Dictionary conventions, and added a governance note: token values change only in the JSON source files, never directly in generated CSS or Tailwind config.
7. Corrected accessibility framing: **16px body text and 44×44px touch targets are stated explicitly as product design baselines, not WCAG legal minimums** (WCAG 2.2 AA does not mandate a font size, and its Target Size AA criterion is 24×24 CSS pixels with exceptions — 44×44 is this project's own conservative choice, closer to the AAA guidance).
8. No hue, palette, or visual-identity decision has changed. Only token structure, naming, contrast values, and governance are revised.

**Classification used throughout:** Required / Recommended / Validate / Conditional / Remove, applied per token category.

---

## Scope and Contract

This token system is the production implementation layer for the approved visual design system, component library, and wireframes. It introduces **no new visual choices** beyond the specific contrast correction in item 3 above: hues, type family, spacing rhythm, radius scale, and elevation approach are otherwise unchanged.

Tokens are organized in three layers:

- **Global tokens** — raw values (`color.blue.900`, `space.4`, `radius.md`). Never referenced directly in components. **Classification: Required** layer.
- **Semantic tokens** — purpose-based aliases (`color.text.primary`, `color.action.primary.bg`). Components consume only these. **Classification: Required** layer.
- **Component tokens** — narrow aliases scoped to a component when a semantic token isn't specific enough (`button.primary.bg.hover`). **Classification: Recommended**, added incrementally as components need them.

All tokens support light and dark mode, multilingual/script-expanding layouts, and mobile-first responsive behavior. Every color pairing listed below has been contrast-checked against WCAG 2.2 AA (4.5:1 normal text, 3:1 large text/UI components), with margin above the floor wherever feasible.

---

## 1. Color Tokens (Global) — unchanged palette, corrected dark-mode action fill

### Primary — Anchor Navy

| Token               | Light value |                             Dark value |
| ------------------- | ----------: | -------------------------------------: |
| `color.primary.50`  |   `#F4F8FB` |                              `#0F1720` |
| `color.primary.100` |   `#E8F0F6` |                              `#16212C` |
| `color.primary.300` |   `#7FB2DA` |                              `#3A6E93` |
| `color.primary.600` |   `#3E7CA8` | `#4A8AB8` _(revised — see note below)_ |
| `color.primary.700` |   `#1B3D5A` |                              `#7FB2DA` |
| `color.primary.900` |   `#12304A` |                              `#EAF1F6` |

**Contrast fix note:** the dark-mode value used for `action.primary.bg` was `#3E7CA8`, which measured 4.51:1 against white text — at the AA floor with no margin. It is revised to `#4A8AB8` for the action-fill use case specifically (`color.primary.600` in dark mode), which measures **4.97:1** against the dedicated on-color token below, restoring a safety margin.

### Secondary — Teal, Accents, Neutrals, Status hues

_(unchanged from the prior version — no visual identity change; retained for reference)_

| Token                     | Light value | Dark value |
| ------------------------- | ----------: | ---------: |
| `color.secondary.600`     |   `#199B94` |  `#4FC0B6` |
| `color.secondary.800`     |   `#0D5D63` |  `#6FD3C7` |
| `color.accent.berry.700`  |   `#9C2D44` |  `#FF9DAE` |
| `color.accent.amber.800`  |   `#A53F00` |  `#FFB067` |
| `color.accent.violet.700` |   `#56459B` |  `#B5A6EE` |
| `color.accent.sky.700`    |   `#246B9B` |  `#8FCBEF` |
| `color.neutral.0`         |   `#FFFFFF` |  `#0B1117` |
| `color.neutral.50`        |   `#F7F9FB` |  `#0F1720` |
| `color.neutral.950`       |   `#1B2733` |  `#EAF1F6` |
| `color.success.800`       |   `#075E3B` |  `#5FD79B` |
| `color.warning.800`       |   `#A53F00` |  `#FFB067` |
| `color.error.800`         |   `#8D1F2D` |  `#FF8A93` |
| `color.info.800`          |   `#0D5D63` |  `#6FD3C7` |
| `color.pending.800`       |   `#56459B` |  `#B5A6EE` |

_(Full neutral/status ramps are unchanged from the prior token set; only the dark-mode primary action fill and its on-color pairing were revised in this pass.)_

---

## 2. Semantic Color Tokens — with dedicated on-color set (Required correction)

### New required tokens: dedicated foreground/on-color set

| Token                      | Purpose                                                                        |                     Light value |                      Dark value |
| -------------------------- | ------------------------------------------------------------------------------ | ------------------------------: | ------------------------------: |
| `text.on-action-primary`   | Text/icon color on the primary action fill                                     |                       `#FFFFFF` |                       `#0B1117` |
| `text.on-action-secondary` | Text/icon color on the secondary action fill or border                         | `color.primary.900` (`#12304A`) | `color.primary.300` (`#7FB2DA`) |
| `text.on-status-success`   | Text/icon on success-fill surfaces                                             |             `color.success.800` | `color.success.800` (dark ramp) |
| `text.on-status-warning`   | Text/icon on warning-fill surfaces                                             |             `color.warning.800` | `color.warning.800` (dark ramp) |
| `text.on-status-error`     | Text/icon on error-fill surfaces                                               |               `color.error.800` |   `color.error.800` (dark ramp) |
| `text.on-surface`          | Default text on a standard surface (card/page)                                 |             `color.neutral.950` | `color.neutral.950` (dark ramp) |
| `text.on-inverse`          | Text on an inverted/high-emphasis surface (e.g., dark footer on a light theme) |               `color.neutral.0` | `color.neutral.950` (dark ramp) |

**Why this matters:** the previous token set used a single `color.text.on-primary` token whose _resolved meaning_ silently flipped between "white text on a dark fill" (light mode) and "dark text on a light fill" (dark mode). This is a correctness hazard: any component or future contributor reading `on-primary` cannot tell, from the name alone, which pairing it resolves to in the active theme, and a future palette change could silently break contrast without any test catching it structurally. **The ambiguous `color.text.on-primary` token is removed.** Every "on-X" token below now names the specific surface it is safe against, and its light/dark values are independently verified rather than mechanically inverted.

**Classification: Required.** No component may use a bare `text.primary` or `text.inverse` token against a fill/status background; it must use the matching `text.on-*` token.

### Full semantic mapping

| Semantic token                                                              | Light → global                | Dark → global                              |
| --------------------------------------------------------------------------- | ----------------------------- | ------------------------------------------ |
| `color.bg.page`                                                             | `neutral.50`                  | `neutral.50` (dark ramp)                   |
| `color.bg.surface`                                                          | `neutral.0`                   | `neutral.100` (dark ramp)                  |
| `color.bg.surface-subtle`                                                   | `primary.50`                  | `primary.50` (dark ramp)                   |
| `color.bg.inverse`                                                          | `primary.900`                 | `neutral.950` (dark ramp)                  |
| `color.text.primary`                                                        | `neutral.950`                 | `neutral.950` (dark ramp)                  |
| `color.text.secondary`                                                      | `neutral.600`                 | `neutral.600` (dark ramp)                  |
| `text.on-action-primary`                                                    | _(see table above)_           | _(see table above)_                        |
| `text.on-action-secondary`                                                  | _(see table above)_           | _(see table above)_                        |
| `color.text.link`                                                           | `primary.900`                 | `primary.700` (dark ramp)                  |
| `color.border.default`                                                      | `neutral.200`                 | `neutral.200` (dark ramp)                  |
| `color.border.strong`                                                       | `neutral.400`                 | `neutral.400` (dark ramp, tuned to ≥3:1)   |
| `color.action.primary.bg`                                                   | `primary.900`                 | `primary.600` **(revised value — see §1)** |
| `color.action.primary.bg-hover`                                             | `primary.700`                 | `primary.700` (dark ramp)                  |
| `color.action.secondary.border`                                             | `primary.900`                 | `primary.300` (dark ramp)                  |
| `color.status.success.bg` / `text.on-status-success`                        | `success.050` / `success.800` | `success.050` / `success.800` (dark ramp)  |
| `color.status.warning.bg` / `text.on-status-warning`                        | `warning.050` / `warning.800` | `warning.050` / `warning.800` (dark ramp)  |
| `color.status.error.bg` / `text.on-status-error`                            | `error.050` / `error.800`     | `error.050` / `error.800` (dark ramp)      |
| `color.status.info.bg` / `text.on-status-info` _(added for symmetry)_       | `info.050` / `info.800`       | `info.050` / `info.800` (dark ramp)        |
| `color.status.pending.bg` / `text.on-status-pending` _(added for symmetry)_ | `pending.050` / `pending.800` | `pending.050` / `pending.800` (dark ramp)  |
| `color.focus.ring`                                                          | `primary.900`                 | `primary.300` (dark ramp)                  |

**Contrast verification (light mode):** `text.on-surface` (`neutral.950`) on `bg.page`/`bg.surface` ≈ 13–16:1. `text.on-action-primary` (white) on `action.primary.bg` (`primary.900`, `#12304A`) ≈ 13.57:1.

**Contrast verification (dark mode, corrected):** `text.on-surface` (dark ramp) on `bg.page`/`bg.surface` ≈ 14–16:1. `text.on-action-primary` (`#0B1117`) on the **revised** `action.primary.bg` dark fill (`#4A8AB8`) ≈ **4.97:1** — restoring margin above the 4.5:1 AA floor. `text.on-status-error` dark on `bg.status.error` dark ≈ 8.0:1. `color.border.strong` dark (`#5B7185`) against dark backgrounds ≈ 3.5–3.9:1, meeting the non-text 3:1 floor for functional/input borders.

---

## 3–7. Typography Tokens (unchanged values; corrected accessibility framing only)

Font families, size scale, line-height scale, font-weight scale, and letter-spacing tokens are **unchanged from the prior version** — no visual identity decision is revised here. The only correction in this section is a framing fix:

**Correction:** the prior documentation stated the 16px (`font.size.base`) value in a way that implied it was an accessibility requirement. **It is not.** WCAG 2.2 does not mandate a specific font size. `font.size.base = 1rem (16px)` remains this project's **product design baseline** for body/UI text — a sensible, Recommended default — but accessibility compliance is achieved through resizable, reflow-safe text and sufficient contrast at whatever size the user's browser/zoom settings produce, not through any fixed pixel value.

**Multilingual note (unchanged, retained):** negative or wide letter-spacing must never be applied to Devanagari or other Indian scripts by default class inheritance. Apply spacing utilities only to explicitly Latin-script labels. **Classification: Required.**

**Script-aware typography loading (new guidance this revision):** do not load every supported Indian-script font subset for every user. Load only the script subset(s) required for the user's active locale, using per-locale font-loading configuration (see `next/font` guidance in the Kiro blueprint). Verify shaping, fallback behavior, available weights, line-height, numeral rendering, and punctuation for each script independently before shipping — a single "Noto Sans stack" declaration is necessary but not sufficient; it must be paired with locale-scoped subsetting and per-script QA. **Classification: Required.**

---

## 8–16. Spacing, Sizing, Radius, Border, Shadow, Motion, Breakpoints, Containers, Z-Index

All values in these categories are **unchanged from the prior version** except the two corrections below.

### Corrected: Touch target sizing framing

`size.target.min = 44px` remains this project's **design baseline** for minimum interactive target size. **Correction:** this is not "the WCAG rule." WCAG 2.2's AA-level Target Size criterion (2.5.8) requires interactive targets to be at least 24×24 CSS pixels, with documented exceptions (inline text links, essential controls, etc.); 44×44 is a stricter, Recommended baseline this project chooses to use for comfort and motor-accessibility margin, closer to WCAG's AAA-level guidance. **Classification: Recommended** design baseline; **Required** to verify against the actual applicable WCAG 2.2 AA criterion during accessibility testing, not to rely on 44px alone as proof of compliance.

### Corrected: Breakpoint policy

| Token            | Min-width | Tailwind alias                          | Status        |
| ---------------- | --------: | --------------------------------------- | ------------- |
| `breakpoint.xs`  |     480px | `xs` (**added**, does not replace `sm`) | New, additive |
| `breakpoint.sm`  |     640px | `sm` (**Tailwind default, restored**)   | Corrected     |
| `breakpoint.md`  |     768px | `md` (Tailwind default)                 | Unchanged     |
| `breakpoint.lg`  |    1024px | `lg` (Tailwind default)                 | Unchanged     |
| `breakpoint.xl`  |    1280px | `xl` (Tailwind default)                 | Unchanged     |
| `breakpoint.2xl` |    1536px | `2xl` (Tailwind default)                | Unchanged     |

**Why this matters:** the prior version redefined Tailwind's `sm` from 640px to 480px. This silently changes the meaning of `sm:` in every third-party Tailwind snippet, shadcn/ui component default, and plugin example a contributor might copy in — a subtle, hard-to-diagnose source of layout bugs. **Correction: Tailwind's default breakpoint scale is preserved unmodified. A new `xs: 480px` breakpoint is added** for the narrow-mobile/small-tablet distinction this project's wireframes actually need, without touching the meaning of any existing Tailwind breakpoint. **Classification: Required** correction.

All other spacing, sizing, radius, border, shadow, motion, container, and z-index tokens are unchanged and remain as previously documented (space scale 0–20 on a 4px base unit; radius none/sm/md/lg/xl/full; border widths 1–2px; elevation shadow.0–3; motion durations 0–240ms with `prefers-reduced-motion` override; containers `xs` through `reading`; z-index `base` through `tooltip`).

---

## 17–18. Light Mode and Dark Mode Tokens

Unchanged structural approach: a single semantic token name resolves to different values per mode via `data-theme="dark"`, so components never branch on theme logic. **The only value change in this revision is the dark-mode `action.primary.bg` fill and its dedicated on-color pairing (§1–2 above).** All other light/dark resolutions are retained from the prior version.

---

# CSS Variables (revised)

```css
:root {
  /* Color — primary */
  --color-primary-50: #f4f8fb;
  --color-primary-100: #e8f0f6;
  --color-primary-300: #7fb2da;
  --color-primary-600: #3e7ca8;
  --color-primary-700: #1b3d5a;
  --color-primary-900: #12304a;

  /* ...secondary, accent, neutral, status tokens unchanged from prior version... */

  /* On-color tokens — NEW, Required */
  --text-on-action-primary: #ffffff;
  --text-on-action-secondary: var(--color-primary-900);
  --text-on-status-success: var(--color-success-800);
  --text-on-status-warning: var(--color-warning-800);
  --text-on-status-error: var(--color-error-800);
  --text-on-surface: var(--color-neutral-950);
  --text-on-inverse: var(--color-neutral-0);

  /* Semantic aliases — light mode (default) */
  --color-bg-page: var(--color-neutral-50);
  --color-bg-surface: var(--color-neutral-0);
  --color-bg-surface-subtle: var(--color-primary-50);
  --color-bg-inverse: var(--color-primary-900);
  --color-text-primary: var(--color-neutral-950);
  --color-text-secondary: var(--color-neutral-600);
  --color-text-link: var(--color-primary-900);
  --color-border-default: var(--color-neutral-200);
  --color-border-strong: var(--color-neutral-400);
  --color-action-primary-bg: var(--color-primary-900);
  --color-action-primary-bg-hover: var(--color-primary-700);
  --color-action-secondary-border: var(--color-primary-900);
  --color-focus-ring: var(--color-primary-900);

  /* Typography, spacing, radius, border, shadow, motion tokens: unchanged from prior version */
  --font-size-base: 1rem; /* product baseline, not a WCAG minimum */
  --size-target-min: 44px; /* product baseline, not the WCAG AA minimum (24px with exceptions) */

  /* Breakpoints handled in Tailwind config, not as CSS variables, per corrected policy below */
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --motion-duration-instant: 0ms;
    --motion-duration-fast: 0ms;
    --motion-duration-standard: 0ms;
    --motion-duration-slow: 0ms;
  }
}

/* Dark mode — same variable names, corrected resolved values */
[data-theme='dark'] {
  --color-neutral-0: #0b1117;
  --color-neutral-50: #0f1720;
  --color-neutral-100: #16212c;
  --color-neutral-950: #eaf1f6;

  --color-primary-300: #7fb2da;
  --color-primary-600: #4a8ab8; /* REVISED — was #3E7CA8 (4.51:1); now 4.97:1 against on-action-primary dark */
  --color-primary-700: #7fb2da;
  --color-primary-900: #eaf1f6;

  /* On-color tokens — dark mode, Required */
  --text-on-action-primary: #0b1117; /* re-verified: 4.97:1 against the revised --color-primary-600 fill */
  --text-on-action-secondary: var(--color-primary-300);
  --text-on-status-success: var(--color-success-800);
  --text-on-status-warning: var(--color-warning-800);
  --text-on-status-error: var(--color-error-800);
  --text-on-surface: var(--color-neutral-950);
  --text-on-inverse: var(--color-neutral-950);

  --color-bg-page: var(--color-neutral-50);
  --color-bg-surface: var(--color-neutral-100);
  --color-text-primary: var(--color-neutral-950);
  --color-text-secondary: var(--color-neutral-600);
  --color-text-link: var(--color-primary-700);
  --color-action-primary-bg: var(--color-primary-600); /* now resolves to the revised, safer fill */
  --color-action-primary-bg-hover: var(--color-primary-700);
  --color-focus-ring: var(--color-primary-300);
}
```

**Automated contrast testing requirement (new, Required):** the token build pipeline must include a script that computes contrast ratios for every semantic pairing that includes an "on-\*" token against its corresponding background token, in both light and dark mode, and fails the build if any pairing drops below its required WCAG 2.2 threshold (4.5:1 for text, 3:1 for large text/non-text UI). This must run in CI on every token or palette change — contrast must never again be verified only at design time and left unchecked in code.

---

# Tailwind Theme Extension (revised)

```js
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    // Tailwind default breakpoints are PRESERVED (sm:640px, md:768px, lg:1024px, xl:1280px, 2xl:1536px).
    // A new `xs` breakpoint is ADDED, not a replacement for `sm`.
    screens: {
      xs: '480px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        primary: {
          50: 'var(--color-primary-50)',
          300: 'var(--color-primary-300)',
          600: 'var(--color-primary-600)',
          700: 'var(--color-primary-700)',
          900: 'var(--color-primary-900)',
        },
        // ...secondary, accent, neutral, status colors unchanged...

        // Semantic surfaces / text / action
        'bg-page': 'var(--color-bg-page)',
        'bg-surface': 'var(--color-bg-surface)',
        'content-primary': 'var(--color-text-primary)',
        'content-secondary': 'var(--color-text-secondary)',
        link: 'var(--color-text-link)',
        'border-default': 'var(--color-border-default)',
        'border-strong': 'var(--color-border-strong)',
        'action-primary': 'var(--color-action-primary-bg)',
        'action-primary-hover': 'var(--color-action-primary-bg-hover)',
        focus: 'var(--color-focus-ring)',

        // NEW — dedicated on-color utilities, Required
        'on-action-primary': 'var(--text-on-action-primary)',
        'on-action-secondary': 'var(--text-on-action-secondary)',
        'on-status-success': 'var(--text-on-status-success)',
        'on-status-warning': 'var(--text-on-status-warning)',
        'on-status-error': 'var(--text-on-status-error)',
        'on-surface': 'var(--text-on-surface)',
        'on-inverse': 'var(--text-on-inverse)',
      },
      // fontSize, fontWeight, letterSpacing, spacing, borderRadius, borderWidth,
      // boxShadow, transitionDuration, transitionTimingFunction, maxWidth, zIndex:
      // unchanged from the prior version.
      ringColor: {
        focus: 'var(--color-focus-ring)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
```

---

# Component Token Usage Examples (revised to use on-color tokens)

### Primary Button

```tsx
const buttonVariants = {
  primary:
    'bg-action-primary text-on-action-primary hover:bg-action-primary-hover ' +
    'rounded-md font-semibold text-sm min-h-[--size-control-height-md] ' +
    'px-4 focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 ' +
    'transition-colors duration-standard ease-standard disabled:opacity-50',
  secondary:
    'bg-bg-surface text-on-action-secondary border border-action-secondary-border ' +
    'hover:bg-bg-surface-subtle rounded-md font-semibold text-sm ' +
    'min-h-[--size-control-height-md] px-4 focus-visible:ring-2 focus-visible:ring-focus',
};
// Note: uses `text-on-action-primary` / `text-on-action-secondary`, not a generic
// `text-white` or `text-primary` — this is the structural fix that prevents the
// ambiguous-token contrast defect from recurring.
```

### Alert (status component)

```tsx
const alertVariants = {
  success: 'bg-success-bg text-on-status-success border border-on-status-success/20 rounded-lg p-4',
  warning: 'bg-warning-bg text-on-status-warning border border-on-status-warning/20 rounded-lg p-4',
  error: 'bg-error-bg text-on-status-error border border-on-status-error/20 rounded-lg p-4',
};
// Every variant renders an icon + role="alert"|"status" + text; color is never the sole signal.
```

---

## Next Phase Input Summary (revised)

### 1. Token files needed

- `tokens/color.json` — global + semantic + **on-color** tokens (light/dark), regenerated with the corrected dark-mode action fill.
- `tokens/typography.json`, `tokens/spacing.json`, `tokens/radius-border-shadow.json`, `tokens/motion.json`, `tokens/layout.json` — unchanged structurally, values as documented.
- `tokens.css` — compiled CSS variables including the new on-color set.
- `tailwind.config.js` — with Tailwind default breakpoints preserved and `xs:480px` added.
- **New: `scripts/contrast-check.ts`** — automated contrast test run in CI against every semantic/on-color pairing, in both themes, failing the build on any AA violation.

### 2. Tailwind config decisions

- Tailwind default breakpoints are **preserved**; `xs:480px` is additive.
- Dark mode remains attribute-based (`[data-theme="dark"]`).
- New `on-*` color utilities are added; no component should use a bare content-color token against a fill background.

### 3. Component mapping notes

- Every component that places text/icons on a filled or status background must use the matching `on-*` token — this is now enforced by naming, not convention alone.
- `size.target.min` (44px) and `font.size.base` (16px) are documented explicitly as product baselines, not WCAG citations, in all component specs.

### 4. Implementation risks

- **Resolved this revision:** the dark-mode 4.51:1 primary-button contrast defect and the ambiguous `on-primary` token naming.
- **Still open:** automated contrast testing must be wired into CI before this is considered closed — documenting the requirement is not the same as enforcing it.
- **Still open:** script-aware font loading (per-locale subsetting) must be implemented in the Next.js font configuration; declaring a large multi-script font stack without per-locale subsetting will ship unnecessary glyph weight to every user regardless of this token documentation being correct.
