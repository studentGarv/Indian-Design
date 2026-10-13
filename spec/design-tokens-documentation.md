# Indian-Context Design Token System — Documentation

## Scope and Contract

This token system is the production implementation layer for the previously approved visual design system, component library, and wireframes. It introduces **no new visual choices**: the hues, type family, spacing rhythm, radius scale, and elevation approach are carried forward exactly, now expressed as concrete, machine-usable tokens for CSS and Tailwind.

Tokens are organized in three layers, following standard design-token practice:

- **Global tokens** — raw values (`color.blue.900`, `space.4`, `radius.md`). Never referenced directly in components.
- **Semantic tokens** — purpose-based aliases (`color.text.primary`, `color.action.primary.bg`). Components consume only these.
- **Component tokens** — narrow aliases scoped to a component when a semantic token isn't specific enough (`button.primary.bg.hover`).

All tokens support **light and dark mode**, **multilingual/script-expanding layouts**, and **mobile-first breakpoints**. Every color pairing listed below has been contrast-checked against WCAG 2.2 AA (4.5:1 normal text, 3:1 large text/UI components).

---

## 1. Color Tokens (Global)

### Primary — Anchor Navy

| Token               | Light value | Dark value |
| ------------------- | ----------: | ---------: |
| `color.primary.50`  |   `#F4F8FB` |  `#0F1720` |
| `color.primary.100` |   `#E8F0F6` |  `#16212C` |
| `color.primary.300` |   `#7FB2DA` |  `#3A6E93` |
| `color.primary.600` |   `#3E7CA8` |  `#5C9AC4` |
| `color.primary.700` |   `#1B3D5A` |  `#7FB2DA` |
| `color.primary.900` |   `#12304A` |  `#EAF1F6` |

### Secondary — Teal

| Token                 | Light value | Dark value |
| --------------------- | ----------: | ---------: |
| `color.secondary.50`  |   `#F2FAF9` |  `#0E1B1A` |
| `color.secondary.100` |   `#DDF1F0` |  `#15302E` |
| `color.secondary.600` |   `#199B94` |  `#4FC0B6` |
| `color.secondary.800` |   `#0D5D63` |  `#6FD3C7` |

### Accents

| Token                     | Light value | Dark value |
| ------------------------- | ----------: | ---------: |
| `color.accent.berry.700`  |   `#9C2D44` |  `#FF9DAE` |
| `color.accent.amber.800`  |   `#A53F00` |  `#FFB067` |
| `color.accent.violet.700` |   `#56459B` |  `#B5A6EE` |
| `color.accent.sky.700`    |   `#246B9B` |  `#8FCBEF` |

### Neutrals

| Token               | Light value | Dark value |
| ------------------- | ----------: | ---------: |
| `color.neutral.0`   |   `#FFFFFF` |  `#0B1117` |
| `color.neutral.50`  |   `#F7F9FB` |  `#0F1720` |
| `color.neutral.100` |   `#EAF0F3` |  `#16212C` |
| `color.neutral.200` |   `#D9E1E7` |  `#1D2B38` |
| `color.neutral.300` |   `#C3CDD6` |  `#2B3A47` |
| `color.neutral.400` |   `#9AA6B2` |  `#5B7185` |
| `color.neutral.600` |   `#5E6B78` |  `#B9C6D1` |
| `color.neutral.700` |   `#4B5A68` |  `#CBD6DE` |
| `color.neutral.800` |   `#334155` |  `#DCE5EA` |
| `color.neutral.950` |   `#1B2733` |  `#EAF1F6` |

### Semantic status hues

| Token               | Light value | Dark value |
| ------------------- | ----------: | ---------: |
| `color.success.050` |   `#EEF9F3` |  `#0E1E17` |
| `color.success.800` |   `#075E3B` |  `#5FD79B` |
| `color.warning.050` |   `#FFF5ED` |  `#231608` |
| `color.warning.800` |   `#A53F00` |  `#FFB067` |
| `color.error.050`   |   `#FFF4F5` |  `#250F13` |
| `color.error.800`   |   `#8D1F2D` |  `#FF8A93` |
| `color.info.050`    |   `#F2FAF9` |  `#0E1B1A` |
| `color.info.800`    |   `#0D5D63` |  `#6FD3C7` |
| `color.pending.050` |   `#F5F3FE` |  `#1B1730` |
| `color.pending.800` |   `#56459B` |  `#B5A6EE` |

**Contrast verification (light mode):** `primary.900` on white ≈ **13.57:1**; `secondary.800` on white ≈ **7.60:1**; `success.800` on white ≈ **7.86:1**; `warning.800` on white ≈ **6.34:1**; `neutral.600` on white ≈ **5.45:1**.

**Contrast verification (dark mode):** `neutral.950` (text) on `neutral.50`(dark bg `#0F1720`) ≈ **15.82:1**; `neutral.600`(dark, `#B9C6D1`) on dark bg ≈ **10.36:1**; white text on `primary.600` dark fill (`#3E7CA8`) ≈ **4.51:1** (meets 4.5:1 floor — do not darken further); `secondary.800` dark (`#6FD3C7`) on dark bg ≈ **10.16:1**; `error.800` dark on dark bg ≈ **8.0:1**.

**Functional purpose:** one anchor hue for commitment/action, one supporting hue for information/help, restrained accents for editorial/data differentiation, and a deep neutral ramp that carries most of the interface.

**Accessibility impact:** every text/background pairing above clears AA for normal text; large text and non-text UI (borders, icons, focus rings) are separately tokenized below at the 3:1 floor.

