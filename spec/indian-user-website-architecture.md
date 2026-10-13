# Evidence-Bounded Website Architecture for Services Used in India

## Scope and evidence rules

This is a **category-neutral service-site architecture**, not a visual design or a claim that all Indian users behave alike. It defines the structure that a specific product should configure with its validated user goals, language coverage, regulatory obligations, and support operations.

**Primary source of truth:** `indian-ux-framework.md` (**UXF**).  
**Context and guardrails:** `indian-digital-culture-framework.md` (**DCF**) and `Indian Digital Context  Behavioural Foundations for Design.md` (**IDC**).

This document intentionally uses those three top-level files as its canonical source set. It does not mix in the alternate `changes/` copies or `Indian-Digital-Context-Behavioural-Foundations-for-Design.md`; those files differ and should be formally promoted before they replace a source of truth.

The documents support firm architecture decisions about mobile-first access, task-first organization, language access, verifiable trust, contextual help, and accessibility. They do **not** establish a universal set of tasks, a default language, an authentication method, a regional persona, or a desktop navigation pattern. Bracketed labels below must be replaced only after product research.

Decision status:

- **Required** — directly supported as strong in UXF, when the stated service capability exists.
- **Validate** — moderate, context-specific, or a UXF-based IA implementation inference.
- **Conditional** — include only when the product/service genuinely supports it.

## Sitemap

`{locale}` is an architectural layer, not a single translation page. Every critical route—including errors, recovery, account access, privacy, support, and trust information—has an equivalent localized route or a clearly disclosed availability state.

```mermaid
flowchart TB
    R[/{locale}/] --> H[Home]
    R --> T[Tasks]
    T --> G[Goal group]
    G --> TL[Task landing]
    TL --> ST[Start or resume task]
    ST --> RV[Review and confirm]
    RV --> O[Outcome, record or receipt where applicable, or recovery]

    R --> S[Search]
    S --> SR[Results]

    R --> HP[Help]
    HP --> HS[Getting started]
    HP --> HU[Using a task or service]
    HP --> HA[Account and access]
    HP --> HPD[Privacy, data and safety]
    HP --> HT[Troubleshooting]
    HP --> HC[Contact support]

    R -. Validate: public trust information .-> TS[Trust & verification]
    TS --> TV[Operator / affiliation verification where applicable]
    TS --> TSD[Privacy and data-use explanation]
    TS --> TF[Fees, eligibility and terms where applicable]
    TS --> TSS[Security, status and recourse where applicable]

    R -. If product needs account access .-> A[Account / access]
    A --> AA[Configured access and recovery methods]
    A --> AO[Activity, records and receipts where applicable]
    A --> AS[Security where applicable]
    A --> AP[Privacy and data controls]
    A --> APR[Preferences: language and notifications]
    A --> AC[Support case history where applicable]

    R --> F[Footer secondary routes]
    F --> FV[Verification and legal]
    F --> FH[Help and contact]
    F --> FA[Accessibility]
    F --> FL[Language]
```

### Sitemap rules

- **Tasks** is a directory of validated user goals, not internal departments, teams, product lines, or policy categories.
- A task landing page owns its requirements, start/resume state, help, review, receipt, and recovery. That prevents users from having to reconstruct a journey across unrelated parts of the site.
- A public `Trust & verification` route is a **Validate** IA pattern for services where people need a durable verification/recourse destination. It is not a substitute for showing relevant, verifiable trust information at the moment of choice or action.
- Public Help remains accessible without an account. Support-case history, where it exists, has one authenticated home under Account/access.
- `Fees, eligibility, terms, service status, records, or complaint paths` appear only where the real product has them. The structure reserves a clear home for them; it does not invent a financial or regulated service.

### Sitemap decision register

| Decision                                                                                                                         | Research source                                                               | UX reasoning                                                                                                   | Tradeoff                                                                                                             | Mobile impact                                                              | Accessibility impact                                                                                          |
| -------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Validate — apply the language layer consistently to every critical route.**                                                    | UXF §§4.3, 7.1–7.2; cross-route consistency is an IA inference                | Language affects whether a user can understand a task, recover access, control data, or get help.              | Complete localized route parity has content and operational cost; explicitly disclose genuinely unavailable content. | Prevents a mobile-only user from reaching a different-language dead end.   | Correct route/content language supports suitable screen-reader pronunciation.                                 |
| **Required — make each task landing own its applicable requirements, progress, review, outcome, Help, and recovery.**            | UXF §§1.2, 2.3, 3.2–3.3                                                       | Keeping a journey together prevents hidden steps and gives users contextual help and an escape route.          | Product teams must coordinate one canonical task model rather than split it across department pages.                 | Preserves a short, stateful mobile journey.                                | One clear heading/step structure makes the active task understandable to assistive technology.                |
| **Validate — maintain public Help and a protected support-case history when the product has cases.**                             | UXF §§1.2, 9.1–9.3; UXF §1.3; protected-history separation is an IA inference | People need Help even if they cannot sign in, while case history and personal context need account protection. | Two access states need clear boundary labels and secure handling.                                                    | Prevents access failure from blocking support on a phone.                  | Public recovery remains reachable; protected routes have a clear accessible sign-in/recovery path.            |
| **Validate — give verification, privacy/data explanation, and recourse a public information home when the service warrants it.** | UXF §§1.1–1.3; DCF §§2.1–2.3; route placement is an IA inference              | Users may need a durable way to verify the service and understand accountability outside a single task.        | The route must stay factual and maintainable; it cannot compensate for missing in-flow disclosures.                  | Keeps essential information reachable without desktop or a heavy homepage. | Use plain text links, semantic sections, and explicit relationships rather than logo- or colour-only signals. |

