# Indian Digital Context: Behavioural Foundations for Design

## Executive Summary

- India’s digital adoption is broad but uneven: internet connections grew from about 251 million in 2014 to nearly 955 million by 2024, with about 95% of villages having 3G/4G coverage, yet rural penetration and digital literacy lag urban levels.[^1][^2][^3][^4]
- Behaviour online is strongly shaped by collectivist culture, family and community influence, multilingual realities (Hindi, English, Hinglish, and regional languages), price consciousness, and trust heuristics that combine institutional trust (especially in government and large platforms) with strong peer and social proof effects.[^5][^6][^7][^8][^9]
- Mobile-first usage dominates: over three quarters of Indian internet users primarily access the internet via smartphones, with social media, messaging, UPI payments, and entertainment forming core use cases, including in rural areas.[^10][^11][^12][^5]
- Digital literacy and accessibility remain structural constraints: only about 38% of households are digitally literate (61% urban, 25% rural), and most government sites fail accessibility checks despite strong legal requirements under the Rights of Persons with Disabilities Act and GIGW/WCAG standards.[^13][^3][^14]
- Evidence indicates clear regional, socio-economic, and gender divides in connectivity, literacy, language use, and trust; design systems must therefore treat “India” as a set of overlapping segments rather than a single persona.[^15][^16][^4][^5]

## Key Findings

- Internet connectivity has expanded rapidly but with persistent rural–urban and gender gaps: internet subscribers rose to ~954 million by March 2024, yet rural subscription density and female usage remain substantially lower than urban and male usage.[^2][^12][^4][^1]
- Mobile-first behaviour is dominant: upwards of 78% of users access the internet primarily via mobile, and about 99% of Indian-language users access via mobile; smartphone users spend ~3 hours per day online, with social and messaging apps taking ~50% of time.[^10][^5]
- Digital literacy is limited and uneven: only 4.4% of rural and 23.4% of urban households own a computer; household digital literacy stands at 38% (urban 61%, rural 25%), implying significant support and onboarding needs.[^3]
- Multilingual usage is the norm: Indian-language users already outnumber English users online in India and are projected to dominate new growth; Hindi, Marathi, Bengali, Tamil, Telugu, and other regional languages drive content consumption, while Hinglish acts as a bridging register especially among urban and semi-urban youth.[^17][^7][^18][^5]
- Family and community shape decisions: empirical work on family communication patterns shows children’s influence on purchases varies with parental communication styles, while broader consumer research highlights ongoing family influence even in nuclear households.[^19][^20]
- Trust formation increasingly includes digital rails: UPI adoption studies and socio-economic impact reports show strong perceived convenience and security, with education and frequency of use positively associated with trust in UPI.[^6][^21]
- Accessibility and inclusion are legally mandated but poorly implemented: RPwD Act and GIGW require WCAG 2.1 AA compliance, but empirical reviews suggest most government sites are not fully accessible, creating friction for people with disabilities.[^14][^13]
- Customer support expectations are high: surveys show nearly all Indian consumers link customer service quality to purchase decisions, expect omnichannel support and self-service options, and are willing to switch brands after even a single bad experience.[^22]

## Evidence Strength Matrix

