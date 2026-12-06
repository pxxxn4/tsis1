# Software Engineering — TSIS #01
## AI Workflow and Agentic Review Evidence

**Student:** Kuanysh Yessimkhan  
**Student ID:** 24B031025  
**Date:** 6 December 2026  
**Tool:** OpenCode — Kurumi by Blink, main coding agent and focused subagents

This document preserves six meaningful AI exchanges and evaluates how their output was used. No model/version label beyond the visible assistant/tool identity is invented. The exchanges are real work records: planning, design, initial implementation, testing, debugging and final agentic review. Personal facts originate from the user and supplied CV, not from generated example content.

## Verification and evidence map

| Exchange | Engineering purpose | Output used / verified against |
|---|---|---|
| AI-01 Requirements & Agile plan | Scope, risks, requirements, stories, backlog, trace strategy | `docs/01_Report.source.md`; C/B tests; corrected rather than copied default and no-JS assumptions |
| AI-02 Architecture & multilingual design | Components, Mermaid, accessibility, storage/mailto design | Current source and diagrams; factual placeholder content rejected; progressive English baseline added |
| AI-03 First usable implementation | Complete initial source files | `docs/ai/first-usable-output.zip`; SHA-256 manifest; later results kept separate |
| AI-04 Independent testing review | Find weak oracles and missing coverage | Expanded C-21–C-25 and B-26–B-30 plus stronger B-06/B-08/B-17–B-22/B-27–B-30 |
| AI-05 Debugging review | Classify defects and validate corrections | Current app/CSS/tests/config; local run and exact environment diagnosis |
| AI-06 Final agentic review | Requirements, security, accessibility and maintainability findings | Exact findings, verified corrections and final regression evidence |

External status is explicit throughout: no public HTTPS URL, teacher approval, second-person feedback or mail-delivery claim is generated. The complete first usable output is a file archive, not truncated chat code. Later archive entries supplement rather than rewrite the initial prompt/output record.

\pagebreak
# AI-01 — Requirements baseline and Agile planning

**Prompt summary:** Provide scope/audience/risks/exclusions, at least 8 functional and 6 non-functional requirements, 6 user stories with Given/When/Then and stable IDs, prioritized backlog and two iterations, using only approved personal facts and marking teacher feedback pending.  
**Output used:** Requirements taxonomy, most factual checks, risk framing and testable acceptance structure.  
**Problems found:** The plan suggested forced Kazakh default, no-JS language links and a 10-character message despite the actual design choosing preference-based default, English no-JS baseline and 20-character minimum.  
**Changes made:** Accepted the engineering structure; corrected those behaviors explicitly; expanded to 10 FR, 8 NFR and 7 stories.  
**Verification:** Report requirements, content tests, browser matrix and traceability table.

## Exact initial prompt

{{EXCHANGE_01_PROMPT}}

## Complete AI response

{{EXCHANGE_01_RESPONSE}}

\pagebreak
# AI-02 — Architecture and multilingual design

**Prompt summary:** Propose sitemap, responsive wireframes, editable use-case/component Mermaid, navigation and language persistence, design trade-offs, accessibility/security and error handling for a static personal site.  
**Output used:** Component separation, localStorage guard, safe DOM methods, native controls, focus/error behavior and mailto fallback logic.  
**Problems found:** The response incorrectly introduced a different person, dummy email, invented projects, JS-dependent body content and example metadata. None of those facts could be published.  
**Changes made:** Rejected all unrelated biographical content; used the owner/CV facts; retained full semantic English HTML and translated it progressively. Mermaid models were adapted to actual sections/components.  
**Verification:** `docs/diagrams/`, index source, C-06–C-25, B-01–B-29.

## Exact initial prompt

{{EXCHANGE_02_PROMPT}}

## Complete AI response

{{EXCHANGE_02_RESPONSE}}

\pagebreak
# AI-03 — First usable implementation

**Prompt summary:** This is the exact owner implementation prompt supplied to the main coding agent, including source-document references and privacy follow-ups.  
**Output used:** A complete static website source, documentation baseline, responsive styles and three-language behavior.  
**Problems found deliberately left visible:** At first-output archive time only JavaScript syntax was checked, not browser/accessibility/deployment correctness.  
**Changes made:** Actual test/debug/review work followed in AI-04 through AI-06; the original files were not retrospectively altered in this archive.  
**Verification:** Full source folder and ZIP below; SHA-256 manifest; subsequent tests record corrections independently.

## Exact initial prompt

