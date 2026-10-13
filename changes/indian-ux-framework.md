# Indian UX Framework: Behavioral Principles for Digital Products

## Revision Notes (this pass)

**What changed:** The original document labeled 27 of 30 principles "Strong" confidence. That labeling is not supportable — several of those principles (one-handed use, WhatsApp sharing, mandatory omnichannel support, AI-first support, voice-primary search, Hinglish UI copy, bottom navigation) rest on vendor surveys, single anecdotes, sector-specific fintech research, or no direct evidence at all. Every principle below now carries a **Classification** (Required / Recommended / Validate / Conditional / Remove) separate from and more actionable than the old Confidence Level, and several Confidence Levels have been corrected downward to match the underlying evidence honestly.

**Claims downgraded to Validate/Conditional:** voice search priority; camera/voice as alternate input; Hinglish and code-mixing in UI copy; WhatsApp-based receipts and sharing; social proof and referral features; community features; omnichannel support mandate; AI-first support; bottom navigation and one-handed layout as defaults.

**Claims removed:** any framing of family/community sharing as a required flow; "97% of government websites" as a precise, current fact; 16px and 44px presented as legal WCAG minimums (corrected below); trust-badge examples naming specific regulators/certifications as if generically applicable.

**Remaining validation needs:** every principle marked Validate or Conditional below needs product-specific user testing before implementation; accessibility principles need a full WCAG 2.2 AA component-level acceptance matrix (see `indian-context-component-library.md` when available).

This document translates behavioral understanding into UX principles. It excludes visual, color, typography, and branding guidance (that lives in the visual design system and design tokens documents). **No principle below should be implemented as a default without first checking its Classification.**

---

## How to Use This Framework

Each principle includes:

- **Principle Name**
- **Research Supporting It** — with scope (sample, sector, date) stated explicitly
- **Why It Matters**
- **UX Implication**
- **UI Implication**
- **Example**
- **Failure Mode**
- **Confidence Level** — Strong / Moderate / Hypothesis / Stereotype-risk (corrected where the original was inflated)
- **Classification** — Required / Recommended / Validate / Conditional / Remove

---

## 1. Trust Principles

### 1.1 Ground Trust in Verifiable Facts, Not Institutional Decoration

**Research Supporting It:** A YouGov survey of ~1,023 urban respondents found 35% trusted government departments most with data security, versus 14% e-commerce and 7% social media[cite:1]. Dvara Research found users cannot distinguish legitimate from illegitimate digital lenders by interface alone[cite:2]. A UPI/RuPay evaluation found 90% of _scheme users_ reported increased confidence after using regulated payment rails[cite:3].
**Why It Matters:** In sectors with high fraud exposure (documented specifically for digital lending), interface polish alone does not establish legitimacy. External, checkable validation matters more than visual trust cues.
**UX Implication:** Where a product genuinely has regulatory status, banking partnership, or verifiable affiliation, surface it accurately, with a way for the user to check it independently.
**UI Implication:** Show real, dated, verifiable operator identity and affiliation in plain text with a verification link — never a decorative badge implying a relationship that does not exist. **Do not display "Regulated by RBI," "Government of India initiative," "PCI DSS certified," or any specific regulator/certification mark unless legal counsel has confirmed the claim is accurate and the display is permitted.**
**Example:** A product that is genuinely a registered NBFC partner states "Loans facilitated by [Named NBFC], RBI-registered NBFC no. [actual number], verify at rbi.org.in" — not a generic shield icon.
**Failure Mode:** A false or implied affiliation is legally risky and, per the underlying research, is exactly what fraudulent apps already copy — it can _increase_ resemblance to scam products rather than differentiate from them.
**Confidence Level:** Strong for "verifiable facts beat interface polish" in the lending sector studied; Moderate-to-weak for generalizing badge-display tactics to arbitrary products.
**Classification:** **Required** — trust claims must be factual, current, and legally verified. **Conditional** — specific regulator/institutional badges only for genuinely regulated/affiliated products, after legal sign-off. **Remove** — generic, unverifiable "secure" badges or implied affiliations.

### 1.2 Design Trust Across the Whole Journey, Not Only Onboarding

**Research Supporting It:** Dvara Research modeled trust in digital lending as building across three stages: choosing a lender, the loan cycle, and post-loan[cite:2]. BCG's qualitative interviews found a bad first experience reduced willingness to repeat an online purchase for some interviewees[cite:4].
**Why It Matters:** Trust is tested and reinforced (or depleted) at every interaction, not achieved once at signup.
**UX Implication:** Map trust-relevant moments across the journey: first use, first transaction, first error, first support contact, repeat use.
**UI Implication:** Provide progress indicators, immediate outcome feedback, transparent error messages, and reachable support at every stage. Avoid dead ends or silent failures. **Providing a receipt or confirmation is Required for any consequential action** (payment, submission, booking); **sending that confirmation via WhatsApp specifically is Conditional**, offered only as an optional, consented channel — never a default or the only record.
**Example:** After a consequential action, show an in-product confirmation screen with a reference ID, timestamp, and downloadable/retrievable record. Do not assume this needs to also go to WhatsApp.
**Failure Mode:** Users complete onboarding but abandon after a confusing failure with no clear explanation or recovery path.
**Confidence Level:** Strong for "trust is tested throughout the journey" as a general principle; the specific lending-stage model is sector-specific.
**Classification:** **Required** for the general principle (clear status, feedback, and recovery throughout). **Conditional** for WhatsApp-based confirmation.