## 1. Navigation architecture

### Navigation model

```mermaid
flowchart TB
    U[Global / contextual access] --> L[Language: current selection and switch]
    U --> Q[Get help]
    U --> X[Account / access if offered]
    U --> V[Trust & verification where applicable]

    P[Persistent mobile primary navigation: 3–5 validated user tasks] --> PT1[Top task 1]
    P --> PT2[Top task 2]
    P --> PT3[Top task 3]
    P --> PT4[Top task 4 if validated]
    P --> PT5[Top task 5 if validated]

    M[Task-local navigation] --> MB[Back]
    M --> MC[Cancel safely]
    M --> MH[Contextual help]
    M --> MR[Review / confirmation]
    M --> MU[Undo where feasible]
```

**Mobile persistent model (required):** three to five visible slots, populated by the site's validated primary user tasks. The framework establishes the task count and task-first principle; it does not establish universal labels.

`Home`, `Tasks`, `Search`, `Help`, and `Account` are architectural routes, not automatically permanent mobile tabs. Give any one a persistent slot only when task-frequency research supports it. Keep language, Help, recovery, and access discoverable from every relevant page through familiar, labeled global or contextual routes.

**Desktop model (validate):** retain the same task-first hierarchy in visible navigation, with language and any relevant Help/access links in a global utility layer. Do not use a desktop-only hierarchy as the path to complete a core task. The framework does not prescribe a desktop menu type.

### Navigation decision register

| Decision                                                                                                                       | Research source                                                                            | UX reasoning                                                                                                                                    | Tradeoff                                                                                                                                        | Mobile impact                                                                   | Accessibility impact                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| **Required — group primary routes by user goal.**                                                                              | UXF §§2.1, 3.1; DCF §§4.1, 5.2                                                             | Users seek outcomes, not an organisation's internal structure. Goal labels reduce translation from “what I need” to “where the company put it.” | A task hub needs governance as tasks change; internal owners lose a top-level silo.                                                             | Direct routes avoid deep, multi-screen discovery.                               | Plain task labels and predictable landmarks are easier to scan, announce, and navigate by keyboard.         |
| **Required — keep 3–5 persistent mobile task destinations.**                                                                   | UXF §§2.1, 2.2, 8.1                                                                        | Familiar, labeled navigation lowers cognitive and learning burden when it exposes the user goals people return to most.                         | The task slots need research and may change; secondary routes move to clearly labeled global/contextual access instead of permanent navigation. | Bottom-reachable task destinations support one-handed use.                      | Text labels prevent icon-only ambiguity; native links/buttons retain predictable focus order.               |
| **Validate — expose a complete Tasks directory plus direct shortcuts where the service has more goals than persistent slots.** | UXF §§2.1, 3.1; directory pattern is an IA inference                                       | A frequent task can start immediately, while a directory can be a stable “find my goal” route.                                                  | It creates two entry points to the same task; both must resolve to one canonical landing page.                                                  | Users can start without browsing a long menu.                                   | One canonical page avoids duplicate, inconsistent headings and instructions.                                |
| **Required — task-local back, cancel, confirmation, and recovery.**                                                            | UXF §2.3; UXF §1.2                                                                         | A user must be able to leave, correct, or understand an irreversible step without a dead end.                                                   | Confirmations add a step; reserve them for genuinely irreversible or high-consequence actions.                                                  | Keep these routes within the active flow, not in an unreachable global menu.    | Use explicit text/action names and programmatic status updates; never signal success/error by colour alone. |
| **Validate — use an overflow/More destination only for genuinely low-frequency secondary routes.**                             | UXF §§2.1–2.2 support shallow/familiar navigation; no source specifies overflow behaviour. | It preserves the five-route mobile ceiling without hiding core work.                                                                            | A “More” layer can conceal content; analytics and task research must prove its contents are secondary.                                          | Never put Help, language, account recovery, or a primary task only in overflow. | The overflow must be a labeled, keyboard-operable navigation control with an announced expanded state.      |

## 2. Account architecture

### Account hierarchy

