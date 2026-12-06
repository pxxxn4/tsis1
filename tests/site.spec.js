import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";

const basePath = "/?lang=en#home";

async function expectNoOverflow(page) {
  const result = await page.evaluate(() => ({
    viewport: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    offenders: [...document.querySelectorAll("body *")]
      .filter((element) => {
        const style = getComputedStyle(element);
        const rect = element.getBoundingClientRect();
        return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && (rect.right > window.innerWidth + 1 || rect.left < -1) && !element.classList.contains("sr-only") && !element.classList.contains("skip-link");
      })
      .slice(0, 8)
      .map((element) => `${element.tagName}.${element.className}`)
  }));
  expect(result.scrollWidth, JSON.stringify(result)).toBeLessThanOrEqual(result.viewport + 1);
  expect(result.offenders, JSON.stringify(result)).toEqual([]);
}

async function chooseLanguage(page, language) {
  await page.locator(`button[data-lang="${language}"]`).click();
  await expect(page.locator("html")).toHaveAttribute("lang", language);
}

async function interceptDraft(page) {
  await page.evaluate(() => {
    window.__draftHref = "";
    if (!window.__draftInterceptor) {
      window.__draftInterceptor = true;
      document.addEventListener("click", (event) => {
        const link = event.target.closest?.("#mail-fallback");
        if (link) {
          event.preventDefault();
          window.__draftHref = link.href;
        }
      }, true);
    }
  });
}

test("B-01 FR-02/FR-09: English baseline, identity, metadata and one H1", async ({ page, browser }, testInfo) => {
  const versions = fs.existsSync("docs/evidence/browser-versions.json") ? JSON.parse(fs.readFileSync("docs/evidence/browser-versions.json", "utf8")) : {};
  versions[testInfo.project.name] = browser.version();
  fs.writeFileSync("docs/evidence/browser-versions.json", JSON.stringify(versions, null, 2));
  await page.goto(basePath);
  await expect(page).toHaveTitle("Kuanysh Yessimkhan — Backend developer");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toContainText("Backend systems.");
  await expect(page.locator("#education")).toContainText("24B031025");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /third-year KBTU/);
});

test("B-02 FR-01/FR-09: complete Kazakh switch including controls and metadata", async ({ page }) => {
  await page.goto(basePath);
  await chooseLanguage(page, "kk");
  await expect(page.locator("#hero-title")).toContainText("Бэкенд-жүйелер.");
  await expect(page.locator(".site-nav")).toContainText("Білім");
  await expect(page.locator(".form-submit")).toBeVisible();
  await expect(page.locator(".form-submit")).toContainText("Пошта бағдарламасын ашу");
  await expect(page).toHaveTitle("Kuanysh Yessimkhan — Бэкенд-әзірлеуші");
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", "kk_KZ");
  await expect(page.locator('button[data-lang="kk"]')).toHaveAttribute("aria-pressed", "true");
});

test("B-03 FR-01/FR-09: complete Russian switch and factual content", async ({ page }) => {
  await page.goto(basePath);
  await chooseLanguage(page, "ru");
  await expect(page.locator("#hero-title")).toContainText("Backend-системы.");
  await expect(page.locator("#education")).toContainText("ВТиПО");
  await expect(page.locator("#experience")).toContainText("1 446");
  await expect(page).toHaveTitle(/Backend-разработчик/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /Портфолио/);
});

test("B-04 FR-01/NFR-02: explicit language persists without changing the section hash", async ({ page }) => {
  await page.goto("/?lang=en#projects");
  await chooseLanguage(page, "kk");
  await expect(page).toHaveURL(/lang=kk#projects$/);
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "kk");
  await expect(page.locator("#projects-title")).toHaveText("Таңдалған жұмыстар");
});