### 1.3 Make Data Practices Transparent and Controllable

**Research Supporting It:** Only 7% of one urban survey's respondents trusted social media platforms with data security[cite:1]. Digital India policy analyses emphasize transparency[cite:5].
**Why It Matters:** Awareness of data-misuse risk is documented in at least one urban sample; opaque practices can trigger abandonment.
**UX Implication:** Explain what data is collected, why, and how it's used, in plain language; give users granular control.
**UI Implication:** Just-in-time permission requests with plain explanations; a real privacy dashboard where users can view/delete data; no pre-ticked consent boxes.
**Example:** A location permission request explains its specific purpose at the moment it's needed, not in a bulk onboarding consent screen.
**Failure Mode:** Users deny all permissions upfront, or abandon after discovering undisclosed data use.
**Confidence Level:** Strong — this is also a **universal privacy/UX principle**, not India-specific; it happens to be reinforced by India-specific survey data.
**Classification:** **Required.**

---

## 2. Navigation Principles

### 2.1 Prioritize Task Completion, Validated Per Product

**Research Supporting It:** BCG's 2017 cohort (35 people) engaged in eight activity categories including finance and study, not just entertainment[cite:4]. Smartphone users spend ~3 hours daily online with social/messaging near 50% of that time in one study[cite:7].
**Why It Matters:** Users opening a task-oriented app likely have a specific goal — but this must be confirmed for your actual product, not assumed from national averages.
**UX Implication:** Design navigation around the product's actual most common tasks (validated via analytics/research), not around content categories.
**UI Implication:** Minimize steps to complete core actions. **Whether this is best served by a bottom navigation bar with 3–5 items depends on task frequency and findability testing — it is not automatically implied by "users are task-oriented."**
**Example:** A banking app surfaces "Send Money," "Pay Bills," "Check Balance" prominently if — and only if — those are confirmed as the top tasks for that specific product's users.
**Failure Mode:** Users cannot find the core function and abandon the app or call support unnecessarily.
**Confidence Level:** Strong for "organize around validated tasks" as a universal IA principle; the specific bottom-nav UI implication is Moderate at best.
**Classification:** **Required** — organize around validated top tasks. **Validate** — specific navigation widget (bottom nav vs. other patterns) via task-frequency and usability testing.

### 2.2 Use Familiar Interaction Patterns Where They Reduce Learning Cost

**Research Supporting It:** Household digital literacy was measured at 38% average (61% urban / 25% rural) in one study[cite:8]. Users may transfer expectations from high-frequency apps (WhatsApp, UPI apps, Google).
**Why It Matters:** Novel interaction patterns increase learning cost and error rates for _any_ user population, especially for infrequent or first-time users of a given task type.
**UX Implication:** Prefer established mobile patterns over experimental ones when there is no strong product-specific reason to innovate.
**UI Implication:** Use standard platform components; label ambiguous icons with text. This is good practice regardless of country.
**Example:** A government-services app uses standard, labeled navigation rather than novel gestures.
**Failure Mode:** Users cannot figure out navigation, leading to drop-off and support calls.
**Confidence Level:** Strong as a **universal usability heuristic**; the "38% household digital literacy" statistic is a household-level measure, not proof that any specific individual user needs simplified navigation.
**Classification:** **Recommended** — universal usability practice, not India-specific. Do not use literacy statistics to justify a paternalistic default for a specific user without evidence.

### 2.3 Provide Clear Escape Hatches and Undo Paths

**Research Supporting It:** A bad first experience can reduce willingness to repeat an action, per BCG's qualitative interviews[cite:4].
**Why It Matters:** Fear of irreversible error is a barrier to action for any user, in any market, especially for financial or consequential actions.
**UX Implication:** Make it easy to go back, cancel, or undo at every step.
**UI Implication:** Visible back/cancel controls; confirmation for genuinely irreversible or high-consequence actions only (not every action — over-confirming creates its own friction); time-limited undo where feasible.
**Example:** A payment confirmation screen shows recipient and amount before finalizing, with a short cancellation window after sending where technically feasible.
**Failure Mode:** Users accidentally complete an irreversible action and lose trust, or avoid the product from fear of mistakes.
**Confidence Level:** Strong — **universal UX principle**, not India-specific.
**Classification:** **Required** for genuinely irreversible/high-consequence actions. **Recommended** more broadly.

---

## 3. Information Architecture Principles

### 3.1 Organize by Validated User Goals, Not Internal Structure

**Research Supporting It:** Purchase pathway varies by product category more than by consumer type, per BCG's 2017 category analysis[cite:4].
**Why It Matters:** Users think in terms of their goal, not an organization's internal departments — a universal IA principle reinforced by this evidence.
**UX Implication:** Group content/features by user goal; use task-based labels users actually recognize (validated via card sorting/tree testing), not internal jargon.
**UI Implication:** Task-based labels instead of departmental jargon.
**Example:** A government app groups services by life event ("Having a Baby," "Starting a Business") rather than by ministry — if that grouping is validated with real users, not assumed.
**Failure Mode:** Users cannot find a service buried under unfamiliar categorization.
**Confidence Level:** Strong — universal IA principle.
**Classification:** **Required**, with the specific labels/groupings **Validate**d via user research, not assumed from any single example.