| Theme                                                 | Evidence strength                   | Representative sources     | Notes                                                                                                                                        |
| ----------------------------------------------------- | ----------------------------------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Rural–urban digital divide                            | Strong                              | [^1][^2][^15][^12][^3][^4] | Multiple official/government and academic datasets converge on significant disparities in access and literacy.                               |
| Mobile-first behaviour                                | Strong                              | [^10][^5][^11][^23][^12]   | IAMAI/Kantar and MMA/Kantar smartphone studies plus operator data consistently show mobile as primary access channel.                        |
| Multilingual and vernacular dominance                 | Strong                              | [^5][^7][^17][^18][^24]    | Google–KPMG, linguistic analyses, and social media studies show Indian languages and Hinglish dominate growth and engagement.                |
| Collectivism, family/community influence              | Strong                              | [^9][^19][^20]             | Cross-cultural psychology and marketing research consistently position India as collectivist with strong family influence on decisions.      |
| Digital literacy constraints                          | Strong                              | [^3][^25]                  | NSS-based household study and school-level digital literacy research indicate limited and uneven digital skills.                             |
| Price sensitivity and comparison behaviour            | Moderate                            | [^26][^27]                 | Category-specific and city-level studies show moderate-to-high price sensitivity; evidence is strong locally but heterogeneous nationally.   |
| Trust in government vs private platforms              | Moderate                            | [^8][^6][^21]              | Survey data show government relatively more trusted with data; UPI/DFS reports show trust in regulated payments rails.                       |
| Transparency expectations                             | Moderate                            | [^28][^29]                 | Policy analyses highlight normative emphasis on transparency; empirical user-side expectations need more targeted UX research.               |
| Hinglish and code-mixing online                       | Strong                              | [^17][^18]                 | Linguistic and econometric studies with large corpora show widespread Hinglish usage and engagement benefit.                                 |
| Accessibility and disability inclusion                | Strong (legal), Moderate (practice) | [^14][^30][^13]            | Laws and guidelines clearly mandate accessibility; empirical reviews show widespread non-compliance but data are mostly descriptive.         |
| Customer support expectations                         | Strong                              | [^22]                      | Large-scale CX survey reports very high expectations and willingness to pay/switch based on service quality.                                 |
| Digital onboarding patterns (fintech)                 | Moderate                            | [^31][^32][^6][^21]        | Industry UX analyses and payment reports give robust structural patterns, but user micro-behaviours need more lab/field validation.          |
| Authority and expertise perception online             | Hypothesis                          | [^9][^18][^33]             | Cross-cultural work implies respect for expertise and hierarchy; specific digital contexts in India need dedicated studies.                  |
| Regional cultural differences (north/south/east/west) | Moderate                            | [^15][^16][^5][^7]         | Digital divide and language studies show systematic regional differences; broader cultural generalizations risk stereotype if not localized. |
| Price sensitivity stereotypes (“India is cheap”)      | Stereotype                          | [^27][^26]                 | Global consumer research cautions against assuming uniformly high price sensitivity; context and category matter.                            |

## Regional Variations

- **Rural vs urban:** Rural India shows lower internet penetration, mobile penetration (~58.8% vs ~125.3% in urban), device ownership, and household digital literacy (25% vs 61%), with greater dependence on low-cost smartphones and data.[^12][^4][^3]
- **North/east/central vs south/west:** Studies of state-wise digital divide suggest southern states (for example, Kerala) exhibit higher traditional and digital literacy and smaller divides, while some eastern and central states show more severe gaps.[^16][^15]
- **Language clusters:** Hindi belt users increasingly consume content in Hindi and Hinglish; southern states show strong Tamil/Telugu/Kannada/Malayalam usage online, while Marathi and Bengali dominate in parts of the west and east.[^7][^17][^5]
- **Socio-economic variation:** UPI adoption and digital payments show higher uptake among younger, educated, and urban users, but incentive schemes have expanded use among lower-income and rural merchants and consumers.[^21][^6]
- **Gender:** Inequality reports document a gendered digital divide, with a ~40 percentage point gap between men and women in internet usage, implying distinct barriers and safety concerns for women.[^4]

## Behavioral Framework (People & Context)

### Core behavioural dimensions

- Access and infrastructure.
  - Determined by location (urban/rural), state-level investments, household income, and gender.[^15][^12][^4]
  - Constrains what “digital journeys” are even feasible (e.g., video-heavy onboarding vs lightweight flows).
- Cultural orientation and social structures.
  - Collectivist norms and interdependent self-construals lead to strong roles for family, elders, and peer groups in decisions; conflict avoidance and indirect communication are more common than in individualistic cultures.[^20][^9][^19]
- Language repertoire and code-switching.
  - Users move fluidly between local language, Hindi, English, and Hinglish depending on context, audience, and perceived formality; Roman-script Hindi is widely used online.[^18][^17][^5][^7]
