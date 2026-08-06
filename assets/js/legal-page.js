(function () {
  "use strict";

  const config = window.SITE_CONFIG;
  if (!config) throw new Error("SITE_CONFIG is not available.");

  const pageKey = document.body.dataset.legalPage;
  const pageContentElement = document.querySelector("#legal-page-content");
  if (!config.pageTitles[pageKey] || !pageContentElement) {
    throw new Error("Legal page content is unavailable.");
  }
  const page = JSON.parse(pageContentElement.textContent);

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const legalTokens = {
    siteName: config.siteName,
    companyName: config.companyName,
    brandName: config.brand.primary,
    email: config.corporateEmail,
    address: `${config.address.line1}, ${config.address.line2}`,
    contactPage: "contact.html",
  };

  function resolveTokens(value = "") {
    return String(value).replace(/\{\{([a-zA-Z]+)\}\}/g, (match, token) => legalTokens[token] ?? match);
  }

  function setText(selector, value) {
    $$(selector).forEach((element) => {
      element.textContent = resolveTokens(value);
    });
  }

  function pageHref(link) {
    return link.href.startsWith("#") ? `index.html${link.href}` : link.href;
  }

  function appendLinks(container, links, currentHref = "") {
    if (!container) return;

    links.forEach((link) => {
      const anchor = document.createElement("a");
      anchor.href = pageHref(link);
      anchor.textContent = link.label;
      if (link.href === currentHref) anchor.setAttribute("aria-current", "page");
      container.append(anchor);
    });
  }

  function slugify(value, index) {
    const slug = value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    return `section-${slug || index + 1}`;
  }

  document.title = config.pageTitles[pageKey];
  const description = $('meta[name="description"]');
  if (description) description.content = resolveTokens(page.summary);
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

  appendLinks($("[data-primary-nav]"), config.navigation);

  function buildHeaderMenu() {
    const details = $(".mobileNav");
    const nav = $("[data-mobile-nav]", details);
    const linkList = document.createElement("div");
    linkList.className = "headerMenuLinks";

    [config.menuHomeLink, ...config.navigation].filter(Boolean).forEach((link, index) => {
      const anchor = document.createElement("a");
      anchor.href = pageHref(link);
      anchor.style.setProperty("--menu-delay", `${110 + index * 45}ms`);
      anchor.innerHTML = `<strong>${link.label}</strong><i aria-hidden="true">\u2192</i>`;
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
    visual.innerHTML = `<img src="assets/images/about-exterior.webp" alt="Refined contemporary residential property with warm stone facade and maintained landscaping" width="1536" height="1024">`;
    nav.append(visual);

    const meta = document.createElement("div");
    meta.className = "headerMenuMeta";
    meta.innerHTML = `<a href="mailto:${config.corporateEmail}"><span data-lucide="mail" aria-hidden="true"></span>${config.corporateEmail}</a><a class="headerMenuQuote" href="contact.html">Start Your Request <span aria-hidden="true">\u2192</span></a>`;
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
      event.preventDefault();
      const destination = new URL(link.href, window.location.href);
      const isSameDocument =
        destination.origin === window.location.origin &&
        destination.pathname === window.location.pathname;

      closeMenu({
        restoreFocus: false,
        onClosed: () => {
          if (isSameDocument && destination.hash) {
            const target = document.querySelector(destination.hash);
            if (!target) return;
            window.history.pushState(null, "", destination.hash);
            target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
          } else {
            window.location.assign(destination.href);
          }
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

  setText("[data-legal-eyebrow]", page.eyebrow);
  setText("[data-legal-title]", page.title);
  setText("[data-legal-summary]", page.summary);
  setText("[data-legal-updated]", page.lastUpdated);

  const updatedTime = $("[data-legal-updated]");
  if (updatedTime) updatedTime.dateTime = "2026-08-06";

  const content = $("[data-legal-content]");
  const tableOfContents = $("[data-legal-toc]");
  const tocToggle = document.createElement("button");
  const tocLinks = document.createElement("div");
  const compactToc = window.matchMedia("(max-width: 900px)");

  tocToggle.className = "legalTocToggle";
  tocToggle.type = "button";
  tocToggle.setAttribute("aria-controls", "legal-toc-links");
  tocToggle.innerHTML = 'On this page <i aria-hidden="true"></i>';
  tocLinks.className = "legalTocLinks";
  tocLinks.id = "legal-toc-links";
  tableOfContents.replaceChildren(tocToggle, tocLinks);

  function setTocExpanded(expanded) {
    tocToggle.setAttribute("aria-expanded", String(expanded));
    tocLinks.hidden = !expanded;
  }

  function syncTocToViewport(event) {
    setTocExpanded(!event.matches);
  }

  syncTocToViewport(compactToc);
  compactToc.addEventListener?.("change", syncTocToViewport);
  tocToggle.addEventListener("click", () => {
    setTocExpanded(tocToggle.getAttribute("aria-expanded") !== "true");
  });

  page.sections.forEach((section, index) => {
    const id = slugify(section.title, index);
    const sectionElement = document.createElement("section");
    const heading = document.createElement("h2");
    const body = document.createElement("div");
    const tocLink = document.createElement("a");

    sectionElement.className = "legalSection";
    sectionElement.id = id;
    heading.textContent = resolveTokens(section.title);
    body.className = "legalSectionBody";

    (section.paragraphs || []).forEach((paragraph) => {
      const copy = document.createElement("p");
      copy.textContent = resolveTokens(paragraph);
      body.append(copy);
    });

    if (section.items?.length) {
      const list = document.createElement("ul");
      section.items.forEach((item) => {
        const listItem = document.createElement("li");
        listItem.textContent = resolveTokens(item);
        list.append(listItem);
      });
      body.append(list);
    }

    sectionElement.append(heading, body);
    content.append(sectionElement);

    tocLink.href = `#${id}`;
    tocLink.textContent = resolveTokens(section.title);
    tocLinks.append(tocLink);
  });

  tocLinks.addEventListener("click", (event) => {
    if (compactToc.matches && event.target.closest("a[href]")) setTocExpanded(false);
  });

  const currentLegalHref = `${pageKey === "privacy" ? "privacy-policy" : pageKey === "terms" ? "terms-of-use" : "cookie-policy"}.html`;
  appendLinks($("[data-legal-related]"), config.footer.legalLinks, currentLegalHref);

  setText("[data-footer-summary]", config.footer.summary);
  setText("[data-footer-copyright]", config.footer.copyright);
  setText("[data-address-line-one]", config.address.line1);
  setText("[data-address-line-two]", config.address.line2);
  setText('.siteFooter .footerNav[aria-label="Services"] > span', config.footer.labels.services);
  setText('.siteFooter .footerNav[aria-label="Company"] > span', config.footer.labels.company);
  setText(".siteFooter .footerAddress > span", config.footer.labels.contact);
  appendLinks($("[data-footer-services]"), config.footer.serviceLinks);
  appendLinks($("[data-footer-company]"), config.footer.companyLinks);
  appendLinks($("[data-footer-legal]"), config.footer.legalLinks, currentLegalHref);

  $$('[data-email-link]').forEach((link) => {
    link.href = `mailto:${config.corporateEmail}`;
    link.textContent = config.corporateEmail;
  });

  if (window.lucide) window.lucide.createIcons({ attrs: { "stroke-width": 1.5 } });
})();
