# Software Engineering — TSIS #01
## Vibe-Coded Personal Website: Engineering Report

**Student:** Kuanysh Yessimkhan  
**Student ID:** 24B031025  
**Program:** Computer Systems and Software (CSS / ВТиПО), KBTU  
**Report date:** 6 December 2026  
**Project type:** Original static personal portfolio, English / Russian / Kazakh

> **CURRENT STATUS: PUBLIC HTTPS VERSION ONLINE.** `https://pxn4.site.je/` is publicly rendered and independently manually tested on Windows/Chrome. Public GitHub is available at `https://github.com/pxxxn4/tsis1`; teacher supervision, strict-school privacy acceptance and custom-404 host configuration remain PENDING. Results below distinguish local verification, live smoke checks and real reviewer observations; they are not merged into a claim of universal compatibility.

## Executive summary

This project is a truthful personal website for a third-year KBTU student and backend developer. It presents education, selected learning areas, professional experience, projects, technical skills, interests, career plans and public contacts. The engineering scope includes a documented requirement baseline, privacy/ethics review, editable UML models, implementation, three-language behavior, responsive accessibility, local validation, an encoded email-draft workflow, automated verification and a deployment runbook.

The published release is dependency-free: `index.html`, `404.html` and local CSS/JavaScript/SVG assets. There is no authentication, application server, database, analytics, advertising, tracking cookie, external font or third-party runtime script. Content is centrally maintained for English, Russian and Kazakh. A semantic English baseline remains readable if JavaScript is unavailable.

The website uses only facts supplied in Kuanysh's CV or explicitly confirmed during the work. The phone number is not included. Previous-school information is intentionally represented as a privacy exclusion at the owner's request. Because the strict assignment asks for a previous high school, teacher acceptance of this deviation remains an explicit open item.

# T1. Requirements baseline and Agile plan

## 1.1 Audience, goals, scope and constraints

**Primary audience:** KBTU teacher and teaching assistants assessing engineering process and truthful content.  
**Secondary audience:** potential collaborators, employers and general visitors using Kazakh, Russian or English on mobile or desktop devices.

Project goals:

1. Present a concise, accurate professional identity with concrete evidence rather than inflated claims.
2. Make every essential section and control understandable in Kazakh, Russian and English.
3. Provide safe public contact routes without collecting visitor submissions on a server.
4. Demonstrate traceability from requirements through design, source, tests, AI review and eventual public launch.
5. Keep the release reproducible and directly compatible with free static hosting.

**In scope:** one responsive single-page portfolio with nine sections, a trilingual 404 page, local contact-form validation, encoded `mailto:` composition, dynamic metadata, a language preference, source diagrams, test evidence and the four-item submission package.

**Exclusions:** authentication and cosmetic login; server-side message storage; custom-domain purchase; paid hosting/subscriptions; confidential ERP source/data; private WALLHACK materials; personal phone number, street address, grades or documents; stock photographs; trackers; unsupported school, subject or proficiency claims.

**Constraints:** InfinityFree static hosting; no runtime packages; UTF-8; no fabricated claims or evidence; language switching without losing section context; owner-approved privacy choices; fixed project deadline.

## 1.2 Risk register

| Risk | Probability / impact | Preventive or corrective control | Residual state |
|---|---|---|---|
| Translation drift or missing validation text | Medium / High | One structured content object per locale; automated recursive key-and-array parity; browser language scenarios | Controlled locally |
| False or overstated personal claims | Medium / High | Trace content to owner/CV; separate practical experience from foundational learning; avoid school and full subject-completion claims | Controlled locally |
| Oversharing personal/company data | Medium / High | Publish no phone, documents, private source or customer records; use public contact links only | Controlled locally |
| Misleading generated text | Medium / Medium | Use AI for structure/code review, not new facts; reject unrelated generated identity and invented project content | Controlled locally |
| Data entered into a static form appears to be sent | Medium / High | Explicit consent and disclosure; `mailto:` only; ready—not sent—status; persistent fallback link | Mail-client dependency remains |
| Keyboard/mobile inaccessibility | Medium / High | Native controls, skip link, visible focus, reduced motion, 44px controls, axe and multi-width tests | Locally tested |
| localStorage/history restrictions | Low / Medium | Guard both operations; current session and direct links continue without persistence | Locally tested |
| Hosting/HTTPS differs from local behavior | Medium / High | Required public regression and screenshots | Public core checks observed; custom 404 configuration remains open |
| Teacher or independent test unavailable | Medium / High | Provide structured record sheets and real-user tasks; never synthesize results | Independent detailed Windows/Chrome test completed; teacher checkpoints pending |

