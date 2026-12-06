# Agent instructions

## Scope

This is Kuanysh Yessimkhan's original personal portfolio for KBTU Software Engineering TSIS #01. It is a static, InfinityFree-compatible site. All public claims must remain truthful and based on the supplied CV or explicit owner confirmation.

## Commands

- Serve locally: `npm run serve` (Python 3 required), then open `http://localhost:4173`.
- Install development tools with Node.js 22.12+: `npm install`.
- Run all automated tests and preserve both evidence files in the right order: `npm run verify` (browser suite first, then content checks).
- Run content parity checks only: `npm run test:content`.
- Rebuild report PDFs only after a full 30-scenario browser run: `npm run docs` (create `.venv` and install `reportlab pillow`; see `scripts/build_documents.py`).
- Rebuild safe source/public ZIPs and checksums: `npm run package` after PDFs/tests are current.

Do not install runtime dependencies: the published website needs only `index.html`, `404.html`, `.htaccess`, and `assets/`.

## Structure and conventions

- `index.html`: semantic English baseline and progressive-enhancement hooks.
- `assets/js/content.js`: complete English, Russian and Kazakh content; the source of truth for translations.
- `assets/js/app.js`: language switching, mobile navigation, progressive reveal and contact-form validation.
- `assets/css/styles.css`: responsive design using custom properties and system fonts.
- `tests/`: automated Playwright and content tests.
- `docs/`: diagrams in editable Mermaid source, wireframes, report source and evidence.
- `scripts/`: deterministic document/asset generation.

Use two-space indentation in HTML/CSS/JS. Keep content in `content.js`, presentation in CSS, and behavior in `app.js`. Do not add trackers, cookies, external fonts, secrets, phone numbers, street addresses, grades or private documents. Do not invent deployment, teacher-supervision or manual-user evidence; mark external evidence `PENDING` until it exists.

## Acceptance criteria

- English, Russian and Kazakh have complete key parity and correct page metadata.
- All main navigation and form messages work in every language.
- Keyboard navigation, visible focus, semantic landmarks and reduced motion are preserved.
- No horizontal overflow at 320, 375, 768 or 1440 CSS pixels.
- Contact form validates locally and only creates a `mailto:` URL after valid input and consent. Without successful JS/locale initialization it stays hidden with all named controls disabled so native submission cannot serialize personal input.
- The site has no runtime network dependencies and no browser-console errors.
- Source references and traceability remain synchronized with tests and actual results.

Before submitting, replace all deployment-related `PENDING` fields with verified public HTTPS evidence and obtain the required teacher checkpoints and independent manual test.
