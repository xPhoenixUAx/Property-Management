(function () {
  "use strict";

  const config = window.SITE_CONFIG;
  if (!config) {
    throw new Error("SITE_CONFIG is not available.");
  }

  const pageContentElement = document.querySelector("#home-page-content");
  if (!pageContentElement) {
    throw new Error("Home page content is not available.");
  }
  const pageContent = JSON.parse(pageContentElement.textContent);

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

  document.title = config.pageTitles.home;
  const description = $('meta[name="description"]');
  if (description) description.content = config.siteDescription;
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

  const desktopNav = $("[data-primary-nav]");
  const mobileNav = $("[data-mobile-nav]");
  appendLinks(desktopNav, config.navigation);
  appendLinks(mobileNav, config.navigation);

  function buildHeaderMenu() {
    const details = $(".mobileNav");
    const nav = $("[data-mobile-nav]", details);
    const links = [config.menuHomeLink, ...config.navigation].filter(Boolean);
    const linkList = document.createElement("div");
    linkList.className = "headerMenuLinks";
    links.forEach((link, index) => {
      const anchor = document.createElement("a");
      anchor.href = link.href;
      anchor.style.setProperty("--menu-delay", `${110 + index * 45}ms`);
      anchor.innerHTML = `<strong>${link.label}</strong><i aria-hidden="true">→</i>`;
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
    nav.innerHTML = `<a class="headerMenuBrand" href="#top"><img class="brandMark" data-brand-mark src="${config.brand.mark.src}" alt="${config.brand.mark.alt}" width="192" height="256"><span class="headerMenuBrandText"><strong>${config.brand.primary}</strong><small>${config.brand.descriptor}</small></span></a>`;
    nav.append(linkList);
    const visual = document.createElement("figure");
    visual.className = "headerMenuVisual";
    visual.innerHTML = `<img src="assets/images/service-residential-overview.webp" alt="Warmly illuminated entrance of a contemporary residential property" width="1024" height="1536">`;
    nav.append(visual);
    const meta = document.createElement("div");
    meta.className = "headerMenuMeta";
    meta.innerHTML = `<a href="mailto:${config.corporateEmail}"><span data-lucide="mail" aria-hidden="true"></span>${config.corporateEmail}</a><a class="headerMenuQuote" href="#contact">Request a Quote <span aria-hidden="true">→</span></a>`;
    nav.append(meta);

    const summary = $("summary", details);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const closeDuration = reduceMotion ? 0 : 720;
    let closeTimer = 0;
    let lastFocused = null;
    let afterClose = null;

    const finishClose = () => {
      window.clearTimeout(closeTimer);
      details.open = false;
      details.classList.remove("isMenuVisible", "isMenuClosing");
      document.body.classList.remove("headerMenuOpen");
      summary.setAttribute("aria-label", "Open navigation");
      const callback = afterClose;
      afterClose = null;
      callback?.();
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

    const closeMenu = ({ restoreFocus = true, onClosed = null } = {}) => {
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
    };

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

  setText("[data-hero-eyebrow]", pageContent.hero.eyebrow);
  const heroHeadline = $("[data-hero-headline]");
  pageContent.hero.headline.forEach((line, index) => {
    const mask = document.createElement("span");
    const text = document.createElement("span");
    mask.className = "headlineMask";
    text.textContent = line;
    text.style.animationDelay = `${140 + index * 85}ms`;
    mask.append(text);
    heroHeadline.append(mask);
  });
  setText("[data-hero-copy]", pageContent.hero.supportingCopy);
  const heroCta = $("[data-hero-cta]");
  heroCta.href = pageContent.hero.ctaHref;
  $("span", heroCta).textContent = pageContent.hero.ctaLabel;
  const heroImage = $("[data-hero-image]");
  heroImage.src = pageContent.hero.image;
  heroImage.alt = pageContent.hero.imageAlt;
  const heroStats = $("[data-hero-stats]");
  pageContent.hero.statistics.forEach((stat) => {
    const item = document.createElement("div");
    const value = document.createElement("strong");
    const label = document.createElement("span");
    item.className = "heroStat";
    value.textContent = stat.value;
    label.textContent = stat.label;
    item.append(value, label);
    heroStats.append(item);
  });

  setText("[data-services-eyebrow]", pageContent.servicesIntro.eyebrow);
  setText("[data-services-heading]", pageContent.servicesIntro.heading);
  setText("[data-services-copy]", pageContent.servicesIntro.body);
  $("[data-services-link] span").textContent = pageContent.servicesIntro.linkLabel;
  const servicesList = $("[data-services-list]");
  pageContent.services.forEach((service, index) => {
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
        `${index + 1} of ${total}: ${pageContent.services[index].title}`,
      );
      link.tabIndex = isActive ? 0 : -1;
      if (isActive) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });

    servicesStage.setAttribute(
      "aria-label",
      `Property management services. ${pageContent.services[activeService].title} is selected.`,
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
    const index = pageContent.services.findIndex((service) => service.id === hash);
    if (index >= 0) renderServices(index);
  }

  window.addEventListener("hashchange", syncServiceWithHash);
  renderServices(0);

  setText("[data-about-eyebrow]", pageContent.about.eyebrow);
  setText("[data-about-heading]", pageContent.about.heading);
  setText("[data-about-lead]", pageContent.about.lead);

  const aboutPrimaryImage = $("[data-about-primary-image]");
  aboutPrimaryImage.src = pageContent.about.primaryImage;
  aboutPrimaryImage.alt = pageContent.about.primaryImageAlt;
  const aboutSecondaryImage = $("[data-about-secondary-image]");
  aboutSecondaryImage.src = pageContent.about.secondaryImage;
  aboutSecondaryImage.alt = pageContent.about.secondaryImageAlt;

  const aboutBody = $("[data-about-body]");
  pageContent.about.body.forEach((paragraph) => {
    const copy = document.createElement("p");
    copy.textContent = paragraph;
    aboutBody.append(copy);
  });

  const aboutPrinciples = $("[data-about-principles]");
  pageContent.about.principles.forEach((principle) => {
    const item = document.createElement("div");
    const label = document.createElement("dt");
    const value = document.createElement("dd");
    label.textContent = principle.label;
    value.textContent = principle.value;
    item.append(label, value);
    aboutPrinciples.append(item);
  });

  const aboutSection = $(".aboutSection");
  const aboutReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !aboutReduceMotion) {
    aboutSection.classList.add("is-reveal-ready");
    const aboutObserver = new IntersectionObserver(
      ([entry], observer) => {
        if (!entry.isIntersecting) return;
        aboutSection.classList.add("is-in-view");
        observer.disconnect();
      },
      { threshold: 0.16 },
    );
    aboutObserver.observe(aboutSection);
  } else {
    aboutSection.classList.add("is-in-view");
  }

  setText("[data-trust-eyebrow]", pageContent.trust.eyebrow);
  setText("[data-trust-heading]", pageContent.trust.heading);
  setText("[data-trust-copy]", pageContent.trust.body);
  setText("[data-trust-signature]", pageContent.trust.signature);
  const trustFactors = $("[data-trust-factors]");
  pageContent.trust.factors.forEach((factor) => {
    const item = document.createElement("li");
    const title = document.createElement("strong");
    title.textContent = factor.title;
    item.append(title);
    trustFactors.append(item);
  });

  setText("[data-performance-eyebrow]", pageContent.performance.eyebrow);
  setText("[data-performance-heading]", pageContent.performance.heading);
  setText("[data-performance-copy]", pageContent.performance.body);
  const performanceImage = $("[data-performance-image]");
  performanceImage.src = pageContent.performance.image;
  performanceImage.alt = pageContent.performance.imageAlt;
  const metrics = $("[data-performance-metrics]");
  pageContent.performance.metrics.forEach((metric) => {
    const item = document.createElement("div");
    const label = document.createElement("dt");
    const value = document.createElement("dd");
    label.textContent = metric.label;
    value.textContent = metric.value;
    item.append(label, value);
    metrics.append(item);
  });

  setText("[data-pricing-eyebrow]", pageContent.pricing.eyebrow);
  setText("[data-pricing-heading]", pageContent.pricing.heading);
  setText("[data-pricing-copy]", pageContent.pricing.body);
  setText("[data-pricing-note]", pageContent.pricing.note);
  const pricingCta = $("[data-pricing-cta]");
  pricingCta.href = pageContent.pricing.ctaHref;
  $("span", pricingCta).textContent = pageContent.pricing.ctaLabel;
  const pricingList = $("[data-pricing-list]");
  pageContent.pricing.plans.forEach((plan) => {
    const row = document.createElement("article");
    row.className = "pricingRow";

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

    row.append(name, price);
    pricingList.append(row);
  });

  pageContent.testimonials.forEach(({ image }) => {
    const preload = new Image();
    preload.src = image;
  });

  let activeTestimonial = 0;
  const testimonialSection = $(".testimonialSection");
  const testimonialContent = $(".testimonialContent");
  const testimonialPortrait = $(".testimonialPortrait");
  const testimonialReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const testimonialAutoplayDelay = 6200;
  const testimonialFadeDuration = 360;
  let testimonialAutoplayTimer = 0;
  let testimonialTransitionTimer = 0;
  let testimonialIsTransitioning = false;
  let testimonialIsVisible = false;
  let testimonialPointerPaused = false;
  let testimonialFocusPaused = false;

  function renderTestimonial() {
    const testimonial = pageContent.testimonials[activeTestimonial];
    setText("[data-testimonial-quote]", testimonial.quote);
    setText("[data-testimonial-name]", testimonial.name);
    setText("[data-testimonial-role]", testimonial.role);
    const image = $("[data-testimonial-image]");
    image.src = testimonial.image;
    image.alt = testimonial.imageAlt;
  }

  function clearTestimonialAutoplay() {
    window.clearTimeout(testimonialAutoplayTimer);
  }

  function canAutoplayTestimonials() {
    return (
      !testimonialReducedMotion &&
      testimonialIsVisible &&
      !testimonialPointerPaused &&
      !testimonialFocusPaused &&
      !document.hidden &&
      !testimonialIsTransitioning
    );
  }

  function scheduleTestimonialAutoplay() {
    clearTestimonialAutoplay();
    if (!canAutoplayTestimonials()) return;
    testimonialAutoplayTimer = window.setTimeout(() => {
      changeTestimonial(1);
    }, testimonialAutoplayDelay);
  }

  function changeTestimonial(direction) {
    if (testimonialIsTransitioning || pageContent.testimonials.length < 2) return;
    clearTestimonialAutoplay();
    testimonialIsTransitioning = true;

    const commitChange = () => {
      activeTestimonial =
        (activeTestimonial + direction + pageContent.testimonials.length) % pageContent.testimonials.length;
      renderTestimonial();

      window.requestAnimationFrame(() => {
        testimonialSection.classList.remove("isTestimonialLeaving");
        testimonialTransitionTimer = window.setTimeout(() => {
          testimonialIsTransitioning = false;
          scheduleTestimonialAutoplay();
        }, testimonialReducedMotion ? 0 : 520);
      });
    };

    if (testimonialReducedMotion) {
      commitChange();
      return;
    }

    testimonialSection.classList.add("isTestimonialLeaving");
    testimonialTransitionTimer = window.setTimeout(commitChange, testimonialFadeDuration);
  }

  $("[data-testimonial-previous]").addEventListener("click", () => {
    changeTestimonial(-1);
  });
  $("[data-testimonial-next]").addEventListener("click", () => {
    changeTestimonial(1);
  });

  testimonialSection.addEventListener("mouseenter", () => {
    testimonialPointerPaused = true;
    clearTestimonialAutoplay();
  });
  testimonialSection.addEventListener("mouseleave", () => {
    testimonialPointerPaused = false;
    scheduleTestimonialAutoplay();
  });
  testimonialSection.addEventListener("focusin", (event) => {
    testimonialFocusPaused = event.target.matches(":focus-visible");
    if (testimonialFocusPaused) clearTestimonialAutoplay();
  });
  testimonialSection.addEventListener("focusout", () => {
    window.requestAnimationFrame(() => {
      testimonialFocusPaused = testimonialSection.contains(document.activeElement);
      scheduleTestimonialAutoplay();
    });
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) clearTestimonialAutoplay();
    else scheduleTestimonialAutoplay();
  });

  if ("IntersectionObserver" in window) {
    const testimonialObserver = new IntersectionObserver(
      ([entry]) => {
        testimonialIsVisible = entry.isIntersecting;
        if (testimonialIsVisible) scheduleTestimonialAutoplay();
        else clearTestimonialAutoplay();
      },
      { threshold: 0.35 },
    );
    testimonialObserver.observe(testimonialSection);
  } else {
    testimonialIsVisible = true;
  }

  renderTestimonial();
  scheduleTestimonialAutoplay();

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
    const label = field?.querySelector(`label[for="${select.id}"]`);
    const placeholderOption = [...select.options].find((option) => option.value === "");
    const selectableOptions = [...select.options].filter((option) => option.value !== "" && !option.disabled);
    const wrapper = document.createElement("div");
    const trigger = document.createElement("button");
    const triggerText = document.createElement("span");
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

    if (label) {
      if (!label.id) label.id = `${select.id}-label`;
      trigger.setAttribute("aria-labelledby", `${label.id} ${triggerId}`);
      label.addEventListener("click", (event) => {
        event.preventDefault();
        trigger.focus();
      });
    }

    triggerText.className = "customSelectValue";
    arrow.className = "customSelectArrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.append(document.createElement("i"), document.createElement("i"));
    trigger.append(triggerText, arrow);

    panel.className = "customSelectPanel";
    panel.id = listboxId;
    panel.setAttribute("role", "listbox");
    panel.setAttribute("aria-hidden", "true");

    const optionElements = selectableOptions.map((option) => {
      const customOption = document.createElement("div");
      customOption.className = "customSelectOption";
      customOption.setAttribute("role", "option");
      customOption.setAttribute("tabindex", "-1");
      customOption.dataset.value = option.value;
      customOption.textContent = option.textContent;
      panel.append(customOption);
      return customOption;
    });

    select.classList.add("customSelectNative");
    select.tabIndex = -1;
    select.setAttribute("aria-hidden", "true");
    select.before(wrapper);
    wrapper.append(select, trigger, panel);

    function renderValue() {
      const selected = select.options[select.selectedIndex];
      const hasValue = Boolean(select.value);
      triggerText.textContent = hasValue ? selected.textContent : placeholderOption?.textContent || "Select an option";
      trigger.classList.toggle("is-placeholder", !hasValue);
      optionElements.forEach((customOption) => {
        customOption.setAttribute("aria-selected", String(customOption.dataset.value === select.value));
      });
    }

    function close({ restoreFocus = false } = {}) {
      wrapper.classList.remove("is-open");
      field?.classList.remove("is-select-open");
      trigger.setAttribute("aria-expanded", "false");
      panel.setAttribute("aria-hidden", "true");
      if (restoreFocus) trigger.focus({ preventScroll: true });
    }

    function open(preferredIndex) {
      customSelectControllers.forEach((controller) => {
        if (controller.select !== select) controller.close();
      });
      wrapper.classList.add("is-open");
      field?.classList.add("is-select-open");
      trigger.setAttribute("aria-expanded", "true");
      panel.setAttribute("aria-hidden", "false");

      if (Number.isInteger(preferredIndex)) {
        const selectedIndex = optionElements.findIndex(
          (customOption) => customOption.dataset.value === select.value,
        );
        const targetIndex = selectedIndex >= 0 ? selectedIndex : preferredIndex;
        optionElements[Math.max(0, Math.min(targetIndex, optionElements.length - 1))]?.focus({ preventScroll: true });
      }
    }

    function choose(customOption) {
      select.value = customOption.dataset.value;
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
        open(event.key === "ArrowDown" ? 0 : optionElements.length - 1);
      } else if (event.key === "Escape") {
        close();
      }
    });

    optionElements.forEach((customOption, optionIndex) => {
      customOption.addEventListener("click", () => choose(customOption));
      customOption.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          const direction = event.key === "ArrowDown" ? 1 : -1;
          const nextIndex = (optionIndex + direction + optionElements.length) % optionElements.length;
          optionElements[nextIndex].focus({ preventScroll: true });
        } else if (event.key === "Home" || event.key === "End") {
          event.preventDefault();
          optionElements[event.key === "Home" ? 0 : optionElements.length - 1].focus({ preventScroll: true });
        } else if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          choose(customOption);
        } else if (event.key === "Escape") {
          event.preventDefault();
          close({ restoreFocus: true });
        } else if (event.key === "Tab") {
          close();
        }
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
    $("#contact-name").focus();
  });

  setText("[data-faq-eyebrow]", pageContent.faq.eyebrow);
  setText("[data-faq-heading]", pageContent.faq.heading);
  setText("[data-faq-intro]", pageContent.faq.intro);

  const faqCta = $("[data-faq-cta]");
  faqCta.href = pageContent.faq.ctaHref;
  $("span", faqCta).textContent = pageContent.faq.ctaLabel;

  const faqList = $("[data-faq-list]");
  const faqItems = pageContent.faq.items.map((item, index) => {
    const itemElement = document.createElement("article");
    const questionId = `faq-question-${index + 1}`;
    const answerId = `faq-answer-${index + 1}`;
    itemElement.className = "faqItem";

    const question = document.createElement("button");
    question.className = "faqQuestion";
    question.type = "button";
    question.id = questionId;
    question.setAttribute("aria-expanded", String(index === 0));
    question.setAttribute("aria-controls", answerId);

    const questionText = document.createElement("span");
    questionText.textContent = item.question;
    const toggle = document.createElement("span");
    toggle.className = "faqToggle";
    toggle.setAttribute("aria-hidden", "true");
    toggle.append(document.createElement("i"), document.createElement("i"));
    question.append(questionText, toggle);

    const answer = document.createElement("div");
    answer.className = "faqAnswer";
    answer.id = answerId;
    answer.setAttribute("role", "region");
    answer.setAttribute("aria-labelledby", questionId);
    answer.setAttribute("aria-hidden", String(index !== 0));
    const answerInner = document.createElement("div");
    const answerCopy = document.createElement("p");
    answerCopy.textContent = item.answer;
    answerInner.append(answerCopy);
    answer.append(answerInner);

    if (index === 0) itemElement.classList.add("is-open");
    itemElement.append(question, answer);
    faqList.append(itemElement);

    return { itemElement, question, answer };
  });

  faqItems.forEach((currentItem) => {
    currentItem.question.addEventListener("click", () => {
      const shouldOpen = currentItem.question.getAttribute("aria-expanded") !== "true";

      faqItems.forEach(({ itemElement, question, answer }) => {
        const isCurrentOpen = shouldOpen && itemElement === currentItem.itemElement;
        itemElement.classList.toggle("is-open", isCurrentOpen);
        question.setAttribute("aria-expanded", String(isCurrentOpen));
        answer.setAttribute("aria-hidden", String(!isCurrentOpen));
      });
    });
  });

  setText("[data-final-eyebrow]", pageContent.finalCta.eyebrow);
  setText("[data-final-heading]", pageContent.finalCta.heading);
  setText("[data-final-copy]", pageContent.finalCta.body);
  const finalImage = $("[data-final-image]");
  finalImage.src = pageContent.finalCta.image;
  finalImage.alt = pageContent.finalCta.imageAlt;
  const finalCta = $("[data-final-cta]");
  finalCta.href = pageContent.finalCta.ctaHref;
  $("span", finalCta).textContent = pageContent.finalCta.ctaLabel;

  setText("[data-footer-summary]", config.footer.summary);
  setText("[data-footer-copyright]", config.footer.copyright);
  setText("[data-address-line-one]", config.address.line1);
  setText("[data-address-line-two]", config.address.line2);
  setText('.siteFooter .footerNav[aria-label="Services"] > span', config.footer.labels.services);
  setText('.siteFooter .footerNav[aria-label="Company"] > span', config.footer.labels.company);
  setText(".siteFooter .footerAddress > span", config.footer.labels.contact);
  appendLinks($("[data-footer-services]"), config.footer.serviceLinks);
  appendLinks($("[data-footer-company]"), config.footer.companyLinks);
  appendLinks($("[data-footer-legal]"), config.footer.legalLinks);

  if (window.lucide) window.lucide.createIcons({ attrs: { "stroke-width": 1.5 } });
})();