## 1.3 Functional requirements

| ID | Priority | Testable requirement | Main verification |
|---|---|---|---|
| FR-01 | P0 | Provide complete Kazakh, Russian and English equivalents for all essential content, navigation, controls, statuses and validation. A visible switch shall preserve the current URL section hash. | C-01–C-05; B-02–B-05, B-11 |
| FR-02 | P0 | Represent the owner as Kuanysh Yessimkhan, ID 24B031025, third-year KBTU CSS/ВТиПО student, 2024–2028. Show an honest privacy marker rather than a fabricated school name. | B-01, B-03; C-06, C-09 |
| FR-03 | P0 | Present six selected learning areas without claiming universal subject completion; distinguish practical skills from foundational knowledge. Include hardware, AI and cars as interests and backend as career direction. | C-08, C-17, C-22 |
| FR-04 | P0 | Describe Astral backend work since August 2025, TypeScript/Next.js/PostgreSQL/Prisma, six ERP areas and Excel-to-PostgreSQL migration, without confidential implementation detail. | C-07; B-03 |
| FR-05 | P0 | Include Claude Haiku bot facts, January 2026, 200+ clients, four staff and ERP support metrics 447 / 1,217 / 1,446 without underlying records. | C-07, C-09; B-03 |
| FR-06 | P0 | State WALLHACK/SkyPAD ApS ARG concept consulting, December 2024–January 2025; do not imply product implementation or disclose concepts. | C-21 |
| FR-07 | P0 | Provide working-format public GitHub, Telegram, LinkedIn and Proton Mail destinations. Exclude private identifiers. | B-15; C-09, C-11 |
| FR-08 | P0 | Provide responsive, keyboard-operable navigation and controls, current-section/current-language states, and a readable English baseline with direct contacts when JavaScript is disabled. | B-06–B-09, B-17, B-23 |
| FR-09 | P0 | Localize title, description, social title/description/locale and HTML `lang` consistently with visible content. | B-01–B-05; C-15 |
| FR-10 | P1 | Validate name (2–80), email format/maximum 120, message (20–2000) and explicit consent. Show local inline errors, focus the first invalid field and create no draft on failure. On valid input create a percent-encoded mail draft with fixed recipient and no send/store claim. | B-11–B-14; C-16 |

## 1.4 Non-functional requirements

| ID | Category | Testable requirement | Verification |
|---|---|---|---|
| NFR-01 | Responsiveness | No horizontal overflow or clipped content at 320, 375, 768 and 1440 CSS pixels. Primary touch controls are at least 44×44 CSS pixels. | B-08, B-09; responsive screenshots |
| NFR-02 | Usability | Main sections and language are one interaction away; terminology/layout stay consistent; nothing requires hover; section and language survive refresh where supported. | B-04–B-08, B-23 |
| NFR-03 | Accessibility | Target WCAG 2.2 AA: semantic landmarks/headings, visible focus, logical keyboard use, meaningful accessible names, contrasts, inline errors and reduced-motion preference. | B-06, B-09–B-12, B-19; axe evidence |
| NFR-04 | Privacy | No phone, street address, grades, documents, school name or third-party private records in public source/content. No analytics, cookies, embeds or third-party runtime calls; form input is not persisted. | C-09, C-14; B-13, B-16 |
| NFR-05 | Security | No secrets; safe DOM updates; encoded composer input; exact public protocols; `noopener noreferrer`; self-only resource policy and no-referrer policy. Public hosting must use HTTPS. | B-13, B-15, B-20; C-10, C-13; HTTPS PENDING |
| NFR-06 | Performance | No runtime framework/webfont; optimized local assets; initial release under 1 MiB; documented local LCP <2.5s and CLS <0.1; public Lighthouse measurement planned after launch. | B-21, B-24; public Lighthouse PENDING |
| NFR-07 | Maintainability | Separate content, presentation and behavior; stable IDs; two-space style; no runtime dependency; README/AGENTS instructions; automated key parity and traceability. | C-01–C-05, C-19–C-20; source review |
| NFR-08 | Compatibility/reliability | No build step/backend; direct anchors, refresh, 404 and storage failures degrade gracefully. Common scenarios run in Playwright Chromium, Firefox and WebKit; deployed browser matrix remains mandatory. | B-05, B-17, B-18, B-20, B-22; all common B tests on three engines |