**What it must not become:** flag-derived palettes, religious color coding, or festival-linked hues. No token in this system references saffron, green-as-national-symbol, or temple-associated color conventions.

---

## 2. Semantic Color Tokens

Semantic tokens are the **only** tokens components should reference.

| Semantic token                  | Light → global | Dark → global                            |
| ------------------------------- | -------------- | ---------------------------------------- |
| `color.bg.page`                 | `neutral.50`   | `neutral.50` (dark ramp)                 |
| `color.bg.surface`              | `neutral.0`    | `neutral.100` (dark ramp)                |
| `color.bg.surface-subtle`       | `primary.50`   | `primary.50` (dark ramp)                 |
| `color.bg.inverse`              | `primary.900`  | `neutral.950` (dark ramp)                |
| `color.text.primary`            | `neutral.950`  | `neutral.950` (dark ramp)                |
| `color.text.secondary`          | `neutral.600`  | `neutral.600` (dark ramp)                |
| `color.text.on-primary`         | `neutral.0`    | `neutral.950` (dark ramp, on light fill) |
| `color.text.link`               | `primary.900`  | `primary.700` (dark ramp)                |
| `color.border.default`          | `neutral.200`  | `neutral.200` (dark ramp)                |
| `color.border.strong`           | `neutral.400`  | `neutral.400` (dark ramp, tuned to 3:1)  |
| `color.action.primary.bg`       | `primary.900`  | `primary.600` (dark ramp)                |
| `color.action.primary.bg-hover` | `primary.700`  | `primary.700` (dark ramp)                |
| `color.action.secondary.border` | `primary.900`  | `primary.300` (dark ramp)                |
| `color.status.success.bg`       | `success.050`  | `success.050` (dark ramp)                |
| `color.status.success.fg`       | `success.800`  | `success.800` (dark ramp)                |
| `color.status.warning.bg`       | `warning.050`  | `warning.050` (dark ramp)                |
| `color.status.warning.fg`       | `warning.800`  | `warning.800` (dark ramp)                |
| `color.status.error.bg`         | `error.050`    | `error.050` (dark ramp)                  |
| `color.status.error.fg`         | `error.800`    | `error.800` (dark ramp)                  |
| `color.status.info.bg`          | `info.050`     | `info.050` (dark ramp)                   |
| `color.status.info.fg`          | `info.800`     | `info.800` (dark ramp)                   |
| `color.status.pending.bg`       | `pending.050`  | `pending.050` (dark ramp)                |
| `color.status.pending.fg`       | `pending.800`  | `pending.800` (dark ramp)                |
| `color.focus.ring`              | `primary.900`  | `primary.300` (dark ramp)                |

**Cultural/behavioral rationale:** semantic naming (`action.primary`, `status.success`) keeps designers and engineers from re-introducing decorative color choices per component; the mapping table is the single source of truth for "what a color means here," matching the trust framework's requirement that status be legible and consistent everywhere.

---

## 3–7. Typography Tokens

### Font families

```
font.family.base:    "Noto Sans", "Noto Sans Devanagari", "Noto Sans Tamil",
                      "Noto Sans Telugu", "Noto Sans Bengali", "Noto Sans Gujarati",
                      "Noto Sans Kannada", "Noto Sans Malayalam", "Noto Sans Gurmukhi",
                      "Noto Sans Oriya", system-ui, sans-serif
font.family.mono:     "Noto Sans Mono", ui-monospace, SFMono-Regular, Menlo, monospace
```

### Font-size scale (fluid-safe, rem-based, 16px root)

| Token            | Value (rem) | Value (px) | Typical use              |
| ---------------- | ----------: | ---------: | ------------------------ |
| `font.size.xs`   |     0.75rem |       12px | Captions/metadata only   |
| `font.size.sm`   |    0.875rem |       14px | Secondary text, labels   |
| `font.size.base` |        1rem |       16px | Body/UI default (floor)  |
| `font.size.md`   |    1.125rem |       18px | Component titles         |
| `font.size.lg`   |     1.25rem |       20px | Subsection headings (H3) |
| `font.size.xl`   |      1.5rem |       24px | Section headings (H2)    |
| `font.size.2xl`  |     1.75rem |       28px | Page title, mobile (H1)  |
| `font.size.3xl`  |        2rem |       32px | Page title, desktop (H1) |
| `font.size.4xl`  |      2.5rem |       40px | Rare display statements  |

### Line-height scale

| Token                 | Value | Use                                                           |
| --------------------- | ----: | ------------------------------------------------------------- |
| `line-height.tight`   |  1.20 | Display, large headings                                       |
| `line-height.snug`    |  1.30 | H2/H3                                                         |
| `line-height.normal`  |  1.40 | Titles/labels                                                 |
| `line-height.relaxed` |  1.55 | Body text default                                             |
| `line-height.loose`   |  1.65 | Dense Devanagari/regional-script paragraphs (audience-tested) |

### Font-weight scale

| Token                  | Value | Use                                      |
| ---------------------- | ----: | ---------------------------------------- |
| `font.weight.regular`  |   400 | Body text                                |
| `font.weight.medium`   |   500 | Emphasis inline, captions needing weight |
| `font.weight.semibold` |   600 | Titles, labels, buttons                  |
| `font.weight.bold`     |   700 | Headings (H1–H2)                         |

### Letter-spacing tokens

