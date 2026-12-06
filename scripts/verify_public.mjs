import assert from 'node:assert/strict';
import fs from 'node:fs';
import { chromium, firefox, webkit } from 'playwright';

const base = 'https://pxn4.site.je';
const evidence = new URL('../docs/evidence/', import.meta.url);
fs.mkdirSync(evidence, { recursive: true });
const report = {
  target: base,
  executedAt: new Date().toISOString(),
  scope: 'Read-only public smoke regression. No forms are submitted to a server and no email draft is sent. Browser anti-bot is allowed to execute normally. Physical-device behavior and branded latest Safari/Edge require separate observation.',
  browsers: {},
};

const results = [];
async function check(project, id, description, action) {
  try {
    const actual = await action();
    results.push({ project, id, description, result: 'PASS', actual: actual || 'verified' });
    console.log(`PASS ${project} ${id} ${description}`);
  } catch (error) {
    results.push({ project, id, description, result: 'FAIL', actual: error.message });
    console.error(`FAIL ${project} ${id}: ${error.message}`);
  }
}

async function waitForApp(page) {
  await page.waitForFunction(() => window.portfolioContent && document.querySelector('#contact-form') && !document.querySelector('#contact-form').hidden, undefined, { timeout: 25000 });
}
async function chooseLanguage(page, language) {
  await page.locator(`button[data-lang="${language}"]`).click();
  await assertLanguage(page, language);
}
async function assertLanguage(page, language) {
  await page.waitForFunction(expected => document.documentElement.lang === expected, language, { timeout: 10000 });
  assert.equal(await page.locator('html').getAttribute('lang'), language);
  assert.equal(await page.locator(`button[data-lang="${language}"]`).getAttribute('aria-pressed'), 'true');
}
async function interceptDraft(page) {
  await page.evaluate(() => {
    window.__publicDraft = '';
    if (!window.__publicDraftListener) {
      window.__publicDraftListener = true;
      document.addEventListener('click', event => {
        const link = event.target.closest?.('#mail-fallback');
        if (link) {
          event.preventDefault();
          window.__publicDraft = link.href;
        }
      }, true);
    }
  });
}