P0 denotes core release requirements; P1 denotes required functionality intentionally sequenced after the semantic/truthful core. P1 does not mean optional in the final assignment.

## 1.5 User stories and acceptance criteria

### US-01 — Trilingual visitor

As a visitor, I want a complete selected language so that I can understand the portfolio without changing context.

- **US-01-AC-01:** Given any main section, when Kazakh, Russian or English is chosen, then equivalent content and controls appear and the section hash is preserved.
- **US-01-AC-02:** Given a selected language, when metadata is inspected, then title, description, social fields and `lang` match it.

### US-02 — Teacher / assessor

As an assessor, I want accurate education and learning status so that I can judge truthfulness.

- **US-02-AC-01:** Given the education section, it shows KBTU, ID, year, CSS/ВТиПО and 2024–2028; previous-school information is not invented and its exclusion is transparent.
- **US-02-AC-02:** Given six learning areas, no item is represented as completed solely by being listed.

### US-03 — Technical reviewer

As a technical reviewer, I want concrete professional evidence so that I can assess backend experience.

- **US-03-AC-01:** The Astral content states dates, four technologies, six ERP areas and Excel-to-PostgreSQL migration.
- **US-03-AC-02:** The integration/support content includes Claude Haiku, 200+ clients, four staff, January 2026 and all exact operational totals, with no records exposed.

### US-04 — General reviewer

As a reviewer, I want balanced evidence of skills, interests and direction.

- **US-04-AC-01:** WALLHACK/SkyPAD ARG concept consulting and dates are present without an implementation claim.
- **US-04-AC-02:** Practical and foundational skills are separate; hardware, AI and cars appear as interests; backend plus DevOps/MLOps/SecOps direction is clear.

### US-05 — Mobile / keyboard user

As a mobile or keyboard user, I want reliable access to every section.

- **US-05-AC-01:** At narrow and wide viewports, there is no page-level horizontal scrolling or clipped content.
- **US-05-AC-02:** Landmarks, focus order, section links, mobile menu and direct contacts remain operable; a no-JS English baseline remains readable.

### US-06 — Privacy-conscious visitor

As a visitor, I want public contact without unwanted disclosure or tracking.

- **US-06-AC-01:** Each professional link resolves to the specified destination and new-tab links protect the opener.
- **US-06-AC-02:** No excluded private data, trackers, analytics or third-party embeds are present.

### US-07 — Email sender

As a visitor, I want clear validation and no false delivery claim.

- **US-07-AC-01:** Empty/invalid fields produce localized errors, first-invalid focus and no draft.
- **US-07-AC-02:** Valid input produces an encoded email draft without site-side storage or a sent confirmation; direct email is available without JavaScript.

## 1.6 Prioritized backlog and iteration record

| Order | Priority | Iteration 1 — truthful trilingual core | Requirements | Status |
|---|---|---|---|---|
| B-01 | P0 | Semantic static shell, language controller and metadata | FR-01/09, NFR-08 | Implemented; verified locally |
| B-02 | P0 | Approved education, experience, projects, skills, interests and plans | FR-02–06 | Implemented; source reviewed |
| B-03 | P0 | Public contacts and prohibited-data/tracking review | FR-07, NFR-04 | Implemented; verified locally |
| B-04 | P0 | Responsive navigation, progressive enhancement and baseline accessibility | FR-08, NFR-01–03 | Implemented; verified locally |
| B-05 | P0 | InfinityFree static deployment and HTTPS smoke test | NFR-05/08 | Public URL and certificate observed; custom 404 fix pending upload/retest |

| Order | Priority | Iteration 2 — contact and quality | Requirements | Status |
|---|---|---|---|---|
| B-06 | P1 | Trilingual validated mail composer and no-JS direct-email fallback | FR-10, NFR-04/05 | Implemented; verified locally |
| B-07 | P0 | Accessibility/responsive review and defect corrections | NFR-01–03 | Implemented; automated checks inserted below |
| B-08 | P1 | Static performance/privacy/security hardening and documentation | NFR-04–07 | Implemented; public performance pending |
| B-09 | P0 | Browser/deployment regression and traceability | All | Local full suite and public smoke executed; custom 404 is the only current public-smoke failure |

