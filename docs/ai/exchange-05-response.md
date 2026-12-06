## Debugging assessment

This assessment uses the current source and the preserved first-run axe evidence. **No outcome is attributed to the second run currently executing.**

### 1. Classification of the original findings

| Check | Classification | Rationale |
|---|---|---|
| **B-06 skip link** | **Test-oracle defect** | Starting at `#home` changes the browser’s sequential-focus starting position, so the test could not assume that the first Tab would reach the skip link. Removing the fragment for this test (`site.spec.js:99`) establishes the intended initial condition. It does not demonstrate that the original skip-link markup was broken. |
| **B-17 no JavaScript** | **Test-oracle defect** | The raw `<noscript>` element was the wrong assertion target. Its rendered paragraph is `.noscript-note`. The corrected selector (`site.spec.js:264`) tests the user-visible fallback; the original product behavior was present. |
| **B-23 mobile-menu focus** | **Product defect**, subsequently tested with a better keyboard oracle | Closing a menu while keyboard focus remains on a descendant that becomes `display:none` produces lost/invisible focus. That is a genuine keyboard usability problem. Enter, rather than pointer activation, is the appropriate test for a link’s keyboard behavior. |
| **B-19 axe contrast** | **Mixed test-synchronization issue and product defect** | Many reported hero/system-card colors were dimmed versions of the declared colors, consistent with axe measuring during the entrance opacity animation. That made the audit timing-sensitive. However, the first-run evidence also contains **two static `.experience-index` failures**: `#46564f` against `#0e1620`, ratio **2.34:1**, below the required **3:1** for that large text (`axe-en.json:499–565`). Those are not explained by the hero animation. |
| **B-21 local performance** | **Test-oracle weakness, not an observed product failure** | With `__lcp` initialized to zero, an assertion checking only `lcp < 2500` could pass when LCP was never observed. Adding `lcp > 0` (`site.spec.js:347`) correctly closes that false-pass path. |
| **WebKit `Page.overrideSetting: Unknown setting: PushAPIEnabled`** | **Tool/environment defect** | This is a Playwright client/browser protocol mismatch during page setup, not an exception emitted by the website. It must not be recorded as WebKit incompatibility in the portfolio. |

C-01–C-20 passed in the first execution and require no failure classification.

### 2. Current corrections and remaining risks

- **Skip-link correction:** The clean starting URL is correct. The new activation handler (`app.js:160–165`) and existing `<main id="main-content" tabindex="-1">` provide deterministic post-activation focus. B-06 now also checks the subsequent Tab destination, which is meaningful.
- **No-JS correction:** Correct and minimal.
- **Mobile navigation correction:** The click handler covers both pointer activation and the browser-generated click from keyboard Enter. Closing first and then focusing the target in `requestAnimationFrame` (`app.js:136–145`) addresses the hidden-focus defect. Escape still returns focus to the toggle. The revised B-23 is a valid regression test.
- **Entrance animation:** Removing opacity from `enter` is a reasonable stabilization/accessibility change, and reduced-motion behavior remains intact. **It does not resolve the independent `.experience-index` contrast defect**; `styles.css:262` still uses `var(--line-strong)` with the same failing colors. Do not describe B-19’s product work as complete based only on the animation change.
- **Dependency pin:** `@playwright/test`, `playwright`, and Playwright’s **nested** `playwright-core` are all 1.56.1, so the normal runner has a matching client/core pair. However, the lockfile also contains top-level `playwright-core` 1.65.2 as Axe’s automatically installed peer. Therefore, do not claim that the installation contains only one Playwright-core version. Additionally, resolved `@axe-core/playwright` 4.14.1 requires Node **≥22.12.0**, while `package.json` advertises Node **≥20**; this is a clean-install/reproducibility risk requiring alignment.

The new boundary, privacy and translation tests are generally useful. B-26 proves binding against the same content source used by the application; it does **not independently validate linguistic quality**.

### 3. Further debugging only where warranted

1. After the active run finishes, isolate B-19’s remaining nodes. Re-run axe after finite entrance animations have completed, or under reduced motion, and confirm the `.experience-index` computed colors. Correct that text color to at least 3:1; do not suppress the contrast rule or discard those nodes as animation artifacts.
2. Verify the effective runner and browser revisions using `npx playwright --version`, Playwright’s executable paths, and recorded `browser.version()` values. Also resolve the Axe/Node engine mismatch before relying on a clean `npm ci`.
3. If WebKit still fails after version alignment, run only B-01 serially with tracing. Test `about:blank` before the homepage: failure on blank-page setup indicts the harness; a homepage-only failure warrants collecting `pageerror`, failed requests and a minimal reproduction. Do not respond merely by increasing timeouts.

### 4. Timeout versus website incompatibility

An **environment timeout** is expiry during server startup, browser launch, protocol connection, page creation, or an overloaded/aggregate test deadline. It is not, by itself, evidence that the website is incompatible with that browser. The phase, stack and trace must identify where time expired.

Website incompatibility requires reproducible site-controlled misbehavior in a supported, matching browser environment—ideally with a browser/page exception, incorrect rendering or interaction, or manual confirmation. Neither a generic `TimeoutError` nor `Page.overrideSetting` satisfies that standard.

### 5. Defensible report claims

Once supported by completed results, the report may claim:

- the specifically listed content checks passed;
- selected behaviors passed in the recorded Playwright-managed Chromium/Firefox/WebKit versions;
- axe reported no violations **for the exact tested Chromium states and selected WCAG tags**, if that is the final observed result;
- local, unthrottled transfer/DOM/LCP/CLS measurements met the stated thresholds, with LCP explicitly observed;
- valid input and consent construct the expected encoded `mailto:` without HTTP submission.

It must **not** claim full WCAG conformance, manual screen-reader accessibility, correctness of human translation, Safari/real-device coverage, universal browser compatibility, hosted or field Core Web Vitals, email client opening/delivery, or successful public HTTPS deployment. Mail delivery, deployment evidence, teacher checkpoints and independent manual testing remain unproven unless separately evidenced. The second run’s pass/fail status must remain unstated until its results are inspected.
