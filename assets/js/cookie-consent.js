(function () {
  "use strict";

  const consentConfig = window.SITE_CONFIG?.cookieConsent;
  if (!consentConfig) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const optionalCategories = consentConfig.categories.filter((category) => !category.required);
  const defaultPreferences = Object.fromEntries(
    consentConfig.categories.map((category) => [category.id, Boolean(category.required)]),
  );
  let currentPreferences = readPreferences();
  let hideTimer = 0;
  let preferenceOpener = null;

  function readCookie(name) {
    const prefix = `${encodeURIComponent(name)}=`;
    const entry = document.cookie
      .split(";")
      .map((part) => part.trim())
      .find((part) => part.startsWith(prefix));
    return entry ? entry.slice(prefix.length) : "";
  }

  function readPreferences() {
    try {
      const raw = readCookie(consentConfig.cookieName);
      if (!raw) return null;
      const stored = JSON.parse(decodeURIComponent(raw));
      if (stored.version !== consentConfig.version || !stored.categories) return null;

      return {
        ...defaultPreferences,
        ...Object.fromEntries(
          optionalCategories.map((category) => [category.id, stored.categories[category.id] === true]),
        ),
        necessary: true,
        updatedAt: stored.updatedAt || null,
      };
    } catch (error) {
      return null;
    }
  }

  function writePreferences(preferences) {
    const normalized = {
      ...defaultPreferences,
      ...Object.fromEntries(
        optionalCategories.map((category) => [category.id, preferences[category.id] === true]),
      ),
      necessary: true,
    };
    const payload = {
      version: consentConfig.version,
      categories: normalized,
      updatedAt: new Date().toISOString(),
    };
    const maxAge = Math.round(consentConfig.maxAgeDays * 24 * 60 * 60);
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${encodeURIComponent(consentConfig.cookieName)}=${encodeURIComponent(JSON.stringify(payload))}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`;
    currentPreferences = { ...normalized, updatedAt: payload.updatedAt };
    document.documentElement.dataset.cookieConsent = "set";
    window.dispatchEvent(
      new CustomEvent("cookieconsent:change", { detail: { ...currentPreferences } }),
    );
    return currentPreferences;
  }

  const banner = document.createElement("section");
  banner.className = "cookieBanner";
  banner.hidden = true;
  banner.setAttribute("role", "region");
  banner.setAttribute("aria-labelledby", "cookie-banner-title");
  banner.innerHTML = `
    <div class="cookieBannerCopy">
      <p>Privacy choices</p>
      <h2 id="cookie-banner-title">${consentConfig.title}</h2>
      <div class="cookieBannerBody">
        <span>${consentConfig.body}</span>
        <a href="${consentConfig.policyHref}">${consentConfig.policyLabel}</a>
        <a href="${consentConfig.privacyHref}">${consentConfig.privacyLabel}</a>
      </div>
    </div>
    <div class="cookieBannerActions">
      <button type="button" data-cookie-accept>${consentConfig.acceptAllLabel}</button>
      <button type="button" data-cookie-necessary>${consentConfig.necessaryOnlyLabel}</button>
      <button type="button" class="cookieManageButton" data-cookie-manage>${consentConfig.manageLabel}</button>
    </div>
  `;

  const dialog = document.createElement("dialog");
  dialog.className = "cookiePreferencesDialog";
  dialog.setAttribute("aria-labelledby", "cookie-preferences-title");
  dialog.innerHTML = `
    <div class="cookiePreferencesPanel">
      <header class="cookiePreferencesHeader">
        <div>
          <p>${consentConfig.settingsEyebrow}</p>
          <h2 id="cookie-preferences-title">${consentConfig.settingsTitle}</h2>
        </div>
        <button type="button" class="cookiePreferencesClose" aria-label="${consentConfig.closeLabel}" data-cookie-close>
          <i aria-hidden="true"></i>
        </button>
      </header>
      <p class="cookiePreferencesIntro">${consentConfig.settingsBody}</p>
      <div class="cookieCategoryList" data-cookie-categories></div>
      <footer class="cookiePreferencesFooter">
        <div>
          <a href="${consentConfig.policyHref}">${consentConfig.policyLabel}</a>
          <a href="${consentConfig.privacyHref}">${consentConfig.privacyLabel}</a>
        </div>
        <button type="button" data-cookie-save>${consentConfig.saveLabel}</button>
      </footer>
    </div>
  `;

  const categoryList = dialog.querySelector("[data-cookie-categories]");
  consentConfig.categories.forEach((category) => {
    const row = document.createElement("div");
    const inputId = `cookie-category-${category.id}`;
    row.className = "cookieCategory";
    row.innerHTML = `
      <div>
        <h3>${category.title}</h3>
        <p>${category.description}</p>
      </div>
      <label class="cookieSwitch" for="${inputId}">
        <input id="${inputId}" type="checkbox" data-cookie-category="${category.id}"${category.required ? " checked disabled" : ""}>
        <span aria-hidden="true"></span>
        <em>${category.required ? "Always on" : "Optional"}</em>
      </label>
    `;
    categoryList.append(row);
  });

  document.body.append(banner, dialog);

  const footerLegal = document.querySelector("[data-footer-legal]");
  if (footerLegal) {
    const settingsButton = document.createElement("button");
    settingsButton.className = "cookieSettingsLink";
    settingsButton.type = "button";
    settingsButton.textContent = "Cookie Settings";
    settingsButton.addEventListener("click", openPreferences);
    footerLegal.append(settingsButton);
  }

  const categoryInputs = Array.from(dialog.querySelectorAll("[data-cookie-category]"));
  const acceptButton = banner.querySelector("[data-cookie-accept]");
  const necessaryButton = banner.querySelector("[data-cookie-necessary]");
  const manageButton = banner.querySelector("[data-cookie-manage]");
  const closeButton = dialog.querySelector("[data-cookie-close]");
  const saveButton = dialog.querySelector("[data-cookie-save]");

  function showBanner({ focus = false } = {}) {
    window.clearTimeout(hideTimer);
    banner.hidden = false;
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        banner.classList.add("isVisible");
        if (focus) acceptButton.focus({ preventScroll: true });
      });
    });
  }

  function hideBanner() {
    banner.classList.remove("isVisible");
    const finish = () => {
      banner.hidden = true;
    };
    if (reduceMotion) finish();
    else hideTimer = window.setTimeout(finish, 480);
  }

  function updateInputs() {
    const preferences = currentPreferences || defaultPreferences;
    categoryInputs.forEach((input) => {
      input.checked = input.disabled || preferences[input.dataset.cookieCategory] === true;
    });
  }

  function openPreferences() {
    preferenceOpener = document.activeElement;
    updateInputs();
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
      dialog.querySelector("[data-cookie-category]:not(:disabled)")?.focus({ preventScroll: true });
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function closePreferences() {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
    if (preferenceOpener instanceof HTMLElement) preferenceOpener.focus({ preventScroll: true });
  }

  function saveAndClose(preferences) {
    writePreferences(preferences);
    if (dialog.open) dialog.close();
    hideBanner();
  }

  acceptButton.addEventListener("click", () => {
    const allAccepted = { ...defaultPreferences };
    optionalCategories.forEach((category) => {
      allAccepted[category.id] = true;
    });
    saveAndClose(allAccepted);
  });

  necessaryButton.addEventListener("click", () => {
    saveAndClose(defaultPreferences);
  });

  manageButton.addEventListener("click", openPreferences);
  closeButton.addEventListener("click", closePreferences);
  saveButton.addEventListener("click", () => {
    const selected = { ...defaultPreferences };
    categoryInputs.forEach((input) => {
      selected[input.dataset.cookieCategory] = input.disabled || input.checked;
    });
    saveAndClose(selected);
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closePreferences();
  });

  window.CookieConsent = Object.freeze({
    get() {
      return currentPreferences ? { ...currentPreferences } : null;
    },
    has(category) {
      return currentPreferences?.[category] === true;
    },
    open: openPreferences,
    reset() {
      const secure = window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `${encodeURIComponent(consentConfig.cookieName)}=; Max-Age=0; Path=/; SameSite=Lax${secure}`;
      currentPreferences = null;
      delete document.documentElement.dataset.cookieConsent;
      updateInputs();
      showBanner({ focus: true });
    },
  });

  if (currentPreferences) {
    document.documentElement.dataset.cookieConsent = "set";
  } else {
    showBanner();
  }
})();