Teacher checkpoints are kept separately in `SUPERVISION.md`; all CP-01 through CP-05 feedback/date/approval fields are **PENDING**. Internal iteration is not represented as teacher supervision. Any teacher-requested modifications must be appended after the actual checkpoint.

# T2. Content, privacy and ethical review

## 2.1 Three-language content inventory

| Content group | Source and owner | KK / RU / EN location | Rights/handling |
|---|---|---|---|
| Identity, student ID, KBTU/CSS/years | Owner instruction and CV; Kuanysh | `content.js`; education/hero | Owner approved; no national/private ID or documents |
| Six learning areas | CV education summary; Kuanysh | education.learningAreas | Framed as areas, not all completed |
| Astral experience and quantified outcomes | Owner CV; Kuanysh | experience/projects/facts | High-level only; no proprietary source or personal records |
| WALLHACK/SkyPAD ARG collaboration | Owner CV; Kuanysh | experience | Only role/dates/general activity; no confidential concepts |
| Skill levels, interests, career direction | CV and explicit owner instruction | skills/interests/future | Practical vs foundational labels; no unsupported proficiency |
| Public professional contact links | Owner instruction and CV | contact/footer/demo | Owner approved; Proton Mail explicitly approved |
| Interface labels, validation, metadata | Original project writing with owner facts | all locale objects | Reviewed for key parity and natural terminology |
| Monogram, system illustration, UI graphics | Original project artifacts | HTML/CSS/SVG | MIT source terms; no stock or copied artwork |
| Photographs, other people, certificates | None used | Not applicable | No permission issue; no external certificate/photo claims |
| System typefaces | Visitor device | CSS system stack | No font file downloaded or redistributed |

Equality does not depend on three hand-maintained HTML pages. `content.test.js` recursively compares every key and array position across locales and verifies that all HTML translation hooks resolve.

## 2.2 Personal-data classification

| Classification | Details | Decision / reason |
|---|---|---|
| Public—approved | Name, KBTU student ID, degree/year, high-level work history, metrics, public GitHub/Telegram/LinkedIn/Proton contact, interests and plans | Needed for portfolio purpose and explicitly supplied/approved |
| Private—not published | Previous-school name, email private messages, customer/staff identities, ERP source/data, repository secrets | Owner chose school privacy; company data has no legitimate public need |
| Omitted | Phone number, street address, grades, education/identity documents, account credentials | Data minimization and assignment boundaries |
| Local visitor data | Selected language only | Stored in browser localStorage; no server transmission |
| Transient visitor input | Name, reply email, message and consent during composition | Form is hidden and all named fields are disabled until translations and behavior initialize. Input then remains in DOM memory; never persisted by the app or sent to the website server |

No photograph of another person and no named third-party private individual is included. Company and product names refer to the owner's factual work and do not imply endorsement. If private photographs are later introduced, assignment restrictions require an authenticated area; this release implements no authentication and therefore should not host them.

## 2.3 Privacy and ethical risk assessment

**Oversharing:** Public education and high-level employment evidence is proportionate. The phone, address, grades, documents, private school and customer records are deliberately absent. Public sharing of employer names and quantified outcomes must be reconfirmed by the owner before launch.

**Copyright/reuse:** Site code, layout, diagrams, monogram and copy are original project artifacts. No copied portfolio template, icon set, photograph or web font is used. Development-only Playwright and axe dependencies retain their upstream licenses and are not uploaded. A source MIT license does not grant impersonation rights.

**False claims:** AI planning drafts introduced unrelated example content in one exchange; none of it was accepted into the personal site. Metrics and work history come directly from the CV. Learning areas carry an explicit non-completion disclaimer, and private-source status is labeled rather than fabricated with repository links.

**Generated-text bias:** Using AI to polish a profile can overstate seniority, erase uncertainty or produce unnatural translation. Mitigation includes fixed fact dictionaries, separate knowledge levels, explicit career goals rather than achieved expertise, full trilingual review and owner approval. Kazakh/Cyrillic deployed rendering still requires a public visual check.

**Account/security:** No login exists, so no cosmetic access control or password handling is claimed. External new-tab links use opener isolation. A self-only CSP and no-referrer policy limit resource/referrer exposure. Form data is inserted into a mail draft with percent encoding, never interpreted as HTML. Real hosting account credentials stay outside the submission.

# T3. Software design and UML