test("B-05 FR-01/NFR-08: explicit shared URL language takes priority", async ({ page }) => {
  await page.goto(basePath);
  await chooseLanguage(page, "kk");
  await page.goto("/?lang=ru#experience");
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");
  await expect(page.locator("#experience-title")).toHaveText("Опыт работы");
  await expect(page).toHaveURL(/#experience$/);
});

test("B-06 FR-08/NFR-03: skip link, visible keyboard focus and main-content target", async ({ page }, testInfo) => {
  const nextControl = testInfo.project.name === "webkit" ? "Alt+Tab" : "Tab";
  await page.goto("/?lang=en");
  await page.keyboard.press(nextControl);
  await expect(page.locator(".skip-link")).toBeFocused();
  const focusStyle = await page.locator(".skip-link").evaluate((element) => ({ width: getComputedStyle(element).outlineWidth, style: getComputedStyle(element).outlineStyle }));
  expect(parseFloat(focusStyle.width)).toBeGreaterThanOrEqual(2);
  expect(focusStyle.style).toBe("solid");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content/);
  await expect(page.locator("#main-content")).toBeFocused();
  await page.keyboard.press(nextControl);
  await expect(page.locator(".hero-actions .button")).toBeFocused();
});

test("B-07 FR-08/NFR-01: mobile menu opens, closes by Escape and returns focus", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/?lang=en");
  await expect(page.locator("#primary-navigation")).toBeHidden();
  await page.locator("#menu-toggle").click();
  await expect(page.locator("#menu-toggle")).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#primary-navigation")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#primary-navigation")).toBeHidden();
  await expect(page.locator("#menu-toggle")).toBeFocused();
});

test("B-08 NFR-01/NFR-02: no horizontal page overflow in all 12 width/language combinations", async ({ page }) => {
  await page.goto(basePath);
  for (const width of [320, 375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const language of ["kk", "ru", "en"]) {
      await chooseLanguage(page, language);
      await expectNoOverflow(page);
      await expect(page.locator("main")).toBeVisible();
      if (width <= 375) {
        await page.locator("#menu-toggle").click();
        await expectNoOverflow(page);
        await page.locator("#menu-toggle").click();
      }
    }
  }
});

test("B-09 NFR-01/NFR-03: mobile touch controls meet 44px target where applicable", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(basePath);
  const dimensions = await page.locator(".language-switcher button, #menu-toggle, .hero-actions .button").evaluateAll((elements) => elements.map((element) => {
    const rect = element.getBoundingClientRect();
    return { width: rect.width, height: rect.height };
  }));
  for (const size of dimensions) {
    expect(size.width).toBeGreaterThanOrEqual(44);
    expect(size.height).toBeGreaterThanOrEqual(44);
  }
});

test("B-10 NFR-03: reduced-motion preference disables animations and smooth scrolling", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(basePath);
  const result = await page.evaluate(() => ({
    scroll: getComputedStyle(document.documentElement).scrollBehavior,
    animation: getComputedStyle(document.querySelector(".hero-copy")).animationName
  }));
  expect(result.scroll).toBe("auto");
  expect(result.animation).toBe("none");
});

test("B-11 FR-10/NFR-03: empty form shows localized errors and focuses the first field", async ({ page }) => {
  await page.goto(basePath);
  await page.locator(".form-submit").click();
  await expect(page.locator("#contact-name")).toBeFocused();
  await expect(page.locator("#name-error")).toHaveText("Enter your name.");
  await expect(page.locator("#contact-name")).toHaveAttribute("aria-invalid", "true");
  await expect(page.locator("#mail-fallback")).toBeHidden();
  await chooseLanguage(page, "ru");
  await expect(page.locator("#name-error")).toHaveText("Введите ваше имя.");
  await chooseLanguage(page, "kk");
  await expect(page.locator("#name-error")).toHaveText("Атыңызды енгізіңіз.");
});

test("B-12 FR-10: invalid email and short message prevent draft creation", async ({ page }) => {
  await page.goto(basePath);
  await page.locator("#contact-name").fill("Q");
  await page.locator("#contact-email").fill("not-an-email");
  await page.locator("#contact-message").fill("Too short");
  await page.locator(".form-submit").click();
  await expect(page.locator("#name-error")).toHaveText(/at least 2/);
  await expect(page.locator("#email-error")).toHaveText(/valid email/);
  await expect(page.locator("#message-error")).toHaveText(/at least 20/);
  await expect(page.locator("#mail-fallback")).toBeHidden();
});

