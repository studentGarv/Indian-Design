# Design Token System (`/tokens`)

## Overview & Three-Layer Hierarchy

This directory contains the canonical JSON source files for the **Indian-Context Website Framework** three-layer design token system:

1. **Global Tokens (`/tokens/*.json`)**:
   - Raw palette, scale, and layout primitives (e.g., `color.primary.900: "#12304A"`, `space.4: "1rem"`).
   - **Rule:** Never reference global tokens directly in components.
2. **Semantic Tokens (`styles/tokens.css` & `tailwind.config.ts`)**:
   - Purpose-based aliases mapping intent to global tokens across light (`:root`) and dark (`[data-theme="dark"]`) modes (e.g., `--color-action-primary-bg`, `--color-text-primary`, `--color-bg-surface`).
   - **Rule:** Components consume **only** semantic tokens via Tailwind utility classes (`bg-action-primary`, `text-content-primary`, `border-border-default`).
3. **Component Consumption (`components/ui/*` & `components/patterns/*`)**:
   - Scoped component variants composed exclusively from semantic token utilities.

---

## Token Files

| File                        | Responsibility                                                                                                                                                                                                                |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `color.json`                | Anchor navy (`primary`), supporting teal (`secondary`), restrained editorial accents (`berry`, `amber`, `violet`, `sky`), neutrals (`0`–`950`), and semantic status pairs (`success`, `warning`, `error`, `info`, `pending`). |
| `typography.json`           | 10-script `Noto Sans` font stack, rem-based fluid type scale (`xs`–`4xl`), script-safe line heights (`1.20`–`1.65`), weights (`400`–`700`), and Latin-only letter spacing.                                                    |
| `spacing.json`              | 4px base spacing scale (`space.0`–`space.20`) and sizing tokens including the mandatory `44px` minimum touch target (`size.target.min`).                                                                                      |
| `radius-border-shadow.json` | Border radii (`none`–`full`), border widths (`hairline`, `default`, `strong`, `focus`), focus offset (`2px`), and elevation shadows (`shadow.0`–`shadow.3`).                                                                  |
| `motion.json`               | Transition durations (`instant`, `fast`, `standard`, `slow`), cubic-bezier easings, and `prefers-reduced-motion: reduce` overrides (`0ms`).                                                                                   |
| `layout.json`               | Mobile-first custom breakpoints (`xs: 0px`, `sm: 480px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`), container max-widths, and z-index hierarchy (`0`–`80`).                                                                    |

---

## Regenerating CSS Variables (`styles/tokens.css`)

Never edit `styles/tokens.css` by hand. Whenever a token in `/tokens/*.json` is added or updated, run:

```bash
npm run build-tokens
```

This executes `scripts/build-tokens.ts`, which validates all required token files and keys, then generates `styles/tokens.css` with `:root`, `@media (prefers-reduced-motion: reduce)`, and `[data-theme="dark"]` blocks. Note that `npm run build` automatically executes `npm run build-tokens` via the `prebuild` script.

---

## Lint Enforcement: No Raw Hex or Arbitrary `px`

Our ESLint configuration (`.eslintrc.json`) strictly prohibits raw hex values and arbitrary pixel values in `className` attributes.

### Examples of Violations (Blocked by CI)

```tsx
// ❌ VIOLATION: Raw hex color in className
<div className="bg-[#12304A] text-[#FFFFFF]">...</div>

// ❌ VIOLATION: Arbitrary px spacing or width in className
<button className="h-[44px] p-[14px] w-[360px]">...</button>
```

### Correct Semantic Token Usage

```tsx
// ✅ CORRECT: Semantic token utility classes
<div className="bg-action-primary text-content-on-primary">...</div>

// ✅ CORRECT: Token-mapped sizing and 4px scale spacing utilities
<button className="min-h-target px-4 py-3 w-full">...</button>
```