## 3.1 Sitemap and wireframes

The sitemap is defined in editable Mermaid at `docs/diagrams/sitemap.mmd`. The single-page hierarchy reduces duplicated language markup and preserves section hashes. A separate 404 provides all three recovery routes.

![Desktop low-fidelity wireframe](docs/wireframes/desktop.png)

![Mobile low-fidelity wireframe](docs/wireframes/mobile.png)

Desktop pairs editorial copy with a compact request-lifecycle illustration and uses two-column cards where space permits. Mobile preserves reading order: brand/languages/menu, hero, system illustration, facts and single-column sections. No interaction or content depends on decorative graphics.

## 3.2 Use-case model

![Visitor use-case model](docs/diagrams/use-case.png)

Editable source: `docs/diagrams/use-case.mmd`. The main actor is an anonymous visitor. The only stateful visitor action inside the site is selecting a language; contact information is transient. No authenticated actor exists because no restricted content is offered.

## 3.3 Component model

![Static portfolio component model](docs/diagrams/component.png)

Editable source: `docs/diagrams/component.mmd`.

`index.html` contains the semantic English baseline. `content.js` is read-only locale data, `app.js` controls interaction, and CSS owns presentation/breakpoints. Safe DOM APIs write text and attributes. Only one guarded localStorage value exists. The contact form creates a prepared URL; the visitor's email provider handles any actual send. External services are contacted only when their link is activated.

## 3.4 Navigation, languages and metadata

Initial language priority is explicit `?lang=`, then a valid saved choice, then the first supported browser-language prefix, defaulting to English. The three buttons use `aria-pressed`; the switch updates all copy, arrays, validation, `lang`, title and social metadata. An explicit switch updates the query string with `replaceState` while preserving the hash. Storage and history errors are non-blocking. Navigation observes the current section and applies `aria-current="location"`; the mobile menu supports button activation, link selection, outside-click closure and Escape with focus restoration.

The deliberate correction from an early suggestion is worth recording: Kazakh is a complete first-class language, but it is not forcibly default for every visitor. Explicit choice and browser preference are more usable and require no assumption about the visitor.

## 3.5 Design decisions and trade-offs

| Decision | Benefit | Trade-off / mitigation |
|---|---|---|
| Single semantic HTML plus data-driven locale updates | No three-page drift; preserves section; centralized maintainability | Dynamic translation needs JS; full semantic English baseline and direct mail remain without it |
| Three buttons rather than a custom select widget | One visible interaction and easy keyboard/touch operation | Three equivalents require space; compact labels and 44px responsive controls |
| Static mailto composer instead of PHP/form service | No collection, credentials, database or spam endpoint; InfinityFree compatible | Configured mail client required; ready status, direct address and visible fallback avoid false delivery |
| Vanilla CSS/JS and system fonts | Small transfer, inspectable code, no runtime supply-chain dependency | More custom CSS/test responsibility; addressed by style conventions and browser checks |
| Original abstract system diagram, no photography | Avoids image licensing/privacy and suits backend identity | Less personal visual presence; identity remains clear through name and factual content |
| Language-only localStorage | Convenience without cookies or identifiers | Storage can fail/clear; selection remains in memory and failures are announced |

# T4. Vibe-coded implementation

The first usable output was generated from the supplied brief, planning and design, then archived as `docs/ai/first-usable-output.zip` with SHA-256 manifest. The initial prompt and output record appear in `03_AI_Evidence.pdf`. Requirements preceded code; subsequent changes are evaluated against tests, not silently rewritten into the first archive.

Implementation follows semantic articles, lists, headings, landmarks and native inputs. No unnecessary package enters the public release. Development dependencies exist only to automate Chromium/Firefox/WebKit, accessibility and content checks. No secret, placeholder identity, fabricated project, exposed document or unused external component is included.

`README.md` documents local serving and deployment; `AGENTS.md` fixes project map, conventions and acceptance criteria. `DEPLOYMENT.md` defines the external launch sequence. The owner explicitly authorized local Git initialization and four thematic commits: requirements/design, implementation, tests/review and final package. The public source repository is `https://github.com/pxxxn4/tsis1`. First four commits appeared remotely before public-launch verification; the fifth covered launch/manual evidence and the sixth synchronizes final reference metadata. `04_Demo.txt` records the exact final commit only after it exists. Public `main` is synchronized only with explicit owner authorization and the remote SHA is checked afterward.

