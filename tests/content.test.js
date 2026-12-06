import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";

const root = process.cwd();
fs.mkdirSync(path.join(root, "test-results"), { recursive: true });
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(root, "assets/js/content.js"), "utf8"), sandbox);
const content = sandbox.window.portfolioContent;
const results = [];

function check(id, requirement, action) {
  try {
    action();
    results.push({ id, requirement, result: "PASS" });
    console.log(`PASS ${id} ${requirement}`);
  } catch (error) {
    results.push({ id, requirement, result: "FAIL", actual: error.message });
    console.error(`FAIL ${id}: ${error.message}`);
    process.exitCode = 1;
  }
}

function get(object, key) {
  return key.split(".").reduce((value, part) => value?.[part], object);
}

function leafKeys(object, prefix = "") {
  return Object.entries(object).flatMap(([key, value]) => {
    const next = prefix ? `${prefix}.${key}` : key;
    if (Array.isArray(value)) return value.map((item, index) => `${next}.${index}`);
    if (value && typeof value === "object") return leafKeys(value, next);
    return [next];
  });
}

check("C-01", "FR-01/NFR-07", () => assert.deepEqual(Object.keys(content).sort(), ["en", "kk", "ru"]));
check("C-02", "FR-01/NFR-07", () => {
  const baseline = leafKeys(content.en).sort();
  for (const language of ["ru", "kk"]) assert.deepEqual(leafKeys(content[language]).sort(), baseline, `${language} translation shape differs`);
});
check("C-03", "FR-01", () => {
  const keys = [...html.matchAll(/data-i18n="([^"]+)"/g)].map((match) => match[1]);
  for (const language of Object.keys(content)) {
    for (const key of keys) assert.equal(typeof get(content[language], key), "string", `${language}:${key}`);
  }
});
check("C-04", "FR-01", () => {
  const keys = [...html.matchAll(/data-i18n-list="([^"]+)"/g)].map((match) => match[1]);
  for (const language of Object.keys(content)) {
    for (const key of keys) assert.ok(Array.isArray(get(content[language], key)), `${language}:${key} must be an array`);
  }
});
check("C-05", "FR-01/NFR-03", () => {
  const keys = [...html.matchAll(/data-i18n-aria="([^"]+)"/g)].map((match) => match[1]);
  for (const language of Object.keys(content)) {
    for (const key of keys) assert.equal(typeof get(content[language], key), "string", `${language}:${key}`);
  }
});
check("C-06", "FR-02", () => {
  for (const fact of ["24B031025", "2024—2028", "Third year", "Computer Systems and Software"]) assert.ok(html.includes(fact), `Missing ${fact}`);
});
check("C-07", "FR-04/FR-05", () => {
  for (const fact of ["Astral Core", "AUG 2025", "TypeScript", "Next.js", "PostgreSQL", "Prisma", "inventory", "procurement", "PC assembly", "sales", "CRM", "finance", "Excel", "447 sales", "1,217 purchases", "1,446 financial transactions", "200 clients", "four employees", "January 2026", "Claude Haiku"]) assert.ok(html.includes(fact), `Missing ${fact}`);
});
check("C-08", "FR-03", () => assert.match(html, /does not claim that every subject has been completed/));
check("C-09", "NFR-04", () => {
  for (const forbidden of ["+7 708", "708 830 99 72", "home address:", "Lorem ipsum", "Ayan Sarsenov"]) assert.ok(!html.includes(forbidden), `Forbidden placeholder/private value ${forbidden}`);
  for (const language of Object.values(content)) assert.ok(!JSON.stringify(language).includes("708 830"));
});
check("C-10", "NFR-05", () => {
  for (const match of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) assert.match(match[0], /rel="noopener noreferrer"/);
});
check("C-11", "FR-07/NFR-05", () => {
  for (const url of ["https://github.com/pxxxn4", "https://t.me/pxxxn4", "https://www.linkedin.com/in/kuanysh-yessimkhan-3aab24396", "mailto:k_yessimkhan@proton.me"]) assert.ok(html.includes(`href="${url}"`));
});
check("C-12", "NFR-03", () => {
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  for (const landmark of ["<header", "<nav", "<main", "<footer", "skip-link"]) assert.ok(html.includes(landmark));
});
check("C-13", "NFR-05", () => {
  assert.ok(!/<\w+[^>]*\son\w+\s*=/i.test(html), "Inline event handler found");
  assert.match(html, /<form class="contact-form" id="contact-form" novalidate hidden>/);
  assert.equal((html.match(/<(?:input|textarea|button)\b[^>]*\bdisabled\b/g) || []).length >= 5, true);
  assert.match(html, /Content-Security-Policy/);
  assert.match(html, /name="referrer" content="no-referrer"/);
});
check("C-14", "NFR-06", () => {
  const externalAssets = [...html.matchAll(/(?:src|href)="(https?:[^"]+)"/g)].map((match) => match[1]).filter((url) => !/(github|t\.me|linkedin)/.test(url));
  assert.deepEqual(externalAssets, []);
});
check("C-15", "FR-09", () => {
  assert.equal(content.en.meta.locale, "en_US");
  assert.equal(content.ru.meta.locale, "ru_RU");
  assert.equal(content.kk.meta.locale, "kk_KZ");
  assert.ok(content.kk.meta.description.includes("портфолио"));
});
check("C-16", "FR-10", () => {
  for (const language of Object.keys(content)) {
    for (const error of ["nameRequired", "nameShort", "nameLong", "emailRequired", "emailInvalid", "emailLong", "messageRequired", "messageShort", "messageLong", "consentRequired"]) assert.ok(content[language].contact.errors[error].length > 5);
  }
});
check("C-17", "FR-03", () => {
  const lengths = Object.values(content).map((language) => language.education.learningAreas.length);
  assert.deepEqual(lengths, [6, 6, 6]);
});
check("C-18", "FR-08", () => {
  for (const id of [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1])) assert.ok(new RegExp(`id="${id}"`).test(html), `Missing anchor ${id}`);
});
// C-19 is assigned to content.js syntax below; C-20 to app.js syntax.
check("C-21", "FR-06", () => {
  assert.ok(html.includes("WALLHACK / SkyPAD ApS"));
  for (const language of Object.values(content)) {
    assert.ok(language.experience.wallhackPeriod.length >= 10);
    assert.match(language.experience.wallhackRole, /consultant|Консультант|кеңесші/);
    assert.doesNotMatch(language.experience.wallhackText, /developed|implemented|разрабатывал|әзірледім/i);
  }
});
check("C-22", "FR-03", () => {
  for (const language of Object.values(content)) {
    assert.notEqual(language.skills.practicalTitle, language.skills.foundationTitle);
    for (const key of ["hardwareTitle", "aiTitle", "carsTitle"]) assert.ok(language.interests[key].length > 3);
    assert.match(language.future.statement, /backend|бэкенд/i);
    assert.match(language.skills.targetNote, /DevOps|DevOps|MLOps|ML/i);
    assert.equal(language.education.learningAreas.length, 6);
  }
});
check("C-23", "FR-01/NFR-07", () => {
  function assertNonEmpty(value, path) {
    if (typeof value === "string") assert.ok(value.trim().length > 0, `Empty ${path}`);
    else if (Array.isArray(value)) value.forEach((item, index) => assertNonEmpty(item, `${path}.${index}`));
    else if (value && typeof value === "object") Object.entries(value).forEach(([key, child]) => assertNonEmpty(child, `${path}.${key}`));
  }
  Object.entries(content).forEach(([language, values]) => assertNonEmpty(values, language));
});
check("C-24", "NFR-04/NFR-05", () => {
  const releaseFiles = ["index.html", "404.html", "assets/css/styles.css", "assets/js/content.js", "assets/js/app.js", "assets/img/favicon.svg"];
  const release = releaseFiles.map((file) => fs.readFileSync(path.join(root, file), "utf8")).join("\n");
  for (const forbidden of [/\+7\s*708/i, /BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY/i, /password\s*[:=]\s*['"][^'"]+/i, /AIza[0-9A-Za-z_-]{20,}/]) assert.doesNotMatch(release, forbidden);
  assert.doesNotMatch(release, /(?:fetch|XMLHttpRequest|\bWebSocket)\s*\(/);
  assert.doesNotMatch(release, /(?:src|href)=["']https?:\/\/(?:cdn|fonts|unpkg|jsdelivr)/i);
});
check("C-25", "FR-03/FR-04/FR-05", () => {
  for (const language of Object.values(content)) {
    assert.equal(language.experience.astralBullets.length, 5);
    assert.match(language.experience.astralBullets.join(" "), /Claude Haiku/);
    assert.ok(language.skills.practical.some((skill) => skill.includes("TypeScript")));
    assert.ok(language.skills.practical.some((skill) => skill.includes("PostgreSQL")));
    assert.equal(language.privacy.items.length, 5);
  }
});
for (const [index, file] of ["assets/js/content.js", "assets/js/app.js"].entries()) {
  check(`C-${String(19 + index).padStart(2, "0")}`, "NFR-07", () => {
    const syntax = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
    assert.equal(syntax.status, 0, syntax.stderr);
  });
}

fs.writeFileSync(path.join(root, "test-results/content-results.json"), JSON.stringify({ executedAt: new Date().toISOString(), environment: `Node ${process.version}`, results }, null, 2));
console.log(`${results.filter((result) => result.result === "PASS").length}/${results.length} content checks passed.`);
