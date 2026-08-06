(function () {
  "use strict";

  const config = window.SITE_CONFIG;
  if (!config) throw new Error("SITE_CONFIG is not available.");

  const pageContentElement = document.querySelector("#contact-page-content");
  if (!pageContentElement) throw new Error("Contact page content is not available.");
  const pageContent = JSON.parse(pageContentElement.textContent);

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function setText(selector, value) {
    $$(selector).forEach((element) => {
      element.textContent = value;
    });
  }

  function pageHref(link, context = "navigation") {
    if (!link.href.startsWith("#")) return link.href;
    if (link.href === "#contact") {
      return context === "company" && link.id === "collaborate"
        ? "#collaborate"
        : "#inquiry";
    }
    return `index.html${link.href}`;
  }

  function appendLinks(container, links, context) {
    links.forEach((link) => {
      const anchor = document.createElement("a");
      anchor.href = pageHref(link, context);
      anchor.textContent = link.label;
      if (link.href === "contact.html") anchor.setAttribute("aria-current", "page");
      container.append(anchor);
    });
  }

  document.title = config.pageTitles.contact;
  const description = $('meta[name="description"]');
  if (description) description.content = pageContent.metaDescription;
  const openGraphTitle = $('meta[property="og:title"]');
  const openGraphDescription = $('meta[property="og:description"]');
  if (openGraphTitle) openGraphTitle.content = document.title;
  if (openGraphDescription && description) openGraphDescription.content = description.content;
  const favicon = $('link[rel="icon"]');
  if (favicon) favicon.href = config.brand.mark.src;

  setText("[data-brand-name]", config.brand.primary);
  setText("[data-brand-descriptor]", config.brand.descriptor);
  $$(".brand[aria-label], .footerBrand[aria-label]").forEach((link) => {
    link.setAttribute("aria-label", `${config.brand.primary} home`);
  });
  $$('[data-brand-mark]').forEach((mark) => {
    mark.src = config.brand.mark.src;
    mark.alt = config.brand.mark.alt;
  });

  appendLinks($("[data-primary-nav]"), config.navigation, "navigation");

  function buildHeaderMenu() {
    const details = $(".mobileNav");
    const nav = $("[data-mobile-nav]", details);
    const linkList = document.createElement("div");
    linkList.className = "headerMenuLinks";

    [config.menuHomeLink, ...config.navigation].filter(Boolean).forEach((link, index) => {
      const anchor = document.createElement("a");
      anchor.href = pageHref(link, "navigation");
      anchor.style.setProperty("--menu-delay", `${110 + index * 45}ms`);
      anchor.innerHTML = `<strong>${link.label}</strong><i aria-hidden="true">→</i>`;
      if (link.href === "contact.html") anchor.setAttribute("aria-current", "page");
      linkList.append(anchor);

      if (link.href === "#services") {
        anchor.classList.add("headerMenuServicesLink");
        const serviceMenu = document.createElement("details");
        serviceMenu.className = "headerMenuServices";
        serviceMenu.style.setProperty("--menu-delay", `${110 + index * 45}ms`);
        serviceMenu.innerHTML = `<summary><strong>${link.label}</strong><i aria-hidden="true">→</i></summary>`;
        const serviceList = document.createElement("div");
        serviceList.className = "headerMenuServiceList";
        config.services.forEach((service) => {
          const serviceLink = document.createElement("a");
          serviceLink.href = service.href;
          serviceLink.textContent = service.title;
          serviceList.append(serviceLink);
        });
        serviceMenu.append(serviceList);
        linkList.append(serviceMenu);
      }
    });

    nav.className = "headerMenuPanel";
    nav.replaceChildren();
    nav.innerHTML = `<a class="headerMenuBrand" href="index.html"><img class="brandMark" src="${config.brand.mark.src}" alt="${config.brand.mark.alt}" width="192" height="256"><span class="headerMenuBrandText"><strong>${config.brand.primary}</strong><small>${config.brand.descriptor}</small></span></a>`;
    nav.append(linkList);

    const visual = document.createElement("figure");
    visual.className = "headerMenuVisual";
    visual.innerHTML = `<img src="${pageContent.image}" alt="${pageContent.imageAlt}" width="1024" height="1536">`;
    nav.append(visual);

    const meta = document.createElement("div");
    meta.className = "headerMenuMeta";
    meta.innerHTML = `<a href="mailto:${config.corporateEmail}"><span data-lucide="mail" aria-hidden="true"></span>${config.corporateEmail}</a><a class="headerMenuQuote" href="#inquiry">Start Your Request <span aria-hidden="true">→</span></a>`;
    nav.append(meta);

    const summary = $("summary", details);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const closeDuration = reduceMotion ? 0 : 720;
    let closeTimer = 0;
    let lastFocused = null;
    let afterClose = null;

    function finishClose() {
      window.clearTimeout(closeTimer);
      details.open = false;
      details.classList.remove("isMenuVisible", "isMenuClosing");
      document.body.classList.remove("headerMenuOpen");
      summary.setAttribute("aria-label", "Open navigation");
      const callback = afterClose;
      afterClose = null;
      callback?.();
    }

    function openMenu() {
      window.clearTimeout(closeTimer);
      lastFocused = document.activeElement;
      details.open = true;
      details.classList.remove("isMenuClosing");
      document.body.classList.add("headerMenuOpen");
      summary.setAttribute("aria-label", "Close navigation");

      if (reduceMotion) {
        details.classList.add("isMenuVisible");
      } else {
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            if (details.open) details.classList.add("isMenuVisible");
          });
        });
      }
    }

    function closeMenu({ restoreFocus = true, onClosed = null } = {}) {
      if (!details.open || details.classList.contains("isMenuClosing")) return;
      afterClose = onClosed;
      details.classList.remove("isMenuVisible");
      details.classList.add("isMenuClosing");
      summary.setAttribute("aria-label", "Open navigation");

      const complete = () => {
        finishClose();
        if (restoreFocus && lastFocused instanceof HTMLElement) lastFocused.focus();
      };
      if (closeDuration === 0) complete();
      else closeTimer = window.setTimeout(complete, closeDuration);
    }

    summary.addEventListener("click", (event) => {
      event.preventDefault();
      if (details.open) closeMenu();
      else openMenu();
    });

    nav.addEventListener("click", (event) => {
      const link = event.target.closest("a[href]");
      if (!link) return;
      const destination = new URL(link.href, window.location.href);
      const isSamePageAnchor =
        destination.origin === window.location.origin &&
        destination.pathname === window.location.pathname &&
        Boolean(destination.hash);

      if (!isSamePageAnchor) {
        closeMenu({ restoreFocus: false });
        return;
      }

      event.preventDefault();
      closeMenu({
        restoreFocus: false,
        onClosed: () => {
          const target = document.querySelector(destination.hash);
          if (!target) return;
          window.history.pushState(null, "", destination.hash);
          target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
        },
      });
    });

    document.addEventListener("keydown", (event) => {
      if (!details.open) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = [...details.querySelectorAll('summary, a[href]')].filter(
        (element) => element.getClientRects().length,
      );
      const first = focusable[0];
      const last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  buildHeaderMenu();

  setText("[data-contact-eyebrow]", pageContent.eyebrow);
  setText("[data-contact-heading]", pageContent.heading);
  setText("[data-contact-body]", pageContent.body);
  setText("[data-contact-email-label]", pageContent.emailLabel);
  setText("[data-contact-address-label]", pageContent.addressLabel);
  setText("[data-contact-response-label]", pageContent.responseLabel);
  setText("[data-contact-response-value]", pageContent.responseValue);
  setText("[data-contact-form-eyebrow]", pageContent.formEyebrow);
  setText("[data-contact-form-heading]", pageContent.formHeading);
  setText("[data-contact-form-body]", pageContent.formBody);
  setText("[data-collaboration-eyebrow]", config.advertiseAndCollaborate.eyebrow);
  setText("[data-collaboration-title]", config.advertiseAndCollaborate.title);
  setText("[data-collaboration-copy]", config.advertiseAndCollaborate.body);
  setText("[data-address-line-one]", config.address.line1);
  setText("[data-address-line-two]", config.address.line2);

  const contactImage = $("[data-contact-image]");
  contactImage.src = pageContent.image;
  contactImage.alt = pageContent.imageAlt;

  $$('[data-email-link]').forEach((link) => {
    link.href = `mailto:${config.corporateEmail}`;
    link.textContent = config.corporateEmail;
  });

  const inquirySelect = $("[data-inquiry-types]");
  config.forms.inquiryTypes.forEach((label) => {
    const option = document.createElement("option");
    option.value = label;
    option.textContent = label;
    inquirySelect.append(option);
  });

  const propertySelect = $("[data-property-types]");
  config.forms.propertyTypes.forEach((label) => {
    const option = document.createElement("option");
    option.value = label;
    option.textContent = label;
    propertySelect.append(option);
  });

  const formLabels = config.forms.labels;
  [
    ["name", formLabels.name],
    ["email", formLabels.email],
    ["inquiry_type", formLabels.inquiryType],
    ["property_type", formLabels.propertyType],
    ["property_address", formLabels.propertyAddress],
    ["number_of_units", formLabels.units],
    ["message", formLabels.message],
  ].forEach(([name, label]) => {
    const control = $(`[name="${name}"]`);
    const fieldLabel = control?.closest(".formField")?.querySelector("label");
    if (fieldLabel) fieldLabel.textContent = label;
  });
  if (inquirySelect.options[0]) inquirySelect.options[0].textContent = formLabels.inquiryPlaceholder;
  if (propertySelect.options[0]) propertySelect.options[0].textContent = formLabels.propertyPlaceholder;
  const consentLabel = $('[name="consent"]')?.closest(".formConsent")?.querySelector("span");
  if (consentLabel) consentLabel.textContent = formLabels.consent;
  const responseNote = $(".formSubmitRow > p");
  if (responseNote) responseNote.textContent = formLabels.responseNote;
  const resetButton = $("[data-form-reset]");
  if (resetButton) resetButton.textContent = formLabels.reset;

  const customSelectControllers = [];

  function enhanceSelect(select) {
    const field = select.closest(".formField");
    const label = field.querySelector(`label[for="${select.id}"]`);
    const placeholder = [...select.options].find((option) => option.value === "");
    const sourceOptions = [...select.options].filter((option) => option.value && !option.disabled);
    const wrapper = document.createElement("div");
    const trigger = document.createElement("button");
    const value = document.createElement("span");
    const arrow = document.createElement("span");
    const panel = document.createElement("div");
    const triggerId = `${select.id}-trigger`;
    const listboxId = `${select.id}-listbox`;

    wrapper.className = "customSelect";
    trigger.className = "customSelectTrigger";
    trigger.type = "button";
    trigger.id = triggerId;
    trigger.setAttribute("role", "combobox");
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-controls", listboxId);
    if (select.required) trigger.setAttribute("aria-required", "true");

    label.id = `${select.id}-label`;
    trigger.setAttribute("aria-labelledby", `${label.id} ${triggerId}`);
    label.addEventListener("click", (event) => {
      event.preventDefault();
      trigger.focus();
    });

    value.className = "customSelectValue";
    arrow.className = "customSelectArrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.append(document.createElement("i"), document.createElement("i"));
    trigger.append(value, arrow);

    panel.className = "customSelectPanel";
    panel.id = listboxId;
    panel.setAttribute("role", "listbox");
    panel.setAttribute("aria-hidden", "true");

    const options = sourceOptions.map((sourceOption) => {
      const option = document.createElement("div");
      option.className = "customSelectOption";
      option.setAttribute("role", "option");
      option.setAttribute("tabindex", "-1");
      option.dataset.value = sourceOption.value;
      option.textContent = sourceOption.textContent;
      panel.append(option);
      return option;
    });

    select.classList.add("customSelectNative");
    select.tabIndex = -1;
    select.setAttribute("aria-hidden", "true");
    select.before(wrapper);
    wrapper.append(select, trigger, panel);

    function renderValue() {
      const hasValue = Boolean(select.value);
      value.textContent = hasValue
        ? select.options[select.selectedIndex].textContent
        : placeholder?.textContent || "Select an option";
      trigger.classList.toggle("is-placeholder", !hasValue);
      options.forEach((option) => {
        option.setAttribute("aria-selected", String(option.dataset.value === select.value));
      });
    }

    function close({ restoreFocus = false } = {}) {
      wrapper.classList.remove("is-open");
      field.classList.remove("is-select-open");
      trigger.setAttribute("aria-expanded", "false");
      panel.setAttribute("aria-hidden", "true");
      if (restoreFocus) trigger.focus({ preventScroll: true });
    }

    function open(preferredIndex) {
      customSelectControllers.forEach((controller) => {
        if (controller.select !== select) controller.close();
      });
      wrapper.classList.add("is-open");
      field.classList.add("is-select-open");
      trigger.setAttribute("aria-expanded", "true");
      panel.setAttribute("aria-hidden", "false");
      if (Number.isInteger(preferredIndex)) {
        const selectedIndex = options.findIndex((option) => option.dataset.value === select.value);
        options[selectedIndex >= 0 ? selectedIndex : preferredIndex]?.focus({ preventScroll: true });
      }
    }

    function choose(option) {
      select.value = option.dataset.value;
      select.dispatchEvent(new Event("change", { bubbles: true }));
      trigger.removeAttribute("aria-invalid");
      close({ restoreFocus: true });
    }

    trigger.addEventListener("click", () => {
      if (wrapper.classList.contains("is-open")) close();
      else open();
    });

    trigger.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        open(event.key === "ArrowDown" ? 0 : options.length - 1);
      } else if (event.key === "Escape") close();
    });

    options.forEach((option, index) => {
      option.addEventListener("click", () => choose(option));
      option.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          const direction = event.key === "ArrowDown" ? 1 : -1;
          options[(index + direction + options.length) % options.length].focus({ preventScroll: true });
        } else if (event.key === "Home" || event.key === "End") {
          event.preventDefault();
          options[event.key === "Home" ? 0 : options.length - 1].focus({ preventScroll: true });
        } else if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          choose(option);
        } else if (event.key === "Escape") {
          event.preventDefault();
          close({ restoreFocus: true });
        } else if (event.key === "Tab") close();
      });
    });

    select.addEventListener("change", renderValue);
    select.addEventListener("invalid", (event) => {
      event.preventDefault();
      trigger.setAttribute("aria-invalid", "true");
      trigger.focus({ preventScroll: true });
    });

    const controller = { select, wrapper, trigger, close, renderValue };
    customSelectControllers.push(controller);
    renderValue();
    return controller;
  }

  enhanceSelect(inquirySelect);
  enhanceSelect(propertySelect);

  document.addEventListener("pointerdown", (event) => {
    customSelectControllers.forEach((controller) => {
      if (!controller.wrapper.contains(event.target)) controller.close();
    });
  });

  const form = $("[data-quote-form]");
  const submitButton = $('button[type="submit"]', form);
  const submitLabel = $("[data-submit-label]");
  const errorMessage = $("[data-form-error]");
  const successPanel = $("[data-form-success]");
  submitLabel.textContent = config.forms.submitLabel;
  $("p", successPanel).textContent = config.forms.successMessage;
  form.action = config.forms.endpoint;

  form.addEventListener("reset", () => {
    window.setTimeout(() => {
      customSelectControllers.forEach((controller) => {
        controller.close();
        controller.trigger.removeAttribute("aria-invalid");
        controller.renderValue();
      });
    }, 0);
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    submitButton.disabled = true;
    submitLabel.textContent = config.forms.sendingLabel;
    errorMessage.hidden = true;

    try {
      const response = await fetch(config.forms.endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) {
        throw new Error(result?.message || config.forms.errorMessage);
      }
      form.reset();
      form.hidden = true;
      successPanel.hidden = false;
      successPanel.focus({ preventScroll: true });
    } catch (error) {
      errorMessage.textContent = error.message || config.forms.errorMessage;
      errorMessage.hidden = false;
    } finally {
      submitButton.disabled = false;
      submitLabel.textContent = config.forms.submitLabel;
    }
  });

  $("[data-form-reset]").addEventListener("click", () => {
    successPanel.hidden = true;
    form.hidden = false;
    $("#contact-page-name").focus();
  });

  setText("[data-footer-summary]", config.footer.summary);
  setText("[data-footer-copyright]", config.footer.copyright);
  setText('.siteFooter .footerNav[aria-label="Services"] > span', config.footer.labels.services);
  setText('.siteFooter .footerNav[aria-label="Company"] > span', config.footer.labels.company);
  setText(".siteFooter .footerAddress > span", config.footer.labels.contact);
  appendLinks($("[data-footer-services]"), config.footer.serviceLinks, "services");
  appendLinks($("[data-footer-company]"), config.footer.companyLinks, "company");
  appendLinks($("[data-footer-legal]"), config.footer.legalLinks, "legal");

  if (window.lucide) window.lucide.createIcons({ attrs: { "stroke-width": 1.5 } });
})();