test("B-13 FR-10/NFR-04/NFR-05: valid input creates an encoded mailto without storage or HTML injection", async ({ page }, testInfo) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(basePath);
  await chooseLanguage(page, "ru");
  await interceptDraft(page);
  await page.locator("#contact-name").fill("A & B <img src=x onerror=alert(1)>");
  await page.locator("#contact-email").fill("visitor@example.com");
  await page.locator("#contact-message").fill("Здравствуйте! Обсудим API & backend? #проект = важно. Это достаточно длинное сообщение.");
  await page.locator("#contact-consent").check();
  await page.locator(".form-submit").click();
  await expect(page.locator("#mail-fallback")).toBeVisible();
  await expect(page.locator("#form-status")).toContainText("сайт не отправил и не сохранил");
  const href = await page.evaluate(() => window.__draftHref);
  expect(href).toContain("mailto:k_yessimkhan@proton.me?subject=");
  expect(href).toContain("%26");
  expect(decodeURIComponent(href)).toContain("visitor@example.com");
  expect(decodeURIComponent(href)).toContain("#проект");
  const stored = await page.evaluate(() => Object.values(localStorage));
  expect(stored).toEqual(["ru"]);
  expect(page.locator("img")).toHaveCount(0);
  expect(errors).toEqual([]);
  testInfo.annotations.push({ type: "evidence", description: "The test intercepts the actual mailto click before the OS opens a mail client; delivery is not claimed." });
});

test("B-14 FR-10/NFR-02: a validation correction can produce a Kazakh draft and later edits invalidate it", async ({ page }) => {
  await page.goto("/?lang=kk#contact");
  await interceptDraft(page);
  await page.locator("#contact-name").fill("Test Visitor");
  await page.locator("#contact-email").fill("bad");
  await page.locator("#contact-message").fill("Бұл хабарлама жиырма таңбадан ұзағырақ болуы керек.");
  await page.locator("#contact-consent").check();
  await page.locator(".form-submit").click();
  await expect(page.locator("#email-error")).not.toBeEmpty();
  await expect(page.locator("#mail-fallback")).toBeHidden();
  await page.locator("#contact-email").fill("test@example.com");
  await page.locator(".form-submit").click();
  await expect(page.locator("#mail-fallback")).toBeVisible();
  expect(await page.evaluate(() => window.__draftHref)).toContain("subject=");
  await page.locator("#contact-message").fill("Changed after the draft but still longer than twenty characters.");
  await expect(page.locator("#mail-fallback")).toBeHidden();
});

test("B-15 FR-07/NFR-05: public links use exact safe destinations and opener isolation", async ({ page }) => {
  await page.goto(basePath);
  const links = await page.locator(".social-links a").evaluateAll((elements) => elements.map((element) => ({ href: element.href, target: element.target, rel: element.rel })));
  expect(links.map((link) => link.href)).toEqual([
    "https://github.com/pxxxn4",
    "https://t.me/pxxxn4",
    "https://www.linkedin.com/in/kuanysh-yessimkhan-3aab24396",
    "mailto:k_yessimkhan@proton.me"
  ]);
  for (const link of links.filter((item) => item.target === "_blank")) expect(link.rel).toContain("noopener");
});

test("B-16 NFR-04/NFR-06: initial visit makes no third-party runtime requests", async ({ page }) => {
  const external = [];
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.protocol.startsWith("http") && url.hostname !== "127.0.0.1") external.push(url.href);
  });
  await page.goto(basePath);
  await chooseLanguage(page, "ru");
  await chooseLanguage(page, "kk");
  expect(external).toEqual([]);
});