- Economic constraints and value perception.
  - Moderate-to-high price sensitivity in many segments, especially lower- and middle-income groups in tier-II cities; users engage in online price comparison and seek visible value (discounts, cashbacks, transparent fees).[^26][^6]
- Literacy and cognitive load.
  - Limited digital literacy and device familiarity mean that complex workflows, hidden steps, and jargon-intensive communication increase drop-off and error rates.[^25][^3]
- Trust and risk management.
  - Trust is shaped by institutional backing (government, regulated banks), peer recommendations, usage experience, and visible protections; fear of fraud and misinformation remains high.[^33][^8][^6][^21]

### Segment archetypes (hypotheses needing user testing)

- Urban multilingual youth (18–30).
  - High smartphone usage, comfort with Hinglish and emojis, heavy social media and UPI usage; likely to expect fast onboarding and modern interaction patterns.
  - Evidence: smartphone behaviour studies; Hinglish social media analyses; UPI adoption among young users.[^6][^21][^18][^10]
- Semi-urban price-conscious strivers.
  - Moderate digital literacy; strong interest in deals and cashbacks; rely on WhatsApp/Facebook groups and family for information; may lack trust in lesser-known brands.
  - Evidence: price sensitivity in tier-II cities; rural social media usage via WhatsApp; digital divide reports.[^11][^26][^4]
- Rural first-time adopters.
  - Limited digital literacy; often share devices; depend on local language content and in-person guidance; face connectivity and data constraints.
  - Evidence: rural literacy and access gaps; vernacular dominance among new users; rural WhatsApp behaviour.[^5][^11][^3][^12]
- Disabled users across contexts.
  - Face systemic accessibility barriers; rely on assistive technologies when available; legal rights exist but practical support is inconsistent.
  - Evidence: RPwD Act and GIGW; accessibility compliance reviews.[^30][^13][^14]

These archetypes are analytical tools, not rigid personas; they must be validated and refined via primary UX research.

## Trust Framework

### Trust drivers

- Institutional and regulatory backing.
  - Government departments, regulated banks, and widely used rails like UPI are relatively more trusted for data security and payments compared to e-commerce or social media platforms.[^8][^21][^6]
- Social proof and word-of-mouth.
  - Family, friends, and WhatsApp or social media groups act as key trust validators for new apps, products, and services.[^19][^20][^11]
- Experience-based confidence.
  - Frequency of successful use is positively associated with trust in digital payments; users reporting multiple daily UPI transactions show higher perceived security and convenience.[^21][^6]
- Perceived transparency and control.
  - Clear rules, visible fees, and the ability to "see and verify" (transaction history, receipts, KYC status) support trust; opaque algorithms and hidden charges erode it.[^28][^29][^6]

### Trust inhibitors

- Misinformation and fraud.
  - Case studies of political misinformation show high virality and information crises in India’s digital democracy, leading to skepticism and defensive behaviours.[^33]
- Accessibility and literacy barriers.
  - When users cannot fully understand interfaces or content, they resort to avoidance or dependence on intermediaries, limiting direct trust bonds with services.[^13][^3][^14]
- Data misuse fears.
  - Low trust in social media and e-commerce firms regarding data safety (7% and 14% respectively in one urban survey) points to concerns about surveillance, misuse, and lack of control.[^8]

### Trust formation stages (hypothesis backed by partial evidence)

- Awareness: hears about service via family, social media, or institutional communication.
- Trial: performs low-stakes actions, often incentivized (cashback, referral benefits).
- Habit: repeated successful use, integration into daily routines (for example, UPI for small payments).
- Advocacy: recommends to others, often via WhatsApp or in-person conversations.

Evidence for UPI supports this staged model; similar patterns likely exist for other services but require dedicated research.[^11][^6][^21]

## Communication Framework

### Cultural and linguistic dimensions

- High-context and indirect tendencies.
  - Collectivist norms and preference for indirect communication (for example, avoidance of direct confrontation) suggest the need for context-rich messages that respect face and hierarchy.[^9][^34]
- Multilingual layering.
  - Formal content often appears in English and standard Hindi, but engagement and relatability are driven by regional languages and Hinglish, especially in social and semi-formal contexts.[^17][^7][^18][^5]