{{EXCHANGE_03_PROMPT}}

## Complete implementation-output record

{{EXCHANGE_03_RESPONSE}}

### First-output SHA-256 manifest

```text
{{FIRST_OUTPUT_MANIFEST}}
```

\pagebreak
# AI-04 — Testing and traceability review

**Prompt summary:** Inspect test and implementation files and identify missing or overstated assertions across translations, accessibility, responsive layouts, forms, links, security, privacy, performance and evidence boundaries.  
**Output used:** Concrete test gaps; stronger full-rendered translation/metadata and form/privacy oracles; accurate local/public distinction.  
**Problems found:** Empty/no-op assertion; English substring sampling; insufficient form boundaries and exact mailto verification; missing FR-06/fact coverage; only selected width/language combinations; incomplete graceful-failure and network checks; LCP could be zero; deployment/physical-user checks must remain separate.  
**Changes made:** Added/expanded the named content and browser tests, documented requirement revisions, checked all 12 viewport/language combinations, exact drafts and reserved characters, invalid no-launch behavior, storage/network/privacy metadata and nonzero LCP.  
**Verification:** `tests/content.test.js`, `tests/site.spec.js`, `test-results/*.json`, evidence logs.

## Exact prompt

{{EXCHANGE_04_PROMPT}}

## Complete AI response

{{EXCHANGE_04_RESPONSE}}

\pagebreak
# AI-05 — Debugging and correction review

**Prompt summary:** Given real first-run failures and the corrections already applied, classify product versus test-oracle versus environment defects and inspect for incorrect fixes/new risks.  
**Output used:** Independent analysis of keyboard/focus behavior, mid-animation contrast, noscript assertion, WebKit protocol setup and report boundaries.  
**Problems found:** See the exact response and defect log; a WebKit launch protocol exception is not itself proof of site incompatibility.  
**Changes made:** Accepted only corrections supported by code and reproducible tests. The obsolete local-server process was separately diagnosed after it returned empty responses, then replaced with a fresh managed server. A shell logging variable issue was a harness issue, not a functional test result.  
**Verification:** Exact test rerun output and version record.

## Exact prompt

{{EXCHANGE_05_PROMPT}}

## Complete AI response

{{EXCHANGE_05_RESPONSE}}

\pagebreak
# AI-06 — Final agentic code review

**Prompt summary:** Review the completed release against requirements, security, accessibility and maintainability; distinguish verified defects from optional preferences; provide actionable findings and evaluate accepted/corrected/rejected suggestions without inventing runtime evidence.  
**Output used:** One High privacy finding, nested-route and localization gaps, verification-integrity and clean-install issues were inspected and corrected; CSP framing-header overstatement and unnecessary backend complexity were not introduced.  
**Problems found:** Native no-JS form GET could serialize values; nested 404 URLs broke relative resources; two visible labels lacked translations; reusable server/result persistence and clean-directory setup needed hardening.  
**Changes made:** Form is hidden with disabled named controls until successful initialization; locale failure is safe; 404 paths are root-relative with a nested-response regression; labels are localized; test server is always managed; run-specific JSON is archived; content tests create their output directory; 404 language-of-parts was added.  
**Verification:** Full new content/browser run with archived machine-readable JSON; public/manual/teacher evidence remains pending.

## Exact prompt

{{EXCHANGE_06_PROMPT}}

## Complete AI response

{{EXCHANGE_06_RESPONSE}}

\pagebreak
# Evaluation of agentic suggestions

> Chronology note: the full 79-pass regression completed after AI-04/AI-05 corrections. AI-06 then inspected that code without a new run of its own; its findings led to a further security/localization/recovery revision and a new archived full regression described in this evaluation. Historical counts in each AI response are preserved as they were known to that reviewer, not edited retrospectively.

The following record distinguishes acceptance from verification. “Accepted” means the recommendation was actually applied; “corrected” means a useful idea was changed to fit requirements or evidence; “rejected” means it was deliberately not applied, with a reason. Each entry points to source or executable checks rather than claiming that AI review proves correctness.

{{AI_REVIEW_EVALUATION}}

## AI-use boundary

The AI assisted with planning, design, code, translation structure, debugging and review, but it cannot establish real teacher approval, an external person's observations, certificate validity, public website availability or actual email delivery. Those observations require separate evidence. Kuanysh remains responsible for reviewing facts, translations, source code, submissions and deployment. No telephone number, password, private customer record or hosting credential is included in these exchanges.