test("B-17 NFR-08: no-JS English content, navigation and direct email remain available", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 375, height: 800 } });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4173/");
  await expect(page.locator("h1")).toContainText("Backend systems.");
  await expect(page.locator("#primary-navigation")).toBeVisible();
  await expect(page.locator("#direct-email")).toHaveAttribute("href", "mailto:k_yessimkhan@proton.me");
  await expect(page.locator(".noscript-note")).toContainText("complete English version");
  await expect(page.locator("#contact-form")).toBeHidden();
  await expect(page.locator("#contact-name")).toBeDisabled();
  const submittedUrls = [];
  page.on("request", (request) => submittedUrls.push(request.url()));
  const nativeNavigation = page.waitForNavigation({ waitUntil: "domcontentloaded" });
  const serialized = await page.evaluate(() => {
    const form = document.querySelector("#contact-form");
    form.elements.namedItem("name").value = "SensitiveNoJS";
    form.elements.namedItem("email").value = "sensitive@example.com";
    form.elements.namedItem("message").value = "This sensitive no-JS value must not be serialized.";
    form.elements.namedItem("consent").checked = true;
    const data = new URLSearchParams(new FormData(form)).toString();
    form.requestSubmit();
    return data;
  });
  await nativeNavigation;
  expect(serialized).toBe("");
  expect(page.url()).not.toContain("SensitiveNoJS");
  expect(submittedUrls.every((url) => !url.includes("SensitiveNoJS") && !url.includes("sensitive%40example.com"))).toBe(true);
  await expectNoOverflow(page);
  await context.close();
});

test("B-18 NFR-08: guarded localStorage failure does not break language switching", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.addInitScript(() => {
    Storage.prototype.setItem = function () { throw new DOMException("Blocked", "SecurityError"); };
    Storage.prototype.getItem = function () { throw new DOMException("Blocked", "SecurityError"); };
  });
  await page.goto(basePath);
  await chooseLanguage(page, "ru");
  await expect(page.locator("#hero-title")).toContainText("Backend-системы.");
  await expect(page.locator("#language-status")).toContainText("сохранить выбор не удалось");
  await page.locator('.site-nav a[href="#projects"]').click();
  await expect(page).toHaveURL(/#projects$/);
  expect(errors).toEqual([]);
});

test("B-19 NFR-03: axe WCAG A/AA scan has no violations in three languages, mobile menu or form-error states", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "One engine is enough for the DOM/color audit; other engines run behavioral regression.");
  for (const language of ["en", "ru", "kk"]) {
    await page.goto(`/?lang=${language}#home`);
    const report = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    fs.writeFileSync(`docs/evidence/axe-${language}.json`, JSON.stringify({ language, state: "desktop", violations: report.violations, passes: report.passes.length, incomplete: report.incomplete.map((item) => item.id) }, null, 2));
    expect(report.violations, JSON.stringify(report.violations, null, 2)).toEqual([]);
  }
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/?lang=kk#home");
  await page.locator("#menu-toggle").click();
  const mobile = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  fs.writeFileSync("docs/evidence/axe-mobile-kk.json", JSON.stringify({ language: "kk", state: "mobile open menu", violations: mobile.violations, passes: mobile.passes.length }, null, 2));
  expect(mobile.violations, JSON.stringify(mobile.violations, null, 2)).toEqual([]);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/?lang=ru#contact");
  await page.locator(".form-submit").click();
  const errors = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  fs.writeFileSync("docs/evidence/axe-form-errors-ru.json", JSON.stringify({ language: "ru", state: "localized validation errors", violations: errors.violations, passes: errors.passes.length }, null, 2));
  expect(errors.violations, JSON.stringify(errors.violations, null, 2)).toEqual([]);
});

test("B-20 NFR-05/NFR-08: no browser exceptions or failed same-origin resources", async ({ page }) => {
  const errors = [];
  const failed = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(`console: ${message.text()}`); });
  page.on("requestfailed", (request) => failed.push(`${request.failure()?.errorText} ${request.url()}`));
  page.on("response", (response) => { if (response.status() >= 400) failed.push(`${response.status()} ${response.url()}`); });
  await page.goto(basePath);
  for (const language of ["ru", "kk", "en"]) await chooseLanguage(page, language);
  await page.locator('a[href="#projects"]').first().click();
  await expect(page.locator('.site-nav a[href="#projects"]')).toHaveAttribute("aria-current", "location");
  await page.locator('a[href="#contact"]').first().click();
  await expect(page.locator('.site-nav a[href="#contact"]')).toHaveAttribute("aria-current", "location");
  expect(errors).toEqual([]);
  expect(failed).toEqual([]);
});