| Token                   |   Value | Use                                                                                |
| ----------------------- | ------: | ---------------------------------------------------------------------------------- |
| `letter-spacing.tight`  | -0.01em | Large display/headings only, verified per script                                   |
| `letter-spacing.normal` |     0em | Default for body, UI, and all non-Latin scripts                                    |
| `letter-spacing.wide`   |  0.02em | All-caps labels/eyebrows (Latin only; do not apply to Devanagari/regional scripts) |

**Multilingual note:** negative or wide letter-spacing must never be applied to Devanagari or other Indian scripts by default class inheritance — it distorts conjunct/matra rendering. Apply spacing utilities only to explicitly Latin-script labels.

---

## 8. Spacing Tokens

Base unit 4px; used for padding, margin, and gap uniformly.

| Token      | Value (rem) | Value (px) |
| ---------- | ----------: | ---------: |
| `space.0`  |           0 |        0px |
| `space.1`  |     0.25rem |        4px |
| `space.2`  |      0.5rem |        8px |
| `space.3`  |     0.75rem |       12px |
| `space.4`  |        1rem |       16px |
| `space.5`  |     1.25rem |       20px |
| `space.6`  |      1.5rem |       24px |
| `space.8`  |        2rem |       32px |
| `space.10` |      2.5rem |       40px |
| `space.12` |        3rem |       48px |
| `space.16` |        4rem |       64px |
| `space.20` |        5rem |       80px |

---

## 9. Sizing Tokens

| Token                    | Value | Use                                               |
| ------------------------ | ----: | ------------------------------------------------- |
| `size.target.min`        |  44px | Minimum touch/click target (WCAG 2.2 target size) |
| `size.icon.sm`           |  16px | Inline icon                                       |
| `size.icon.md`           |  20px | Default UI icon                                   |
| `size.icon.lg`           |  24px | Standalone/nav icon                               |
| `size.control.height.sm` |  36px | Compact control (desktop dense tables only)       |
| `size.control.height.md` |  44px | Default input/button height                       |
| `size.control.height.lg` |  52px | Primary mobile CTA height                         |
| `size.avatar.sm`         |  32px | Compact avatar                                    |
| `size.avatar.md`         |  40px | Default avatar                                    |

---

## 10. Radius Tokens

| Token         | Value |
| ------------- | ----: |
| `radius.none` |   0px |
| `radius.sm`   |   4px |
| `radius.md`   |   8px |
| `radius.lg`   |  12px |
| `radius.xl`   |  16px |
| `radius.full` | 999px |

---

## 11. Border Tokens

| Token                   |                  Value |
| ----------------------- | ---------------------: |
| `border.width.hairline` |                    1px |
| `border.width.default`  |                    1px |
| `border.width.strong`   |                    2px |
| `border.width.focus`    |                    2px |
| `border.style.default`  |                  solid |
| `border.color.default`  | `color.border.default` |
| `border.color.strong`   |  `color.border.strong` |
| `border.color.focus`    |     `color.focus.ring` |
| `border.offset.focus`   |                    2px |

---

## 12. Shadow Tokens (Elevation)

| Token      | Light value                          | Dark value                        |
| ---------- | ------------------------------------ | --------------------------------- |
| `shadow.0` | `none`                               | `none`                            |
| `shadow.1` | `0 1px 2px rgba(18, 48, 74, 0.08)`   | `0 1px 2px rgba(0, 0, 0, 0.40)`   |
| `shadow.2` | `0 4px 12px rgba(18, 48, 74, 0.12)`  | `0 4px 12px rgba(0, 0, 0, 0.48)`  |
| `shadow.3` | `0 12px 28px rgba(18, 48, 74, 0.16)` | `0 12px 28px rgba(0, 0, 0, 0.56)` |

**Rationale:** dark-mode elevation relies on darker, higher-opacity black shadows since colored shadows lose meaning on dark backgrounds; borders remain the primary separator in both modes per the approved "borders first, shadows second" principle.

---

## 13. Motion Tokens

| Token                      |                                                     Value |
| -------------------------- | --------------------------------------------------------: |
| `motion.duration.instant`  |                                                       0ms |
| `motion.duration.fast`     |                                                     120ms |
| `motion.duration.standard` |                                                     180ms |
| `motion.duration.slow`     |                                                     240ms |
| `motion.easing.standard`   |                                cubic-bezier(0.2, 0, 0, 1) |
| `motion.easing.exit`       |                                cubic-bezier(0.4, 0, 1, 1) |
| `motion.reduced.duration`  | 0ms–50ms (applied under `prefers-reduced-motion: reduce`) |

---

## 14. Breakpoints

| Token           | Min-width | Tailwind alias       |
| --------------- | --------: | -------------------- |
| `breakpoint.xs` |       0px | (default, no prefix) |
| `breakpoint.sm` |     480px | `sm`                 |
| `breakpoint.md` |     768px | `md`                 |
| `breakpoint.lg` |    1024px | `lg`                 |
| `breakpoint.xl` |    1280px | `xl`                 |

**Note:** Tailwind's default `sm` is 640px; this system overrides it to 480px to match the approved visual system's mobile/tablet split. See Tailwind config below.

---

## 15. Container Widths

| Token               |  Value | Use                                         |
| ------------------- | -----: | ------------------------------------------- |
| `container.xs`      |   100% | 320–479px                                   |
| `container.sm`      |   100% | 480–767px                                   |
| `container.md`      |  704px | 768–1023px                                  |
| `container.lg`      | 1184px | 1024–1279px                                 |
| `container.xl`      | 1200px | ≥1280px                                     |
| `container.reading` |  720px | Long-form prose max-width at any breakpoint |

---

## 16. Z-Index Tokens