### 3.2 Use Progressive Disclosure — But Never to Hide Material Information

**Research Supporting It:** Household digital literacy statistics and fintech onboarding research show breaking tasks into micro-steps can reduce drop-off in the studied contexts[cite:8][cite:9].
**Why It Matters:** Cognitive overload from presenting everything at once affects users broadly, not uniquely in India.
**UX Implication:** Break complex tasks into manageable steps; show advanced/optional detail on demand.
**UI Implication:** Multi-step forms with progress indicators; collapsible secondary sections. **Material information — cost, eligibility, data use, irreversible consequences — must be disclosed before commitment, never deferred behind progressive disclosure for the sake of a shorter first screen.**
**Example:** A loan application collects basic details first, but total cost, fees, and repayment terms are shown before final submission, not hidden until after commitment.
**Failure Mode:** Users see a long form and abandon immediately, or are surprised by hidden costs/terms after committing.
**Confidence Level:** Strong — universal UX principle.
**Classification:** **Required** for material-information disclosure timing. **Recommended** for progressive disclosure of secondary/optional complexity.

### 3.3 Provide Contextual Help at the Point of Need

**Research Supporting It:** Users may not understand unfamiliar concepts without support[cite:8]; a CX vendor survey found high stated willingness to pay for self-service options[cite:10].
**Why It Matters:** Point-of-need help reduces abandonment and support load — a universal principle.
**UX Implication:** Embed help within the flow, not only in a separate help section.
**UI Implication:** Info icons/tooltips for jargon; examples of valid input.
**Example:** A tax-filing app explains "Assessment Year" inline where it's first requested.
**Failure Mode:** Users abandon a task over a single unclear term, or call support for something answerable in-context.
**Confidence Level:** Strong — universal UX principle.
**Classification:** **Required.**

---

## 4. Search Principles

### 4.1 Accept Multiple Scripts and Code-Mixed Input — This Is an Input Accommodation, Not a UI Copy Mandate

**Research Supporting It:** Indian-language internet users were reported to outnumber English users in 2017–18 data[cite:11]. One study found 34% of a specific social-media sample preferred Hinglish for engagement[cite:12]. Romanized Hindi prevalence is documented on some platforms in thin, non-representative samples[cite:13].
**Why It Matters:** Users may search in the language they think in, which could be a regional language, Hinglish, or a mix — for products with a relevant multilingual audience.
**UX Implication:** Support search input in multiple languages/scripts including Romanized text, with fuzzy matching for spelling variation, **where query logs or audience research show demand**.
**UI Implication:** Accept input in the user's preferred script; show results in the display language the user has explicitly selected, not inferred from query language.
**Example:** A travel app accepts a Romanized, code-mixed query and returns relevant results, if this pattern is confirmed in the product's actual query logs.
**Failure Mode:** Users cannot find what they need because search only accepts English or exact spelling.
**Confidence Level:** Strong for the general principle of language-flexible input; weak for assuming any specific product's audience needs Hinglish/Romanized support without checking.
**Classification:** **Validate** — confirm actual input patterns via query logs before investing in code-mixed search support. **This is an input-acceptance feature, not a justification for Hinglish output copy** (see 7.3 below).

### 4.2 Offer Voice as an Optional Input, Never the Primary or Only Path

**Research Supporting It:** Voice search adoption is described as growing, particularly among some low-literacy users, in general industry commentary[cite:14]. No rigorous, product-specific study is cited.
**Why It Matters:** Typing in a regional language or Hinglish can be harder on a small keyboard for some users — but speech recognition has its own failure modes: noise, accent/dialect coverage, privacy of speaking sensitive information aloud, and shared/public spaces.
**UX Implication:** Offer voice as an optional alternative, never a replacement for typed input, and never framed as "the" solution for a "low-literacy user."
**UI Implication:** A microphone icon alongside a text field; visible "Listening..." feedback; **always show and allow editing of the transcribed text before executing the search** — never execute directly from unverified speech.
**Example:** A user can speak a query in Hindi and see the transcribed text before results are returned, with an easy way to correct it.
**Failure Mode:** If voice is the only or primary path, users in noisy/shared/public environments, users with speech differences, and users unwilling to speak sensitive queries aloud are excluded.
**Confidence Level:** Moderate at best (correctly downgraded from the original) — the original document's "Prioritize Voice Search for Low-Literacy Users" framing is a stereotype risk: it assumes low literacy implies voice preference, which is not established.
**Classification:** **Validate / Conditional.** Voice is an optional accommodation, tested per audience, never a mandatory or primary input method.

### 4.3 Show Results in the User's Explicitly Selected Display Language

**Research Supporting It:** 68% of a 2017–18 surveyed group of Indian-language internet users considered local-language content more reliable than English[cite:11].
**Why It Matters:** Comprehension and perceived reliability may depend on language access for users who have expressed a language preference.
**UX Implication:** Detect and honor the user's **explicitly selected** language preference; never silently infer or override it from query language or region.
**UI Implication:** A visible, persistent language control; results tagged with their actual content language; clear disclosure when a result exists only in another language.
**Example:** A user who has selected Tamil as their display language sees Tamil results with an explicit option to view English content, rather than results silently switching languages based on the query text.
**Failure Mode:** Users see unexpected-language results and assume the product doesn't support their language.
**Confidence Level:** Strong for the general principle: explicit, persistent, user-controlled language preference. **Do not use flags to represent Indian languages** — languages and states/regions do not map one-to-one, and flag iconography is a common source of representational error.
**Classification:** **Required.**

