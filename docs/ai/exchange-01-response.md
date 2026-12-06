# 1. Scope, audience, goals, risks and exclusions

**Scope.** Build an original, static personal portfolio for **Kuanysh Yessimkhan**, deployable on InfinityFree using semantic HTML, shared CSS and vanilla JavaScript only. No runtime packages, frameworks, authentication, server-side application or database. Provide complete Kazakh, Russian and English versions, responsive layouts, accessible navigation, localized metadata and privacy-conscious contact options.

**Audience.** KBTU teachers/assessors, potential employers and collaborators, and general visitors who may use Kazakh, Russian or English on desktop or mobile devices.

**Goals.**
- Present a truthful, professionally useful account of education, practical experience, current learning and career direction.
- Demonstrate frontend fundamentals without misrepresenting the portfolio itself as a backend project.
- Make experience, interests and public contacts easy to find in all three languages.
- Provide reproducible acceptance criteria and traceability for the TSIS assignment.

**Principal risks and controls.**
- **Translation drift:** use a three-language content checklist and review every change across all versions.
- **Overstatement:** distinguish practical experience from areas still being learned; do not imply independent verification, completion or employment beyond the supplied facts.
- **Privacy/confidentiality:** publish only approved personal facts and public contacts; exclude customer data, internal ERP details and confidential ARG concepts.
- **Hosting/browser limitations:** test the deployed static site with JavaScript disabled and across target browsers; provide direct email/contact links if the mail composer cannot open.
- **External-link or mail-client failure:** check links before release and never display a false “message sent” confirmation.

**Exclusions.** Previous school history is intentionally omitted for privacy. Never publish phone number, street address, grades, identity/education documents, customer information or other third-party private information. No trackers, authentication, copied design presented as original, unsupported skill claims, confidential WALLHACK/SkyPAD details, or fabricated teacher feedback/checkpoints.

# 2. Requirements

## Functional requirements

| ID | Pri. | Testable requirement | Dependencies |
|---|---|---|---|
| **FR-01** | P0 | Provide Kazakh as the default plus Russian and English versions. A visible language switch shall preserve the requested section where feasible. Every essential content item, navigation label, control, status and validation message shall have equivalent text in all three languages. | None |
| **FR-02** | P0 | Use semantic `header`, `nav`, `main`, section headings and `footer` to present Kuanysh Yessimkhan, Student ID **24B031025**, third-year KBTU student, major **Computer Systems and Software (CSS; Russian: ВТиПО), 2024–2028**. Do not include previous-school information. | FR-01 |
| **FR-03** | P0 | Present algorithms/data structures, system programming, system design, DevOps, web development and HPC/multiprocessor systems as selected learning areas with honest statuses such as foundational, in progress or planned—not as universally completed. Separately list practical/foundational skills evidenced by the supplied experience, hobbies and career goal. | FR-01 |
| **FR-04** | P0 | Describe backend experience at **Astral Computers/Astral since August 2025**, using TypeScript, Next.js, PostgreSQL and Prisma; ERP work covering inventory, procurement, PC assembly, sales, CRM and finance; and Excel-to-PostgreSQL migration. | FR-01 |
| **FR-05** | P0 | State that Telegram integrations and bots using **Claude Haiku** have served **200+ customers and 4 staff since January 2026**. Describe ERP testing/support using the recorded figures **447 sales, 1,217 purchases and 1,446 financial transactions**, without exposing underlying records. | FR-04 |
| **FR-06** | P0 | Include **WALLHACK/SkyPAD ApS ARG concept consulting, December 2024–January 2025**, describing only concept consultancy—not implementation or employment—and no confidential concept material. | FR-01 |
| **FR-07** | P0 | Provide working public contacts: GitHub **pxxxn4**, Telegram **@pxxxn4**, LinkedIn **Kuanysh Yessimkhan** using its verified public URL, and **k_yessimkhan@proton.me**. Include no prohibited personal fields. | FR-01 |
| **FR-08** | P0 | Provide usable desktop/mobile navigation with keyboard-operable controls and clear current-language/current-section states. Core content, language links and contacts shall remain available with JavaScript disabled. | FR-02 |
| **FR-09** | P0 | Supply localized document titles, meta descriptions and social-preview text for each language, with the correct HTML `lang` value (`kk`, `ru`, `en`). Metadata must not introduce claims absent from visible content. | FR-01 |
| **FR-10** | P1 | Provide a static email composer that validates required name, valid email format and a message of 10–2,000 characters. Show localized inline errors, focus the first invalid field and open no mail client on invalid input. On valid input, percent-encode a `mailto:` draft; do not send/store data or claim delivery. Without JS, expose the direct email link. | FR-01, FR-07 |