```mermaid
flowchart TB
    T[Task] --> D{Does this step need configured access or identity?}
    D -- No --> C[Continue task]
    D -- Yes --> W[Explain purpose and data needed]
    W --> AM[Configured access and recovery methods]
    AM -. Validate: resume safe task state .-> R[Return to task]
    R --> C

    AU[Authenticated account, if offered] --> OV[Activity, records and receipts where applicable]
    AU --> SEC[Security where applicable]
    AU --> DAT[Privacy and data controls]
    AU --> PREF[Preferences]
    PREF --> LANG[Language]
    PREF --> NOTIF[Notification preferences if sent]
    PREF --> ACC[Accessibility preferences if supported]
    AU --> CASES[Support cases where applicable]
```

### Account decision register

| Decision                                                                                                                                  | Research source                                                                                         | UX reasoning                                                                                                                                             | Tradeoff                                                                                                           | Mobile impact                                                                  | Accessibility impact                                                                                                            |
| ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| **Validate — expose public task/help/language information and gate access only when the product truly needs it.**                         | UXF §§2.1, 5.1; DCF §2.2 is strongest for trust stages in finance; access-gate model is an IA inference | Asking for access before its purpose is clear can add friction and weaken trust. Gate only the step that needs identity, history, or a protected action. | A just-in-time gate can interrupt a journey; preserve the task state and explain the requirement before it occurs. | Avoids front-loading forms on a small screen.                                  | Public information, recovery, and help remain reachable if access fails.                                                        |
| **Required — collect only essential fields, progressively.**                                                                              | UXF §§3.2, 5.1–5.3                                                                                      | Short, staged inputs reduce cognitive load and error risk; advanced options appear only when needed.                                                     | More screens require clear progress and return paths.                                                              | Small, one-purpose steps support one-handed use and low-end devices.           | Labeled fields, input examples, inline validation, and error summaries make each step understandable with assistive technology. |
| **Validate — return users to the interrupted task after configured access or recovery.**                                                  | UXF §§1.2, 2.3, 3.2; state restoration is an IA inference                                               | Losing context creates a dead end and makes an account requirement feel arbitrary.                                                                       | Securely preserving state needs engineering and privacy review.                                                    | Prevents repeated form entry over slow or unstable connections.                | Preserve a programmatic step title and progress state so screen-reader users regain orientation.                                |
| **Validate — organize any authenticated area by user goal: privacy/data, preferences, security, activity, and support where applicable.** | UXF §§1.3, 3.1, 8.3, 9.1–9.3; grouping is an IA inference                                               | These have different intents: controlling data, setting preferences, securing access, checking history, and resolving a problem.                         | More destinations require clear account overview and plain labels.                                                 | A shallow account overview reduces long settings pages.                        | Semantic grouping and headings support navigation by section; do not bury data deletion in legal text.                          |
| **Required — where the service collects data that users can control, provide a visible privacy and data-control destination.**            | UXF §1.3                                                                                                | Users need to see, understand, and control data use beyond a one-time consent screen.                                                                    | Granular controls increase policy and engineering complexity.                                                      | Keep controls lightweight and usable without a desktop fallback.               | Describe purpose and consequences in direct language; every control needs a label, state, and keyboard operation.               |
| **Required — when the service sends notifications, provide notification preferences.**                                                    | UXF §8.3                                                                                                | Important notices need a durable settings home; notification overload must be controllable.                                                              | More settings can create complexity; group by purpose and disclose advanced choices progressively.                 | Users can manage alerts from the same device where they receive them.          | Use text labels for each notification type and do not rely on a colour/state cue alone.                                         |
| **Conditional — offer voice, camera, document capture, or selection as alternate input methods where the task supports them.**            | UXF §5.3 (Strong); UXF §4.2 voice search is Moderate                                                    | Alternate input can reduce typing burden, but only where it is accurate, secure, and useful for the particular field.                                    | It adds permission, privacy, error-handling, and quality requirements.                                             | Alternatives can reduce keyboard effort; none may be the sole completion path. | Keep typed/manual entry available; provide editable transcripts and non-visual alternatives to camera-only capture.             |

## 3. Homepage architecture

The homepage is a **task-routing and orientation layer**, not an organisational index or a promotional feed.

```mermaid
flowchart TB
    H[Home] --> I[What this service enables: plain-language orientation]
    H --> P[Primary validated task]
    H --> G[Prioritized validated goal shortcuts]
    H --> R[Resume, track or manage an existing task when relevant]
    H --> T[Task-relevant, verifiable trust information where applicable]
    T --> TV[Trust & verification route where applicable]
    H --> W[Requirements / how it works on demand]
    H --> S[Get help]
    H --> SP[Verified social proof or sharing only where product-relevant]
    H --> F[Footer]
```

### Homepage decision register

