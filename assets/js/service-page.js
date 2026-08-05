(function () {
  "use strict";

  const config = window.SITE_CONFIG;
  const serviceId = document.body.dataset.serviceId;
  const service = config?.services.find((item) => item.id === serviceId);
  if (!config || !service) throw new Error("Service page configuration is unavailable.");

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const setText = (selector, value) => $$(selector).forEach((node) => { node.textContent = value; });

  setText("[data-brand-name]", config.brand.primary);
  setText("[data-brand-descriptor]", config.brand.descriptor);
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
    const links = [
      { label: "Services", href: "index.html#services" },
      { label: "Why Us", href: "index.html#owners" },
      { label: "Pricing", href: "index.html#pricing" },
      { label: "About", href: "index.html#owners" },
      { label: "Contact", href: "index.html#contact" },
    ];
    const linkList = document.createElement("div");
    linkList.className = "headerMenuLinks";
    links.forEach((link, index) => {
      const anchor = document.createElement("a");
      anchor.href = link.href;
      anchor.innerHTML = `<span>${String(index + 1).padStart(2, "0")}</span><strong>${link.label}</strong><i aria-hidden="true">→</i>`;
      linkList.append(anchor);
    });
    nav.className = "headerMenuPanel";
    nav.replaceChildren();
    nav.innerHTML = `<a class="headerMenuBrand" href="index.html"><strong>${config.brand.primary}</strong><small>${config.brand.descriptor}</small></a>`;
    nav.append(linkList);
    const visual = document.createElement("figure");
    visual.className = "headerMenuVisual";
    visual.innerHTML = `<img src="assets/images/service-residential-overview.webp" alt="Warmly illuminated entrance of a contemporary residential property" width="1024" height="1536">`;
    nav.append(visual);
    const meta = document.createElement("div");
    meta.className = "headerMenuMeta";
    meta.innerHTML = `<a href="mailto:${config.corporateEmail}"><span data-lucide="mail" aria-hidden="true"></span>${config.corporateEmail}</a><a href="tel:${config.corporatePhone.replace(/[^+\d]/g, "")}"><span data-lucide="phone" aria-hidden="true"></span>${config.corporatePhone}</a><a class="headerMenuQuote" href="index.html#contact">Request a Quote <span aria-hidden="true">→</span></a>`;
    nav.append(meta);
    details.addEventListener("toggle", () => {
      document.body.classList.toggle("headerMenuOpen", details.open);
      $("summary", details).setAttribute("aria-label", details.open ? "Close navigation" : "Open navigation");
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

  const mobileNav = $(".mobileNav");
  $$(".mobileNav a").forEach((link) => link.addEventListener("click", () => mobileNav.removeAttribute("open")));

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
