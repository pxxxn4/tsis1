## Testing review — coverage assessment, not an execution verdict

The planned suite has a strong foundation: translation-shape checks (`C-01`–`C-05`), persistence and URL precedence (`B-04`/`B-05`), local Chromium/Firefox/WebKit projects, mailto interception, storage-failure simulation, no-JS coverage, axe scans, and explicit local performance/asset limits. However, it does **not yet demonstrate every documented requirement or acceptance criterion**. Several test names overstate what their assertions establish.

### Priority gaps and flawed assertions

1. **Requirements and tests are not fully synchronized.**
   - `docs/ai/exchange-01-response.md` **FR-01** specifies Kazakh as the default, while `B-01` codifies an English baseline and `app.js:43-44` falls back to English.
   - **FR-10** specifies a 10–2,000-character message, while `index.html:216`, `app.js:208-210`, and `B-12` implement 20 characters.
   - **FR-08/US-05-AC-2** mentions no-JS language links, whereas `B-17` verifies only the English baseline and `index.html:50` explicitly says switching requires JavaScript.
   
   These need explicit approved requirement revisions or implementation/test changes; passing the current assertions would not resolve the documentary contradictions.

2. **Content acceptance is only sampled, with FR-06 effectively untested.**  
   `C-06`–`C-08` check selected English strings; `C-17` checks only that six learning entries exist. There is no substantive FR-06 assertion for WALLHACK/SkyPAD, its dates, consultancy-only wording, or absence of implementation claims. FR-03–FR-05 also lack systematic checks for all six topics, technologies, ERP modules, migration, Claude Haiku, four staff, dates, hobbies, distinguished foundational skills, and career goal in every language. Add data-driven, fact-by-fact assertions against each locale and the rendered DOM, not substring checks limited to `index.html`.

3. **“Complete” language and metadata tests are not complete.**
   - `B-02` (`tests/site.spec.js:60`) contains `await expect(page.locator("#contact-submit"));` with no matcher; it asserts nothing, and that ID does not exist.
   - `B-01`–`B-03` sample different metadata fields but never verify **title, description, `og:title`, `og:description`, `og:locale`, and `html.lang` together for all three languages**.
   - `C-02` establishes key shape, not non-empty or correct rendered values. Dynamically used strings such as storage messages, draft subjects/bodies, and status text need behavioral coverage.
   
   Add one executable matrix that switches KK → RU → EN and asserts every `[data-i18n]`, `[data-i18n-aria]`, and `[data-i18n-list]` against `portfolioContent`, all pressed states, every metadata field, and localized form/navigation/status output. Test main-navigation activation in every language.

4. **Form tests do not fully prove invalid-input or encoding acceptance.**
   - `B-11`/`B-12` do not install `interceptDraft`; hidden fallback alone does not prove that no mailto activation occurred.
   - Consent-only rejection, empty email/message, whitespace-only input, minimum/maximum boundaries, and each field as the sole invalid field are missing.
   - `B-13` checks only `%26` plus decoded substrings, not the exact subject/body or encoded `?`, `#`, `=`, `%`, `+`, quotes, line breaks, and Unicode. `B-14` checks merely `"subject="`; there is no exact valid English draft.
   - `Object.values(localStorage)` does not verify the expected storage key, and `B-16` does not monitor submission-time requests.
   
   Intercept invalid submissions and assert `__draftHref === ""`; build the complete expected mailto independently with `encodeURIComponent` for all three languages and verify parsed parameters plus raw reserved-character encoding. Assert exact local/session-storage contents, cookies, and absence of HTTP submission requests.