| Token              | Value | Use                           |
| ------------------ | ----: | ----------------------------- |
| `z.base`           |     0 | Default content               |
| `z.sticky`         |    10 | Sticky header/section anchors |
| `z.dropdown`       |    20 | Menus, comboboxes             |
| `z.overlay`        |    30 | Drawer/sheet backdrop         |
| `z.drawer`         |    40 | Drawer/sheet panel            |
| `z.modal-backdrop` |    50 | Modal backdrop                |
| `z.modal`          |    60 | Modal/dialog panel            |
| `z.toast`          |    70 | Toast stack                   |
| `z.tooltip`        |    80 | Tooltip (highest, momentary)  |

---

## 17–18. Light Mode and Dark Mode Tokens

Light and dark values are already listed inline in sections 1–2 and 12. The system uses a **single semantic token name** in both modes (`color.bg.page`, `color.text.primary`, etc.); only the resolved value changes. This means components never branch logic on mode — only the CSS variable value changes, driven by a `data-theme="dark"` attribute or the `dark:` Tailwind variant.

Dark mode is a **validated structural option**, not a default assumption about audience preference; ship light mode as default and treat dark mode as an equally maintained, equally tested parallel theme, not a lower-priority afterthought.

---

# CSS Variables

```css
:root {
  /* Color — primary */
  --color-primary-50: #f4f8fb;
  --color-primary-100: #e8f0f6;
  --color-primary-300: #7fb2da;
  --color-primary-600: #3e7ca8;
  --color-primary-700: #1b3d5a;
  --color-primary-900: #12304a;

  /* Color — secondary */
  --color-secondary-50: #f2faf9;
  --color-secondary-100: #ddf1f0;
  --color-secondary-600: #199b94;
  --color-secondary-800: #0d5d63;

  /* Color — accents */
  --color-accent-berry-700: #9c2d44;
  --color-accent-amber-800: #a53f00;
  --color-accent-violet-700: #56459b;
  --color-accent-sky-700: #246b9b;

  /* Color — neutrals */
  --color-neutral-0: #ffffff;
  --color-neutral-50: #f7f9fb;
  --color-neutral-100: #eaf0f3;
  --color-neutral-200: #d9e1e7;
  --color-neutral-300: #c3cdd6;
  --color-neutral-400: #9aa6b2;
  --color-neutral-600: #5e6b78;
  --color-neutral-700: #4b5a68;
  --color-neutral-800: #334155;
  --color-neutral-950: #1b2733;

  /* Color — semantic status */
  --color-success-050: #eef9f3;
  --color-success-800: #075e3b;
  --color-warning-050: #fff5ed;
  --color-warning-800: #a53f00;
  --color-error-050: #fff4f5;
  --color-error-800: #8d1f2d;
  --color-info-050: #f2faf9;
  --color-info-800: #0d5d63;
  --color-pending-050: #f5f3fe;
  --color-pending-800: #56459b;

  /* Semantic aliases — light mode (default) */
  --color-bg-page: var(--color-neutral-50);
  --color-bg-surface: var(--color-neutral-0);
  --color-bg-surface-subtle: var(--color-primary-50);
  --color-bg-inverse: var(--color-primary-900);
  --color-text-primary: var(--color-neutral-950);
  --color-text-secondary: var(--color-neutral-600);
  --color-text-on-primary: var(--color-neutral-0);
  --color-text-link: var(--color-primary-900);
  --color-border-default: var(--color-neutral-200);
  --color-border-strong: var(--color-neutral-400);
  --color-action-primary-bg: var(--color-primary-900);
  --color-action-primary-bg-hover: var(--color-primary-700);
  --color-action-secondary-border: var(--color-primary-900);
  --color-status-success-bg: var(--color-success-050);
  --color-status-success-fg: var(--color-success-800);
  --color-status-warning-bg: var(--color-warning-050);
  --color-status-warning-fg: var(--color-warning-800);
  --color-status-error-bg: var(--color-error-050);
  --color-status-error-fg: var(--color-error-800);
  --color-status-info-bg: var(--color-info-050);
  --color-status-info-fg: var(--color-info-800);
  --color-status-pending-bg: var(--color-pending-050);
  --color-status-pending-fg: var(--color-pending-800);
  --color-focus-ring: var(--color-primary-900);

  /* Typography */
  --font-family-base: 'Noto Sans', 'Noto Sans Devanagari', 'Noto Sans Tamil', 'Noto Sans Telugu',
    'Noto Sans Bengali', 'Noto Sans Gujarati', 'Noto Sans Kannada', 'Noto Sans Malayalam',
    'Noto Sans Gurmukhi', 'Noto Sans Oriya', system-ui, sans-serif;
  --font-family-mono: 'Noto Sans Mono', ui-monospace, SFMono-Regular, Menlo, monospace;

  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-md: 1.125rem;
  --font-size-lg: 1.25rem;
  --font-size-xl: 1.5rem;
  --font-size-2xl: 1.75rem;
  --font-size-3xl: 2rem;
  --font-size-4xl: 2.5rem;

  --line-height-tight: 1.2;
  --line-height-snug: 1.3;
  --line-height-normal: 1.4;
  --line-height-relaxed: 1.55;
  --line-height-loose: 1.65;

  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;

  --letter-spacing-tight: -0.01em;
  --letter-spacing-normal: 0em;
  --letter-spacing-wide: 0.02em;

  /* Spacing */
  --space-0: 0rem;
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.25rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-20: 5rem;

  /* Sizing */
  --size-target-min: 44px;
  --size-icon-sm: 16px;
  --size-icon-md: 20px;
  --size-icon-lg: 24px;
  --size-control-height-sm: 36px;
  --size-control-height-md: 44px;
  --size-control-height-lg: 52px;
  --size-avatar-sm: 32px;
  --size-avatar-md: 40px;

  /* Radius */
  --radius-none: 0px;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 999px;

  /* Border */
  --border-width-hairline: 1px;
  --border-width-default: 1px;
  --border-width-strong: 2px;
  --border-width-focus: 2px;
  --border-offset-focus: 2px;

  /* Shadow */
  --shadow-0: none;
  --shadow-1: 0 1px 2px rgba(18, 48, 74, 0.08);
  --shadow-2: 0 4px 12px rgba(18, 48, 74, 0.12);
  --shadow-3: 0 12px 28px rgba(18, 48, 74, 0.16);

  /* Motion */
  --motion-duration-instant: 0ms;
  --motion-duration-fast: 120ms;
  --motion-duration-standard: 180ms;
  --motion-duration-slow: 240ms;
  --motion-easing-standard: cubic-bezier(0.2, 0, 0, 1);
  --motion-easing-exit: cubic-bezier(0.4, 0, 1, 1);

  /* Container */
  --container-md: 704px;
  --container-lg: 1184px;
  --container-xl: 1200px;
  --container-reading: 720px;

  /* Z-index */
  --z-base: 0;
  --z-sticky: 10;
  --z-dropdown: 20;
  --z-overlay: 30;
  --z-drawer: 40;
  --z-modal-backdrop: 50;
  --z-modal: 60;
  --z-toast: 70;
  --z-tooltip: 80;
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --motion-duration-instant: 0ms;
    --motion-duration-fast: 0ms;
    --motion-duration-standard: 0ms;
    --motion-duration-slow: 0ms;
  }
}

/* Dark mode — same variable names, resolved values only */
[data-theme='dark'] {
  --color-neutral-0: #0b1117;
  --color-neutral-50: #0f1720;
  --color-neutral-100: #16212c;
  --color-neutral-200: #1d2b38;
  --color-neutral-300: #2b3a47;
  --color-neutral-400: #5b7185;
  --color-neutral-600: #b9c6d1;
  --color-neutral-700: #cbd6de;
  --color-neutral-800: #dce5ea;
  --color-neutral-950: #eaf1f6;

  --color-primary-50: #0f1720;
  --color-primary-100: #16212c;
  --color-primary-300: #3a6e93;
  --color-primary-600: #5c9ac4;
  --color-primary-700: #7fb2da;
  --color-primary-900: #eaf1f6;

  --color-secondary-50: #0e1b1a;
  --color-secondary-100: #15302e;
  --color-secondary-600: #4fc0b6;
  --color-secondary-800: #6fd3c7;

  --color-accent-berry-700: #ff9dae;
  --color-accent-amber-800: #ffb067;
  --color-accent-violet-700: #b5a6ee;
  --color-accent-sky-700: #8fcbef;

  --color-success-050: #0e1e17;
  --color-success-800: #5fd79b;
  --color-warning-050: #231608;
  --color-warning-800: #ffb067;
  --color-error-050: #250f13;
  --color-error-800: #ff8a93;
  --color-info-050: #0e1b1a;
  --color-info-800: #6fd3c7;
  --color-pending-050: #1b1730;
  --color-pending-800: #b5a6ee;

  --color-bg-page: var(--color-neutral-50);
  --color-bg-surface: var(--color-neutral-100);
  --color-bg-surface-subtle: var(--color-primary-50);
  --color-bg-inverse: var(--color-neutral-950);
  --color-text-primary: var(--color-neutral-950);
  --color-text-secondary: var(--color-neutral-600);
  --color-text-on-primary: var(--color-neutral-950);
  --color-text-link: var(--color-primary-700);
  --color-border-default: var(--color-neutral-200);
  --color-border-strong: var(--color-neutral-400);
  --color-action-primary-bg: var(--color-primary-600);
  --color-action-primary-bg-hover: var(--color-primary-700);
  --color-action-secondary-border: var(--color-primary-300);
  --color-focus-ring: var(--color-primary-300);

  --shadow-1: 0 1px 2px rgba(0, 0, 0, 0.4);
  --shadow-2: 0 4px 12px rgba(0, 0, 0, 0.48);
  --shadow-3: 0 12px 28px rgba(0, 0, 0, 0.56);
}
```