| Decision                                                                                                                                     | Research source                                             | UX reasoning                                                                                                                  | Tradeoff                                                                                                      | Mobile impact                                                                           | Accessibility impact                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| **Required — lead with a plain-language service purpose and validated high-frequency task.**                                                 | UXF §§2.1, 3.1, 7.2; DCF §5.2                               | A first visit should answer “what can I do here?” and offer the likely next action without departmental discovery.            | The product must maintain an evidence-backed task priority rather than let campaigns determine the structure. | Faster route to action; avoid heavy content before core links.                          | A clear H1 and task links make the page comprehensible without visual scanning.                                     |
| **Validate — expose a short prioritized set of goal shortcuts, not an exhaustive feature list.**                                             | UXF §§2.1, 3.2; shortcut count/placement is an IA inference | Progressive disclosure keeps the entry point understandable while a task directory or search holds the full set.              | Less content is immediately visible; alternative discovery routes must be strong.                             | Limits scrolling and data use on entry.                                                 | Fewer, clearly named targets lower cognitive load and keyboard stops.                                               |
| **Required — put real, task-relevant trust/accountability information early where it affects a decision.**                                   | UXF §§1.1–1.2; DCF §§2.1–2.3                                | Trust must be verifiable at choice, not inferred from interface quality or buried in About.                                   | Repeating every detail impedes task completion; use concise factual summaries with detail where appropriate.  | Trust information must load with the task path, not only after a heavy homepage module. | The claim and any verification detail need readable text; logos or badges cannot be the sole evidence.              |
| **Validate — make Help discoverable from the homepage as well as inside a task, when first-use/task risk warrants it.**                      | UXF §§3.3, 9.1–9.2; homepage placement is an IA inference   | Users may need a dependable recovery route before and during action.                                                          | Prominence competes with task shortcuts; contextual Help remains the direct requirement.                      | Use a familiar, labeled route rather than requiring long scrolling.                     | Use a labeled Help route, not an unlabelled icon or visual-only assistant.                                          |
| **Conditional — show social proof, sharing, referrals, or community only when the product has an appropriate decision or referral context.** | UXF §§10.1–10.3; DCF §2.4 is Moderate                       | Peer validation can matter, but it is not evidence for a mandatory community destination or for exposing private social data. | Adds moderation, consent, authenticity, and privacy obligations.                                              | Sharing should not block task completion or require a large content load.               | Text equivalents and clearly labelled sharing controls are required; do not make social proof the only trust route. |

## 4. Search architecture

### Search model

```mermaid
flowchart TB
    Q[Search query] --> TI[Typed input: supported scripts, Romanized text, code-mixed text]
    Q --> VI[Optional voice input: transcript visible and editable]
    TI --> N[Language-aware normalization and spelling tolerance]
    VI --> N
    N --> RS[Results in selected display language]
    RS --> DA[Direct task or action]
    RS --> HA[Help answer]
    RS --> TA[Trust, policy or safety answer]
    RS --> PC[Other public content]
    RS --> FL[Minimal filters, progressively disclosed]
    FL --> FT[Content type]
    FL --> FLA[Language]
    RS --> Z[No result or failure]
    Z --> ALT[Alternative spelling / query suggestion]
    Z --> BT[Browse Tasks]
    Z --> GH[Get Help]

    MA[My activity search] -. authenticated and separate scope .-> MR[Personal records only]
```

### Search decision register

| Decision                                                                                                                       | Research source                                     | UX reasoning                                                                                                                                                                                                             | Tradeoff                                                                                                                       | Mobile impact                                                                                      | Accessibility impact                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Required — accept multiple scripts, Romanized Hindi, Hinglish/code-mixed input, spelling variation, and fuzzy matching.**    | UXF §4.1; UXF §7.3; DCF §§3.2, 7.1–7.2              | Search must accept how people express the goal rather than force English or exact spelling.                                                                                                                              | Retrieval, transliteration, and quality evaluation become more complex; test actual language coverage and relevance.           | Reduces difficult keyboard switching and repeated typing.                                          | The text field needs a clear label and must not require a microphone or a particular keyboard.                |
| **Required — keep suggestions and results in the user's selected display language, with an easy result-page language switch.** | UXF §§4.1, 4.3, 7.1–7.2; DCF §5.1                   | Comprehension and perceived reliability depend on language access; a search result should not silently shift users into English. A query in another or mixed language does not silently override the display preference. | Content localization and indexing need parity governance; disclose unavailable translations rather than silently falling back. | Preserve query and result state when changing language.                                            | Set correct language metadata on result content; announce result count and language changes.                  |
| **Validate — offer voice as an alternative search input with editable transcription.**                                         | UXF §4.2 (Moderate)                                 | Voice can reduce typing burden for complex queries, but adoption and language recognition vary by audience and task.                                                                                                     | Speech quality, permissions, privacy, and failure recovery require investment.                                                 | Keep it reachable but never the only route; show listening, transcription, edit, and retry states. | Typed input remains equivalent; transcript and errors must be readable and announced.                         |
| **Validate — rank direct task/action results ahead of passive public content when the query indicates a goal.**                | UXF §§2.1, 3.1; ranking is an IA inference          | The structure should move a user toward task completion rather than force browsing.                                                                                                                                      | Ranking can hide informational results if poorly tuned; make type and language filters available progressively.                | Fewer taps from query to task.                                                                     | Result type must be stated in text, not indicated only by an icon or placement.                               |
| **Validate — separate public search from authenticated personal-record search when both scopes exist.**                        | UXF §§1.3, 3.1; privacy boundary is an IA inference | Public tasks/help/trust information and private account history have different permissions and expectations.                                                                                                             | Two scopes require clear labeling and can create extra navigation.                                                             | Prevents an accidental, slow, all-purpose search surface.                                          | Scope labels must be explicit; private results require secure, accessible sign-in and no unexpected exposure. |
| **Required — provide a zero-result recovery model.**                                                                           | UXF §§1.2, 2.3, 3.3                                 | A failed query should offer alternatives, tasks, and Help rather than an empty dead end.                                                                                                                                 | Suggestions must avoid falsely implying a match.                                                                               | Offers a lightweight fallback when connectivity or spelling is a problem.                          | Announce “no results” in text and retain an obvious next action.                                              |