---

## 5. Form Design Principles

### 5.1 Minimize Fields; Use Smart Defaults Where They Don't Sacrifice Clarity

**Research Supporting It:** Household digital literacy statistics and fintech friction-reduction research suggest shorter forms improve completion in studied contexts[cite:8][cite:9].
**Why It Matters:** Every additional field increases abandonment risk for any user.
**UX Implication:** Ask only for essential information; use defaults/auto-fill where safe and accurate.
**UI Implication:** Pre-fill based on device data or prior entries with user consent; mark optional fields clearly.
**Example:** A recharge app pre-fills a detected mobile number and operator, asking only for the amount.
**Failure Mode:** Users abandon a form that's too long or asks for unavailable information.
**Confidence Level:** Strong — universal UX principle.
**Classification:** **Required.**

### 5.2 Provide Clear Input Constraints and Real-Time Validation

**Research Supporting It:** Format/terminology confusion is plausible for any user; inline validation is documented to reduce errors in general UX research[cite:8][cite:9].
**Why It Matters:** Clear expectations prevent frustration and repeated failed submissions.
**UX Implication:** Show format requirements upfront; validate in real time with specific, actionable error messages.
**UI Implication:** Placeholder examples; inline success/error states with specific text (e.g., "Enter a 10-digit mobile number," not just "Invalid").
**Example:** A PIN-code field shows a format example and a specific error if the entry doesn't match.
**Failure Mode:** Generic errors after submission lead to repeated failed attempts and abandonment.
**Confidence Level:** Strong — universal UX principle.
**Classification:** **Required.**

### 5.3 Offer Alternative Input Methods as Options, Not Replacements

**Research Supporting It:** Literacy and device-capability variation is documented at a household level[cite:8]; voice input growth is described generally[cite:14].
**Why It Matters:** Typing is not always the easiest input method for every user or every field, but camera and voice both carry accuracy, privacy, and accessibility trade-offs.
**UX Implication:** Offer typing, voice, camera capture, and list-selection **as options**, always alongside a manual fallback.
**UI Implication:** Camera capture for documents (e.g., photographing an ID) must have an editable/correctable manual-entry fallback and clear data-handling disclosure; voice input must show an editable transcript. **Neither voice nor camera may be the sole way to complete a field.**
**Example:** A KYC-style form allows a document photo as one option, with manual entry always available as an alternative, and clear disclosure of how the image will be stored/processed.
**Failure Mode:** Users who cannot or do not want to use camera/voice (privacy concerns, disability, poor lighting/audio conditions, accuracy concerns) are excluded if no manual alternative exists.
**Confidence Level:** Moderate — corrected down from "Strong" in the original; camera/voice quality, privacy, and accessibility trade-offs are real and unaddressed in the original framing.
**Classification:** **Conditional.** Offer camera/voice input only where accuracy and privacy have been validated for the specific field and audience, always with a manual-entry fallback.

---

## 6. Accessibility Principles

### 6.1 Design for Screen Readers and Assistive Technology — WCAG 2.2 AA Baseline

**Research Supporting It:** RPwD Act 2016 and GIGW guidelines reference WCAG accessibility requirements for government sites; independent reviews report frequent accessibility issues on many reviewed government sites[cite:15][cite:16].
**Why It Matters:** Assistive-technology users are excluded by inaccessible design, regardless of any specific compliance statistic.
**UX Implication:** All content and functionality must be operable via screen reader and keyboard.
**UI Implication:** Semantic HTML, proper heading structure, labeled form fields, alt text, full keyboard operability, visible focus indicators, focus not obscured by sticky elements, accessible status/error announcements (`role="status"` / `role="alert"` as appropriate), accessible authentication (no CAPTCHA-only or memory-only flows without an alternative).
**Example:** A government website with correct heading structure and labeled fields allows a screen-reader user to complete a form independently.
**Failure Mode:** Screen-reader users cannot access content or complete tasks — exclusion and, for covered entities, legal risk.
**Confidence Level:** Strong.
**Classification:** **Required.** Adopt **WCAG 2.2 AA** as the engineering baseline for this project regardless of which specific Indian statute applies to a given deployment; confirm the exact applicable legal standard (RPwD/GIGW or otherwise) with legal counsel separately. Do not cite a specific compliance-failure percentage as a precise, current fact without checking its source methodology.

### 6.2 Use Sufficient Contrast and Resizable, Readable Text

