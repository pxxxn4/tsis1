## Accepted and implemented

| ID | Suggestion and source | Reason and actual implementation evidence |
|---|---|---|
| A-01 | Separate practical versus foundational claims (AI-01) | Prevents inflated abilities. Dedicated skill sections, learning disclaimer and C-22/C-25 checks implement it. |
| A-02 | Guard localStorage and preserve language in memory on failure (AI-02) | Storage can be disabled. `storedLanguage`/applyLanguage catches failures; B-18 forces SecurityError and verifies language, navigation and no exception. |
| A-03 | Never claim a static mail draft is delivered; provide fallback (AI-01/AI-02) | Consent text, ready status, direct address and draft anchor explicitly distinguish composition from sending. B-13/B-14/B-28/B-29 verify exact local behavior; delivery remains untested/unclaimed. |
| A-04 | Safe DOM rendering and isolated external links (AI-02) | All translations and list values use `textContent`/attributes; new-tab links use `noopener noreferrer`; CSP/no-referrer and fixed recipient constrain behavior. C-10/C-13/B-13/B-15/B-16/B-20 provide verification. |
| A-05 | Strengthen sampled tests and state combinations (AI-04) | Added full rendered-locale/metadata matrix, 12 viewport/language combinations, exact RFC-style percent encoding, max/min/whitespace/consent cases, no-launch/no-request checks, mobile/error axe states and release-tree private/secret scan. |
| A-06 | Treat Playwright protocol failure as environment issue (AI-05) | Pinned matching runner/browser builds instead of hiding WebKit or calling the site incompatible. Recorded engine versions and kept real Safari caveat. |
| A-07 | Keep nonzero performance observation and distinguish source versus transferred bytes (AI-04/AI-05) | B-21 requires LCP >0 and <2500 plus CLS<0.1; B-24 is a separate source-byte check. Evidence JSON says local/unthrottled and not hosted Lighthouse. |
| A-08 | Align dependency engine contract (AI-05) | Node requirement raised to the version required by current axe dependency; test docs changed consistently. |

## Corrected rather than copied

| ID | Original suggestion | Correction, reason and evidence |
|---|---|---|
| C-01 | AI-02 tended toward JavaScript-rendered meaningful content plus only a noscript note | Retained the central locale controller but kept full semantic English HTML, headings, projects and direct contacts. This supplies better graceful failure than the draft; B-17 explicitly verifies it. Only language switching/form behavior requires JS. |
| C-02 | AI-01 set a 10-character message minimum while the implemented UX/copy used 20 | Corrected the requirement baseline to the deliberate 20–2000 contract instead of loosening validation to make tests pass. Added B-27/B-29 and all locale error strings. Native maxlength alone is not the sole defense; application max checks exist. |
| C-03 | AI-02 included another identity, example email and invented task/library projects | This was not a usable personal fact or harmless placeholder. All such identity/content was rejected and replaced with owner/CV-verified Astral, WALLHACK, skill, hobby and career facts. No Ayan/dummy identity remains in public source. |
| C-04 | Mobile navigation originally only closed the menu | Preserved the simple native-link design but corrected focus movement to the target section, because hiding the currently focused link loses keyboard context. B-23 uses Enter and target-focus assertions. |
| C-05 | Animation-only contrast response was insufficient (AI-05 warning) | In addition to removing opacity transitions, corrected the separate static experience-index color. The final focused axe run covers all locales and interactive/error states instead of only the hero. |

## Rejected or consciously deferred

| ID | Suggestion | Why rejected/deferred without violating the brief |
|---|---|---|
| R-01 | Force Kazakh as every visitor's default (AI-01 draft) | Rejected the forced-default mechanism while retaining full Kazakh equivalence. Explicit URL/user choice then browser preference then English is less presumptive. HTML lang/metadata remain correct; B-01–B-05 verify it. |
| R-02 | Replace three visible language buttons with a native select merely for consistency | Rejected for this small fixed set: buttons give one visible touch/keyboard interaction with `aria-pressed`; no custom listbox is introduced. B-06/B-26 and target tests support usability. |
| R-03 | Add server-side form handling, accounts or a database to appear more “backend” | Rejected as unnecessary scope and risk. The brief is a personal static website, not a cosmetic backend demo. A truthful mailto flow avoids submissions, secrets and superficial authentication. Its mail-client limitation is explicit. |
| R-04 | Call Playwright WebKit evidence “latest Safari compatibility” or claim full WCAG/translation quality | Rejected as overstated evidence. Report retains frozen-OS browser warning, real-browser/physical-device checks and native-speaker/manual review as pending. Automated binding does not prove linguistic quality. |

Response agentic review AI-06 is included after this base evaluation. Any subsequent accepted/corrected/rejected item from AI-06 was appended only after inspection and verification; no finding was treated as self-proving merely because an agent produced it.

## Final AI-06 dispositions after its initial historical review

| ID | Disposition | Applied result and verification |
|---|---|---|
| A-09 High | **Accepted:** eliminate no-JS native form disclosure | Added baseline hidden form plus disabled name/email/message/consent/submit; safe early content-failure return. B-17 forces native submit with inserted values and observes empty FormData/no leak in URLs; B-30 aborts locale data while English reading/navigation/direct contact continue. Final full matrix passes. |
| A-10 | **Accepted:** root-relative robust 404 | `/assets/…` and `/index.html?lang=…` now work when the 404 document is served from a nested missing URL. B-22 checks a real 404 response, computed CSS and activated root recovery. Public host 404 remains separately pending. |
| A-11 | **Accepted:** localize remaining visible operational labels | `LOCAL ONLY` and API-integration text now resolve through the same locale objects; B-26 covers every hooked rendered string/list/ARIA label and metadata value in all three languages. |
| A-12 | **Accepted:** enforce evidence integrity and clean output setup | Fresh managed test server is mandatory, run-specific JSON is archived separately, and the document builder rejects fewer than 30 B scenarios. Content tests create the output directory recursively. Full final run contains 82 PASS/0 FAIL/8 intentional skips. |
| C-06 | **Corrected:** clickjacking directive proposal | No `frame-ancestors` was added to meta CSP, because it must be an HTTP response header. The report does not claim that protection; host-header inspection remains a deployment limitation. |
| R-05 | **Rejected for this release:** framework/SaaS/CMS/contact backend complexity | No credentials, spam surface or server collection were added merely to appear sophisticated. Static encoded mailto remains the scoped trade-off, with configured-client/long-URL/delivery limitations intact. |
| D-18 | **Corrected after final-review regression:** deterministic fragment activation and navigation wait | Shared focus/history handler fixed skip/mobile interaction timing; test waits a real next navigation instead of the already loaded old state. Focused 9/9 and full final 82/82 executed checks pass. |

No Critical issue was reported by AI-06. Its one High issue (native form disclosure) and all listed Medium/Low implementation findings were addressed and re-run. No AI review is used to claim human translation perfection, full WCAG compliance, latest branded Safari/device coverage, real HTTPS behavior or mail delivery.