## 5. Support architecture

### Support hierarchy and escalation model

```mermaid
flowchart TB
    E[Question, confusion or error] --> IH[Inline task help: definition, example, explanation]
    IH --> SS[Self-service answer / relevant Help article]
    SS --> C{Resolved?}
    C -- Yes --> RT[Return to task or safe exit]
    C -- No --> CH[Choose a genuinely available channel]
    CH --> BOT[Automated/common-answer support]
    CH --> CHAT[Chat]
    CH --> PH[Phone]
    CH --> EM[Email]
    BOT --> HS[Human escalation when needed]
    CHAT --> HS
    PH --> HS
    EM --> HS
    HS --> CS[Support case: reference, status, history and next step]
    CS --> RT
```

### Support decision register

| Decision                                                                                          | Research source                                                   | UX reasoning                                                                                                | Tradeoff                                                                            | Mobile impact                                                                   | Accessibility impact                                                                                            |
| ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| **Required — layer support: inline help → self-service → assisted channels → case tracking.**     | UXF §§3.3, 9.1–9.3; IDC “Customer Support Expectations”           | Users should resolve simple confusion in place yet retain a clear escalation route when self-service fails. | Multiple layers need accurate routing and maintained content.                       | Contextual Help limits app switching and repeated navigation.                   | Help cannot be chatbot-only, phone-only, or visual-only; every layer needs a text/keyboard-operable equivalent. |
| **Required — offer self-service, chat, phone, and email as user-choice channels.**                | UXF §9.1                                                          | The framework explicitly requires multiple channels rather than forcing one support mode.                   | Only list channels genuinely staffed and operational; coordinating them adds cost.  | Present an understandable, low-data option and do not require an app download.  | Provide alternatives to voice/phone and transcripts or text routes where needed.                                |
| **Required — pass consented task context and avoid asking users to repeat themselves.**           | UXF §9.3; IDC “Customer Support Expectations”                     | Context continuity reduces effort and helps preserve trust after a problem.                                 | Requires consent boundaries, secure data handling, and integration across channels. | A prefilled case reduces typing on small screens.                               | Let users review/edit the information shared; screen readers must announce what is included.                    |
| **Validate — return users to the task or a safe recovery state after support.**                   | UXF §§1.2, 2.3, 9.2; return/state preservation is an IA inference | Support is part of the journey, not a terminal destination.                                                 | Deep links and state preservation take engineering effort.                          | Prevents repeating steps after network or support interruptions.                | Restore focus and context to the affected step; expose outcome and next steps in text.                          |
| **Required — use AI/automation for common answers and routing, with available human escalation.** | UXF §9.3 (Strong)                                                 | Automation can save time but must not create an inescapable loop or make unsupported claims.                | Requires quality controls, escalation policies, and content governance.             | A lightweight text-first route is safer on slow devices than a heavy assistant. | AI output must be accessible, reviewable, and never the sole way to obtain human help.                          |

## 6. Trust architecture

Trust is a cross-journey information layer—not a badge, an About page, or a one-time onboarding statement. For consequential or ongoing service journeys, use the choice → use → post-use structure below; validate the exact trust pattern outside financial or other high-consequence contexts because DCF's strongest direct evidence is digital lending.

```mermaid
flowchart LR
    C[Choice / first visit] --> U[Use / task in progress]
    U --> P[Post-use / repeat use]

    C --> C1[Verify genuine operator, affiliation or regulator where real]
    C --> C2[Understand applicable data practice, terms and limitations]
    C --> C3[Find verification or support where appropriate]

    U --> U1[Just-in-time data/permission explanation]
    U --> U2[Progress, validation, confirmation and cancel routes]
    U --> U3[Clear failure explanation and recovery]

    P --> P1[Outcome, record or receipt where applicable]
    P --> P2[Privacy/data controls]
    P --> P3[Support, complaint or recourse path where applicable]
```

### Trust decision register