test("B-21 NFR-06: transfer budget, DOM readiness, LCP and CLS remain within limits in local Chromium", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "PerformanceObserver LCP/CLS check is engine-specific.");
  await page.addInitScript(() => {
    window.__lcp = 0;
    window.__cls = 0;
    new PerformanceObserver((list) => { for (const entry of list.getEntries()) window.__lcp = Math.max(window.__lcp, entry.startTime); }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => { for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__cls += entry.value; }).observe({ type: "layout-shift", buffered: true });
  });
  await page.goto(basePath);
  await page.waitForTimeout(1200);
  const result = await page.evaluate(() => {
    const resources = performance.getEntriesByType("resource");
    const navigation = performance.getEntriesByType("navigation")[0];
    return {
      bytes: resources.reduce((sum, entry) => sum + (entry.encodedBodySize || 0), navigation.encodedBodySize || 0),
      domContentLoaded: navigation.domContentLoadedEventEnd,
      lcp: window.__lcp,
      cls: window.__cls
    };
  });
  fs.writeFileSync("docs/evidence/performance-local.json", JSON.stringify({ configuration: "Local HTTP, Playwright Chromium, 1440x1000, no CPU/network throttle; not a hosted Lighthouse result", ...result }, null, 2));
  expect(result.bytes).toBeLessThan(1024 * 1024);
  expect(result.domContentLoaded).toBeLessThan(3000);
  expect(result.lcp).toBeGreaterThan(0);
  expect(result.lcp).toBeLessThan(2500);
  expect(result.cls).toBeLessThan(0.1);
});

test("B-22 NFR-08: trilingual custom 404 recovery links activate the correct localized homepage", async ({ page }) => {
  for (const language of ["en", "ru", "kk"]) {
    await page.goto("/404.html");
    await expect(page.locator("h1")).toContainText("Wrong endpoint.");
    const link = page.locator(`section[lang="${language}"] a`);
    await expect(link).toHaveAttribute("href", new RegExp(`lang=${language}#home$`));
    await link.click();
    await expect(page.locator("html")).toHaveAttribute("lang", language);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page).toHaveURL(new RegExp(`lang=${language}#home$`));
  }
  await page.route("**/missing/nested/path", async (route) => {
    await route.fulfill({ status: 404, path: "404.html", contentType: "text/html" });
  });
  const response = await page.goto("/missing/nested/path");
  expect(response.status()).toBe(404);
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(11, 17, 24)");
  await page.locator('section[lang="ru"] a').click();
  await expect(page).toHaveURL(/\/index\.html\?lang=ru#home$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");
});

test("B-23 FR-08/NFR-03: keyboard mobile navigation closes the menu and focuses the target section", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto(basePath);
  await page.locator("#menu-toggle").focus();
  await page.keyboard.press("Enter");
  const link = page.locator('.site-nav a[href="#education"]');
  await link.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#primary-navigation")).toBeHidden();
  await expect(page.locator("#education")).toBeInViewport({ ratio: 0.05 });
  await expect(page.locator("#education")).toBeFocused();
});

test("B-24 NFR-01/NFR-06: local static assets stay below the documented source-byte budget", async ({ request }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "Record one copy of byte-budget evidence.");
  const paths = ["/", "/assets/css/styles.css", "/assets/js/content.js", "/assets/js/app.js", "/assets/img/favicon.svg"];
  let total = 0;
  const rows = [];
  for (const path of paths) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const size = (await response.body()).length;
    total += size;
    rows.push({ path, bytes: size });
  }
  fs.writeFileSync("docs/evidence/asset-budget.json", JSON.stringify({ total, limit: 1048576, files: rows }, null, 2));
  expect(total).toBeLessThan(1024 * 1024);
});

