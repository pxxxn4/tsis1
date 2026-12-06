# Kuanysh Yessimkhan — personal portfolio

An original, accessible, three-language personal website built for KBTU Software Engineering TSIS #01. The release itself is dependency-free: semantic HTML, CSS and vanilla JavaScript. It can be uploaded directly to InfinityFree `htdocs`.

## Public content

- KBTU education and selected learning areas
- Professional experience and learning projects
- Technical skills, interests and backend-focused career plans
- Public contact links and a transparent privacy statement

Personal claims come from Kuanysh's CV and explicit instructions. The phone number and precise location are intentionally excluded. Previous school is omitted at the owner's request; this is an explicit scope deviation requiring teacher acceptance.

## Languages and accessibility

English (`en`), Russian (`ru`) and Kazakh (`kk`) cover content, navigation, form validation and page metadata. Language preference is stored locally, never transmitted. The site includes semantic landmarks, keyboard navigation, visible focus, responsive navigation, reduced-motion support and a no-JavaScript English baseline. Without successful JavaScript/locale initialization, the form and all named controls remain hidden/disabled; direct email stays available and native form submission cannot serialize personal input.

## Run locally

```sh
python3 -m http.server 4173
# open http://localhost:4173
```

No install or build step is needed to run or publish the site.

## Automated verification

Development-only tests use Node.js 22.12+ and Playwright:

```sh
npm install
PLAYWRIGHT_BROWSERS_PATH="$PWD/.playwright-browsers" npx playwright install chromium firefox webkit
PLAYWRIGHT_BROWSERS_PATH="$PWD/.playwright-browsers" npm run verify
```

Test evidence is generated under `test-results/`; selected desktop/mobile screenshots are copied into `docs/evidence/` by the test configuration. Browser automation verifies behavior, but does not replace the required independent manual test.

## Rebuild PDFs and archives

```sh
python3 -m venv .venv
.venv/bin/python -m pip install reportlab pillow
npm run docs
npm run package
```

`InfinityFree-release.zip` contains only public static files at the correct archive root. `02_Source.zip` contains source, editable diagrams, tests, documentation and licenses without `.git`, virtual environments, dependency caches or browser binaries. `SHA256SUMS.txt` is regenerated with the package.

## Publish on InfinityFree

Upload **the contents** of `index.html`, `404.html`, `.htaccess` and `assets/` into `htdocs`. The `.htaccess` maps InfinityFree/Apache's default 404 response to the local `404.html`; verify the real public behavior after uploading it. Do not upload `node_modules`, tests, the CV, this repository's evidence PDFs or any credentials. Configure and verify the free subdomain's HTTPS/SSL, then test every language and contact path from the public URL.

See `DEPLOYMENT.md` for detailed steps.

## Submission package

- `01_Report.pdf`: requirements, design, traceability, executed automated checks and clearly marked pending external evidence
- `03_AI_Evidence.pdf`: preserved AI exchanges and evaluation
- `04_Demo.txt`: public URL and release metadata; remains `PENDING` until actual deployment
- `docs/`: editable diagram sources, wireframes and machine-readable evidence

## Reuse and licenses

Website source code is released under the MIT License in `LICENSE`. Personal identity and biographical text are not permission to impersonate or reuse private facts. No stock photos, third-party UI components, web fonts, analytics or runtime libraries are used. Development tools retain their own licenses; see `THIRD_PARTY_NOTICES.md`.

## Known limitations

The static contact form opens the visitor's email application; it does not deliver or store messages itself. A preconfigured email application is therefore required. A previous school is not published due to the owner's privacy choice. Public deployment, teacher checkpoints and independent manual-user results must be added only after they really occur.