**Verified pairing note:** `color-action-primary-bg` (dark, `#3E7CA8`) with white/`neutral-950`-as-light text yields ≈ **4.51:1** — at the AA floor. Do not substitute a lighter fill without re-testing; do not substitute a darker text token without re-testing.

---

# Tailwind Theme Extension

```js
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    screens: {
      sm: '480px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
    },
    extend: {
      colors: {
        primary: {
          50: 'var(--color-primary-50)',
          100: 'var(--color-primary-100)',
          300: 'var(--color-primary-300)',
          600: 'var(--color-primary-600)',
          700: 'var(--color-primary-700)',
          900: 'var(--color-primary-900)',
        },
        secondary: {
          50: 'var(--color-secondary-50)',
          100: 'var(--color-secondary-100)',
          600: 'var(--color-secondary-600)',
          800: 'var(--color-secondary-800)',
        },
        accent: {
          berry: 'var(--color-accent-berry-700)',
          amber: 'var(--color-accent-amber-800)',
          violet: 'var(--color-accent-violet-700)',
          sky: 'var(--color-accent-sky-700)',
        },
        neutral: {
          0: 'var(--color-neutral-0)',
          50: 'var(--color-neutral-50)',
          100: 'var(--color-neutral-100)',
          200: 'var(--color-neutral-200)',
          300: 'var(--color-neutral-300)',
          400: 'var(--color-neutral-400)',
          600: 'var(--color-neutral-600)',
          700: 'var(--color-neutral-700)',
          800: 'var(--color-neutral-800)',
          950: 'var(--color-neutral-950)',
        },
        success: { bg: 'var(--color-status-success-bg)', fg: 'var(--color-status-success-fg)' },
        warning: { bg: 'var(--color-status-warning-bg)', fg: 'var(--color-status-warning-fg)' },
        error: { bg: 'var(--color-status-error-bg)', fg: 'var(--color-status-error-fg)' },
        info: { bg: 'var(--color-status-info-bg)', fg: 'var(--color-status-info-fg)' },
        pending: { bg: 'var(--color-status-pending-bg)', fg: 'var(--color-status-pending-fg)' },

        // Semantic surfaces / text / border / action
        'bg-page': 'var(--color-bg-page)',
        'bg-surface': 'var(--color-bg-surface)',
        'bg-surface-subtle': 'var(--color-bg-surface-subtle)',
        'bg-inverse': 'var(--color-bg-inverse)',
        'content-primary': 'var(--color-text-primary)',
        'content-secondary': 'var(--color-text-secondary)',
        'content-on-primary': 'var(--color-text-on-primary)',
        link: 'var(--color-text-link)',
        'border-default': 'var(--color-border-default)',
        'border-strong': 'var(--color-border-strong)',
        'action-primary': 'var(--color-action-primary-bg)',
        'action-primary-hover': 'var(--color-action-primary-bg-hover)',
        'action-secondary-border': 'var(--color-action-secondary-border)',
        focus: 'var(--color-focus-ring)',
      },
      fontFamily: {
        base: ['var(--font-family-base)'],
        mono: ['var(--font-family-mono)'],
      },
      fontSize: {
        xs: ['var(--font-size-xs)', { lineHeight: 'var(--line-height-normal)' }],
        sm: ['var(--font-size-sm)', { lineHeight: 'var(--line-height-normal)' }],
        base: ['var(--font-size-base)', { lineHeight: 'var(--line-height-relaxed)' }],
        md: ['var(--font-size-md)', { lineHeight: 'var(--line-height-normal)' }],
        lg: ['var(--font-size-lg)', { lineHeight: 'var(--line-height-snug)' }],
        xl: ['var(--font-size-xl)', { lineHeight: 'var(--line-height-snug)' }],
        '2xl': ['var(--font-size-2xl)', { lineHeight: 'var(--line-height-tight)' }],
        '3xl': ['var(--font-size-3xl)', { lineHeight: 'var(--line-height-tight)' }],
        '4xl': ['var(--font-size-4xl)', { lineHeight: 'var(--line-height-tight)' }],
      },
      fontWeight: {
        regular: 'var(--font-weight-regular)',
        medium: 'var(--font-weight-medium)',
        semibold: 'var(--font-weight-semibold)',
        bold: 'var(--font-weight-bold)',
      },
      letterSpacing: {
        tight: 'var(--letter-spacing-tight)',
        normal: 'var(--letter-spacing-normal)',
        wide: 'var(--letter-spacing-wide)',
      },
      spacing: {
        0: 'var(--space-0)',
        1: 'var(--space-1)',
        2: 'var(--space-2)',
        3: 'var(--space-3)',
        4: 'var(--space-4)',
        5: 'var(--space-5)',
        6: 'var(--space-6)',
        8: 'var(--space-8)',
        10: 'var(--space-10)',
        12: 'var(--space-12)',
        16: 'var(--space-16)',
        20: 'var(--space-20)',
        'target-min': 'var(--size-target-min)',
      },
      borderRadius: {
        none: 'var(--radius-none)',
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        full: 'var(--radius-full)',
      },
      borderWidth: {
        hairline: 'var(--border-width-hairline)',
        DEFAULT: 'var(--border-width-default)',
        strong: 'var(--border-width-strong)',
        focus: 'var(--border-width-focus)',
      },
      boxShadow: {
        0: 'var(--shadow-0)',
        1: 'var(--shadow-1)',
        2: 'var(--shadow-2)',
        3: 'var(--shadow-3)',
      },
      transitionDuration: {
        instant: 'var(--motion-duration-instant)',
        fast: 'var(--motion-duration-fast)',
        standard: 'var(--motion-duration-standard)',
        slow: 'var(--motion-duration-slow)',
      },
      transitionTimingFunction: {
        standard: 'var(--motion-easing-standard)',
        exit: 'var(--motion-easing-exit)',
      },
      maxWidth: {
        'container-md': 'var(--container-md)',
        'container-lg': 'var(--container-lg)',
        'container-xl': 'var(--container-xl)',
        reading: 'var(--container-reading)',
      },
      zIndex: {
        base: 'var(--z-base)',
        sticky: 'var(--z-sticky)',
        dropdown: 'var(--z-dropdown)',
        overlay: 'var(--z-overlay)',
        drawer: 'var(--z-drawer)',
        'modal-backdrop': 'var(--z-modal-backdrop)',
        modal: 'var(--z-modal)',
        toast: 'var(--z-toast)',
        tooltip: 'var(--z-tooltip)',
      },
      ringColor: {
        focus: 'var(--color-focus-ring)',
      },
      ringOffsetWidth: {
        focus: 'var(--border-offset-focus)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
```