# T5. Multilingual and accessible experience

All essential copy, navigation, language status, button labels, form hints and validation, email body labels and page metadata have three locale values. Technology brands, proper names and verified numbers remain consistent intentionally. Correct language codes are `kk`, `ru`, and `en`; UTF-8 is declared. The Kazakh translation uses Kazakh-specific Cyrillic characters and the static source is valid Unicode.

The default semantic document remains English with JavaScript disabled, and the noscript explanation makes that limitation explicit. The editable form is hidden and its named fields are disabled in that baseline, preventing a native form submit from serializing personal values into a same-origin GET. Only the direct email link stays active. If the locale script fails independently, the same safe form state is kept and mobile navigation returns to the no-JS layout. The layout, all English content and professional links remain available. This progressive-enhancement decision prioritizes robust reading over duplicated pages.

Accessibility relies on native controls, a skip link, one H1 and orderly H2/H3 structure, explicit labels, live language/form statuses, linked error descriptions, `aria-invalid`, first-invalid focus, active states and reduced motion. Browser tests exercise keyboard skip/menu behavior and axe checks run in every language. Automated axe results do not prove every WCAG criterion; independent keyboard/mobile observation remains required.

# T6. Testing, security and quality improvement

## 6.1 Executed result summary

{{TEST_SUMMARY}}

![Implemented desktop English homepage](docs/evidence/desktop-viewport-en.png)

![Implemented mobile Kazakh homepage](docs/evidence/mobile-viewport-kk.png)

![Russian localized validation state](docs/evidence/contact-validation-form-ru.png)

The exact environments, assertions and durations are in `test-results/content-results.json` and `test-results/playwright-results.json`. Screenshots and audit output are under `docs/evidence/`. Automated tests target a real static HTTP server, not a mocked DOM. Where external protocol launches are intercepted in a test, the report says so: detection of a generated `mailto:` is not verification of actual mail delivery.

## 6.2 Requirements and acceptance traceability

The following table maps every acceptance criterion to executable verification. `PASS` is determined from matching machine-readable tests. External/manual/public checks remain separately marked PENDING.

{{TRACEABILITY_STATUS}}

Additional mapping:

| Requirement/non-story criterion | Tests/evidence | External remainder |
|---|---|---|
| NFR-01 responsive/target size | B-08, B-09, screenshots | Repeat on physical mobile/public host |
| NFR-02 usable navigation/persistence | B-04, B-05, B-07, B-23; Tester A public Windows/Chrome run | Manual tasks and persistence observed positively |
| NFR-03 accessibility | B-06, B-09–B-12, B-19 + axe JSON | Screen-reader/manual WCAG judgment PENDING |
| NFR-04 privacy/no trackers | C-09, C-14; B-13, B-16 | Owner approval before launch |
| NFR-05 input/link/resource security | C-10, C-13; B-13, B-15, B-20; PUB-01–08 | Valid ZeroSSL chain observed 6 Dec; header limits/anti-bot documented |
| NFR-06 local performance/budget | B-21, B-24 + JSON | Public mobile Lighthouse PENDING |
| NFR-07 maintainability | C-01–C-05, C-19–C-20; README/AGENTS; six local thematic commits and public `pxxxn4/tsis1` | Latest SHA synchronization is checked against `origin/main`; no additional tag needed because release archives are provided |
| NFR-08 reliability/browser engines | Common local B tests plus public PUB checks on Chromium/Firefox/WebKit | Custom 404 host mapping pending; real Safari/Edge matrix and nonspecific Safari criticism unresolved |

## 6.3 Automated and manual test boundary

The executable suite covers navigation, language switching, metadata, exact content structure, links, four responsive widths, touch controls, keyboard focus, no-JS behavior and disabled-form privacy, missing-locale fallback, error handling, storage failure, form boundaries/special characters, privacy/no external calls, safe destination attributes, browser console/resources, a trilingual 404 including nested missing-path recovery, performance budgets and visual evidence. Common behavioral tests execute on all three Playwright engines; axe, performance and duplicate screenshots execute once in Chromium.

WebKit downloaded for the current macOS target reports a frozen OS-specific build warning; it is useful independent-engine regression but must not be described as testing the latest two versions of desktop Safari. A separate MacBook Air/Safari reviewer supplied a strongly negative subjective evaluation without a reproducible malfunction, so real branded Safari compatibility is not marked as independently confirmed. Concrete symptoms have been requested rather than inventing a defect or hiding the criticism.

