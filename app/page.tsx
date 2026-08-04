import { siteConfig } from "../config/site";
import { QuoteForm } from "./components/QuoteForm";
import { TestimonialCarousel } from "./components/TestimonialCarousel";

export default function Home() {
  const {
    address,
    advertiseAndCollaborate,
    brand,
    corporateEmail,
    finalCta,
    footer,
    forms,
    hero,
    navigation,
    performance,
    pricing,
    services,
    servicesIntro,
    testimonials,
    trust,
  } = siteConfig;

  return (
    <>
      <header className="siteHeader">
        <a className="brand" href="#top" aria-label={`${brand.primary} home`}>
          <span className="brandName">{brand.primary}</span>
          <span className="brandDescriptor">{brand.descriptor}</span>
        </a>

        <div className="desktopNavWrap">
          <nav className="desktopNav" aria-label="Primary navigation">
            {navigation.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="headerCta" href="#contact">
            Request a Quote
          </a>
        </div>

        <details className="mobileNav">
          <summary aria-label="Open navigation">
            <span />
            <span />
          </summary>
          <nav aria-label="Mobile navigation">
            {navigation.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
            <a href="#contact">Request a Quote</a>
          </nav>
        </details>
      </header>

      <main>
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="heroCopy">
            <p className="eyebrow heroEyebrow">{hero.eyebrow}</p>
            <h1 id="hero-title">
              {hero.headline.map((line, index) => (
                <span className="headlineMask" key={line}>
                  <span style={{ animationDelay: `${140 + index * 85}ms` }}>
                    {line}
                    {index < hero.headline.length - 1 ? " " : null}
                  </span>
                </span>
              ))}
            </h1>
            <p className="heroBody">{hero.supportingCopy}</p>
            <a className="primaryCta" href={hero.ctaHref}>
              <span>{hero.ctaLabel}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="heroVisual">
            <div className="heroImageFrame">
              <img
                src={hero.image}
                alt={hero.imageAlt}
                width="1693"
                height="929"
                fetchPriority="high"
              />
            </div>
            <aside className="heroStats" aria-label="Management statistics">
              {hero.statistics.map((stat) => (
                <div className="heroStat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </aside>
          </div>
        </section>

        <section className="servicesSection" id="services" aria-labelledby="services-title">
          <div className="servicesIntro">
            <p className="eyebrow">{servicesIntro.eyebrow}</p>
            <h2 id="services-title">{servicesIntro.heading}</h2>
            <p>{servicesIntro.body}</p>
            <a href="#service-list">
              {servicesIntro.linkLabel}
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="servicesRail" id="service-list">
            {services.map((service) => (
              <article
                className="serviceItem"
                id={service.href.slice(1)}
                key={service.number}
              >
                <a href="#contact" aria-label={`Request information about ${service.title}`}>
                  <div className="serviceText">
                    <span className="serviceNumber">{service.number}</span>
                    <h3>{service.title}</h3>
                    <span className="serviceArrow" aria-hidden="true">
                      ↗
                    </span>
                  </div>
                  <div className="serviceImage">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      width="640"
                      height="960"
                      loading="lazy"
                    />
                  </div>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="trustSection" id="owners" aria-labelledby="trust-title">
          <div className="trustStatement">
            <p className="eyebrow">{trust.eyebrow}</p>
            <h2 id="trust-title">{trust.heading}</h2>
          </div>
          <div className="trustNarrative">
            <p>{trust.body}</p>
            <span>{trust.signature}</span>
          </div>
          <ol className="trustFactors">
            {trust.factors.map((factor) => (
              <li key={factor.number}>
                <span>{factor.number}</span>
                <strong>{factor.title}</strong>
              </li>
            ))}
          </ol>
        </section>

        <section
          className="performanceSection"
          aria-labelledby="performance-title"
        >
          <div className="performanceImage">
            <img
              src={performance.image}
              alt={performance.imageAlt}
              width="1440"
              height="790"
              loading="lazy"
            />
          </div>
          <div className="performanceLedger">
            <div className="performanceIntro">
              <p className="eyebrow">{performance.eyebrow}</p>
              <h2 id="performance-title">{performance.heading}</h2>
              <p>{performance.body}</p>
            </div>
            <dl className="metricsGrid">
              {performance.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="pricingSection" id="pricing" aria-labelledby="pricing-title">
          <div className="pricingIntro">
            <p className="eyebrow">{pricing.eyebrow}</p>
            <h2 id="pricing-title">{pricing.heading}</h2>
            <p>{pricing.body}</p>
            <a href={pricing.ctaHref}>
              {pricing.ctaLabel}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="pricingLedger">
            {pricing.plans.map((plan) => (
              <article className="pricingRow" key={plan.number}>
                <span className="pricingNumber">{plan.number}</span>
                <div className="pricingName">
                  <h3>{plan.name}</h3>
                  <p>{plan.description}</p>
                </div>
                <div className="pricingValue">
                  <strong>{plan.price}</strong>
                  <span>{plan.cadence}</span>
                </div>
              </article>
            ))}
            <p className="pricingNote">{pricing.note}</p>
          </div>
        </section>

        <TestimonialCarousel testimonials={testimonials} />

        <section className="contactSection" id="contact" aria-labelledby="contact-title">
          <div className="collaborationIntro">
            <div>
              <p className="eyebrow">{advertiseAndCollaborate.eyebrow}</p>
              <h2 id="contact-title">{advertiseAndCollaborate.title}</h2>
            </div>
            <p>{advertiseAndCollaborate.body}</p>
          </div>
          <div className="contactFormWrap">
            <div className="contactAside">
              <span>Start a conversation</span>
              <p>
                Property management, rental analysis, advertising and tailored business
                partnerships all begin here.
              </p>
              <a href={`mailto:${corporateEmail}`}>{corporateEmail}</a>
            </div>
            <QuoteForm
              recipient={forms.quote.recipient}
              formName={forms.quote.formName}
              submitLabel={forms.quote.submitLabel}
              sendingLabel={forms.quote.sendingLabel}
              successMessage={forms.quote.successMessage}
              errorMessage={forms.quote.errorMessage}
              fields={forms.fields}
              inquiryTypes={forms.inquiryTypes}
              propertyTypes={forms.propertyTypes}
            />
          </div>
        </section>

        <section className="finalCtaSection" aria-labelledby="final-cta-title">
          <img
            className="finalCtaImage"
            src={finalCta.image}
            alt={finalCta.imageAlt}
            width="1600"
            height="682"
            loading="lazy"
          />
          <div className="finalCtaOverlay" />
          <div className="finalCtaContent">
            <p className="eyebrow">{finalCta.eyebrow}</p>
            <h2 id="final-cta-title">{finalCta.heading}</h2>
            <p>{finalCta.body}</p>
            <a href={finalCta.ctaHref}>
              {finalCta.ctaLabel}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="siteFooter">
        <div className="footerBrandColumn">
          <a className="footerBrand" href="#top" aria-label={`${brand.primary} home`}>
            <span>{brand.primary}</span>
            <small>{brand.descriptor}</small>
          </a>
          <p>{footer.summary}</p>
        </div>
        <nav className="footerNav" aria-label="Services">
          <span>Services</span>
          {footer.serviceLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <nav className="footerNav" aria-label="Company">
          <span>Company</span>
          {footer.companyLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <address className="footerAddress">
          <span>Contact</span>
          <p>{address.line1}</p>
          <p>{address.line2}</p>
          <a href={`mailto:${corporateEmail}`}>{corporateEmail}</a>
        </address>
        <div className="footerBottom">
          <p>{footer.copyright}</p>
          <div>
            {footer.legalLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