| Decision                                                                                                                                                                                               | Research source                                                                                    | UX reasoning                                                                                                                      | Tradeoff                                                                                                                                                    | Mobile impact                                                                        | Accessibility impact                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| **Required — where real and applicable, expose verifiable institutional/regulatory affiliation; otherwise expose accountable operator identity, applicable legal information, contact, and recourse.** | UXF §1.1; DCF §2.1 (urban data-security evidence) and §2.3 (lending-specific indistinguishability) | Interface polish alone is a weak legitimacy signal; verifiable accountability is more meaningful.                                 | Verification links and factual explanations take space; never substitute generic, unverifiable security badges or imply an affiliation that does not exist. | Keep the relevant factual route near the task, not only in a footer or desktop page. | Name affiliations/accountability in text and give accessible links to verification; logos alone are insufficient. |
| **Required — explain data use and permissions at the relevant moment.**                                                                                                                                | UXF §1.3                                                                                           | Users need to understand what is being requested and why before commitment.                                                       | Detailed disclosures can burden a task; use short plain-language summaries with full details on demand.                                                     | Just-in-time explanations avoid long, front-loaded pages and wasted data.            | Use explicit headings and labeled controls; no pre-ticked consent or colour-only risk status.                     |
| **Conditional — put applicable fees, eligibility, terms, and limitations at the relevant decision moment.**                                                                                            | UXF §1.2; IDC “Trust drivers”; category-specific placement is an IA inference                      | Users need to understand decision-relevant conditions before commitment.                                                          | Detailed disclosures can burden a task; use short plain-language summaries with full details on demand.                                                     | Just-in-time explanations avoid long, front-loaded pages and wasted data.            | Use explicit headings and plain text rather than colour-only risk status.                                         |
| **Required — show progress, immediate outcome, and error recovery throughout consequential journeys; offer a record/receipt when the action produces one.**                                            | UXF §§1.2, 2.3; DCF §2.2 is lending-specific                                                       | Trust is reinforced or depleted across the journey, especially at failure and completion.                                         | Records/receipts/history may not apply to every site; use only where an action creates a record.                                                            | Clear lightweight status reduces uncertainty on slow connections.                    | Programmatically announce loading, success, errors, and reference information; do not rely on animations alone.   |
| **Required — provide a plain-language privacy explanation and, where the service collects controllable user data, a durable account control destination.**                                             | UXF §1.3                                                                                           | Policy text alone does not provide control. Public explanation supports informed choice; account controls support ongoing choice. | Requires synchronization between policy, consent, and controls.                                                                                             | Controls must be usable on the primary device.                                       | Direct language, keyboard-operable controls, and clear outcome feedback are mandatory.                            |
| **Conditional — place verified social proof near a relevant decision.**                                                                                                                                | UXF §10.1; DCF §2.4 is Moderate                                                                    | Social validation can supplement, not replace, formal verification.                                                               | Needs authenticity, moderation, consent, and privacy safeguards.                                                                                            | Avoid heavy embeds that delay the task route.                                        | Provide text equivalents; rating colour, avatars, or imagery cannot be the only evidence.                         |

## 7. Language architecture

### Language model

```mermaid
flowchart TB
    L0[Language context] --> L1[Set before sign-in]
    L0 --> L2[Switch from every page]
    L0 --> L3[Persist in account preferences when available]
    L0 --> L4[Preserve current route and safe task state on switch]

    L0 --> N[Navigation, task labels, errors and help]
    L0 --> S[Search input, suggestions and results]
    L0 --> T[Trust, policy and data explanations]
    L0 --> A[Account access, recovery and settings]

    IN[Input policy] --> I1[Accept supported scripts]
    IN --> I2[Accept Romanized and code-mixed input]
    OUT[Output policy] --> O1[Professional localized content]
    OUT --> O2[Simple, direct language]
    OUT --> O3[Hinglish interface copy only after audience validation]
```

### Language decision register

| Decision                                                                                                       | Research source                                                                                       | UX reasoning                                                                                                           | Tradeoff                                                                                              | Mobile impact                                                           | Accessibility impact                                                                                      |
| -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| **Required — make language a global, persistent preference available before and after sign-in.**               | UXF §7.1; UXF §4.3; DCF §§3.2, 7.1                                                                    | Language affects comprehension, trust, navigation, search, support, and recovery; it cannot be a footer-only fallback. | Localized content parity is costly; partial coverage must be disclosed rather than hidden.            | Avoids a long path through settings just to understand a task.          | Mark page and component language correctly so assistive technology uses suitable pronunciation.           |
| **Validate — preserve route/query/task state when switching language where it is safe.**                       | UXF §7.1; UXF §§1.2, 2.3; state preservation is an IA inference                                       | A switch should not discard progress or force the user to rediscover a page.                                           | Some user-entered data may need confirmation before localization; define safe state rules.            | Avoids re-entry on small screens and unstable networks.                 | Announce the language change and retain logical focus/context.                                            |
| **Required — use simple, direct language in navigation, task instructions, validation, privacy, and support.** | UXF §7.2                                                                                              | Clear wording lowers comprehension burden without presuming a user's capability.                                       | Legal and technical material needs careful plain-language translation and links to full detail.       | Short text reduces scanning and payload.                                | Direct labels work better with screen readers and cognitive accessibility needs.                          |
| **Required — accept code-mixed input in Search and relevant text inputs.**                                     | UXF §§4.1, 7.3                                                                                        | Input acceptance lets people express a goal naturally without mandating a single script/register.                      | Language processing and quality assurance are complex.                                                | Reduces keyboard/script switching friction.                             | Keep standard text entry available and do not infer language solely from an assistive technology setting. |
| **Validate — use Hinglish in outbound interface copy only for a tested audience/context.**                     | UXF §7.3 is Moderate; DCF §7.2 calls it a context-dependent register                                  | Code-mixed display language is not a universal substitute for professional localization.                               | Additional content variants can fragment governance and create ambiguity in high-stakes instructions. | Keep the selected formal display language coherent across a flow.       | Ensure each variant has correct language metadata and clear plain-language semantics.                     |
| **Validate — choose the language catalogue and default from product audience research.**                       | UXF §7.1 mandates multiple Indian languages but names no set; DCF warns dated figures are directional | The supplied research supports multilingual architecture, not a universal coverage order.                              | More languages increase localization/support/search costs.                                            | Prioritize complete core-task coverage over a large, partial catalogue. | Test translations with users who use assistive technology and each supported script.                      |