- Script and modality.
  - Roman-script Hindi/Hinglish is prevalent on social media and messaging; Devanagari and other scripts may dominate news, government, or educational content.[^7][^17]

### Practical communication behaviours

- Code-switching.
  - Users switch languages mid-sentence or across turns depending on topic, emotional intensity, and interlocutor; Hinglish posts yield higher engagement for many social media users.[^18][^17]
- Preference for concise, actionable information.
  - Smartphone UX and messaging habits encourage short, scannable content, with key actions and benefits highlighted clearly.[^10][^5]
- Reliance on audio-visual cues.
  - Limited textual literacy and multitasking smartphone use increase reliance on icons, visuals, and audio/video explanations, especially in lower-literacy segments.[^3][^11]

### Communication hypotheses (to be validated)

- Mixed-language messaging (English + local language + Hinglish) improves comprehension and engagement compared to monolingual messaging in many urban and semi-urban segments.
  - Evidence: Hinglish engagement study; vernacular trust perceptions; social media usage reports.[^5][^7][^18]
- Polite, non-confrontational tone with clear escalation paths suits collectivist and high-context norms, especially in customer support.
  - Evidence: collectivism and indirect communication studies; CX trend reports showing preference for personalized, streamlined experiences.[^34][^22][^9]

## Accessibility Findings

- Legal and policy landscape.
  - RPwD Act 2016 and harmonized guidelines require accessible information and communication technologies, aligning Indian government websites with WCAG 2.1 Level AA; non-compliance can incur financial penalties.[^30][^14]
- Current state of practice.
  - Recent analyses suggest that the majority of government sites have accessibility issues, hindering use by persons with disabilities.[^13]
- Key accessibility constraints.
  - Screen-reader incompatibility, poor contrast, missing alt text, captcha barriers, and non-keyboard-friendly designs; these are reported as common issues but need systematic UX audits in specific domains.
  - Evidence: accessibility law commentaries and practitioner analyses.[^14][^13]
- Intersectional barriers.
  - Disabled users in rural or low-income settings face compounding barriers: limited devices, low connectivity, and inaccessible interfaces.
  - Evidence: digital divide and disability rights discussions.[^4][^13]

## Digital Onboarding Patterns

- Payment and fintech journeys.
  - Typical flows involve pre-onboarding education, eligibility checks, document collection, KYC/AML verification, risk profiling, activation, and early engagement; they must support multiple identity methods (Aadhaar, DigiLocker, CKYC, video KYC) because access and consent vary.[^31]
- Behavioural findings.
  - UPI and RuPay incentive scheme evaluations show that ease of use, speed, and cashbacks drive adoption; users report high confidence and multiple daily transactions once onboarded.[^6]
- UX practices.
  - Industry UX research advocates friction budgeting, progressive disclosure, visible progress indicators, and micro-steps tailored to one-thumb smartphone use to reduce drop-off.
  - Evidence: fintech onboarding UX articles with empirical design case studies.[^32][^31]

## Customer Support Expectations

- Service as core value driver.
  - 94% of Indian consumers report that positive customer service makes them more likely to repurchase; 99% are willing to spend more on personalized and streamlined experiences, and 85% are willing to switch brands after one bad experience.[^22]
- Channel flexibility and self-service.
  - 100% of surveyed customers want the freedom to communicate via their preferred channel and avoid re-explaining issues; 98% are willing to pay more for companies that offer robust self-service options.[^22]
- Automation expectations.
  - Around 90% expect AI to save time in support interactions, while still expecting quality to improve, not degrade.[^22]

## Research Risks

- Over-generalization and stereotyping.
  - India’s diversity means that national-level statistics can hide major differences by state, caste, class, gender, and language; using broad labels such as “Indian users” risks erasing key segments.[^16][^15][^4]
- Reliance on dated or urban-biased data.
  - Some widely cited studies (for example, Google–KPMG 2017–18) may not fully reflect recent shifts; many datasets focus on urban, literate, or smartphone-owning populations.
  - Evidence: publication dates and sampling frames in language and digital behaviour reports.[^7][^10][^5]