## Non-functional requirements

| ID | Pri. | Testable requirement |
|---|---|---|
| **NFR-01 — Responsiveness** | P0 | At 320, 768 and 1440 CSS-pixel widths, all content and controls shall remain usable without horizontal page scrolling, clipped text or overlapping elements. Touch targets shall be at least 44×44 CSS px. |
| **NFR-02 — Usability** | P0 | Language and primary sections shall be reachable in one interaction from any page. Navigation terminology and layout shall remain consistent across languages; external/contact actions shall be clearly identified and no functionality shall depend solely on hover. |
| **NFR-03 — Accessibility** | P0 | Target WCAG 2.2 AA: logical headings/landmarks, full keyboard operation, visible focus, meaningful link text and image alternatives, text contrast ≥4.5:1 and large-text/UI contrast ≥3:1, programmatic errors, and respect for reduced-motion preferences. |
| **NFR-04 — Privacy** | P0 | No phone, street address, grades, documents, previous school or third-party private data shall appear in visible content, source or metadata. Use no analytics, tracking cookies or third-party embeds; the composer shall not transmit or persist input. |
| **NFR-05 — Security** | P0 | Serve the deployed site over HTTPS; contain no secrets; encode mail-composer input rather than injecting HTML; use safe DOM methods; and apply `rel="noopener noreferrer"` to applicable new-tab external links. |
| **NFR-06 — Performance** | P0 | Use system fonts and optimized local assets, with no framework/runtime package. Each initial page shall transfer ≤1 MiB, achieve mobile Lighthouse performance ≥90, LCP ≤2.5 s and CLS ≤0.1 under the documented test configuration. |
| **NFR-07 — Maintainability** | P1 | Keep shared CSS/JS separate from language pages, use consistent IDs/classes and localized file structure, avoid unnecessary dependencies, and document a checklist requiring corresponding updates to all three languages. |
| **NFR-08 — Compatibility/reliability** | P0 | The deployed InfinityFree site shall work without a build step, runtime package, authentication or backend API in the latest two major versions of Chrome, Firefox, Safari and Edge. Direct section URLs, refresh and JS-disabled reading shall produce no broken functionality. |

# 3. User stories and acceptance criteria

**US-01 — Trilingual visitor:** As a visitor, I want my chosen language so that I can understand the complete portfolio.

- **US-01-AC-1:** Given any portfolio section, when I select Kazakh, Russian or English, then equivalent essential content, controls and messages appear in that language and the section remains identifiable.
- **US-01-AC-2:** Given a selected language version, when I inspect its document settings, then its title, description, social text and HTML `lang` match that language.

**US-02 — Teacher/assessor:** As an assessor, I want accurate education and learning status so that I can evaluate the truthfulness of the portfolio.

- **US-02-AC-1:** Given the education section, when I read it, then it shows KBTU, Student ID 24B031025, third-year status, CSS/ВТиПО and 2024–2028, with no previous-school entry.
- **US-02-AC-2:** Given the learning section, when I inspect all six learning areas, then each has an honest status and none is presented as completed solely because it is listed.

**US-03 — Technical recruiter:** As a recruiter, I want concrete professional evidence so that I can assess backend experience.

- **US-03-AC-1:** Given the Astral section, when I review it, then its dates, four technologies, six ERP areas and Excel-to-PostgreSQL migration match FR-04.
- **US-03-AC-2:** Given the integrations/support content, when I review it, then it includes Claude Haiku, 200+ customers, 4 staff, January 2026 and all three exact transaction totals without private records.

**US-04 — General reviewer:** As a reviewer, I want a balanced profile so that I can understand Kuanysh’s breadth and direction.

- **US-04-AC-1:** Given the other-experience section, when I read it, then WALLHACK/SkyPAD ApS ARG concept consulting and December 2024–January 2025 are stated without claiming implementation.
- **US-04-AC-2:** Given the skills/profile sections, when I read them, then practical TypeScript/JavaScript, Next.js, PostgreSQL, Prisma, migration, integration and testing/support abilities are distinguished from foundational learning; hardware, AI and cars are listed as hobbies; and the goal is backend developer while learning DevOps, MLOps and SecOps.

**US-05 — Mobile/keyboard user:** As a mobile or keyboard user, I want reliable navigation so that I can reach every section.

- **US-05-AC-1:** Given a 320 px-wide viewport, when I navigate all sections and controls, then there is no clipped content or horizontal page scrolling.
- **US-05-AC-2:** Given keyboard-only input or disabled JavaScript, when I traverse the site, then landmarks, focus order, language links, section links and contacts remain usable.

