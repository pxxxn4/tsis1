# Independent manual test record

Status: **COMPLETED for the required detailed independent test (Tester A).** Additional brief feedback is recorded separately and is not presented as full checklist coverage.

Evidence source: user-supplied reviewer observations from 6 December 2026. Names are replaced with tester IDs in the public report; profanity/subjective phrasing is summarized neutrally. The owner should retain the original messages privately as corroboration. No feedback was generated or rewritten to create a result that the reviewers did not express.

## Execution environment

Public URL: **https://pxn4.site.je/**  
Hosting anti-bot behavior was encountered; other people may need JavaScript and the host's technical cookie on their first visit before reaching the site. This is an InfinityFree limitation, not authentication for the portfolio.

Detailed independent tester: **Tester A** (anonymized)  
Date: 6 December 2026 (feedback supplied with the report batch)  
Device/OS/browser: computer, Windows, Google Chrome  
Exact Chrome and Windows versions: not provided  
Test coaching/source data: reviewer used the supplied harmless name, email and long test message; no real sensitive values or passwords were needed.

## Detailed rubric results — Tester A

| Test | Actual observation from reviewer | Result | Evidence / follow-up |
|---|---|---|---|
| MT-01 Identity and goal | Immediately recognizable as Kuanysh Yessimkhan's portfolio, KBTU and backend development. Activities, technologies and past projects are visible. | PASS | No identity/navigation ambiguity reported |
| MT-02 Three languages | Switched ҚАЗ / РУС / EN. Text, menus, input labels and form errors change together; selected language remains after refresh. | PASS | Covers localization and persistence on public host |
| MT-03 Navigation and external links | Education, experience, projects and contact navigation works. GitHub and Telegram open. LinkedIn also opens, but full viewing asks for a LinkedIn login. | PASS with external limitation | LinkedIn's own optional login wall is not a broken portfolio link and not a portfolio authentication claim |
| MT-04 Invalid form | Empty form clearly requests name, email, message and consent. Invalid email and insufficient message are rejected with reasons. | PASS | Localized inline validation observed |
| MT-05 Valid form and mail client | With the supplied test values and consent, Outlook opened a draft with subject “Сообщение с портфолио — Test Visitor”. Reviewer sent nothing. | PASS | Actual mail-client draft opening, beyond automated mailto interception |
| Outlook close action | The remote/testing instrument could not close Outlook due to its access limitation; the draft must be closed manually by the reviewer. | NOT A SITE FAILURE | No email was sent; no website code change is needed for the tool's Outlook permission limitation |
| MT-06 Mobile layout | Not personally performed by Tester A. | NOT CLAIMED FOR TESTER A | Other brief device feedback and the independent public browser smoke are recorded separately |
| MT-07 Keyboard/accessibility | Tab and Enter work; the currently selected control/element is visible. | PASS | This is direct reviewer keyboard observation, not only axe output |
| MT-08 Privacy statement and custom 404 | Not explicitly covered in Tester A's returned observations. | NOT CLAIMED FOR TESTER A | Public automated nested-404 check is separate; no invented manual result |

Reviewer summary: the website is understandable; main actions work and sections/forms are not difficult to use. This detailed report satisfies the assignment's requirement for real independent user testing at least once. It does not make every listed device/browser verified.

## Additional brief independent feedback (not full rubric coverage)

| Tester/environment | Supplied observation | Evidence strength and limitation |
|---|---|---|
| Tester B — iPhone 13 | Brief positive statement equivalent to “normal/works”. | Useful supplementary positive signal; no individual steps, detailed observations, Safari version or date-specific defect evidence supplied. Not counted as a full accessibility rubric. |
| Tester C — Samsung S3 | “Everything works well”, plus a compliment. | Useful supplementary positive signal; lack of detailed steps prevents claiming every requirement or every browser feature. |
| Tester D — MacBook Air, Safari | Strongly negative subjective evaluation focused on the site being AI-generated / its quality, without naming a reproducible malfunction. | **Unresolved qualitative criticism, not hidden and not converted into a fabricated defect.** A concrete action, URL, screenshot, console message or behavior must be obtained before a technical correction is assigned. This message is not evidence that Safari works. |
| Tester E — Nothing Phone 4 Pro | Environment only, no substantive result in the supplied text. | No test outcome can be inferred; remains unverified unless actual tasks and observations are returned. |

## Follow-up required for negative nonspecific review

Ask Tester D for one specific example: what was opened, what was expected, what happened instead, and a screenshot/error where applicable. Distinguish disliked AI-assisted writing/visual style from a functional, accessibility or content-accuracy defect. If the issue is misleading personal content or an actual broken interaction, turn it into a defect with severity and regression evidence. If Safari fails to render, that takes priority over reclassifying the comment as mere taste.

## Defects, limitations and actions

| ID | Observation / finding | Analysis and action | Status |
|---|---|---|---|
| D-MT-01 | LinkedIn requests login for fuller viewing | Expected third-party policy. The public professional link itself opens; no forced LinkedIn login is added to the portfolio. | External limitation documented; no site defect |
| D-MT-02 | Outlook draft could not be closed through an external testing tool, though the draft itself opened correctly | Tool/Outlook access limitation; manual close is by design and no message was sent. | Not a site defect; manual close instruction retained |
| D-MT-03 | MacBook Air/Safari negative overall evaluation | No reproducible problem supplied. Request a concrete example rather than inventing a code defect or dismissing the feedback. | Clarification PENDING; real Safari manual verification not claimed |

## Independent public browser smoke (separate from human review)

`docs/evidence/public-smoke-results.json` and `public-smoke.log` record read-only automated checks performed after this feedback against the live HTTPS host. They check public anti-bot completion, identity, language switching/persistence, navigation/destinations, validation and unsent encoded drafts, mobile layout/menu, and a real nested 404 on the public host. Chromium, Firefox and WebKit smoke results are reported separately from human detailed feedback and from latest branded Safari/device observations.

## Final honest assessment

- Required second-person manual testing: **completed through Tester A's detailed Windows/Chrome run**.
- Useful additional device signals: present for iPhone 13 and Samsung S3, but limited to the comments actually supplied.
- Safari: **negative feedback is unresolved and cannot be marked PASS**; a specific malfunction has not been reported either.
- Teacher checkpoints, the strict previous-school requirement/explicit privacy acceptance, and public repository/tag evidence remain separate items.