- Platform and vendor bias.
  - Industry reports (telecoms, UX agencies, platform vendors) may overstate positive outcomes or under-report failures; triangulation with independent academic and government sources is necessary.
  - Evidence: mix of sources across this review.[^32][^28][^31][^10]
- Limited primary UX data for specific verticals.
  - There is sparse open-access user research for niche domains (for example, semiconductor education platforms, highly technical tools), meaning extrapolation from general patterns is required.

## Areas Requiring User Testing

- Micro-level language strategy.
  - How specific target segments (for example, engineering students, rural merchants, semi-urban families) respond to different mixes of English, Hindi, Hinglish, and regional languages in onboarding and support.
  - Evidence basis: strong macro-level multilingual trends; micro-level preferences must be tested.[^17][^18][^5][^7]
- Trust signalling.
  - Relative weight of institutional logos, government or bank partnerships, peer testimonials, and in-app transparency features for different user groups.
  - Evidence basis: UPI trust formation, government vs platform trust; needs UX experiments.[^21][^8][^6]
- Price and value communication.
  - Optimal framing of pricing, discounts, and value propositions for different income tiers and regions without reinforcing stereotypes or undermining perceived quality.
  - Evidence basis: tier-II price sensitivity studies; global research on price-sensitive consumers.[^27][^26]
- Accessibility in real flows.
  - How disabled users, older users, and low-literacy users navigate critical journeys (signup, payments, support) under current design assumptions.
  - Evidence basis: legal mandates and high reported non-compliance; requires usability testing and co-design.[^14][^13]
- Onboarding friction vs safety.
  - Balancing simplified flows with regulatory and security requirements in fintech and identity-heavy sectors; testing different flows for drop-off and trust.
  - Evidence basis: fintech UX patterns; UPI incentive scheme impact.[^31][^32][^6]

## Handoff: Decisions, Evidence, Open Questions, Risks, Next Phase

### 1. Key decisions (for future design system)

- Treat India as a multi-segment digital ecosystem, not a single persona.
- Assume mobile-first, multilingual, and collectivist contexts as baselines, but differentiate by region, income, gender, and literacy.
- Prioritize accessibility, low cognitive load, and visible transparency as non-negotiable foundations.
- Build trust through institutional signals, social proof, and repeated low-friction success.

### 2. Evidence used

- Government and regulator data on connectivity, literacy, and payments (PIB, DFS, TRAI-linked analyses, NSS).[^1][^2][^3][^4][^6]
- Academic work on collectivism, communication, UPI behaviour, digital divide, and price sensitivity.[^9][^26][^15][^21]
- Industry and UX reports on smartphones, language usage, onboarding, and customer support.[^31][^10][^5][^7][^22]
- Legal and policy documents on accessibility and digital rights.[^30][^13][^14]

### 3. Open questions

- How do specific high-skill segments (for example, engineering students, professionals) differ from general population patterns in trust, language, and onboarding preferences?
- What are the exact cognitive and emotional pain points for low-literacy, rural, and disabled users in specific product domains?
- How do regional political climates and local governance affect trust in digital platforms?

### 4. Risks

- Designing based on national averages, thereby missing critical friction points in under-served segments.
- Over-indexing on English or Hindi and under-serving regional language users who represent most future growth.
- Treating accessibility as optional, risking exclusion and non-compliance.

### 5. What the next phase should use from this output

- Use the segment archetypes, trust framework, communication framework, and accessibility findings as constraints and guiding principles when defining personas, journeys, and design patterns.
- Derive concrete design hypotheses (for example, language mixes, trust badges, onboarding flow structures) directly from the behavioural and trust frameworks, and plan structured user testing around the identified areas.
- Maintain the evidence strength labels (strong/moderate/hypothesis/stereotype) as metadata on each design assumption, to prioritize validation where evidence is weakest.

---

## References

1. [Universal connectivity and Digital India initiatives reaching to ... - PIB](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2040566) - As of April 2024, 95.15% villages having access to internet. As of March 2024, out of a total Intern...