test("B-25 Evidence: capture actual desktop/mobile and validation views", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "Capture duplicate evidence only once.");
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(basePath);
  await page.screenshot({ path: "docs/evidence/desktop-en.png", fullPage: true });
  await page.screenshot({ path: "docs/evidence/desktop-viewport-en.png" });
  await chooseLanguage(page, "ru");
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.locator(".form-submit").click();
  await page.screenshot({ path: "docs/evidence/contact-validation-ru.png", fullPage: false });
  await page.locator("#contact-form").screenshot({ path: "docs/evidence/contact-validation-form-ru.png" });
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/?lang=kk#home");
  await page.screenshot({ path: "docs/evidence/mobile-kk.png", fullPage: true });
  await page.screenshot({ path: "docs/evidence/mobile-viewport-kk.png" });
  await page.goto("/?lang=ru#home");
  await page.screenshot({ path: "docs/evidence/mobile-viewport-ru.png" });
});

test("B-26 FR-01/FR-09/NFR-07: every rendered translation and every metadata field matches its locale", async ({ page }) => {
  await page.goto(basePath);
  for (const language of ["kk", "ru", "en"]) {
    await chooseLanguage(page, language);
    const mismatches = await page.evaluate((lang) => {
      const expected = window.portfolioContent[lang];
      const get = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
      const differences = [];
      document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;
        if (element.textContent.trim() !== get(expected, key)) differences.push(`${lang}:text:${key}`);
      });
      document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
        const key = element.dataset.i18nAria;
        if (element.getAttribute("aria-label") !== get(expected, key)) differences.push(`${lang}:aria:${key}`);
      });
      document.querySelectorAll("[data-i18n-list]").forEach((element) => {
        const key = element.dataset.i18nList;
        const actual = [...element.children].map((item) => item.textContent);
        const wanted = get(expected, key);
        if (JSON.stringify(actual) !== JSON.stringify(wanted)) differences.push(`${lang}:list:${key}`);
      });
      const metadata = {
        title: document.title,
        description: document.querySelector('meta[name="description"]').content,
        socialTitle: document.querySelector('meta[property="og:title"]').content,
        socialDescription: document.querySelector('meta[property="og:description"]').content,
        locale: document.querySelector('meta[property="og:locale"]').content,
        htmlLang: document.documentElement.lang
      };
      const wantedMetadata = { ...expected.meta, htmlLang: lang };
      for (const key of Object.keys(wantedMetadata)) if (metadata[key] !== wantedMetadata[key]) differences.push(`${lang}:metadata:${key}`);
      document.querySelectorAll("[data-lang]").forEach((button) => {
        if (button.getAttribute("aria-pressed") !== String(button.dataset.lang === lang)) differences.push(`${lang}:pressed:${button.dataset.lang}`);
      });
      return differences;
    }, language);
    expect(mismatches).toEqual([]);
    for (const id of ["about", "education", "experience", "projects", "contact"]) {
      const navigation = page.locator(`.site-nav a[href="#${id}"]`);
      await navigation.click();
      await expect(page).toHaveURL(new RegExp(`lang=${language}#${id}$`));
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
  }
});

test("B-27 FR-10: each independently invalid boundary blocks mailto activation", async ({ page }) => {
  test.slow();
  const cases = [
    { field: "name", value: `N${"x".repeat(85)}`, error: /no more than 80/ },
    { field: "email", value: `${"a".repeat(110)}@example.com`, error: /no more than 120/ },
    { field: "email", value: "   ", error: /Enter your email/ },
    { field: "message", value: "                                   ", error: /Write a message/ },
    { field: "message", value: "x".repeat(2001), error: /Shorten the message/ },
    { field: "consent", value: false, error: /Confirm that you understand/ }
  ];
  for (const scenario of cases) {
    await page.goto(basePath);
    await interceptDraft(page);
    await page.locator("#contact-name").fill("Valid Name");
    await page.locator("#contact-email").fill("visitor@example.com");
    await page.locator("#contact-message").fill("This is a valid message with enough context.");
    await page.locator("#contact-consent").check();
    if (scenario.field === "consent") await page.locator("#contact-consent").uncheck();
    else if (scenario.field === "name" || String(scenario.value).length > 120) {
      await page.locator(`#contact-${scenario.field}`).evaluate((element, value) => {
        element.value = value;
        element.dispatchEvent(new Event("input", { bubbles: true }));
      }, String(scenario.value));
    } else await page.locator(`#contact-${scenario.field}`).fill(String(scenario.value));
    await page.locator(".form-submit").click();
    await expect(page.locator(`#${scenario.field}-error`)).toHaveText(scenario.error);
    await expect(page.locator("#mail-fallback")).toBeHidden();
    expect(await page.evaluate(() => window.__draftHref)).toBe("");
  }
});

