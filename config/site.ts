export const siteConfig = {
  siteName: "Alder & Stone Property Management",
  siteDescription:
    "Full-service residential and commercial property management, from tenant screening and leasing to maintenance and accounting.",
  companyName: "Alder & Stone Property Management LLC",
  brand: {
    primary: "Alder & Stone",
    descriptor: "Property Management",
  },
  corporateEmail: "hello@alderstonepm.com",
  address: {
    line1: "1840 Market Street, Suite 410",
    line2: "Austin, TX 78701",
  },
  navigation: [
    { label: "Services", href: "#services" },
    { label: "Why Us", href: "#owners" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    eyebrow: "Premium Property Management",
    headline: ["Property", "Management", "That Works", "Quietly."],
    supportingCopy:
      "We protect investments, simplify operations and create better experiences for owners and tenants.",
    ctaLabel: "Get Started",
    ctaHref: "#contact",
    image: "/images/hero-property.webp",
    imageAlt:
      "Warmly lit contemporary apartment building surrounded by carefully maintained landscaping",
    statistics: [
      { value: "280+", label: "Properties Managed" },
      { value: "98%", label: "Tenant Satisfaction" },
    ],
  },
  servicesIntro: {
    eyebrow: "What We Do",
    heading: "Full-Service Property Management",
    body:
      "From leasing and tenant care to maintenance and financial reporting — we handle every detail with quiet precision.",
    linkLabel: "View All Services",
  },
  services: [
    {
      number: "01",
      title: "Residential Management",
      href: "#residential-management",
      image: "/images/service-residential.webp",
      imageAlt: "Calm, carefully maintained contemporary apartment interior",
    },
    {
      number: "02",
      title: "Commercial Management",
      href: "#commercial-management",
      image: "/images/service-commercial.webp",
      imageAlt: "Refined modern commercial building with warm stone facade",
    },
    {
      number: "03",
      title: "Tenant Screening & Leasing",
      href: "#tenant-screening",
      image: "/images/service-leasing.webp",
      imageAlt: "Welcoming and secure premium apartment entry corridor",
    },
    {
      number: "04",
      title: "Maintenance Services",
      href: "#maintenance-services",
      image: "/images/service-maintenance.webp",
      imageAlt: "Professional maintenance tools beside a precisely fitted brass hinge",
    },
    {
      number: "05",
      title: "Rent Collection & Accounting",
      href: "#property-accounting",
      image: "/images/service-accounting.webp",
      imageAlt: "Organized property accounting workspace with ledger and calculator",
    },
  ],
  trust: {
    eyebrow: "Why Owners Trust Us",
    heading: "We treat every property as if it were our own.",
    body:
      "Deep local knowledge, disciplined operations and personal accountability protect each asset while strengthening the experience of every tenant.",
    signature: "The Alder & Stone Standard",
    factors: [
      { number: "01", title: "Dedicated Account Managers" },
      { number: "02", title: "Transparent Communication" },
      { number: "03", title: "Data-Driven Decisions" },
      { number: "04", title: "Proven Track Record" },
    ],
  },
  performance: {
    eyebrow: "Quiet Work. Measurable Results.",
    heading: "Stewardship you can see in the numbers.",
    body:
      "Our systems are built around stable occupancy, responsive care and reporting that gives owners a clear view of performance.",
    image: "/images/stats-property.webp",
    imageAlt:
      "Contemporary apartment community with mature landscaping in warm afternoon light",
    metrics: [
      { value: "15+", label: "Years of Experience" },
      { value: "280+", label: "Properties Managed" },
      { value: "35k+", label: "Tenants Served" },
      { value: "98%", label: "Tenant Satisfaction" },
    ],
  },
  pricing: {
    eyebrow: "Clear From the Start",
    heading: "Pricing shaped around the property — never around a package.",
    body:
      "Every building operates differently. These starting points make comparison easy; your final proposal is tailored after a complimentary rental analysis.",
    note: "No onboarding fee for qualifying properties. Final rates depend on location, unit count and service scope.",
    ctaLabel: "Request a Free Rental Analysis",
    ctaHref: "#contact",
    plans: [
      {
        number: "01",
        name: "Residential Management",
        price: "From 8%",
        cadence: "of monthly rent",
        description: "Single-family homes and individual residences.",
      },
      {
        number: "02",
        name: "Multi-Unit Portfolio",
        price: "Custom",
        cadence: "volume rate",
        description: "Apartment communities and growing owner portfolios.",
      },
      {
        number: "03",
        name: "Commercial Management",
        price: "Tailored",
        cadence: "to the asset",
        description: "Office, retail and mixed-use properties.",
      },
    ],
  },
  testimonials: [
    {
      quote:
        "Alder & Stone gave us complete visibility without adding more work to our week. Occupancy is stronger, maintenance is calmer and every report arrives with the answers already attached.",
      name: "James Anderson",
      role: "Residential Portfolio Owner",
      image: "/images/testimonial-james.webp",
      imageAlt: "Portrait of James Anderson, residential portfolio owner",
    },
    {
      quote:
        "They understand that a commercial property is both an operating business and a long-term asset. The team is precise, responsive and consistently one step ahead.",
      name: "Elena Marquez",
      role: "Commercial Property Owner",
      image: "/images/testimonial-elena.webp",
      imageAlt: "Portrait of Elena Marquez, commercial property owner",
    },
    {
      quote:
        "Our residents feel heard and our board finally has reporting everyone can understand. The difference is not louder management — it is better management.",
      name: "David Chen",
      role: "HOA Board President",
      image: "/images/testimonial-david.webp",
      imageAlt: "Portrait of David Chen, HOA board president",
    },
  ],
  forms: {
    quote: {
      formName: "Property Management & Collaboration Inquiry",
      recipient: "hello@alderstonepm.com",
      submitLabel: "Send My Request",
      sendingLabel: "Sending Request",
      successMessage:
        "Thank you! We have successfully received your request. Our team will review your information and get back to you shortly.",
      errorMessage:
        "We could not send your request right now. Please try again or email us directly.",
    },
    fields: {
      name: "Full Name",
      email: "Email Address",
      inquiryType: "How can we help?",
      propertyType: "Property Type",
      propertyAddress: "Property Address",
      units: "Number of Units",
      message: "Tell us about your goals",
    },
    inquiryTypes: [
      "Property Management Quote",
      "Free Rental Analysis",
      "Advertise & Collaborate",
      "Professional Services",
      "General Information",
    ],
    propertyTypes: [
      "Single-Family Home",
      "Multi-Unit Property",
      "Commercial Property",
      "HOA / Community",
      "Other",
    ],
  },
  advertiseAndCollaborate: {
    eyebrow: "Work With Us",
    title: "Advertise & Collaborate",
    body:
      "We are always open to new opportunities, high-impact collaborations, and tailored business partnerships. Whether you want to advertise your brand to our audience, launch a joint project, or book our professional services, we are ready to bring your ideas to life. Every business is unique, and we don't believe in one-size-fits-all solutions. Please reach out to us using the contact form below, tell us a bit about your goals, and our team will get back to you with an exclusive, custom-tailored proposal designed strictly for your budget and objectives. Let’s build something great together.",
  },
  finalCta: {
    eyebrow: "A Better-Managed Property Starts Here",
    heading: "Let’s take care of your property.",
    body: "Tell us what you own and where you need support. We’ll take it from there.",
    ctaLabel: "Request a Management Quote",
    ctaHref: "#contact",
    image: "/images/cta-interior.webp",
    imageAlt: "Warmly lit contemporary residential lounge overlooking landscaped grounds",
  },
  footer: {
    summary:
      "Full-service residential and commercial property management, delivered with quiet precision.",
    copyright: "© 2026 Alder & Stone Property Management LLC. All rights reserved.",
    serviceLinks: [
      { label: "Residential Management", href: "#residential-management" },
      { label: "Commercial Management", href: "#commercial-management" },
      { label: "Maintenance Services", href: "#maintenance-services" },
      { label: "Free Rental Analysis", href: "#contact" },
    ],
    companyLinks: [
      { label: "Why Owners Trust Us", href: "#owners" },
      { label: "Pricing", href: "#pricing" },
      { label: "Advertise & Collaborate", href: "#contact" },
      { label: "Owner Portal", href: "#contact" },
    ],
    legalLinks: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
} as const;