**Research Supporting It:** WCAG defines minimum contrast ratios; visual-impairment prevalence and outdoor/bright-light reading conditions are general usability concerns.
**Why It Matters:** Low contrast and fixed-size text fail users with low vision, older users, and anyone in bright outdoor light — a genuinely common condition for outdoor mobile use.
**UX Implication:** Ensure text is readable across lighting conditions and at user-adjusted zoom/text-size levels.
**UI Implication:** Meet WCAG 2.2 AA contrast ratios (4.5:1 normal text, 3:1 large text/UI components) as measured, not assumed. **Correction: WCAG does not mandate a specific font size like 16px. A 16px base size is a reasonable product design baseline, not a legal accessibility minimum.** Test actual rendering, browser zoom to 200%/400%, and reflow behavior — these matter more than any single fixed pixel value.
**Example:** Body text renders legibly and without clipping at 200% browser zoom, with contrast verified against the actual rendered background, including any overlay or dark-mode state.
**Failure Mode:** Users cannot read text and abandon the product; false confidence from citing "16px" as if it were a compliance guarantee.
**Confidence Level:** Strong for WCAG contrast requirements; the 16px claim in the original document is corrected here.
**Classification:** **Required** — WCAG 2.2 AA contrast, resize, and reflow support. **Remove** — 16px as a stated legal minimum (retain as a design baseline only).

### 6.3 Never Rely on Color Alone to Convey Information

**Research Supporting It:** WCAG requires non-color-alone information encoding; color-vision deficiency affects a meaningful share of any population.
**Why It Matters:** Color-blind and low-vision users cannot rely on color alone to distinguish state or meaning.
**UX Implication:** Use icons, text, and/or patterns alongside color for all status and chart information.
**UI Implication:** Status indicators combine icon + text + color (e.g., a checkmark and the word "Success," not just a green fill); charts use patterns/labels in addition to color.
**Example:** A form error shows a red border, an error icon, and explicit error text — not the border alone.
**Failure Mode:** Color-blind users miss critical information.
**Confidence Level:** Strong.
**Classification:** **Required.**

### 6.4 Touch Target Size — Design Baseline, Not a Simplified Legal Rule (new, correcting an omission)

**Research Supporting It:** WCAG 2.2's Target Size (Minimum) criterion (2.5.8, Level AA) requires interactive targets to be at least 24×24 CSS pixels, with documented exceptions (inline text links, targets with an equivalent alternative, essential/user-agent-controlled targets, etc.).
**Why It Matters:** Small or crowded touch targets cause mis-taps, especially on mobile, for users with motor impairments, tremor, or simply larger fingers.
**UX Implication:** Design comfortable, well-spaced targets for primary actions.
**UI Implication:** **Correction: 44×44 CSS pixels is a conservative product design baseline (and the WCAG 2.2 AAA-level recommendation), not the AA legal minimum, which is 24×24 with exceptions.** Use 44×44 as this project's default target size for key interactive controls, while verifying against the actual applicable WCAG 2.2 AA criterion and its exceptions rather than treating either number as a universal rule.
**Failure Mode:** Overstating 44px as "the WCAG rule" creates false compliance confidence; undersizing targets causes real usability failures regardless of which number is used.
**Confidence Level:** Strong once corrected.
**Classification:** **Required** — verify against actual WCAG 2.2 AA target-size criteria and exceptions. **Recommended** — 44×44 CSS pixels as this project's design baseline for key controls.

---

## 7. Language Principles

### 7.1 Offer Explicit, User-Controlled Language Selection

**Research Supporting It:** Indian-language internet users were reported to outnumber English users in 2017–18 data[cite:11].
**Why It Matters:** Users are generally more comfortable and may trust content more in their preferred language — for users who have a documented language preference relevant to your product.
**UX Implication:** Offer the languages relevant to your **actual, researched** audience; allow switching at any point.
**UI Implication:** A prominent, persistent language selector; remembered preference; professional (human-reviewed) translation for critical content, not raw machine translation. **Do not represent languages with national or state flags** — languages in India do not map one-to-one to flags, states, or regions, and flag iconography risks misrepresentation and offense.
**Example:** A language selector lists languages by name (in their own script) rather than by flag icon.
**Failure Mode:** Users cannot use the product in their language, or abandon due to poor machine-translation quality.
**Confidence Level:** Strong for the general principle; **Validate** which specific languages to prioritize based on actual audience data, not the 2017–18 figures.
**Classification:** **Required** — explicit, persistent, user-controlled language selection with no flag iconography. **Validate** — specific language catalogue and priority order.

### 7.2 Use Simple, Direct Language — A Universal Principle

**Research Supporting It:** Literacy levels vary by household in cited statistics[cite:8]; plain language is generally easier to process for any reader under cognitive load.
**Why It Matters:** Complex language and jargon increase cognitive load and error risk for any user, in any market.
**UX Implication:** Use everyday language; avoid unexplained jargon.
**UI Implication:** Short sentences, common words, active voice; explain necessary technical terms inline.
**Example:** "Confirm with your PIN" instead of "Authenticate your identity."
**Failure Mode:** Users misunderstand instructions and make errors or abandon.
**Confidence Level:** Strong — **universal UX/plain-language principle, not India-specific.**
**Classification:** **Required.**

### 7.3 Support Code-Mixed _Input_; Treat Code-Mixed _Output_ as a Tested, Audience-Specific Choice