**Independent second-person test: COMPLETED for Tester A on public Windows/Chrome.** The reviewer recognized identity and goals, exercised Kazakh/Russian/English switching and refresh persistence, navigation and all three professional links, empty/invalid/valid form states, a real Outlook draft and keyboard operation. Outlook was not used to send anything. LinkedIn's own login wall is documented as an external limitation. Tester A did not personally claim phone coverage. Additional brief iPhone/Samsung positive feedback is recorded only as limited supplementary evidence, while the MacBook Air/Safari negative comment remains unresolved qualitatively. `MANUAL_TEST.md` preserves the scoped results and non-defect analysis.

## 6.4 Defect-and-correction log

{{DEFECT_LOG}}

## 6.5 Security, dependability and backup

The source contains no secret values or authentication. Validation is client-side only because the site sends nothing to an application backend; this is not misrepresented as server-side security. The email recipient is fixed, subject/body are length-limited and percent encoded, direct input is never inserted with `innerHTML`, and no dynamic third-party scripts run. Form-ready state is removed after an edit so an old draft cannot be mistaken for new content. Final review identified and the implementation corrected a no-JavaScript native-GET disclosure path: form controls now begin hidden and disabled, and are enabled only after successful initialization. B-17 forces native submission with test values and verifies that disabled fields serialize no personal data; B-30 independently aborts locale content and verifies the safe fallback. Root-relative 404 assets/recovery links are tested locally through a nested missing route with an actual 404 response. On the live host, however, InfinityFree currently returns its own default `404 Not Found` document and PUB-07 fails on all three engines. An Apache `.htaccess` mapping to `/404.html` has been added for upload; public custom recovery remains pending until that file is present and the public smoke result is green.

A local Git object store now backs the thematic history; an additional private off-machine backup/repository is still recommended before launch. Submission source should contain no `.env`, browser downloads, `node_modules` or account files. Before launch the owner should preserve the release ZIP and source separately, initialize the meaningful Git history, and record the final commit/tag only after actual creation.

# T7. AI workflow and agentic review

Six meaningful AI exchanges are preserved in `03_AI_Evidence.pdf`, including exact prompts and complete responses for requirements, architecture, initial implementation, test review, debugging and independent review. The complete first usable file output is archived separately because the useful output was source code rather than only a chat message.

Tool records use the visible name **OpenCode — Kurumi by Blink** where available. AI output was treated as a reviewable proposal, never as factual authority. Repository context included the assignment requirements, CV-derived facts, explicit privacy decisions, project map, relevant source and executable test outputs.

Accepted, corrected and rejected recommendations are documented below with evidence. At least three accepted suggestions, one corrected suggestion and one rejected suggestion are included; later agent-review actions are inserted after execution.

{{AI_REVIEW_EVALUATION}}

# T8. Deployment, launch evidence and reflection

## 8.1 Release and hosting status

The release file set is `index.html`, `404.html`, `.htaccess` and `assets/`; it requires no build command. `DEPLOYMENT.md` gives the InfinityFree Upload/File Manager sequence and public regression. Uploading repository tests, AI records, local browser binaries or CV files is intentionally excluded.

| Launch evidence | Status |
|---|---|
| InfinityFree account and free subdomain | Complete — `https://pxn4.site.je/` |
| Release available from public host `htdocs` | Confirmed by actual public rendering |
| HTTPS certificate verified | Valid ZeroSSL chain observed through HTTPS/TLS on 6 December 2026 |
| Languages, anchors, assets, forms and mobile layout on public URL | PUB-01–PUB-06 and PUB-08 pass in Chromium/Firefox/WebKit; actual Outlook draft also passed independently |
| Real nested-path custom 404 | **PUB-07 FAILS — server default 404; `.htaccess` upload/retest pending** |
| Public launch screenshots | Captured under `docs/evidence/public-*.png` |
| Independent detailed manual user test | Tester A on Windows/Chrome completed; real Outlook draft, no email sent |
| Public URL, launch date/time and hosting limitations in `04_Demo.txt` | `https://pxn4.site.je/`; public smoke executed 2026-12-06T18:10:04Z; anti-bot/LinkedIn/mail-client/custom-404 limitations recorded |
| Meaningful final commit, public repository and archive | Final SHA recorded in `04_Demo.txt`; public repository `https://github.com/pxxxn4/tsis1`; latest `origin/main` synchronization explicitly verified; ZIP archive provided instead of a required Git tag |
| Definition of Done | NOT YET CLAIMED — public core site, independent manual test and accessible repository are verified; strict-school acceptance, teacher checkpoints and custom-404 configuration remain open |