**US-06 — Privacy-conscious visitor:** As a visitor, I want safe public contact options without unwanted disclosure or tracking.

- **US-06-AC-1:** Given the contacts section, when I activate each link, then it resolves to the specified GitHub, Telegram, verified LinkedIn or email destination.
- **US-06-AC-2:** Given rendered pages, source and metadata, when I inspect them, then no excluded private data, analytics, trackers or third-party embeds are present.

**US-07 — Email sender:** As a visitor, I want validated email composition so that errors are clear and no false delivery claim occurs.

- **US-07-AC-1:** Given empty or invalid composer fields, when I submit in any language, then localized errors appear, the first invalid field receives focus and no mail client opens.
- **US-07-AC-2:** Given valid input, when I submit, then an encoded email draft opens without a “sent” message or site-side storage; with JS disabled, the direct email address remains available.

# 4. Prioritized backlog and iterations

**Priority:** P0 = required for a credible first release; P1 = required for final acceptance but sequenced after core content.

### Iteration 1 — Truthful trilingual core

| Order/ID | Pri. | Backlog item | Requirements | Dependencies |
|---|---|---|---|---|
| **B-01** | P0 | Create semantic three-language static shell, language switching and localized metadata. | FR-01, FR-09, NFR-08 | None |
| **B-02** | P0 | Add identity, education, learning statuses, Astral experience/evidence, ARG consulting, skills, hobbies and career goal. | FR-02–FR-06 | B-01 |
| **B-03** | P0 | Add verified public contacts and conduct prohibited-data/tracking review. | FR-07, NFR-04 | B-01 |
| **B-04** | P0 | Implement responsive navigation, progressive enhancement and baseline accessibility. | FR-08, NFR-01–NFR-03 | B-01, B-02 |
| **B-05** | P0 | Deploy to InfinityFree and smoke-test HTTPS, URLs, refresh and JS-disabled access. | NFR-08 | B-01–B-04 |

**Teacher checkpoint 1 — Review date: PENDING; teacher feedback: PENDING; approval/status: PENDING; requested changes: PENDING; teacher evidence/reference: PENDING.**

### Iteration 2 — Validated contact and quality assurance

| Order/ID | Pri. | Backlog item | Requirements | Dependencies |
|---|---|---|---|---|
| **B-06** | P1 | Add and test the trilingual static mail composer and no-JS fallback. | FR-10, NFR-04, NFR-05 | B-03 |
| **B-07** | P0 | Complete accessibility/usability review and resolve keyboard, contrast, responsive and error-identification defects. | NFR-01–NFR-03 | B-04, B-06 |
| **B-08** | P1 | Optimize assets, perform security/privacy review and document the maintenance/language-update checklist. | NFR-04–NFR-07 | B-05, B-06 |
| **B-09** | P0 | Run final cross-browser/deployment regression and complete requirement-to-test evidence. | All | B-06–B-08 |

**Teacher checkpoint 2 — Review date: PENDING; teacher feedback: PENDING; approval/status: PENDING; requested changes: PENDING; teacher evidence/reference: PENDING.**

Pending fields must remain unchanged until real teacher input exists.

# 5. Traceability and testing approach

| Requirement group | Stories | Backlog | Verification |
|---|---|---|---|
| FR-01, FR-09 | US-01 | B-01, B-09 | Three-language content checklist; metadata/source inspection |
| FR-02, FR-03 | US-02, US-04 | B-02 | Fact-by-fact education/status review in all languages |
| FR-04, FR-05 | US-03 | B-02 | Compare every date, technology, module and metric with supplied facts |
| FR-06 | US-04 | B-02 | Check wording and dates; confirm no confidential implementation claim |
| FR-07, FR-10 | US-06, US-07 | B-03, B-06 | Link checks; invalid/valid/boundary input tests; JS-disabled fallback |
| FR-08 | US-05 | B-04, B-05 | Keyboard walkthrough, mobile navigation and JS-disabled test |
| NFR-01–NFR-03 | US-05, US-07 | B-04, B-07 | 320/768/1440 testing, keyboard and screen-reader smoke test, HTML/accessibility audit |
| NFR-04, NFR-05 | US-06, US-07 | B-03, B-08 | Rendered/source/metadata privacy scan; external-link and input-encoding tests |
| NFR-06–NFR-08 | US-05, US-07 | B-01, B-05, B-08, B-09 | Lighthouse under recorded conditions, asset-size check and deployed browser matrix |

Record each test as **requirement ID → acceptance criterion → environment → expected result → actual result → pass/fail evidence**. Final acceptance requires every criterion to pass in all applicable languages, no unresolved P0 defects, and successful verification on the public InfinityFree deployment—not merely a local preview.