**Research Supporting It:** Hinglish usage is documented on some social-media platforms, driven by a desire for broader engagement in that context[cite:12]. Romanized Hindi prevalence is documented in a thin, platform-specific sample[cite:13].
**Why It Matters:** Users may think and type in a mix of languages; forcing pure English or pure formal Hindi input can be unnatural for **some specific audiences in specific informal contexts**. This does not establish that Hinglish is expected or welcome as _interface output_ for any given product, especially outside Hindi-speaking regions or outside informal/social contexts.
**UX Implication:** Accept code-mixed input where query logs or research show it occurs.
**UI Implication:** **Correction to the original:** do not default UI microcopy or notifications to Hinglish (e.g., do not assume "Aapka order confirm ho gaya" is an appropriate default). Use professional, locale-appropriate copy by default. Only use Hinglish in outbound copy after testing with a specifically identified, consenting Hindi-English bilingual audience for an appropriately informal task — and never in legal, financial, safety, or formal government-style content, and never as a substitute for supporting other Indian languages.
**Example:** A food-delivery app may test Hinglish notification copy with an opted-in, validated Hindi-English bilingual user segment; it does not ship this as the interface default for all users, and it still supports Tamil, Telugu, Bengali, and other languages as first-class options, not as afterthoughts.
**Failure Mode:** Users outside the Hindi-belt or in formal contexts feel the product is not designed for them, or perceive an unprofessional tone in high-stakes tasks.
**Confidence Level:** Moderate for the social-media phenomenon; weak for its application as an interface-copy default — corrected down from the original's "Moderate" (which still implied readiness to ship).
**Classification:** **Validate** — code-mixed input acceptance. **Conditional** — Hinglish or code-mixed _output_ copy, restricted to a validated audience/task and never a default.

---

## 8. Mobile-First Principles

### 8.1 Mobile-First Is a Delivery and Performance Priority, Not an Interaction Mandate

**Research Supporting It:** Mobile is the primary access mode for most users in cited studies[cite:4].
**Why It Matters:** Users need the core product to work well on mobile, on real-world networks and devices.
**UX Implication:** Design and test the core journey mobile-first, including on constrained networks and modest hardware.
**UI Implication:** **Correction to the original:** "design for one-handed use" and "place primary buttons at the bottom" are plausible design hypotheses, not proven requirements. They must be validated with real device/grip/task testing, and must not conflict with browser chrome, virtual keyboards, or assistive-technology focus order. Keep primary actions clearly visible and reachable; do not assume a single grip pattern for all users.
**Example:** A payment button's placement is decided by usability testing across real devices and contexts, not by a general "thumb zone" assumption.
**Failure Mode:** Assuming one-handed use without testing can create actions that are hard to reach in some contexts and easy in others, with no way to know which without testing.
**Confidence Level:** Strong for mobile-first delivery priority; Moderate-to-weak (corrected down from "Strong") for the specific one-handed/bottom-placement UI implications.
**Classification:** **Required** — mobile-first delivery and performance. **Validate** — specific layout/placement decisions via usability testing.

### 8.2 Optimize for Low-End Devices and Slow Networks

**Research Supporting It:** Device and network constraints are documented broadly across the cited research[cite:8][cite:17].
**Why It Matters:** Users on low-end devices and slow networks will abandon a product that is slow, heavy, or crash-prone — a universal performance principle with particular relevance given documented device/network variance.
**UX Implication:** Set explicit performance budgets; minimize data usage.
**UI Implication:** Compress images; use skeleton screens as a loading-state pattern (not a substitute for actual speed); cache non-sensitive data. **Offline capability, including offline form-filling, is Conditional — assess data sensitivity, shared-device risk, and conflict handling before implementing it; do not cache or store sensitive draft data (financial, health, identity) client-side without a specific security/privacy review.**
**Example:** A form auto-saves non-sensitive draft progress locally, with a clear indicator of save state, but does not persist sensitive fields beyond the active session.
**Failure Mode:** Slow or crash-prone experiences drive abandonment; unreviewed offline storage of sensitive data creates privacy/security exposure on shared devices.
**Confidence Level:** Strong for performance optimization as a universal principle; Moderate for offline capability specifically.
**Classification:** **Required** — performance budgets, low-bandwidth resilience. **Conditional** — offline capability, gated by a data-sensitivity review.

### 8.3 Use Push Notifications Judiciously

**Research Supporting It:** General over-notification fatigue is a documented usability concern; no India-specific study is cited beyond general time-online statistics[cite:7].
**Why It Matters:** Excessive notifications lead to opt-out or uninstall for any user population.
**UX Implication:** Send only meaningful, user-relevant notifications; allow granular preference control.
**UI Implication:** A notification settings screen with per-type control; clear, actionable notification copy.
**Example:** A banking app lets users choose to be notified only for large transactions or low balance.
**Failure Mode:** Notification fatigue leads to uninstalls.
**Confidence Level:** Strong — universal UX principle.
**Classification:** **Required.**

---

## 9. Help and Support Principles

### 9.1 Offer Only the Support Channels You Can Reliably Staff — Not a Fixed Omnichannel Mandate