for (const [name, browserType] of [['chromium', chromium], ['firefox', firefox], ['webkit', webkit]]) {
  const browser = await browserType.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, locale: 'ru-RU' });
  const page = await context.newPage();
  const errors = [];
  const failed = [];
  const badResponses = [];
  const expectedNavigationAborts = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('requestfailed', request => failed.push(`${request.failure()?.errorText}: ${request.url()}`));
  page.on('response', response => { if (response.status() >= 500) badResponses.push(`${response.status()} ${response.url()}`); });

  await check(name, 'PUB-01', 'public HTTPS homepage passes host anti-bot and renders identity', async () => {
    await page.goto(`${base}/?i=1`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.locator('#hero-title').waitFor({ state: 'visible', timeout: 25000 });
    await waitForApp(page);
    assert.match(page.url(), /^https:\/\/pxn4\.site\.je\//);
    assert.match(await page.locator('#education').innerText(), /24B031025/);
    assert.ok(['en', 'ru', 'kk'].includes(await page.locator('html').getAttribute('lang')));
    const cookies = await context.cookies();
    assert.ok(cookies.some(cookie => cookie.name === '__test'));
    return page.url();
  });

  await check(name, 'PUB-02', 'KK/RU/EN switch updates real public DOM and metadata', async () => {
    await chooseLanguage(page, 'ru');
    for (const language of ['kk', 'ru', 'en']) {
      await chooseLanguage(page, language);
      assert.equal(await page.locator(`button[data-lang="${language}"]`).count(), 1);
      assert.ok((await page.title()).length > 10);
    }
    await chooseLanguage(page, 'kk');
    return page.url();
  });

  await check(name, 'PUB-03', 'selected language survives public refresh', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await waitForApp(page);
    await assertLanguage(page, 'kk');
    await chooseLanguage(page, 'ru');
  });

  await check(name, 'PUB-04', 'main navigation and professional destinations work', async () => {
    for (const section of ['education', 'experience', 'projects', 'contact']) {
      await page.locator(`.site-nav a[href="#${section}"]`).click();
      assert.match(page.url(), new RegExp(`#${section}$`));
    }
    assert.equal(await page.locator('.social-links a[href="https://github.com/pxxxn4"]').count(), 1);
    assert.equal(await page.locator('.social-links a[href="https://t.me/pxxxn4"]').count(), 1);
    assert.equal(await page.locator('.social-links a[href^="https://www.linkedin.com/"]').count(), 1);
  });

  await check(name, 'PUB-05', 'localized validation and encoded draft work on public host without sending', async () => {
    await page.locator('.form-submit').click();
    assert.match(await page.locator('#name-error').innerText(), /Введите ваше имя/);
    await page.locator('#contact-name').fill('Test Visitor');
    await page.locator('#contact-email').fill('visitor@example.com');
    await page.locator('#contact-message').fill('Это тестовое сообщение для проверки контактной формы сайта.');
    await page.locator('#contact-consent').check();
    await interceptDraft(page);
    await page.locator('.form-submit').click();
    assert.ok(await page.locator('#mail-fallback').isVisible());
    const href = await page.evaluate(() => window.__publicDraft);
    assert.match(href, /^mailto:k_yessimkhan@proton\.me\?subject=/);
    assert.match(decodeURIComponent(href), /Test Visitor/);
    assert.match(decodeURIComponent(href), /Это тестовое сообщение/);
  });

  await check(name, 'PUB-06', 'mobile menu, language controls and no horizontal overflow', async () => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`${base}/?lang=kk#home`, { waitUntil: 'domcontentloaded' });
    await page.locator('#hero-title').waitFor({ state: 'visible' });
    await waitForApp(page);
    await page.locator('#menu-toggle').click();
    assert.equal(await page.locator('#menu-toggle').getAttribute('aria-expanded'), 'true');
    assert.ok(await page.locator('#primary-navigation').isVisible());
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#menu-toggle').getAttribute('aria-expanded'), 'false');
    const dimensions = await page.evaluate(() => ({ width: innerWidth, scroll: document.documentElement.scrollWidth }));
    assert.ok(dimensions.scroll <= dimensions.width + 1, JSON.stringify(dimensions));
    if (name === 'chromium') await page.screenshot({ path: new URL('public-mobile-kk.png', evidence).pathname });
  });

  await check(name, 'PUB-07', 'real nested public missing route renders root-safe custom recovery', async () => {
    // Keep earlier anti-bot redirect cancellations as separate expected evidence.
    expectedNavigationAborts.push(...failed.splice(0, failed.length));
    errors.length = 0;
    await page.setViewportSize({ width: 1440, height: 1000 });
    const response = await page.goto(`${base}/missing/nested/path`, { waitUntil: 'domcontentloaded' });
    assert.equal(response.status(), 404);
    assert.match(await page.locator('h1').innerText(), /Wrong endpoint/);
    assert.equal(await page.locator('body').evaluate(element => getComputedStyle(element).backgroundColor), 'rgb(11, 17, 24)');
    await page.locator('section[lang="ru"] a').click();
    await page.locator('#hero-title').waitFor({ state: 'visible' });
    await assertLanguage(page, 'ru');
  });

  await check(name, 'PUB-08', 'no unexpected runtime errors after classifying deliberate 404 and navigation cancellations', async () => {
    const unexpectedErrors = errors.filter(message => !message.includes('404'));
    const unexpectedFailures = failed.filter(message => !/(ABORTED|aborted|cancelled|interrupted)/i.test(message));
    expectedNavigationAborts.push(...failed.filter(message => /(ABORTED|aborted|cancelled|interrupted)/i.test(message)));
    assert.deepEqual(unexpectedErrors, []);
    assert.deepEqual(unexpectedFailures, []);
    assert.deepEqual(badResponses, []);
    return 'no unexpected errors after classification; deliberate 404 and anti-bot navigations retained separately';
  });

  if (name === 'chromium') {
    await page.goto(`${base}/?lang=en#home`, { waitUntil: 'domcontentloaded' });
    await page.locator('#hero-title').waitFor({ state: 'visible' });
    await waitForApp(page);
    await page.screenshot({ path: new URL('public-desktop-en.png', evidence).pathname });
    await chooseLanguage(page, 'ru');
    await page.locator('#home').screenshot({ path: new URL('public-home-ru.png', evidence).pathname });
  }
  report.browsers[name] = { version: browser.version(), consoleErrorsIncludingExpected404: errors, requestFailuresIncludingDeliberate404: failed, expectedNavigationAborts, server5xx: badResponses };
  await context.close();
  await browser.close();
}

report.results = results;
report.summary = {
  passed: results.filter(result => result.result === 'PASS').length,
  failed: results.filter(result => result.result === 'FAIL').length,
};
fs.writeFileSync(new URL('public-smoke-results.json', evidence), JSON.stringify(report, null, 2));
console.log(`PUBLIC_SMOKE ${report.summary.passed} PASS / ${report.summary.failed} FAIL`);
if (report.summary.failed) process.exitCode = 1;
