# Indian Design Scaffold — Stage 3 Visual Directions

**Status:** Approval draft  
**Depends on:** `indian-design-scaffold-blueprint.md`  
**Scope:** Central India theme only; state and regional packs remain deferred.

## Shared visual foundation

All three directions use the same product architecture and accessibility baseline. They differ in emphasis, composition, typography, shape, and cultural expression—not in component semantics or task behavior.

Shared requirements:

- Strong multilingual typography and script-appropriate font loading
- Evidence-backed content with visible provenance
- Restrained, balanced, and expressive style modes
- Compact, comfortable, and spacious density modes
- System, light, and dark colour modes
- Optional seasonal overlays with a persistent off setting
- Responsive component behavior for mobile and desktop
- Cultural styling that can be removed without losing meaning

## Direction A — Living Archive

### Character

Editorial, historical, calm, and source-led. The experience feels like a living collection rather than a neutral component catalogue.

### Visual language

- Noto Serif and script-specific serif faces for display typography
- Warm paper surfaces, deep ink, brick red, archival green, and muted gold
- Ruled baselines, source notes, captions, folio markers, and arched frames
- Spacious composition with deliberate asymmetry
- Historical material appears as explained evidence, not background decoration

### Best fit

- Home page and product story
- Design Atlas and historical essays
- Foundation pages where provenance matters
- Educational and editorial templates

### Risk

Can feel museum-like or slow if applied unchanged to every component and code page. Dense developer documentation needs a more functional sub-layout.

## Direction B — Contemporary Craft

### Character

Tactile, energetic, modular, and expressive. It translates craft principles into digital rhythm without copying one craft tradition as the national style.

### Visual language

- Strong sans typography supported by expressive serif moments
- Terracotta, teal, madder, turmeric, and warm neutral surfaces
- Interlocking modules, offset cards, double rules, woven rhythm, and controlled geometry
- More visible illustration and pattern in expressive mode
- Seasonal packs feel most natural in this direction

### Best fit

- Campaigns, culture, commerce, and event templates
- Expressive style mode
- Festival overlays
- Component showcases and playful learning examples

### Risk

Can become visually busy, culturally vague, or cliché if motifs are not attributed and density is not controlled. Critical tasks should automatically use a restrained variant.

## Direction C — Civic Modern India

### Character

Clear, capable, multilingual, and contemporary. It treats Indian character as a structural quality rather than a decorative layer.

### Visual language

- Noto Sans families with strong script parity
- Deep blue-green, controlled saffron or terracotta, clear neutrals, and high-contrast states
- Crisp grids, restrained geometric markers, compact documentation patterns, and clean data presentation
- Cultural expression is subtle by default and increases through style or seasonal layers
- Designed to work well for components, code, forms, and application templates

### Best fit

- Default documentation shell
- Component and pattern pages
- Theme Studio and playground
- Service, dashboard, form, and data-heavy templates

### Risk

Can become generic institutional design if the Atlas, typography, composition, and expressive layers are too weak.

## Comparison

| Criterion                 | Living Archive        | Contemporary Craft | Civic Modern India |
| ------------------------- | --------------------- | ------------------ | ------------------ |
| Historical explanation    | Strongest             | Moderate           | Moderate           |
| Developer documentation   | Moderate              | Moderate           | Strongest          |
| Cultural expression       | Contextual            | Most visible       | Restrained         |
| Festival themes           | Elegant               | Strongest          | Subtle             |
| Dense components and code | Needs functional mode | Needs restraint    | Natural fit        |
| Risk of generic design    | Low                   | Low                | Highest            |
| Risk of over-decoration   | Low–moderate          | Highest            | Low                |

## Recommended direction

Use a deliberate hybrid with **Civic Modern India as the structural core**, **Living Archive as the editorial and historical voice**, and **Contemporary Craft as the expressive and seasonal layer**.

This creates one coherent system rather than three unrelated skins:

- Documentation shell, component anatomy, code, forms, and templates use Civic Modern structure.
- Home, research, provenance, and the Design Atlas use Living Archive composition.
- Expressive mode, cultural specimens, campaign templates, and festival packs use Contemporary Craft rhythm.
- Shared tokens, typography rules, navigation, and component behavior keep all three parts recognisably one product.

## Desktop wireframe

1. Utility or seasonal notice, shown only when relevant
2. Header with product identity, primary documentation navigation, language access, and Theme Studio
3. Hero containing the product promise and a live multilingual specimen
4. Foundations, components, and Atlas entry points
5. Live configuration or code-preview band
6. Template gallery or next-step content
7. Evidence, governance, and contribution footer

The desktop shell uses a wide editorial grid. Individual components use container queries so examples remain valid inside documentation columns, playground panes, and templates.

## Mobile wireframe

1. Compact seasonal notice with a clear route to turn it off
2. Product identity and Theme Studio access
3. Collapsed primary navigation using an accessible disclosure or drawer pattern
4. Single-column hero and multilingual specimen
5. Stacked foundation/component cards
6. Theme configuration shown before or above code output
7. Compact source and governance footer

Mobile does not merely shrink desktop. Decorative geometry is reduced, primary actions remain easy to reach, and content order follows the reading and task sequence.

## Theme Studio treatment

Theme Studio is a settings surface, not an unexplained toolbar. It exposes:

- Theme: Bharat central theme in release one
- Expression: restrained, balanced, expressive
- Density: compact, comfortable, spacious
- Colour: system, light, dark
- Seasonal layer: automatic, off, or a named preview
- Language and script
- Preview container: mobile, tablet, desktop, or component width
- Output: React, HTML/CSS, Tailwind, or tokens

The system colour preference is the default. Light and dark are explicit overrides. Reset returns all axes to accessible defaults.

## Initial festival interpretation

- **Diwali:** restrained warm points of light, diya geometry, and toran rhythm; dark mode may deepen the ambient effect without reducing contrast.
- **Holi:** layered colour fields and edge accents; text and controls stay on protected semantic surfaces.
- **Baisakhi:** harvest rhythm and clearly attributed Punjab-inspired geometric references; avoid treating it as generic rural decoration.
- **Durga Puja:** pavilion, arch, lighting, and attributed alpana-inspired geometry; sacred imagery is not default interface decoration.

Festival layers are visible and reversible. Critical forms, warnings, payments, and destructive actions stay restrained.

## Approval gate

Choose one of the following before implementation:

1. Living Archive as the complete product direction
2. Contemporary Craft as the complete product direction
3. Civic Modern India as the complete product direction
4. Recommended hybrid: Civic structure + Archive editorial voice + Craft expressive layer

After this choice, Stage 4 can implement the selected design shell, theme architecture, and first documentation pages without yet building regional packs.