**Research Supporting It:** A CX vendor survey reported high stated demand for channel choice and self-service[cite:10].
**Why It Matters:** A single vendor survey does not establish that every product must simultaneously operate self-service, chat, phone, and email. Advertising channels you cannot reliably staff in the languages you support is worse than offering one channel well.
**UX Implication:** Determine support channels from actual support-volume data, staffing capacity, and language coverage — not from a general aspiration to "offer everything."
**UI Implication:** A help center with real, accurate FAQs; **any additional channel (chat, phone, email) is Conditional on confirmed staffing and language capability**; always provide one clear escalation path for unresolved issues.
**Example:** A small team offers a well-maintained help center and one reliably staffed email/ticket channel, rather than advertising chat and phone support it cannot sustain.
**Failure Mode:** Advertising unstaffed or under-resourced channels damages trust more than offering fewer, well-run channels.
**Confidence Level:** Weak-to-moderate (corrected down from "Strong") — the original document overstated a single vendor survey as a universal mandate.
**Classification:** **Validate / Conditional.** Do not default to full omnichannel support; scope channels to actual operational capacity.

### 9.2 Provide Contextual Help at the Point of Need

**Research Supporting It:** Point-of-need help is a universal UX principle, reinforced by general willingness-to-self-serve survey data[cite:8][cite:10].
**Why It Matters:** Users prefer resolving confusion in-context over navigating away.
**UX Implication:** Embed help within the flow.
**UI Implication:** Info icons/tooltips at the specific point of confusion, with real explanatory content — not just a link to a generic help page.
**Example:** A tooltip explains "Assessment Year" at the exact field where it's requested.
**Failure Mode:** Users abandon a task rather than search for help elsewhere.
**Confidence Level:** Strong — universal principle.
**Classification:** **Required.**

### 9.3 Use Automation for Bounded, Well-Defined Tasks, With Guaranteed Human Escalation

**Research Supporting It:** A CX vendor survey reported high stated expectations for AI to save time and avoid repetition[cite:10]. No independent evidence in this research base evaluates AI-support quality, accuracy, or failure modes specifically.
**Why It Matters:** Automation can speed up simple, well-defined interactions, but unconstrained AI support risks fabricated answers, especially for consequential (financial, legal, medical, eligibility) questions, and can fail silently for users who need human judgment.
**UX Implication:** Use automation only for bounded, verifiable answers (e.g., "how do I reset my password") with clear, always-available human escalation — never as the only path to a human.
**UI Implication:** A chatbot or automated flow limited to a defined, tested set of tasks; a visible, working "talk to a person" option at every step; no fabricated or unsourced claims about policy, eligibility, fees, or legal status.
**Example:** An automated flow answers password-reset questions instantly and hands off to a human immediately for anything outside its tested scope.
**Failure Mode:** Users are trapped in an automated loop, given an incorrect answer to a consequential question, or unable to reach a human when needed.
**Confidence Level:** Weak-to-moderate (corrected down from "Strong") — the original conflated survey-reported _expectations_ with evidence that AI support actually performs well.
**Classification:** **Conditional.** Automation only for bounded, tested tasks, with mandatory, always-reachable human escalation and a governance/quality-review process. **Remove** any unreviewed, open-ended AI support without escalation.

---

## 10. Community and Social Proof Principles

### 10.1 Use Social Proof Only When Authentic, Consented, and Non-Coercive