2. [Ten Years of Digital Progress - PIB](https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=154788) - Key Takeaways. Internet connections increased from 25.15 crore in 2014 to 96.96 crore in 2024. 4.74 ...

3. [The digital dream: Upskilling India for the future - Ideas for India](https://www.ideasforindia.in/topics/governance/the-digital-dream-upskilling-india-for-the-future) - only 38% of households in India are digitally literate. In urban areas, digital literacy is relative...

4. [Digital Divide: India Inequality Report 2022](https://ruralindiaonline.org/or/library/resource/digital-divide-india-inequality-report-2022/) - India's gendered digital divide fares the worst with a wide gap of 40.4 per cent between internet us...

5. [Indian languages are storming the Internet in India, 9 out of 10 new ...](https://www.expresscomputer.in/news/indian-languages-are-storming-the-internet-in-india-9-out-of-10-new-users-to-be-an-indian-language-user/21282/) - Tamil, Hindi, Kanada, Bengali and Marathi speaking users have the highest adoption online services, ...

6. [DFS, M/o Finance releases Report titled “Socio-Economic Impact ...](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2228651&reg=3&lang=1) - The study finds that 90% of users reported increased confidence in digital payments after using UPI ...

7. [Growth of regional languages online: a KPMG & Google Study](https://www.socialbeat.in/blog/kpmg-google-study-on-regional-content/) - Currently, there are 106 million users viewing digital news in local Indian languages. This figure i...

8. [Urban Indians trust the government more than e-commerce firms ...](https://qz.com/india/1998770/many-indians-trust-the-government-most-when-it-comes-to-data) - As many as 35% of urban Indian respondents in a recent survey said they trusted government departmen...

9. [The relationship of individualism–collectivism and self-construals to ...](https://www.sciencedirect.com/science/article/abs/pii/S0147176703000683) - Indians rated themselves as more collectivistic, having more interdependent self-construals, and pre...

10. [[PDF] Understanding usage and behaviour of smartphone users](https://mmaglobal.com/files/documents/mma_kimrb_smartphone_report_overview.pdf) - Kantar IMRB has been commissioned by MMA India to study the evolving nature of the smartphone consum...

11. [[PDF] Rural India? - Digital Empowerment Foundation, DEF](https://www.defindia.org/wp-content/uploads/2018/10/WhatsApp-Rural-Study_V3.pdf) - At least 136 million Indians are active social media users. WhatsApp, which has reached more than 20...

12. [Mobile Connectivity and Its Impact on Rural India | Ookla](https://www.ookla.com/articles/india-mobile-connectivity-1h2025) - Urban areas boast a robust mobile penetration rate of 125.3%, while rural areas considerably lag at ...

13. [In Focus Podcast | 10 years of Disability Rights Act - YouTube](https://www.youtube.com/watch?v=A2X1ulgiFXY) - India has 30-35 million people with disabilities. It's now ten years since the enactment of the Righ...

14. [India's Accessibility Laws - Deque Systems](https://www.deque.com/apac-digital-accessibility-laws/india/) - The Rights of Persons with Disabilities Act (RPwD), 2016 mandates equitable access to digital platfo...

15. [Rural–Urban Digital Divide: Evidence From Indian States](https://onlinelibrary.wiley.com/doi/full/10.1002/ijfe.70045) - In this study, we examine the digital divide in India between rural and urban areas at the sub-natio...

16. [Bridging India's Digital Divide: Impacts & Solutions | PDF - Scribd](https://www.scribd.com/document/947529809/Answered-What-is-Digital-Divide-What-Are-Its-Implications-Also-Suggest-Measures-to-Bridge-the-Digital-Divide-in-India) - North-South, East-West divide: Southern states are more digitally literate that Northern counterpart...

17. [Hinglish - Wikipedia](https://en.wikipedia.org/wiki/Hinglish) - Hinglish is the macaronic hybrid use of colloquial Hindi and English. Hinglish has become the de fac...

18. [Hinglish helps users engage with a wider audience on social media ...](https://government.economictimes.indiatimes.com/news/education/hinglish-helps-users-engage-with-a-wider-audience-on-social-media-but-poses-challenges-for-nlp-study/111000272) - The study has found that Hinglish helps users engage more effectively with a broader audience, with ...

19. [Influence of Family Communication Patterns in Family Purchase ...](https://indianjournalofmarketing.com/index.php/ijom/article/view/146170/0) - The purpose of the paper was to find out the influence of Indian children in family purchase decisio...

20. [Family Influence on Consumer Behavior in India | PDF - Scribd](https://www.scribd.com/doc/282723350/Family-Infuence) - Indian consumer behavior is greatly influenced by family values and traditions. In India, family for...

21. [UPI Adoption in India: Usage Patterns, Behavioural Shifts ... - IRJEdT](<https://www.irjweb.com/viewarticle.php?aid=UPI-Adoption-in-India:-Usage-Patterns,-Behavioural-Shifts,-and-Economic-Impact-(2019-to-2024)>) - This paper analyses UPI's economic and behavioural footprint over the five-year period from 2019 to ...

22. [84% of Indian Consumers Feel Like Service is an afterthought: Study](https://www.itnext.in/article/2022/01/21/84-indian-consumers-feel-service-afterthought-study) - Customer expectations grew over the past year as 88% of Indian consumers say their customer service ...

23. [Digital 2025: India — DataReportal – Global Digital Insights](https://datareportal.com/reports/digital-2025-india) - Looking at trends over time, the number of mobile connections in India decreased by 1.3 million (-0....

24. [Why is Vernacular Content Dominating Digital Marketing in India ...](https://www.talknlock.com/why-is-vernacular-content-dominating-digital-marketing-in-india-and-how-to-leverage-it/) - According to a KPMG-Google report, 90% of new internet users in India prefer content in regional lan...

25. [Digital Literacy of School Students in India: A Study - Academia.edu](https://www.academia.edu/81369660/Digital_Literacy_of_School_Students_in_India_A_Study) - The study assessed digital literacy of 540 secondary students in India using the Digital Literacy As...

26. [An Empirical Study of Price Sensitivity Among Consumers in Tier-II ...](https://zenodo.org/records/18170739) - This study aims to examine the level of price sensitivity among consumers in Tier-II cities of India...

27. [Understanding the Global Price-Sensitive Consumer](https://www.bcg.com/publications/2021/consumer-price-sensitivity) - Consumers in India are extremely sensitive about the price of restaurant or takeout meals, for examp...

28. [Transparency Must be a Cornerstone of the Digital India Act](https://techpolicy.press/transparency-must-be-a-cornerstone-of-the-digital-india-act) - If India seeks to foster a truly safer online experience for its population, it must be open and acc...

29. [Digital India and good governance - iPleaders](https://blog.ipleaders.in/digital-india-good-governance/) - The main objective of Digital India is to ensure social equity and inclusiveness by reaching out to ...

30. [Harmonized Guidelines for Standards of Accessibility | India](https://ccpd.nic.in/harmonized-guidelines-for-standards-of-accessibility/) - The appropriate Government shall take suitable measures to provide— · persons with disabilities have...

31. [How to Design Digital Onboarding for Banks & Fintechs](https://www.onething.design/post/digital-onboarding-designing-for-banks-fintechs) - Understand digital onboarding and learn how to design faster, frictionless, and compliance-friendly ...

32. [Fintech onboarding: 6 UX practices that reduce drop-off - Eleken](https://www.eleken.co/blog-posts/fintech-onboarding-simplification) - Learn how to reduce drop-off and friction in fintech onboarding through smarter UX, risk-based flows...

33. [The Virality Gap : Political Misinformation and the Information Crisis ...](https://www.ijert.org/the-virality-gap-political-misinformation-and-the-information-crisis-in-india-s-digital-democracy-ijertv15is050041) - CASE STUDIES: THE VIRALITY GAP IN ACTION. The following four case studies represent distinct categor...

34. [Styles of Communication: Direct and Indirect - Peace Corps](https://files.peacecorps.gov/wws/interactive/culturematters/Ch3/stylescommunication.html) - Because people in high context cultures already know and understand each other quite well, they have...
