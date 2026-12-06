# InfinityFree deployment and final submission

This checklist separates what is already implemented locally from actions requiring Kuanysh's accounts, teacher or another person. Do not report a step as completed before verifying it.

## 1. Review the release locally

1. Review all three languages, especially Kazakh terminology and personal facts.
2. Confirm that publishing KBTU ID `24B031025`, employment facts, company names, metrics and public contacts remains acceptable.
3. Previous-school information is intentionally hidden by owner choice. Ask the teacher whether this privacy-based deviation is accepted; the strict brief otherwise asks for the school.
4. Do not upload the CV, phone number, private repositories, customer records or hosting credentials.

## 2. Create a meaningful repository history

The owner explicitly authorized local Git initialization and four thematic commits for requirements/design, implementation, tests/review and the final package. Local history does not itself provide a shareable GitHub URL. Create the GitHub remote, inspect `git log`, add the repository URL to `04_Demo.txt` and the report, and record the final commit/tag after the actual release. No push is performed without separate authorization.

## 3. Create the free host

1. Open `https://www.infinityfree.com/` and create/sign in to your own account. Complete any email/CAPTCHA confirmation yourself; never submit this account password in coursework.
2. In **Hosting Accounts → Create Account**, choose a free subdomain, preferably a variant based on `24B031025` or `kuanysh-yessimkhan` (for example `24b031025.freedev.app` if available).
3. Do not buy hosting, a domain or a premium plan.
4. Open **Manage → File Manager**, then enter `htdocs`.

## 4. Upload the release

Upload **the contents, not the parent project folder**, of this release:

- `index.html`
- `404.html`
- `.htaccess` (configures the custom 404 response; enable hidden-file display if needed)
- `assets/css/styles.css`
- `assets/js/content.js`
- `assets/js/app.js`
- `assets/img/favicon.svg`

Keep relative paths exactly as shown. The site's entry must be `htdocs/index.html`. Do not upload `node_modules`, tests, local browser binaries, PDFs, diagrams, this repository or `AGENTS.md` to public hosting unless intentionally publishing the engineering evidence separately.

InfinityFree's File Manager supports uploading files and ZIP extraction depending on its current interface. If using **Upload & Unzip**, first create a ZIP containing only the release files and check that it does not create a nested `htdocs/htdocs` path.

## 5. Enable and verify HTTPS

1. Keep the InfinityFree free subdomain; custom-domain registration is not required.
2. In the host's **SSL Certificates** area, request/install the available free SSL certificate for the subdomain and wait for activation if required.
3. Open the exact `https://…` URL in a private browser window. Resolve certificate errors before submission; do not call a site HTTPS-verified just because an `https://` string was typed.
4. Record the public URL and launch date/time in `04_Demo.txt`.

## 6. Run the public regression

Repeat the scenarios in `MANUAL_TEST.md` against the public URL. Check every language, navigation anchor, asset, external contact link, valid/invalid form behavior, direct `mailto` fallback, 404 recovery and mobile layout. Check that Kazakh `Қ`, `Ғ`, `Ұ`, `І`, `Ө`, Cyrillic text and UTF-8 metadata display correctly.

Take at least these final screenshots:

- public desktop homepage with address bar/HTTPS visible;
- public mobile homepage in Kazakh;
- Russian section and localized validation;
- public contact/privacy area;
- InfinityFree File Manager showing the release in `htdocs`.

Update `01_Report.pdf` with the results and captured evidence; keep `PENDING` only where evidence genuinely remains absent.

## 7. Independent manual test

Ask at least one other person to test without coaching. Record their first name only with permission (or use an anonymous tester ID), date, device/browser, tasks, observations, defects and corrections. The person—not the AI—must supply the feedback. Verify any suggested fix with regression tests.

## 8. Teacher supervision and final package

Use `SUPERVISION.md` for the five real checkpoints. Replace teacher-feedback fields only with actual feedback. Complete the required local/public evidence before claiming Definition of Done.

Final package:

1. `01_Report.pdf`
2. `02_Source` directory or a public/source repository link containing source, `README.md`, `AGENTS.md`, Mermaid diagrams and license notices
3. `03_AI_Evidence.pdf`
4. `04_Demo.txt` with verified HTTPS URL, final commit identifier and honest limitations

Email to `kibo.kz.contact.01@gmail.com` with subject:

`Software Engineering - TSIS #01 - Yessimkhan Kuanysh`

Do **not** send or CC `z.aldamuratov@kbtu.kz`. Do not attach account passwords. The stated deadline is **6 December 2026, 23:59:59**. Review attachment names and test opening every file before sending.