## 8. Footer architecture

The footer is a durable **secondary** information layer. UXF directly supports factual, verifiable trust information there. Other footer groups below are **Validate** patterns that can give cross-site information a dependable fallback; none may be the only route to language, Help, privacy controls, accessibility, or task-relevant verification.

```mermaid
flowchart TB
    F[Footer] --> V[Trust & verification where applicable]
    V --> V1[Real operator / affiliation information]
    V --> V2[Applicable policies, fees and terms]
    F -. Validate .-> D[Privacy and data links]
    D --> D1[Privacy explanation]
    D --> D2[Data controls / account route where relevant]
    F -. Validate .-> H[Help / contact fallback]
    H --> H1[Help Centre]
    H --> H2[Available contact channels]
    H --> H3[Status / complaint route where applicable]
    F -. Validate .-> A[Accessibility link]
    A --> A1[Accessibility statement / feedback where supported]
    F -. Validate .-> L[Language fallback]
    L --> L1[Optional duplicate language switch]
    F -. Conditional .-> O[About / operational information]
```

### Footer decision register

| Decision                                                                                            | Research source                                           | UX reasoning                                                                                                                 | Tradeoff                                                                    | Mobile impact                                                                                           | Accessibility impact                                                                                     |
| --------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| **Required — where real and applicable, include a visible, verifiable trust/accountability layer.** | UXF §1.1 explicitly includes footer placement             | A dependable secondary route lets users verify a service and find factual accountability information.                        | Footer density can grow; group by user purpose, not legal-owner department. | Do not force a mobile user to scroll to the end before learning essential trust facts.                  | Use text link labels and semantic sections/headings; logos alone cannot carry a trust claim.             |
| **Validate — include privacy/data, Help/contact, and accessibility links as a footer fallback.**    | UXF §§1.3, 6.1, 9.1; footer placement is an IA inference  | These can be cross-site needs with a reliable global location, while primary/contextual routes remain elsewhere.             | More links can make the footer long; use concise, purpose-based groups.     | Use expandable groups only if all essential links remain reachable and no primary task depends on them. | Groups must be keyboard-operable and announce expanded/collapsed state; maintain sensible heading order. |
| **Validate — duplicate the language switch in the footer, but never make it footer-only.**          | UXF §7.1; footer duplication is an IA inference           | The footer can be a useful fallback, whereas a global route makes switching easy at any point.                               | Duplication needs one shared preference/state model.                        | A global route avoids long scrolling; footer remains a recovery option.                                 | Use the selected language in the control's accessible name and state.                                    |
| **Conditional — include fees, status, complaint, and operational links only when they exist.**      | UXF §1.1; UXF §1.2; DCF trust evidence is context-bounded | A clear home for real recourse/support information reinforces transparency without falsely implying a regulated transaction. | Category-specific content must not turn into irrelevant legal clutter.      | Link from the task moment as well as the footer when it affects a decision.                             | Plain labels and text status keep information available without visual interpretation.                   |

## User flows

### A. Goal completion

```mermaid
flowchart LR
    A[Home, Search or shared link] --> B[Task landing]
    B --> C[Plain-language requirements and relevant trust facts]
    C --> D[Start or resume]
    D --> E[Progressive steps with contextual Help]
    E --> F[Review and confirm consequential action]
    F --> G[Outcome]
    G --> H[Record / receipt / next step]
    E --> X[Cancel, back or recovery]
    F --> X
    X --> I[Safe exit or support]
```

### B. Configured access gate and recovery (if offered)

```mermaid
flowchart LR
    A[Start task] --> B{Access/identity required now?}
    B -- No --> C[Continue]
    B -- Yes --> D[Explain purpose and data needed]
    D --> E[Configured access / create / recover]
    E --> F[Preserved task state]
    F --> C
    E --> G[Help or safe exit]
```

