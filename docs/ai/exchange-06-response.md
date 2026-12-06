## AI-06 — Final agentic review

**Basis:** source inspection and existing evidence only; no files changed and no new regression run. The evidence boundary remains: initial content **25/25 passed**; full second browser run **71 passed/8 failed/8 deliberately skipped**; focused post-fix run **10 passed/2 deliberately skipped**. A complete post-fix regression has not yet occurred.

### 1. Prioritized findings

**Critical: none. High: one.**

#### High — No-JavaScript submission can disclose form contents to the server

`index.html:212–220` defines a form without `action` or `method`, with named fields and `novalidate`. The protective `preventDefault()` exists only in `app.js`’s submit handler (`276–306`). With JavaScript disabled, native submission therefore defaults to a same-origin **GET**, placing name, email and message in the URL/query, browser history and potentially host access logs. This contradicts the unqualified claims that the form does not send to a server and input stays in the browser (`index.html:204, 230–232`; report §2.2).

**Correction:** render the form disabled or hidden in the baseline and enable it only after JavaScript and locale content are initialized. Keep the direct email link prominent. Also move the missing-`portfolioContent` guard (`app.js:309–312`) before wiring interaction: currently a missing locale script leaves a form that eventually throws at `translate(...).replace(...)`. Extend B-17 to prove that no-JS activation cannot issue a data-bearing request.

#### Medium — Nested invalid URLs break the custom 404’s assets and recovery links

`404.html:10–11, 20, 25, 30` uses relative asset and homepage paths. When a host serves this document as the error response for `/missing/nested/path`, those resolve beneath `/missing/nested/`, not the site root. B-22 visits only `/404.html`, so it does not exercise actual `ErrorDocument` behavior.

**Correction:** for the required root-hosted deployment, use `/assets/...` and `/index.html?lang=...#home`. Test a genuinely nonexistent nested URL locally with a suitable static handler and again on InfinityFree.

#### Medium — Verification artifacts are not reliably tied to the current source

`playwright.config.js:36` sets `reuseExistingServer: true`, permitting an old or unrelated process on port 4173 to supply the tested files; this risk has already materialized during debugging. In addition, the focused run overwrote `test-results/playwright-results.json`, so the full second-run machine-readable result is no longer present. `test-results/content-results.json` is currently absent, and B-25 screenshots were not refreshed by the focused run.

**Correction:** use a fresh managed server for recorded verification, preserve timestamped/run-specific JSON, and generate the report only after a complete final content/browser run. Never merge focused passes into a claimed full-suite pass.

#### Medium — “All essential copy” is not yet fully localized

`index.html:213` leaves **“LOCAL ONLY”** in English in every locale; `index.html:166` similarly leaves **“API integration”** untranslated. B-26 checks only elements carrying translation hooks, so its title/report wording about every rendered translation does not establish complete visible localization.

**Correction:** add locale keys and hooks for these strings. Retain genuine brand/protocol names unchanged intentionally; human linguistic review remains necessary.

#### Low — Standalone content checks are not clean-directory safe

`tests/content.test.js:160` writes into `test-results/` without creating it. Thus documented `npm run test:content` can fail after a clean checkout if Playwright has not already created that directory.

**Correction:** create the directory recursively before writing results.

#### Low — The 404 heading lacks language-of-parts markup

`404.html:16` places English, Russian and Kazakh in one `<h1 lang="en">` inheritance context. The language-specific sections below are correct, but the heading can be mispronounced by assistive technology.

**Correction:** mark the Russian and Kazakh fragments with `lang="ru"` and `lang="kk"`, or simplify the H1 to one language.

### 2. Assessment of previously accepted design choices