**Research Supporting It:** Family/peer recommendation and WhatsApp usage are documented as significant information channels in some studies[cite:18]. No evidence establishes that fabricated or generic social proof ("Your friend X bought this") is desired or appropriate for a given product's users.
**Why It Matters:** Users may trust people they know more than brand messaging — **where genuine social context exists for that specific product category**. Fabricated, assumed, or non-consensual social-graph features (e.g., inferring and displaying a friend's purchase without explicit consent) are a privacy violation, not a trust feature.
**UX Implication:** Offer reviews/ratings from real users; only surface any friend/social-network activity with the friend's explicit, informed consent, and only where the product category makes this genuinely useful (not by default).
**UI Implication:** Real reviews with visible authenticity signals (verified purchase, date); no invented or assumed social connections.
**Example:** An e-commerce product shows aggregate, verified review data; it does not show "Your friend Priya bought this" unless Priya has explicitly opted into sharing that specific activity with that specific viewer.
**Failure Mode:** Fabricated or non-consensual social proof damages trust and can violate privacy expectations or law.
**Confidence Level:** Moderate-to-weak (corrected down from "Strong") — the original example assumed a consented social graph that is not evidenced anywhere in the underlying research.
**Classification:** **Conditional.** Real, verified reviews are broadly useful; social-graph-based proof requires explicit consent and a genuine product/category fit — never assumed.

### 10.2 Enable Sharing as an Optional, User-Initiated Action — Never a Growth Default

**Research Supporting It:** WhatsApp is documented as a dominant sharing channel in some studies[cite:18].
**Why It Matters:** Some users want to share good experiences — this is not evidence that every product should build referral incentives or default sharing prompts.
**UX Implication:** Make sharing easy and optional if a user wants to do it; do not incentivize or default to it.
**UI Implication:** An optional share action, available but not pushed; if referral incentives exist, they must be clearly disclosed and never coercive or deceptive.
**Example:** A share button is available in a natural location; the product does not prompt or nudge every user toward referral behavior.
**Failure Mode:** Aggressive referral/share prompts feel manipulative and can damage trust; assuming WhatsApp specifically as the default channel excludes users who don't use or want to use it for this purpose.
**Confidence Level:** Weak-to-moderate (corrected down from "Strong").
**Classification:** **Conditional.** Optional sharing only; **Remove** any requirement to default to WhatsApp or to incentivize sharing without clear, honest disclosure.

### 10.3 Build Community Features Only Where the Product Category Genuinely Needs Them

**Research Supporting It:** Reliance on community for information/support is documented in some contexts (e.g., a farming forum use case); this is highly category-specific.
**Why It Matters:** Community features (forums, groups, Q&A) require significant moderation investment and are not universally desired or appropriate.
**UX Implication:** Build community features only where the product category has a demonstrated need (e.g., peer-to-peer knowledge sharing in a specific domain) and the team can moderate it.
**UI Implication:** If built, include real moderation, reporting, and safety mechanisms from day one — not as an afterthought.
**Example:** A farming-advice app may build a moderated Q&A forum if its specific audience and domain justify it; a generic e-commerce or utility product likely does not need one.
**Failure Mode:** An unmoderated or unnecessary community feature creates spam, abuse, or low engagement, wasting investment.
**Confidence Level:** Moderate (unchanged — this was already correctly labeled in the original).
**Classification:** **Conditional.**

---

## Summary of Classifications

| Category      | Principle                                      | Original Confidence | Corrected Confidence                              | Classification                          |
| ------------- | ---------------------------------------------- | ------------------- | ------------------------------------------------- | --------------------------------------- |
| Trust         | Verifiable facts over institutional decoration | Strong              | Strong (scope-limited)                            | Required / Conditional badges           |
| Trust         | Trust across the journey                       | Strong              | Strong (general) / sector-specific (staged model) | Required / Conditional (WhatsApp)       |
| Trust         | Transparent, controllable data practices       | Strong              | Strong                                            | Required                                |
| Navigation    | Task completion priority                       | Strong              | Strong (IA) / Moderate (bottom nav)               | Required / Validate                     |
| Navigation    | Familiar patterns                              | Strong              | Strong (universal)                                | Recommended                             |
| Navigation    | Escape hatches / undo                          | Strong              | Strong (universal)                                | Required                                |
| IA            | Goal-based organization                        | Strong              | Strong (universal)                                | Required / Validate labels              |
| IA            | Progressive disclosure                         | Strong              | Strong, with disclosure-timing carve-out          | Required (material info) / Recommended  |
| IA            | Contextual help                                | Strong              | Strong (universal)                                | Required                                |
| Search        | Multilingual/code-mixed input                  | Strong              | Moderate                                          | Validate                                |
| Search        | Voice search priority                          | Moderate            | Moderate-to-weak                                  | Validate / Conditional                  |
| Search        | Results in selected language                   | Strong              | Strong                                            | Required                                |
| Forms         | Minimize fields                                | Strong              | Strong (universal)                                | Required                                |
| Forms         | Input constraints/validation                   | Strong              | Strong (universal)                                | Required                                |
| Forms         | Multiple input methods                         | Strong              | Moderate                                          | Conditional                             |
| Accessibility | Screen readers/AT                              | Strong              | Strong                                            | Required (WCAG 2.2 AA)                  |
| Accessibility | Contrast/readable text                         | Strong              | Strong, 16px claim corrected                      | Required                                |
| Accessibility | Non-color-alone status                         | Strong              | Strong                                            | Required                                |
| Accessibility | Touch target size                              | _(new)_             | Strong, 44px claim corrected                      | Required / Recommended                  |
| Language      | Multiple languages, easy switching             | Strong              | Strong (general) / Validate (which languages)     | Required / Validate                     |
| Language      | Simple, direct language                        | Strong              | Strong (universal)                                | Required                                |
| Language      | Code-mixing/Hinglish                           | Moderate            | Weak for UI copy                                  | Validate (input) / Conditional (output) |
| Mobile        | One-handed use                                 | Strong              | Moderate-to-weak                                  | Validate                                |
| Mobile        | Low-end device/network optimization            | Strong              | Strong (performance) / Moderate (offline)         | Required / Conditional                  |
| Mobile        | Notification judiciousness                     | Strong              | Strong (universal)                                | Required                                |
| Support       | Multiple support channels                      | Strong              | Weak-to-moderate                                  | Validate / Conditional                  |
| Support       | Contextual help                                | Strong              | Strong (universal)                                | Required                                |
| Support       | AI/automation                                  | Strong              | Weak-to-moderate                                  | Conditional                             |
| Community     | Social proof                                   | Strong              | Moderate-to-weak                                  | Conditional                             |
| Community     | Sharing/referrals                              | Strong              | Weak-to-moderate                                  | Conditional                             |
| Community     | Community features                             | Moderate            | Moderate (unchanged)                              | Conditional                             |

## Handoff Notes

**Key decisions carried forward:**

- Every principle in this framework now carries an explicit build classification; nothing marked Validate or Conditional should be implemented as a default without product-specific testing or legal review.
- Confidence-level inflation from the prior version has been corrected; several principles that were "Strong" are honestly "Moderate" or weaker.
- Visual, color, typography, and branding guidance remains explicitly out of scope for this document.

**What the next phase should use:** the Required items as the implementation floor; the Recommended items as strong defaults reversible with evidence; the Validate and Conditional items as an explicit backlog of user-testing and legal-review tasks, not shipped features.

**Risks:** Some of the corrected-down principles (support channels, AI support, social proof, sharing) were previously treated as "Strong" elsewhere in this project (architecture, wireframes, Kiro blueprint). Those downstream documents must be checked for consistency with the corrected classifications here.
