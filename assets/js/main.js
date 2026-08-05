(function () {
  "use strict";

  const config = window.SITE_CONFIG;
  if (!config) {
    throw new Error("SITE_CONFIG is not available.");
  }

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function setText(selector, value) {
    $$(selector).forEach((element) => {
      element.textContent = value;
    });
  }

  function setLink(element, link) {
    element.href = link.href;
    element.textContent = link.label;
  }

  function appendLinks(container, links) {
    links.forEach((link) => {
      const anchor = document.createElement("a");
      setLink(anchor, link);
      container.append(anchor);
    });
  }

  document.title = `${config.brand.primary} | Property Management That Works Quietly`;
  const description = $('meta[name="description"]');
  if (description) description.content = config.siteDescription;

  setText("[data-brand-name]", config.brand.primary);
  setText("[data-brand-descriptor]", config.brand.descriptor);

  const desktopNav = $("[data-primary-nav]");
  const mobileNav = $("[data-mobile-nav]");
  appendLinks(desktopNav, config.navigation);
  appendLinks(mobileNav, config.navigation);

  function buildHeaderMenu() {
    const details = $(".mobileNav");
    const nav = $("[data-mobile-nav]", details);
    const links = [
      ...config.navigation.slice(0, 3),
      { label: "About", href: "#owners" },
      config.navigation.at(-1),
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
    nav.innerHTML = `<a class="headerMenuBrand" href="#top"><strong>${config.brand.primary}</strong><small>${config.brand.descriptor}</small></a>`;
    nav.append(linkList);
    const visual = document.createElement("figure");
    visual.className = "headerMenuVisual";
    visual.innerHTML = `<img src="assets/images/service-residential-overview.webp" alt="Warmly illuminated entrance of a contemporary residential property" width="1024" height="1536">`;
    nav.append(visual);
    const meta = document.createElement("div");
    meta.className = "headerMenuMeta";
    meta.innerHTML = `<a href="mailto:${config.corporateEmail}"><span data-lucide="mail" aria-hidden="true"></span>${config.corporateEmail}</a><a href="tel:${config.corporatePhone.replace(/[^+\d]/g, "")}"><span data-lucide="phone" aria-hidden="true"></span>${config.corporatePhone}</a><a class="headerMenuQuote" href="#contact">Request a Quote <span aria-hidden="true">→</span></a>`;
    nav.append(meta);
    details.addEventListener("toggle", () => {
      document.body.classList.toggle("headerMenuOpen", details.open);
      $("summary", details).setAttribute("aria-label", details.open ? "Close navigation" : "Open navigation");
    });
  }

  buildHeaderMenu();

  setText("[data-hero-eyebrow]", config.hero.eyebrow);
  const heroHeadline = $("[data-hero-headline]");
  config.hero.headline.forEach((line, index) => {
    const mask = document.createElement("span");
    const text = document.createElement("span");
    mask.className = "headlineMask";
    text.textContent = line;
    text.style.animationDelay = `${140 + index * 85}ms`;
    mask.append(text);
    heroHeadline.append(mask);
  });
  setText("[data-hero-copy]", config.hero.supportingCopy);
  const heroCta = $("[data-hero-cta]");
  heroCta.href = config.hero.ctaHref;
  $("span", heroCta).textContent = config.hero.ctaLabel;
  const heroImage = $("[data-hero-image]");
  heroImage.src = config.hero.image;
  heroImage.alt = config.hero.imageAlt;
  const heroStats = $("[data-hero-stats]");
  config.hero.statistics.forEach((stat) => {
    const item = document.createElement("div");
    const value = document.createElement("strong");
    const label = document.createElement("span");
    item.className = "heroStat";
    value.textContent = stat.value;
    label.textContent = stat.label;
    item.append(value, label);
    heroStats.append(item);
  });

  setText("[data-services-eyebrow]", config.servicesIntro.eyebrow);
  setText("[data-services-heading]", config.servicesIntro.heading);
  setText("[data-services-copy]", config.servicesIntro.body);
  $("[data-services-link] span").textContent = config.servicesIntro.linkLabel;
  const servicesList = $("[data-services-list]");
  config.services.forEach((service, index) => {
    const article = document.createElement("article");
    const link = document.createElement("a");
    const text = document.createElement("div");
    const heading = document.createElement("h3");
    const arrow = document.createElement("span");
    const imageWrap = document.createElement("div");
    const image = document.createElement("img");

    article.className = "serviceItem";
    article.id = service.id;
    article.dataset.serviceIndex = String(index);
    article.setAttribute("role", "group");
    article.setAttribute("aria-roledescription", "slide");
    link.href = service.href;
    link.setAttribute("aria-label", `Learn more about ${service.title}`);
    text.className = "serviceText";
    heading.textContent = service.title;
    arrow.className = "serviceArrow";
    arrow.dataset.lucide = "arrow-right";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    imageWrap.className = "serviceImage";
    image.src = service.image;
    image.alt = service.imageAlt;
    image.width = 640;
    image.height = 960;
    image.loading = "lazy";

    text.append(heading, arrow);
    imageWrap.append(image);
    link.append(text, imageWrap);
    article.append(link);
    servicesList.append(article);
  });

  const servicesStage = $("[data-services-stage]");
  const serviceItems = $$(".serviceItem", servicesList);
  let activeService = 0;
  let servicePointerStart = 0;
  let servicePointerDelta = 0;
  let servicePointerActive = false;
  let servicePointerCaptured = false;
  let serviceSuppressClick = false;

  function getServiceOffset(index) {
    const total = serviceItems.length;
    let offset = (index - activeService + total) % total;
    if (offset > total / 2) offset -= total;
    return offset;
  }

  function renderServices(nextIndex, focusStage = false) {
    const total = serviceItems.length;
    activeService = (nextIndex + total) % total;

    serviceItems.forEach((item, index) => {
      const offset = getServiceOffset(index);
      const absoluteOffset = Math.abs(offset);
      const link = $("a", item);
      const isActive = index === activeService;

      item.style.setProperty("--offset", String(offset));
      item.style.setProperty("--abs-offset", String(absoluteOffset));
      item.classList.toggle("isActive", isActive);
      item.setAttribute(
        "aria-label",
        `${index + 1} of ${total}: ${config.services[index].title}`,
      );
      link.tabIndex = isActive ? 0 : -1;
      if (isActive) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });

    servicesStage.setAttribute(
      "aria-label",
      `Property management services. ${config.services[activeService].title} is selected.`,
    );

    if (focusStage) servicesStage.focus({ preventScroll: true });
  }

  servicesStage.addEventListener("click", (event) => {
    if (serviceSuppressClick) {
      event.preventDefault();
      serviceSuppressClick = false;
      return;
    }

    const clickedItem = serviceItems
      .map((item, index) => {
        const bounds = item.getBoundingClientRect();
        const containsPointer =
          event.clientX >= bounds.left &&
          event.clientX <= bounds.right &&
          event.clientY >= bounds.top &&
          event.clientY <= bounds.bottom;

        return {
          index,
          containsPointer,
          distanceFromCenter: Math.hypot(
            event.clientX - (bounds.left + bounds.width / 2),
            event.clientY - (bounds.top + bounds.height / 2),
          ),
        };
      })
      .filter(({ containsPointer }) => containsPointer)
      .sort((first, second) => first.distanceFromCenter - second.distanceFromCenter)[0];

    if (clickedItem && clickedItem.index !== activeService) {
      event.preventDefault();
      renderServices(clickedItem.index, true);
    }
  });

  $("[data-services-previous]").addEventListener("click", () => {
    renderServices(activeService - 1);
  });
  $("[data-services-next]").addEventListener("click", () => {
    renderServices(activeService + 1);
  });

  servicesStage.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      renderServices(activeService - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      renderServices(activeService + 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      renderServices(0);
    } else if (event.key === "End") {
      event.preventDefault();
      renderServices(serviceItems.length - 1);
    }
  });

  servicesStage.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    servicePointerActive = true;
    servicePointerCaptured = false;
    servicePointerStart = event.clientX;
    servicePointerDelta = 0;
  });

  servicesStage.addEventListener("pointermove", (event) => {
    if (!servicePointerActive) return;
    servicePointerDelta = event.clientX - servicePointerStart;

    if (!servicePointerCaptured && Math.abs(servicePointerDelta) >= 6) {
      servicesStage.setPointerCapture(event.pointerId);
      servicePointerCaptured = true;
      servicesList.classList.add("isDragging");
    }
  });

  function finishServiceDrag() {
    if (!servicePointerActive) return;
    servicePointerActive = false;
    servicePointerCaptured = false;
    servicesList.classList.remove("isDragging");

    if (Math.abs(servicePointerDelta) >= 46) {
      serviceSuppressClick = true;
      window.setTimeout(() => {
        serviceSuppressClick = false;
      }, 0);
      renderServices(activeService + (servicePointerDelta < 0 ? 1 : -1));
    }
    servicePointerDelta = 0;
  }

  servicesStage.addEventListener("pointerup", finishServiceDrag);
  servicesStage.addEventListener("pointercancel", finishServiceDrag);

  function syncServiceWithHash() {
    const hash = window.location.hash.slice(1);
    const index = config.services.findIndex((service) => service.id === hash);
    if (index >= 0) renderServices(index);
  }

  window.addEventListener("hashchange", syncServiceWithHash);
  renderServices(0);

  setText("[data-trust-eyebrow]", config.trust.eyebrow);
  setText("[data-trust-heading]", config.trust.heading);
  setText("[data-trust-copy]", config.trust.body);
  setText("[data-trust-signature]", config.trust.signature);
  const trustFactors = $("[data-trust-factors]");
  config.trust.factors.forEach((factor) => {
    const item = document.createElement("li");
    const number = document.createElement("span");
    const title = document.createElement("strong");
    number.textContent = factor.number;
    title.textContent = factor.title;
    item.append(number, title);
    trustFactors.append(item);
  });

  setText("[data-performance-eyebrow]", config.performance.eyebrow);
  setText("[data-performance-heading]", config.performance.heading);
  setText("[data-performance-copy]", config.performance.body);
  const performanceImage = $("[data-performance-image]");
  performanceImage.src = config.performance.image;
  performanceImage.alt = config.performance.imageAlt;
  const metrics = $("[data-performance-metrics]");
  config.performance.metrics.forEach((metric) => {
    const item = document.createElement("div");
    const label = document.createElement("dt");
    const value = document.createElement("dd");
    label.textContent = metric.label;
    value.textContent = metric.value;
    item.append(label, value);
    metrics.append(item);
  });

  setText("[data-pricing-eyebrow]", config.pricing.eyebrow);
  setText("[data-pricing-heading]", config.pricing.heading);
  setText("[data-pricing-copy]", config.pricing.body);
  setText("[data-pricing-note]", config.pricing.note);
  const pricingCta = $("[data-pricing-cta]");
  pricingCta.href = config.pricing.ctaHref;
  $("span", pricingCta).textContent = config.pricing.ctaLabel;
  const pricingList = $("[data-pricing-list]");
  config.pricing.plans.forEach((plan) => {
    const row = document.createElement("article");
    row.className = "pricingRow";

    const number = document.createElement("span");
    number.className = "pricingNumber";
    number.textContent = plan.number;

    const name = document.createElement("div");
    name.className = "pricingName";
    const heading = document.createElement("h3");
    const descriptionText = document.createElement("p");
    heading.textContent = plan.name;
    descriptionText.textContent = plan.description;
    name.append(heading, descriptionText);

    const price = document.createElement("div");
    price.className = "pricingValue";
    const value = document.createElement("strong");
    const cadence = document.createElement("span");
    value.textContent = plan.price;
    cadence.textContent = plan.cadence;
    price.append(value, cadence);

    row.append(number, name, price);
    pricingList.append(row);
  });

  let activeTestimonial = 0;
  const testimonialContent = $(".testimonialContent");
  const testimonialPortrait = $(".testimonialPortrait");

  function renderTestimonial() {
    const testimonial = config.testimonials[activeTestimonial];
    setText("[data-testimonial-current]", String(activeTestimonial + 1).padStart(2, "0"));
    setText("[data-testimonial-total]", String(config.testimonials.length).padStart(2, "0"));
    setText("[data-testimonial-quote]", testimonial.quote);
    setText("[data-testimonial-name]", testimonial.name);
    setText("[data-testimonial-role]", testimonial.role);
    const image = $("[data-testimonial-image]");
    image.src = testimonial.image;
    image.alt = testimonial.imageAlt;

    [testimonialContent, testimonialPortrait].forEach((element) => {
      element.style.animation = "none";
      void element.offsetWidth;
      element.style.animation = "";
    });
  }

  $("[data-testimonial-previous]").addEventListener("click", () => {
    activeTestimonial =
      (activeTestimonial - 1 + config.testimonials.length) % config.testimonials.length;
    renderTestimonial();
  });
  $("[data-testimonial-next]").addEventListener("click", () => {
    activeTestimonial = (activeTestimonial + 1) % config.testimonials.length;
    renderTestimonial();
  });
  renderTestimonial();

  setText("[data-collaboration-eyebrow]", config.advertiseAndCollaborate.eyebrow);
  setText("[data-collaboration-title]", config.advertiseAndCollaborate.title);
  setText("[data-collaboration-copy]", config.advertiseAndCollaborate.body);

  $$("[data-email-link]").forEach((link) => {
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

  const form = $("[data-quote-form]");
  const submitButton = $('button[type="submit"]', form);
  const submitLabel = $("[data-submit-label]");
  const errorMessage = $("[data-form-error]");
  const successPanel = $("[data-form-success]");
  $("p", successPanel).textContent = config.forms.successMessage;
  form.action = config.forms.endpoint;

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
    $("#contact-name").focus();
  });

  setText("[data-final-eyebrow]", config.finalCta.eyebrow);
  setText("[data-final-heading]", config.finalCta.heading);
  setText("[data-final-copy]", config.finalCta.body);
  const finalImage = $("[data-final-image]");
  finalImage.src = config.finalCta.image;
  finalImage.alt = config.finalCta.imageAlt;
  const finalCta = $("[data-final-cta]");
  finalCta.href = config.finalCta.ctaHref;
  $("span", finalCta).textContent = config.finalCta.ctaLabel;

  setText("[data-footer-summary]", config.footer.summary);
  setText("[data-footer-copyright]", config.footer.copyright);
  setText("[data-address-line-one]", config.address.line1);
  setText("[data-address-line-two]", config.address.line2);
  appendLinks($("[data-footer-services]"), config.footer.serviceLinks);
  appendLinks($("[data-footer-company]"), config.footer.companyLinks);

  $$(".mobileNav a").forEach((link) => {
    link.addEventListener("click", () => {
      $(".mobileNav").removeAttribute("open");
    });
  });

  if (window.lucide) window.lucide.createIcons({ attrs: { "stroke-width": 1.5 } });
})();