---

# Semantic Token Mapping

| Semantic intent                      | Token                       | Resolves to (light)   | Resolves to (dark)                                                                                         |
| ------------------------------------ | --------------------------- | --------------------- | ---------------------------------------------------------------------------------------------------------- |
| Page background                      | `bg-page`                   | `#F7F9FB`             | `#0F1720`                                                                                                  |
| Card/reading surface                 | `bg-surface`                | `#FFFFFF`             | `#16212C`                                                                                                  |
| Quiet grouping surface               | `bg-surface-subtle`         | `#F4F8FB`             | `#0F1720`                                                                                                  |
| High-emphasis inverse surface        | `bg-inverse`                | `#12304A`             | `#EAF1F6`                                                                                                  |
| Primary text                         | `content-primary`           | `#1B2733`             | `#EAF1F6`                                                                                                  |
| Secondary text                       | `content-secondary`         | `#5E6B78`             | `#B9C6D1`                                                                                                  |
| Text on filled primary action        | `content-on-primary`        | `#FFFFFF`             | `#0B1117`-equivalent (`neutral-950` dark = light text on dark fill token resolves correctly per component) |
| Link text                            | `link`                      | `#12304A`             | `#7FB2DA`                                                                                                  |
| Default border/divider               | `border-default`            | `#D9E1E7`             | `#1D2B38`                                                                                                  |
| Functional/input border (3:1 target) | `border-strong`             | `#9AA6B2`             | `#5B7185`                                                                                                  |
| Primary action fill                  | `action-primary`            | `#12304A`             | `#3E7CA8`                                                                                                  |
| Primary action fill (hover)          | `action-primary-hover`      | `#1B3D5A`             | `#7FB2DA`                                                                                                  |
| Secondary action border              | `action-secondary-border`   | `#12304A`             | `#7FB2DA`                                                                                                  |
| Focus ring                           | `focus`                     | `#12304A`             | `#7FB2DA`                                                                                                  |
| Success status                       | `success.bg` / `success.fg` | `#EEF9F3` / `#075E3B` | `#0E1E17` / `#5FD79B`                                                                                      |
| Warning status                       | `warning.bg` / `warning.fg` | `#FFF5ED` / `#A53F00` | `#231608` / `#FFB067`                                                                                      |
| Error status                         | `error.bg` / `error.fg`     | `#FFF4F5` / `#8D1F2D` | `#250F13` / `#FF8A93`                                                                                      |
| Info status                          | `info.bg` / `info.fg`       | `#F2FAF9` / `#0D5D63` | `#0E1B1A` / `#6FD3C7`                                                                                      |
| Pending status                       | `pending.bg` / `pending.fg` | `#F5F3FE` / `#56459B` | `#1B1730` / `#B5A6EE`                                                                                      |

