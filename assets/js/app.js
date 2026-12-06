(() => {
  "use strict";

  document.documentElement.classList.add("js");

  if (!window.portfolioContent) {
    document.documentElement.classList.remove("js");
    const form = document.querySelector("#contact-form");
    if (form) form.hidden = true;
    const status = document.querySelector("#language-status");
    if (status) status.textContent = "Language content could not be loaded. The English page and direct contact links remain available.";
    return;
  }

  const supportedLanguages = ["kk", "ru", "en"];
  const storageKey = "ky-portfolio-language-v1";
  const recipient = "k_yessimkhan@proton.me";
  const languageButtons = [...document.querySelectorAll("[data-lang]")];
  const languageStatus = document.querySelector("#language-status");
  const menuToggle = document.querySelector("#menu-toggle");
  const navigation = document.querySelector("#primary-navigation");
  const form = document.querySelector("#contact-form");
  let currentLanguage = "en";
  let submitAttempted = false;

  const getValue = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);

  const translate = (path) => getValue(window.portfolioContent?.[currentLanguage], path);

  function storedLanguage() {
    try {
      const value = localStorage.getItem(storageKey);
      return supportedLanguages.includes(value) ? value : null;
    } catch {
      return null;
    }
  }

  function initialLanguage() {
    try {
      const requested = new URLSearchParams(window.location.search).get("lang");
      if (supportedLanguages.includes(requested)) return requested;
    } catch {
      // A malformed URL must not prevent reading the portfolio.
    }
    const saved = storedLanguage();
    if (saved) return saved;
    const browserLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const locale of browserLanguages) {
      const prefix = String(locale).toLowerCase().split("-")[0];
      if (supportedLanguages.includes(prefix)) return prefix;
    }
    return "en";
  }

  function announce(message) {
    if (languageStatus) languageStatus.textContent = message || "";
  }

  function updateMetadata(content) {
    document.title = content.meta.title;
    const metadata = {
      'meta[name="description"]': content.meta.description,
      'meta[property="og:title"]': content.meta.socialTitle,
      'meta[property="og:description"]': content.meta.socialDescription,
      'meta[property="og:locale"]': content.meta.locale
    };
    Object.entries(metadata).forEach(([selector, value]) => {
      const element = document.querySelector(selector);
      if (element) element.setAttribute("content", value);
    });
  }

  function updateUrl(language) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", language);
      window.history.replaceState(window.history.state, "", url);
    } catch {
      // file:// previews and restricted history implementations still work.
    }
  }

  function applyLanguage(language, { persist = false, shouldAnnounce = true } = {}) {
    const content = window.portfolioContent?.[language];
    if (!content || !supportedLanguages.includes(language)) return;
    currentLanguage = language;
    document.documentElement.lang = language;
    updateMetadata(content);

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = getValue(content, element.dataset.i18n);
      if (typeof value === "string") element.textContent = value;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      const value = getValue(content, element.dataset.i18nAria);
      if (typeof value === "string") element.setAttribute("aria-label", value);
    });
    document.querySelectorAll("[data-i18n-list]").forEach((list) => {
      const value = getValue(content, list.dataset.i18nList);
      if (!Array.isArray(value)) return;
      const items = value.map((text) => {
        const item = document.createElement("li");
        item.textContent = text;
        return item;
      });
      list.replaceChildren(...items);
    });
    languageButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === language));
    });
    updateMessageCount();
    refreshValidationLanguage();

    if (persist) {
      try {
        localStorage.setItem(storageKey, language);
        if (shouldAnnounce) announce(content.language.switched);
      } catch {
        if (shouldAnnounce) announce(content.language.storageError);
      }
    } else if (shouldAnnounce) {
      announce(content.language.switched);
    }
    updateUrl(language);
  }

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      applyLanguage(button.dataset.lang, { persist: true });
    });
  });

  function setMenu(open) {
    if (!menuToggle || !navigation) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    navigation.dataset.open = String(open);
  }

  function focusFragment(target) {
    if (!target) return;
    const hash = `#${target.id}`;
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: false });
    try {
      window.history.pushState(window.history.state, "", hash);
    } catch {
      window.location.hash = hash;
    }
  }

  if (menuToggle && navigation) {
    setMenu(false);
    menuToggle.addEventListener("click", () => {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });
    navigation.addEventListener("click", (event) => {
      const link = event.target.closest("a[href^='#']");
      if (!link) return;
      const wasOpen = menuToggle.getAttribute("aria-expanded") === "true";
      const target = document.querySelector(link.getAttribute("href"));
      if (wasOpen && target) event.preventDefault();
      setMenu(false);
      if (wasOpen) focusFragment(target);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuToggle.focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (menuToggle.getAttribute("aria-expanded") === "true" && !event.target.closest(".site-header")) {
        setMenu(false);
      }
    });
  }

  const skipLink = document.querySelector(".skip-link");
  if (skipLink) {
    skipLink.addEventListener("click", (event) => {
      event.preventDefault();
      focusFragment(document.querySelector(skipLink.getAttribute("href")));
    });
  }

  const navLinks = [...document.querySelectorAll(".site-nav a[href^='#']")];
  const observedSections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  let scrollTicking = false;

  function updateCurrentSection() {
    const threshold = window.scrollY + Math.min(window.innerHeight * 0.35, 260);
    let activeId = "";
    observedSections.forEach((section) => {
      if (section.offsetTop <= threshold) activeId = section.id;
    });
    navLinks.forEach((link) => {
      if (link.getAttribute("href") === `#${activeId}`) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
    scrollTicking = false;
  }

  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateCurrentSection);
    }
  }, { passive: true });
  navLinks.forEach((link) => link.addEventListener("click", updateCurrentSection));
  updateCurrentSection();

  const fields = form ? {
    name: form.elements.namedItem("name"),
    email: form.elements.namedItem("email"),
    message: form.elements.namedItem("message"),
    consent: form.elements.namedItem("consent")
  } : {};
  const messageCount = document.querySelector("#message-count");
  const formStatus = document.querySelector("#form-status");
  const mailFallback = document.querySelector("#mail-fallback");

  function updateMessageCount() {
    if (messageCount && fields.message) messageCount.textContent = `${fields.message.value.length} / 2000`;
  }

  function errorFor(fieldName) {
    const field = fields[fieldName];
    const errors = translate("contact.errors");
    if (!field || !errors) return "";
    const value = field.type === "checkbox" ? field.checked : field.value.trim();
    if (fieldName === "name") {
      if (!value) return errors.nameRequired;
      if (value.length < 2) return errors.nameShort;
      if (value.length > 80) return errors.nameLong;
    }
    if (fieldName === "email") {
      if (!value) return errors.emailRequired;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) || field.validity.typeMismatch) return errors.emailInvalid;
      if (value.length > 120) return errors.emailLong;
    }
    if (fieldName === "message") {
      if (!value) return errors.messageRequired;
      if (value.length < 20) return errors.messageShort;
      if (value.length > 2000) return errors.messageLong;
    }
    if (fieldName === "consent" && !value) return errors.consentRequired;
    return "";
  }

  function validateField(fieldName, reveal = true) {
    const field = fields[fieldName];
    if (!field) return true;
    const error = errorFor(fieldName);
    const errorElement = document.querySelector(`#${fieldName}-error`);
    if (reveal || field.getAttribute("aria-invalid") === "true") {
      field.setAttribute("aria-invalid", String(Boolean(error)));
      if (errorElement) errorElement.textContent = error;
    }
    return !error;
  }

  function refreshValidationLanguage() {
    if (!form) return;
    Object.keys(fields).forEach((name) => {
      if (submitAttempted || fields[name].getAttribute("aria-invalid") === "true") validateField(name);
    });
    if (mailFallback && !mailFallback.hidden && formStatus) formStatus.textContent = translate("contact.ready");
  }

  function clearDraft() {
    if (mailFallback) mailFallback.hidden = true;
    if (formStatus) formStatus.textContent = "";
  }

  if (form) {
    Object.entries(fields).forEach(([name, field]) => {
      field.addEventListener("blur", () => {
        if (submitAttempted || field.value) validateField(name);
      });
      field.addEventListener("input", () => {
        if (name === "message") updateMessageCount();
        if (field.getAttribute("aria-invalid") === "true") validateField(name);
        clearDraft();
      });
      field.addEventListener("change", () => {
        if (name === "consent" && submitAttempted) validateField(name);
        if (name === "consent") clearDraft();
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      submitAttempted = true;
      const order = ["name", "email", "message", "consent"];
      const invalid = order.filter((name) => !validateField(name));
      if (invalid.length) {
        clearDraft();
        fields[invalid[0]].focus();
        return;
      }

      const name = fields.name.value.trim();
      const email = fields.email.value.trim();
      const message = fields.message.value.trim();
      const subject = translate("contact.subject").replace("{name}", name);
      const body = [
        translate("contact.greeting"),
        "",
        message,
        "",
        `${translate("contact.fromLabel")}: ${name}`,
        `${translate("contact.replyLabel")}: ${email}`,
        "",
        translate("contact.emailFooter")
      ].join("\n");
      const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      mailFallback.href = mailto;
      mailFallback.hidden = false;
      formStatus.textContent = translate("contact.ready");
      mailFallback.click();
    });
  }

  applyLanguage(initialLanguage(), { shouldAnnounce: false });
  if (form) {
    Object.values(fields).forEach((field) => { field.disabled = false; });
    const submitButton = form.querySelector("button[type='submit']");
    if (submitButton) submitButton.disabled = false;
    form.hidden = false;
  }
  updateMessageCount();
})();