### C. Support recovery

```mermaid
flowchart LR
    A[Confusion, error or concern] --> B[Inline explanation]
    B --> C[Relevant self-service answer]
    C --> D{Resolved?}
    D -- Yes --> E[Resume / safe exit]
    D -- No --> F[Preferred supported channel]
    F --> G[Consented context transfer]
    G --> H[Case reference and status]
    H --> E
```

### D. Multilingual search

```mermaid
flowchart LR
    A[Confirm / change display language] --> B[Type or optionally speak query]
    B --> C[Edit transcription if voice was used]
    C --> D[Results in selected display language]
    D --> E[Direct task / Help / trust answer]
    E --> F[Complete task or get support]
    D --> G[No-result recovery]
    G --> H[Alternative query / Tasks / Help]
```

## Cross-cutting mobile and accessibility requirements

| Requirement                                                                                                             | Research source                                                       | UX reasoning                                                                                                            | Tradeoff                                                                     | Mobile impact                                                                         | Accessibility impact                                                                                        |
| ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| **Required — every core route is complete on mobile, without desktop fallback.**                                        | UXF §§8.1–8.2; DCF §6.1; IDC “Key Findings”                           | Mobile is the principal, often exclusive access route; a desktop-only recovery/verification process breaks the journey. | Requires prioritising small-screen states early in product development.      | Bottom-reachable actions, short steps, and mobile-complete help/trust/account routes. | Mobile screen-reader and switch/keyboard users receive the same complete route.                             |
| **Required — plan low-bandwidth, low-end-device, retry, and offline-continuation states for core work.**                | UXF §8.2; IDC “Access and infrastructure”                             | A slow or failed state must explain what happened and allow safe recovery rather than lose work.                        | Caching, retry, conflict, and privacy rules add technical complexity.        | Avoid heavy entry content; preserve safely saved progress when connectivity changes.  | Loading/retry/error state must be textually announced and actionable, not animation-only.                   |
| **Required — use semantic landmarks, heading hierarchy, labelled controls, keyboard operation, and text alternatives.** | UXF §6.1; IDC “Accessibility Findings”                                | Critical information architecture only works if people can find and operate it with assistive technology.               | Requires content and engineering discipline across every route.              | Supports users who navigate with alternative mobile input methods.                    | Direct requirement: semantic headings, labels, alt text, keyboard navigation, and accessible relationships. |
| **Required — ensure readable text and sufficient contrast for all structural information.**                             | UXF §6.2; WCAG thresholds cited in the framework                      | Navigation labels, search results, status, help, and trust information must remain readable across conditions.          | This constrains design-system choices without determining the visual design. | Supports use in bright light and on constrained displays.                             | Maintain at least 4.5:1 contrast for normal text and 3:1 for large text.                                    |
| **Required — make state/error/success understandable without colour alone.**                                            | UXF §6.3                                                              | Trust, task completion, and recovery depend on unambiguous feedback.                                                    | Each status needs words/icons/structure as well as any visual treatment.     | Clear textual status is robust in bright light and constrained devices.               | Meets non-colour-only information requirement and improves screen-reader announcements.                     |
| **Validate — keep language, Help, recovery, and applicable verification accessible before sign-in.**                    | UXF §§1.1–1.3, 7.1, 9.1; pre-sign-in access is a structural inference | A user needs to understand the service and seek help even if access fails.                                              | More public content must be maintained across languages.                     | Avoids locking support behind an account on a user’s only device.                     | Makes recovery paths available to users who cannot complete an inaccessible sign-in state.                  |

## Validation agenda and anti-assumption guardrails

Before converting this blueprint into a product sitemap, validate:

1. **Actual top tasks and their labels.** The frameworks require task-first navigation but do not supply the product’s task taxonomy.
2. **Supported language catalogue, default, and localization quality.** The direction toward multilingual use is strong; the exact coverage order is not supplied.
3. **Voice-search adoption and recognition quality.** UXF marks it Moderate.
4. **Use of Hinglish as outbound interface copy.** Support code-mixed input, but validate display-language appropriateness by task and audience.
5. **Trust-signal weighting.** Show only real affiliations/terms/data controls; test the relative value of institutional verification, transparency, and social proof for the product category.
6. **Account gate and identity requirements.** Do not transfer fintech KYC/receipt/recourse patterns to a non-transactional product without a real requirement.
7. **Support-channel availability and continuity.** Do not advertise chat, phone, email, AI, status, or complaint routes unless they are genuinely operable.
8. **Optional social, referral, sharing, and community modules.** These are conditional on the product’s decision context, consent model, and moderation capacity; community is Moderate in UXF.
9. **Accessibility in critical real-world journeys.** Test with disabled users across signup, task completion, search, recovery, and support—not only against compliance checklists.

Do not infer a capability, preference, language, navigation habit, or price sensitivity from region, rural/urban status, gender, age, income, or nationality. DCF specifically directs segmentation toward digital maturity, product category, journey stage, access conditions, and language context instead of a single “Indian user” persona.