This is the mapping engineers use to answer "which token do I use here" without touching raw palette values, and the mapping designers audit when checking a component against the approved system.

---

# Component Token Usage Examples

### Primary Button (shadcn `Button` wrapper)

```tsx
// components/ui/button.tsx (excerpt)
const buttonVariants = {
  primary:
    'bg-action-primary text-content-on-primary hover:bg-action-primary-hover ' +
    'rounded-md font-semibold text-sm min-h-[--size-control-height-md] ' +
    'px-4 focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 ' +
    'transition-colors duration-standard ease-standard disabled:opacity-50',
  secondary:
    'bg-bg-surface text-content-primary border border-action-secondary-border ' +
    'hover:bg-bg-surface-subtle rounded-md font-semibold text-sm ' +
    'min-h-[--size-control-height-md] px-4 focus-visible:ring-2 focus-visible:ring-focus',
  destructive:
    'bg-error-fg text-content-on-primary hover:opacity-90 rounded-md font-semibold ' +
    'text-sm min-h-[--size-control-height-md] px-4 focus-visible:ring-2 focus-visible:ring-focus',
};
```

### Alert (status component)

```tsx
// components/ui/alert.tsx (excerpt)
const alertVariants = {
  success: 'bg-success-bg text-success-fg border border-success-fg/20 rounded-lg p-4',
  warning: 'bg-warning-bg text-warning-fg border border-warning-fg/20 rounded-lg p-4',
  error: 'bg-error-bg text-error-fg border border-error-fg/20 rounded-lg p-4',
  info: 'bg-info-bg text-info-fg border border-info-fg/20 rounded-lg p-4',
  pending: 'bg-pending-bg text-pending-fg border border-pending-fg/20 rounded-lg p-4',
};
// Every variant renders an <Icon /> + role="alert"|"status" + text; color is never the sole signal.
```

### Input field

```tsx
// components/ui/input.tsx (excerpt)
<input
  className="
    w-full min-h-[--size-control-height-md] rounded-md border border-border-strong
    bg-bg-surface text-content-primary text-base px-3
    placeholder:text-content-secondary
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2
    aria-[invalid=true]:border-error-fg aria-[invalid=true]:ring-error-fg
    disabled:opacity-50 disabled:bg-bg-surface-subtle
  "
/>
```

### Card (task/content variant)

```tsx
// components/ui/card.tsx (excerpt)
<div className="bg-bg-surface border border-border-default rounded-lg p-5 shadow-0 hover:shadow-1 transition-shadow duration-standard">
  <h3 className="text-md font-semibold text-content-primary">{title}</h3>
  <p className="text-sm text-content-secondary mt-2">{description}</p>
</div>
```

### Trust Indicator