Observed hosting limitations are a first-visit JavaScript/cookie anti-bot challenge, possible dropping of non-anti-bot query parameters during that redirect, limited response-header control, InfinityFree's current default nested-path 404 document until `.htaccess` is applied, provider availability and mailto dependence on a configured client. LinkedIn may show its own login wall. No custom domain or paid plan is needed.

## 8.2 Public verification evidence

{{PUBLIC_SUMMARY}}

![Actual public English HTTPS homepage](docs/evidence/public-desktop-en.png)

![Actual public mobile Kazakh homepage](docs/evidence/public-mobile-kk.png)

## 8.3 Reflection — public-launch revision

The first useful prompt supplied more than a visual task: identity, Student ID, KBTU program, contacts, interests and backend plans, with a CV and an engineering brief. I therefore framed the work as a traceable project, separating verified facts from generated wording and treating privacy and deployment as requirements.

Requirements gave the project measurable behavior: three complete languages, responsive layouts, keyboard access, safe links and evidence mapping. Planning suggested central content, guarded language storage, safe DOM methods and mailto. I accepted those ideas selectively, rejected a generated identity and invented projects, and kept a semantic English baseline instead of making reading dependent on JavaScript.

Implementation changed the abstract plan into a single-page system with complete English, Russian and Kazakh data, dynamic metadata, responsive navigation, a local email composer and a trilingual error page. The visual system uses original CSS and a request-lifecycle illustration, avoiding photographs, licensing issues and external assets. Separating content, styling and behavior made translation parity and security review practical.

Testing replaced “it works” with executable evidence. Translation-key, source and browser checks covered metadata, language persistence, keyboard focus, mobile menus, responsive widths, malformed and valid input, encoded drafts, storage failure and third-party requests. Findings were fixed and recorded: focus loss, contrast, overflow, test oracles and the no-JavaScript native-GET privacy risk.

Public launch exposed InfinityFree's anti-bot gate: JavaScript and a technical cookie are required before visitors reach the otherwise static site. Public Chromium, Firefox and WebKit checks then confirmed identity, languages, navigation, contact preparation and mobile layout. Another host issue remains: nested missing paths return the provider's default 404. I added an Apache mapping, but it must be uploaded and retested before counting it as working.

Independent Windows/Chrome feedback verified what automation could not: Tester A understood the site, switched languages, used links and validation, navigated with visible keyboard focus and opened a real Outlook draft with the expected subject. Nothing was sent. LinkedIn's own login wall was recorded as an external limitation. Brief iPhone/Samsung approvals are only supplementary signals. A strongly negative MacBook Air/Safari reaction was not hidden, but without a reproducible symptom it is not evidence of a specific malfunction; clarification is still needed.

Immediate next steps are to clarify the Safari criticism, resolve the school's privacy exception, complete teacher supervision, upload and retest the 404 mapping, and measure hosted mobile performance. A public repository must remain separate from local commits. Email composition still depends on a configured client and is not delivery. The main lesson is that useful vibe coding requires precise facts, explicit boundaries, reviewable output, executable tests, real users and honest pending evidence.

*Word-count verification note: this public-launch revision describes only evidence observed by its revision date; it does not pretend that custom 404, teacher supervision, branded Safari coverage or the privacy exception is complete.*

## References and supporting artifacts

1. KBTU Software Engineering, Lesson #14 — TSIS #01 assignment PDF, supplied 6 December 2026.
2. Owner CV and explicit project instructions, supplied 6 December 2026; original CV remains private and is not part of public hosting.
3. Editable design models: `docs/diagrams/*.mmd`; low-fidelity wireframes: `docs/wireframes/*.svg`.
4. Automated source: `tests/`; raw results: `test-results/`; visual/audit evidence: `docs/evidence/`.
5. AI record: `03_AI_Evidence.pdf` and `docs/ai/`.
6. Deployment/manual/supervision checklists: `DEPLOYMENT.md`, `MANUAL_TEST.md`, `SUPERVISION.md`.
7. Public professional links listed in the website; no third-party content was downloaded for the release.
