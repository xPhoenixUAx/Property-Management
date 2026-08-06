(function () {
  "use strict";

  const config = window.SITE_CONFIG;
  if (!config) throw new Error("SITE_CONFIG is not available.");

  const serviceId = document.body.dataset.serviceId;
  const serviceDirectoryItem = config.services.find((item) => item.id === serviceId);
  const pageContentElement = document.querySelector("#service-page-content");
  if (!serviceDirectoryItem || !pageContentElement) {
    throw new Error("Service page content is unavailable.");
  }
  const service = JSON.parse(pageContentElement.textContent);
  if (service.id !== serviceId) throw new Error("Service page content does not match this page.");

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const setText = (selector, value) => $$(selector).forEach((node) => { node.textContent = value; });

  function pageHref(link) {
    return link.href.startsWith("#") ? `index.html${link.href}` : link.href;
  }

  function replaceLinkList(container, links) {
    if (!container) return;
    $$(':scope > a', container).forEach((anchor) => anchor.remove());
    links.forEach((link) => {
      const anchor = document.createElement("a");
      anchor.href = pageHref(link);
      anchor.textContent = link.label;
      container.append(anchor);
    });
  }

  document.title = serviceDirectoryItem.pageTitle;
  const description = $('meta[name="description"]');
  if (description) description.content = service.overview;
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
  replaceLinkList($(".desktopNav"), config.navigation);
  setText("[data-service-title]", service.title);
  setText("[data-service-overview]", service.overview);
  setText("[data-service-process-intro]", service.processIntro);
  setText("[data-insight-label]", service.insight.label);
  setText("[data-insight-value]", service.insight.value);
  setText("[data-insight-text]", service.insight.text);
  setText("[data-footer-summary]", config.footer.summary);
  setText("[data-footer-copyright]", config.footer.copyright);
  setText("[data-address-line-one]", config.address.line1);
  setText("[data-address-line-two]", config.address.line2);
  setText('.siteFooter .footerNav[aria-label="Services"] > span', config.footer.labels.services);
  setText('.siteFooter .footerNav[aria-label="Company"] > span', config.footer.labels.company);
  setText(".siteFooter .footerAddress > span", config.footer.labels.contact);
  replaceLinkList($('.siteFooter .footerNav[aria-label="Services"]'), config.footer.serviceLinks);
  replaceLinkList($('.siteFooter .footerNav[aria-label="Company"]'), config.footer.companyLinks);

  const footerBottom = $(".footerBottom");
  if (footerBottom && config.footer.legalLinks?.length) {
    const legalLinks = document.createElement("nav");
    legalLinks.setAttribute("aria-label", "Legal pages");
    legalLinks.setAttribute("data-footer-legal", "");
    config.footer.legalLinks.forEach((link) => {
      const anchor = document.createElement("a");
      anchor.href = link.href;
      anchor.textContent = link.label;
      legalLinks.append(anchor);
    });
    footerBottom.append(legalLinks);
  }

  const heroImage = $("[data-service-hero-image]");
  heroImage.src = service.heroImage;
  heroImage.alt = service.heroImageAlt;

  const detailImage = $("[data-service-detail-image]");
  detailImage.src = service.detailImage;
  detailImage.alt = service.detailImageAlt;

  const processImage = $("[data-service-process-image]");
  processImage.src = service.processImage;
  processImage.alt = service.processImageAlt;

  function buildHeaderMenu() {
    const details = $(".mobileNav");
    const nav = $("nav", details);
    const links = [config.menuHomeLink, ...config.navigation]
      .filter(Boolean)
      .map((link) => ({
        ...link,
        href: link.href.startsWith("#") ? `index.html${link.href}` : link.href,
      }));
    const linkList = document.createElement("div");
    linkList.className = "headerMenuLinks";
    links.forEach((link, index) => {
      const anchor = document.createElement("a");
      anchor.href = link.href;
      anchor.style.setProperty("--menu-delay", `${110 + index * 45}ms`);
      anchor.innerHTML = `<strong>${link.label}</strong><i aria-hidden="true">→</i>`;
      linkList.append(anchor);

      if (link.href === "index.html#services") {
        anchor.classList.add("headerMenuServicesLink");
        const serviceMenu = document.createElement("details");
        serviceMenu.className = "headerMenuServices";
        serviceMenu.style.setProperty("--menu-delay", `${110 + index * 45}ms`);
        serviceMenu.innerHTML = `<summary><strong>${link.label}</strong><i aria-hidden="true">→</i></summary>`;
        const serviceList = document.createElement("div");
        serviceList.className = "headerMenuServiceList";
        config.services.forEach((serviceItem) => {
          const serviceLink = document.createElement("a");
          serviceLink.href = serviceItem.href;
          serviceLink.textContent = serviceItem.title;
          if (serviceItem.id === serviceId) serviceLink.setAttribute("aria-current", "page");
          serviceList.append(serviceLink);
        });
        serviceMenu.append(serviceList);
        linkList.append(serviceMenu);
      }
    });
    nav.className = "headerMenuPanel";
    nav.replaceChildren();
    nav.innerHTML = `<a class="headerMenuBrand" href="index.html"><img class="brandMark" data-brand-mark src="${config.brand.mark.src}" alt="${config.brand.mark.alt}" width="192" height="256"><span class="headerMenuBrandText"><strong>${config.brand.primary}</strong><small>${config.brand.descriptor}</small></span></a>`;
    nav.append(linkList);
    const visual = document.createElement("figure");
    visual.className = "headerMenuVisual";
    visual.innerHTML = `<img src="assets/images/service-residential-overview.webp" alt="Warmly illuminated entrance of a contemporary residential property" width="1024" height="1536">`;
    nav.append(visual);
    const meta = document.createElement("div");
    meta.className = "headerMenuMeta";
    meta.innerHTML = `<a href="mailto:${config.corporateEmail}"><span data-lucide="mail" aria-hidden="true"></span>${config.corporateEmail}</a><a class="headerMenuQuote" href="contact.html">Request a Quote <span aria-hidden="true">→</span></a>`;
    nav.append(meta);

    const summary = $("summary", details);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const closeDuration = reduceMotion ? 0 : 720;
    let closeTimer = 0;
    let lastFocused = null;

    const finishClose = () => {
      window.clearTimeout(closeTimer);
      details.open = false;
      details.classList.remove("isMenuVisible", "isMenuClosing");
      document.body.classList.remove("headerMenuOpen");
      summary.setAttribute("aria-label", "Open navigation");
    };

    const openMenu = () => {
      window.clearTimeout(closeTimer);
      lastFocused = document.activeElement;
      details.open = true;
      details.classList.remove("isMenuClosing");
      document.body.classList.add("headerMenuOpen");
      summary.setAttribute("aria-label", "Close navigation");

      if (reduceMotion) {
        details.classList.add("isMenuVisible");
        return;
      }

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (details.open) details.classList.add("isMenuVisible");
        });
      });
    };

    const closeMenu = ({ restoreFocus = true } = {}) => {
      if (!details.open || details.classList.contains("isMenuClosing")) return;
      details.classList.remove("isMenuVisible");
      details.classList.add("isMenuClosing");
      summary.setAttribute("aria-label", "Open navigation");

      const complete = () => {
        finishClose();
        if (restoreFocus && lastFocused instanceof HTMLElement) lastFocused.focus();
      };

      if (closeDuration === 0) complete();
      else closeTimer = window.setTimeout(complete, closeDuration);
    };

    summary.addEventListener("click", (event) => {
      event.preventDefault();
      if (details.open) closeMenu();
      else openMenu();
    });

    nav.addEventListener("click", (event) => {
      const link = event.target.closest("a[href]");
      if (!link) return;
      closeMenu({ restoreFocus: false });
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
      if (!focusable.length) return;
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

  const insightIcon = $("[data-insight-icon]");
  insightIcon.dataset.lucide = service.insight.icon;

  const outcomesList = $("[data-service-outcomes]");
  service.outcomes.forEach((content, index) => {
    const item = document.createElement("li");
    if (index === 0 && service.outcomeImage) {
      const outcomeImageUrl = new URL(service.outcomeImage, document.baseURI).href;
      item.style.setProperty("--outcome-image", `url("${outcomeImageUrl}")`);
    }
    const iconWrap = document.createElement("span");
    const icon = document.createElement("span");
    const heading = document.createElement("h3");
    const detail = document.createElement("p");
    iconWrap.className = "serviceOutcomeIcon";
    icon.dataset.lucide = service.outcomeIcons[index];
    icon.setAttribute("aria-hidden", "true");
    heading.textContent = content;
    detail.textContent = service.outcomeDetails[index];
    iconWrap.append(icon);
    item.append(iconWrap, heading, detail);
    outcomesList.append(item);
  });

  const includesList = $("[data-service-includes]");
  service.includes.forEach((content, index) => {
    const item = document.createElement("li");
    const trigger = document.createElement("button");
    const iconWrap = document.createElement("span");
    const icon = document.createElement("span");
    const text = document.createElement("p");
    const arrow = document.createElement("span");
    iconWrap.className = "serviceIncludeIcon";
    trigger.className = "serviceIncludeTrigger";
    trigger.type = "button";
    trigger.dataset.includeIndex = String(index);
    trigger.setAttribute("aria-label", `View details about ${content}`);
    icon.dataset.lucide = service.includeIcons[index];
    icon.setAttribute("aria-hidden", "true");
    text.textContent = content;
    arrow.className = "serviceIncludeArrow";
    arrow.dataset.lucide = "arrow-right";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    iconWrap.append(icon);
    trigger.append(iconWrap, text, arrow);
    item.append(trigger);
    includesList.append(item);
  });

  const processList = $("[data-service-process]");
  service.process.forEach((content, index) => {
    const item = document.createElement("li");
    const iconWrap = document.createElement("span");
    const icon = document.createElement("span");
    const heading = document.createElement("h3");
    const detail = document.createElement("p");
    iconWrap.className = "serviceProcessIcon";
    icon.dataset.lucide = service.processIcons[index];
    icon.setAttribute("aria-hidden", "true");
    heading.textContent = content;
    detail.textContent = service.processDetails[index];
    iconWrap.append(icon);
    item.append(iconWrap, heading, detail);
    processList.append(item);
  });

  const otherServices = $("[data-other-services]");
  config.services.filter((item) => item.id !== service.id).forEach((item) => {
    const link = document.createElement("a");
    link.href = item.href;
    link.innerHTML = `<span>${item.title}</span><span data-lucide="arrow-right" aria-hidden="true">→</span>`;
    otherServices.append(link);
  });

  const emailLinks = $$('[data-email-link]');
  emailLinks.forEach((link) => {
    link.href = `mailto:${config.corporateEmail}`;
    link.textContent = config.corporateEmail;
  });

  const serviceDialog = $("[data-service-dialog]");
  const dialogTitle = $("[data-service-detail-title]");
  const dialogDescription = $("[data-service-detail-description]");
  const dialogPoints = $("[data-service-detail-points]");
  const dialogIcon = $("[data-service-detail-icon]");
  const dialogCurrent = $("[data-service-detail-current]");
  const dialogTotal = $("[data-service-detail-total]");
  let activeInclude = 0;

  function renderIncludeDetail(index) {
    const total = service.includes.length;
    activeInclude = (index + total) % total;
    const detail = service.includeDetails[activeInclude];
    dialogTitle.textContent = service.includes[activeInclude];
    dialogDescription.textContent = detail.description;
    dialogCurrent.textContent = String(activeInclude + 1).padStart(2, "0");
    dialogTotal.textContent = String(total).padStart(2, "0");
    dialogPoints.replaceChildren();
    detail.points.forEach((point) => {
      const item = document.createElement("li");
      item.textContent = point;
      dialogPoints.append(item);
    });
    dialogIcon.replaceChildren();
    const icon = document.createElement("span");
    icon.dataset.lucide = service.includeIcons[activeInclude];
    icon.setAttribute("aria-hidden", "true");
    dialogIcon.append(icon);
    if (window.lucide) window.lucide.createIcons({ attrs: { "stroke-width": 1.5 } });
  }

  $$("[data-include-index]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      renderIncludeDetail(Number(trigger.dataset.includeIndex));
      serviceDialog.showModal();
    });
  });
  $("[data-service-detail-close]").addEventListener("click", () => serviceDialog.close());
  $("[data-service-detail-previous]").addEventListener("click", () => renderIncludeDetail(activeInclude - 1));
  $("[data-service-detail-next]").addEventListener("click", () => renderIncludeDetail(activeInclude + 1));
  serviceDialog.addEventListener("click", (event) => {
    if (event.target === serviceDialog) serviceDialog.close();
  });
  $("a", $("footer", serviceDialog)).addEventListener("click", () => serviceDialog.close());

  if (window.lucide) window.lucide.createIcons({ attrs: { "stroke-width": 1.5 } });
})();