5. **Responsiveness and accessibility claims exceed the assertions.**
   - `B-08` assigns only one language per width rather than all 12 width/language combinations. `expectNoOverflow` detects horizontal bounds, not clipping, overlapping text/controls, or open-menu layouts.
   - `B-09` measures only the language buttons, menu toggle, and hero actions—not opened navigation, contact links, form controls, checkbox, or footer links—and dimensions alone do not prove touch usability.
   - `B-19` is a useful automated axe audit but covers only the default desktop state, not mobile/open-menu or invalid/valid-form states.
   - `B-23` uses `.click()`, not keyboard activation. `B-06` covers only the first few tab stops; no test demonstrates visible focus styling or `aria-current` section updates.
   
   Expand the matrix to 320/375/768/1440 × KK/RU/EN, include open menus and validation states, check overlaps/clipping and every interactive target, use Tab/Shift+Tab/Enter/Space/Escape throughout, and add focused-state style and current-section assertions. Automated axe cannot replace a screen-reader/visible-focus review.

6. **Links, privacy, and graceful failure need stronger oracles.**  
   `B-15` verifies exact social destinations and opener isolation, not that external links resolve. `C-18` is a static anchor regex; `B-22` checks recovery hrefs without following them despite calling them “working.” Click every internal/recovery link and assert a unique target and resulting location; verify public external destinations separately after deployment.  
   `C-09`/`C-14` inspect limited HTML/content patterns, not all release files, CSS URLs, JavaScript-initiated connections, `404.html`, or submission behavior. Add a release-tree scan for known private values/secrets and external dependencies. Extend `B-18` to assert no `pageerror` and continued navigation/form operation with storage blocked. Extend `B-20` with console-error and `requestfailed` listeners across all major interactions.

7. **Browser and performance evidence remain local and incomplete.**  
   `playwright.config.js:28-31` provides valuable engine coverage, but Playwright Chromium/WebKit are not evidence for the latest two releases of branded Chrome, Safari, and Edge, and nothing here tests InfinityFree. Record actual browser versions and perform the deployed branded-browser matrix separately.  
   `B-21` honestly labels its output local and unthrottled, but it does not satisfy FR/NFR-06’s mobile Lighthouse ≥90 requirement. Its `lcp < 2500` assertion also allows a missing LCP observation represented by `0`; require `lcp > 0`. Add a documented mobile-throttled Lighthouse run, retain its score/configuration, and distinguish source-byte `B-24`, transferred-byte `B-21`, and deployed-transfer evidence.

### Evidence boundaries

The second-person activities in `MANUAL_TEST.md` must be performed by a real, uncoached tester; no automated test, screenshot, or AI review substitutes for that evidence. InfinityFree/HTTPS acceptance likewise requires a separately executed public regression after actual deployment: verified certificate, deep links/refresh, assets and 404 handling, UTF-8 metadata, every language/form path, and public screenshots. No deployment, mail delivery, manual feedback, or teacher approval should be inferred from this suite.

### Proposed requirements-to-test traceability summary

| Requirement area | Existing anchors | Required completion |
|---|---|---|
| FR-01/FR-09 | `C-01`–`C-05`, `C-15`, `B-01`–`B-05` | Full rendered/dynamic language and metadata matrix; resolve default/no-JS requirement wording |
| FR-02–FR-07 | `C-06`–`C-11`, `C-17`, `B-01`, `B-03`, `B-15` | Fact-by-fact trilingual assertions, FR-06 coverage, public external-link verification |
| FR-08, NFR-01–03 | `C-12`, `C-18`, `B-06`–`B-10`, `B-17`, `B-19`, `B-23` | Full keyboard/visible-focus/current-section, all viewport-language/state combinations, manual accessibility review |
| FR-10, NFR-04–05 | `C-09`–`C-14`, `C-16`, `B-11`–`B-18`, `B-20` | Boundary/invalid no-launch matrix, exact mailto, submission privacy, release scan, deployed HTTPS |
| NFR-06 | `B-16`, `B-21`, `B-24` | Valid nonzero LCP evidence plus throttled mobile Lighthouse and hosted measurements |
| NFR-07–08 | `C-19`/`C-20`, `B-04`/`B-05`, `B-17`, `B-20`, `B-22` | Documentation review; versioned local matrix and real deployed browser/InfinityFree regression |