test("B-28 FR-10/NFR-04/NFR-05: exact locale-specific mailto drafts encode all reserved characters without any HTTP submission", async ({ page }) => {
  const requests = [];
  page.on("request", (request) => requests.push(request.url()));
  for (const language of ["en", "ru", "kk"]) {
    requests.length = 0;
    await page.goto(`/?lang=${language}#contact`);
    await chooseLanguage(page, language);
    await interceptDraft(page);
    const name = `A "Q" + 100% ? # = &`;
    const message = `API ? # = % + "quote" & backend.\nSecond line: ЖҮЗ ҚАЗ русский English.`;
    await page.locator("#contact-name").fill(name);
    await page.locator("#contact-email").fill("visitor+test@example-domain.com");
    await page.locator("#contact-message").fill(message);
    await page.locator("#contact-consent").check();
    requests.length = 0;
    await page.locator(".form-submit").click();
    const expected = await page.evaluate(({ lang, name: visitorName, message: text }) => {
      const contact = window.portfolioContent[lang].contact;
      const subject = contact.subject.replace("{name}", visitorName);
      const body = [contact.greeting, "", text, "", `${contact.fromLabel}: ${visitorName}`, `${contact.replyLabel}: visitor+test@example-domain.com`, "", contact.emailFooter].join("\n");
      return `mailto:k_yessimkhan@proton.me?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }, { lang: language, name, message });
    const actual = await page.evaluate(() => window.__draftHref);
    expect(actual).toBe(expected);
    for (const encoded of ["%3F", "%23", "%3D", "%25", "%2B", "%22", "%26", "%0A"]) expect(actual).toContain(encoded);
    expect(requests, `No request should occur during ${language} form submission`).toEqual([]);
    expect(await page.evaluate(() => Object.entries(localStorage))).toEqual([["ky-portfolio-language-v1", language]]);
    expect(await page.evaluate(() => Object.entries(sessionStorage))).toEqual([]);
    expect(await page.context().cookies()).toEqual([]);
  }
});

test("B-29 FR-10: exact 20 and 2000 character messages are accepted", async ({ page }) => {
  await page.goto(basePath);
  await interceptDraft(page);
  await page.locator("#contact-name").fill("Valid Name");
  await page.locator("#contact-email").fill("visitor@example.com");
  await page.locator("#contact-consent").check();
  for (const length of [20, 2000]) {
    await page.locator("#contact-message").fill("A".repeat(length));
    await expect(page.locator("#message-count")).toHaveText(`${length} / 2000`);
    await page.locator(".form-submit").click();
    await expect(page.locator("#mail-fallback")).toBeVisible();
    await expect(page.locator("#message-error")).toBeEmpty();
    expect(await page.evaluate(() => window.__draftHref)).not.toBe("");
  }
});

test("B-30 NFR-04/NFR-08: missing locale script preserves direct contact and disables the form safely", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.setViewportSize({ width: 375, height: 812 });
  await page.route("**/assets/js/content.js", (route) => route.abort());
  await page.goto(basePath);
  await expect(page.locator("h1")).toContainText("Backend systems.");
  await expect(page.locator("#language-status")).toContainText("could not be loaded");
  await expect(page.locator("#primary-navigation")).toBeVisible();
  await expect(page.locator("#direct-email")).toBeVisible();
  await expect(page.locator("#contact-form")).toBeHidden();
  await expect(page.locator("#contact-name")).toBeDisabled();
  await expect(page.locator(".form-submit")).toBeDisabled();
  expect(errors).toEqual([]);
});