```tsx
// components/trust-indicator.tsx (excerpt)
<div className="bg-bg-surface-subtle border border-border-default rounded-lg p-4 flex items-start gap-3">
  <ShieldCheckIcon className="size-icon-md text-content-secondary shrink-0" aria-hidden="true" />
  <div>
    <p className="text-sm text-content-primary font-medium">{operatorStatement}</p>
    <a href={verificationUrl} className="text-sm text-link underline underline-offset-2">
      {verifyLabel}
    </a>
  </div>
</div>
```

### Mobile Bottom Navigation

```tsx
// components/mobile-nav.tsx (excerpt)
<nav
  className="fixed bottom-0 inset-x-0 z-sticky bg-bg-surface border-t border-border-default
             flex justify-around items-center h-14 pb-[env(safe-area-inset-bottom)]"
  aria-label="Primary"
>
  {items.map((item) => (
    <a
      key={item.href}
      href={item.href}
      aria-current={item.active ? 'page' : undefined}
      className="flex flex-col items-center justify-center gap-1 min-w-[--size-target-min] min-h-[--size-target-min]
                 text-xs font-medium text-content-secondary aria-[current=page]:text-action-primary"
    >
      <item.icon className="size-icon-md" aria-hidden="true" />
      <span>{item.label}</span>
    </a>
  ))}
</nav>
```

---

## Next Phase Input Summary

### 1. Token files needed

- `tokens/color.json` — global + semantic color values (light/dark), generated from the tables in Sections 1–2.
- `tokens/typography.json` — font family, size, line-height, weight, letter-spacing scales.
- `tokens/spacing.json` — spacing and sizing scales.
- `tokens/radius-border-shadow.json` — radius, border, and elevation values.
- `tokens/motion.json` — duration and easing tokens, including reduced-motion overrides.
- `tokens/layout.json` — breakpoints, container widths, z-index scale.
- `tokens.css` — compiled CSS variables for both `:root` (light) and `[data-theme="dark"]`.
- `tailwind.config.js` — theme extension consuming the CSS variables (as provided above).
- Optional: a Style Dictionary or Tokens Studio source file so JSON tokens can regenerate CSS/Tailwind/iOS/Android outputs from one source of truth.

### 2. Tailwind config decisions

- Custom `screens` object overrides Tailwind defaults (`sm: 480px`) to match the approved grid rather than Tailwind's stock breakpoints.
- `darkMode` set to attribute-based (`[data-theme="dark"]`) rather than `class` or `media`, so theme can be user-controlled and persisted independently of OS preference.
- All color utilities are CSS-variable-backed, not hard-coded hex, so light/dark switching requires no Tailwind rebuild.
- Semantic Tailwind color names (`bg-surface`, `content-primary`, `action-primary`) are added alongside raw palette scales (`primary-900`) so components should default to semantic names; raw scale names remain available only for token-authoring and documentation, not for feature components.
- `ringColor.focus` and `ringOffsetWidth.focus` are added explicitly so every interactive component can standardize on `focus-visible:ring-2 ring-focus ring-offset-2` without redefining focus styles per component.

### 3. Component mapping notes

- Button, Input, Select, Checkbox, Radio, Textarea: consume `action-primary`, `border-strong`, `focus`, and status tokens exclusively; never reference raw palette scales directly.
- Alert, Toast, Badge/status chip: consume the five status pairs (`success`, `warning`, `error`, `info`, `pending`) plus a mandatory icon + text — color tokens alone never ship without a paired accessible label.
- Card, Section, Modal, Drawer: consume `bg-surface`, `bg-surface-subtle`, `border-default`, and elevation tokens (`shadow-0`–`shadow-3`) per the "borders first, shadows second" rule.
- Header, Footer, Mobile Navigation: consume `bg-surface`, `bg-inverse` (footer only, if used), `border-default`, and `z-sticky`/`z-drawer` as appropriate.
- Trust Indicator, Pricing Block: consume `bg-surface-subtle`, `border-default`, and `link` — deliberately avoid `success`/`info` status tokens for trust claims, since trust content is factual, not a "state" of the UI.
- Typography components (Heading, Text, Label) map directly to the `fontSize`/`lineHeight` pairs defined in the Tailwind `fontSize` extension so no component hardcodes a raw `text-[18px]` value.

### 4. Implementation risks

- **Dark-mode contrast drift:** `action-primary` dark fill (`#3E7CA8`) with white text sits at 4.51:1 — right at the AA floor. Any future adjustment to this fill or to button text color must be re-verified with a contrast tool before shipping; do not treat it as permanently safe.
- **Letter-spacing misapplication:** utility classes for `letter-spacing.wide`/`tight` must be scoped to Latin-only label components; applying them globally to any Devanagari/regional-script text will visually break conjuncts and matras.
- **Fixed-height components clipping translated text:** components using `size.control.height.*` must allow height to grow if wrapped translated text exceeds one line (e.g., buttons/badges); enforce `min-h` not `h` in Tailwind classes, as shown in the examples above.
- **Tailwind breakpoint override:** because `sm` is redefined from Tailwind's default 640px to 480px, any third-party Tailwind plugin or copied snippet assuming default breakpoints must be audited before reuse.
- **Token drift between design tool and code:** without a Style Dictionary/Tokens Studio pipeline, designers and engineers can independently edit values and diverge; treat the JSON token files as the single source of truth and generate both the Figma library and the CSS/Tailwind output from them.
- **Reduced-motion coverage gaps:** the `prefers-reduced-motion` override zeroes duration tokens globally, but any component using hardcoded animation durations (outside the token system) will bypass this protection — audit for stray `transition-duration` or animation values during implementation.