- **Progressive English no-JS baseline:** architecturally sound and avoids three drifting documents. It preserves substantive reading and direct contact. It is not yet a safe complete fallback because of the native form submission above and inoperative JS-dependent controls.
- **Guarded, allowlisted localStorage:** sound. Both reads and writes are guarded, selection continues in memory, and failures are announced. B-18 supports only the injected local failure scenario, not every browser policy or public-host condition.
- **`textContent`/safe DOM rendering:** sound for avoiding HTML interpretation of locale strings and list items. It does not establish factual accuracy, linguistic quality, or safety if future code changes to HTML insertion.
- **Fixed recipient, percent-encoded mailto and visible fallback:** a sound static privacy trade-off. Consent, validation, fixed recipient and “ready—not sent” wording are appropriate. Tests intercept draft activation; they do not prove mail-client opening, long-URL handling, delivery or receipt.
- **Meta CSP/no external runtime:** sound dependency minimization and useful resource restriction. The local request tests support the current source only. Meta CSP is not equivalent to response headers, cannot supply every directive such as `frame-ancestors`, and does not establish what InfinityFree may inject publicly.
- **Explicit target focus:** sound. Focusing the section after closing the mobile menu prevents hidden focus; Escape restores the toggle, and the skip-link target is programmatically focusable. Focused WebKit success is useful but is not latest-Safari or screen-reader proof.

### 3. Proposed suggestion dispositions

These are recommendations, **not claims that corrections have already been applied**.

**Accept:**
1. Gate form availability on successful initialization and add the no-JS no-request regression. This fixes a concrete privacy violation without changing the static architecture.
2. Make 404 paths root-relative and test an actual nested missing route. This closes a demonstrated recovery-coverage gap.
3. Localize the remaining visible strings through `content.js`; no dependency is needed.
4. Require a fresh test server, preserve run-specific results, then execute and archive the complete final regression.

**Correct before accepting:**
- If strengthening CSP against framing is suggested, do **not** merely add `frame-ancestors` to the meta element: that directive must be delivered as an HTTP response header. Add it only if the host supports headers; otherwise record the limitation rather than claiming clickjacking protection.

**Reasonable optional rejection:**
- Replacing mailto with a server/form SaaS, CMS, authentication, or framework-based contact stack may reasonably be rejected for this release. It adds credentials, spam/abuse concerns and operational complexity contrary to the static/privacy scope. A future separate project could justify it.

### 4. Residual limitations that must remain reported

- No complete final post-fix regression yet; preserve the exact historical counts and focused-run scope.
- Public InfinityFree availability, HTTPS certificate, response headers, host-injected resources/cookies, real 404 behavior, UTF-8 rendering and public performance remain unverified.
- Playwright WebKit is an OS-specific managed build with a frozen-build warning—not latest Safari, physical-device, or universal browser evidence. Current public Chrome/Firefox/Safari/Edge checks remain pending.
- Axe is bounded automated coverage, not WCAG conformance. Independent second-person testing, manual keyboard/mobile and screen-reader judgment remain pending.
- Translation parity is not human validation of Kazakh/Russian quality.
- Mailto construction is not client opening or email delivery; configured-client and potentially long-draft limitations remain.
- Previous-school omission remains a strict-brief deviation requiring explicit teacher acceptance; all teacher checkpoints remain pending.
- Meaningful Git history, final commit/tag/archive and owner reconfirmation of public employer/metric disclosure remain pending.

### 5. Statements not currently supported

- `docs/01_Report.source.md:10` (“VERIFIED LOCAL RELEASE CANDIDATE”) should be qualified as **focused fixes verified; full final regression pending**.
- Report §6.1 and `04_Demo.txt:14` reference result files that are not all currently present; the existing Playwright JSON represents only the focused run.
- `docs/03_AI_Evidence.source.md:9`, `AI-06` verification wording and main report §T7 presently describe six complete preserved exchanges/final regression evidence prospectively. AI-06 prompt/response still need archival, PDFs are not currently present, and no final regression exists.
- AI-06’s “findings applied selectively” must remain future-facing until the corresponding defect/evaluation records and executable evidence actually exist.
- “All essential copy … [has] three locale values” (report §T5) is currently contradicted by the static strings identified above.