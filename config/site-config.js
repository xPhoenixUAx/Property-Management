window.SITE_CONFIG = Object.freeze({
  siteName: "Alder & Stone Property Management",
  siteDescription:
    "Full-service residential and commercial property management, from tenant screening and leasing to maintenance and accounting.",
  companyName: "Alder & Stone Property Management LLC",
  corporateEmail: "hello@alderstonepm.com",
  address: {
    line1: "1840 Market Street, Suite 410",
    line2: "Austin, TX 78701",
  },
  brand: {
    primary: "Alder & Stone",
    descriptor: "Property Management",
    mark: {
      src: "assets/images/brand-mark.webp",
      alt: "",
    },
  },
  navigation: [
    { label: "Services", href: "#services" },
    { label: "About Us", href: "#about" },
    { label: "Why Us", href: "#owners" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "contact.html" },
  ],
  menuHomeLink: { label: "Home", href: "#top" },
  hero: {
    eyebrow: "Premium Property Management",
    headline: ["Property", "Management", "That Works", "Quietly."],
    supportingCopy:
      "We protect investments, simplify operations and create better experiences for owners and tenants.",
    ctaLabel: "Get Started",
    ctaHref: "#contact",
    image: "assets/images/hero-property.webp",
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
      id: "residential-management",
      href: "residential-management.html",
      heroImage: "assets/images/service-residential-hero.webp",
      heroImageAlt: "Immaculately maintained contemporary residential courtyard in warm morning light",
      detailImage: "assets/images/service-residential-overview.webp",
      detailImageAlt: "Contemporary limestone apartment building with planted balconies in warm evening light",
      processImage: "assets/images/service-residential-process.webp",
      processImageAlt: "Warm contemporary apartment common area maintained with quiet precision",
      eyebrow: "Residential Property Management",
      summary: "Thoughtful, full-service oversight for single-family homes, condominiums and residential portfolios.",
      overview: "We manage the daily details that protect a residence, strengthen tenant relationships and preserve long-term value. Owners receive one accountable point of contact, clear reporting and a management plan shaped around the property rather than a generic package.",
      includes: ["Property marketing and leasing", "Tenant communication and retention", "Rent collection and arrears follow-up", "Routine inspections and compliance", "Maintenance coordination", "Monthly owner reporting"],
      includeIcons: ["building-2", "messages-square", "receipt", "clipboard-check", "wrench", "chart-column-increasing"],
      includeDetails: [
        { description: "We position the property carefully, present it consistently and manage qualified enquiries from launch through lease execution.", points: ["Rental positioning", "Listing preparation", "Showing coordination"] },
        { description: "Residents receive one dependable communication path for questions, updates and the everyday details that support retention.", points: ["Responsive resident support", "Renewal communication", "Documented follow-up"] },
        { description: "Rent activity is monitored through a consistent monthly rhythm, with exceptions addressed promptly and transparently.", points: ["Online collection", "Arrears monitoring", "Owner updates"] },
        { description: "Scheduled reviews help identify condition, compliance and tenancy concerns before they develop into larger risks.", points: ["Routine property reviews", "Condition records", "Compliance follow-up"] },
        { description: "Maintenance requests move through clear triage, approval, vendor coordination and documented completion.", points: ["Request assessment", "Vendor dispatch", "Completion review"] },
        { description: "Concise monthly reporting connects income, expenses, occupancy and notable operational activity.", points: ["Monthly statements", "Expense visibility", "Actionable context"] },
      ],
      process: ["We assess the property, tenancy and current performance.", "We create a practical management plan and communication rhythm.", "Our team runs daily operations and resolves issues early.", "You receive concise reporting, recommendations and full visibility."],
      processIntro: "We combine proven systems with personal attention to protect your investment and simplify residential ownership.",
      processDetails: ["We take time to understand the property, tenants and any operational challenges.", "Defined priorities and a clear communication flow keep everyone informed.", "Proactive coordination and responsive care resolve issues before they grow.", "Transparent updates and actionable insight keep ownership in control."],
      processIcons: ["search", "clipboard-list", "wrench", "chart-line"],
      outcomes: ["Stable occupancy", "Protected asset condition", "Less owner involvement", "Clear financial oversight"],
      outcomeIcons: ["house-heart", "shield-check", "clock-3", "chart-line"],
      outcomeDetails: ["Consistent leasing and resident care support dependable occupancy.", "Routine oversight and timely maintenance preserve long-term condition.", "One accountable team removes daily operational work from ownership.", "Clear monthly reporting keeps income, expenses and decisions visible."],
      outcomeImage: "assets/images/service-residential-outcome.webp",
      insight: { icon: "house-heart", label: "The owner advantage", value: "One accountable team", text: "Daily decisions, tenant care and property performance stay connected through one clear point of responsibility." },
      image: "assets/images/service-residential.webp",
      imageAlt: "Calm, carefully maintained contemporary apartment interior",
    },
    {
      number: "02",
      title: "Commercial Management",
      id: "commercial-management",
      href: "commercial-management.html",
      heroImage: "assets/images/service-commercial-hero.webp",
      heroImageAlt: "Contemporary mixed-use commercial building with a carefully maintained pedestrian plaza",
      detailImage: "assets/images/service-commercial-overview.webp",
      detailImageAlt: "Warm stone and bronze commercial frontage along a meticulously maintained arcade",
      processImage: "assets/images/service-commercial-process.webp",
      processImageAlt: "Refined commercial lobby with durable materials and clear circulation",
      eyebrow: "Commercial Property Management",
      summary: "Disciplined operational management for office, retail and mixed-use assets.",
      overview: "Commercial properties demand coordinated tenant service, vendor control and financial discipline. We align the day-to-day operation of each asset with ownership objectives, supporting tenant satisfaction while keeping performance, risk and capital needs visible.",
      includes: ["Lease administration", "Tenant and vendor coordination", "Operating budget management", "Common-area oversight", "Compliance and risk monitoring", "Owner and asset reporting"],
      includeIcons: ["file-text", "users", "calculator", "building", "shield-check", "chart-no-axes-combined"],
      includeDetails: [
        { description: "Key dates, obligations and recoveries are tracked so lease requirements remain visible and actionable.", points: ["Critical-date tracking", "Obligation monitoring", "Document coordination"] },
        { description: "Tenants and service partners receive clear scopes, response expectations and accountable communication.", points: ["Tenant requests", "Vendor scopes", "Performance follow-up"] },
        { description: "Operating income and expenses are managed against an ownership-approved budget with clear exception reporting.", points: ["Budget preparation", "Variance monitoring", "Expense controls"] },
        { description: "Shared spaces are maintained as a direct expression of the asset’s operating standard and tenant promise.", points: ["Routine inspections", "Cleaning oversight", "Shared-area standards"] },
        { description: "Compliance requirements and emerging risks are recorded, prioritized and escalated through a defined process.", points: ["Risk register", "Compliance calendar", "Issue escalation"] },
        { description: "Owners receive operating and financial insight structured around the decisions the asset requires.", points: ["Performance reporting", "Asset recommendations", "Decision support"] },
      ],
      process: ["We review leases, vendors, budgets and operating history.", "We establish priorities, controls and tenant communication standards.", "We coordinate operations with reliable local partners.", "We track performance and advise on emerging risks and opportunities."],
      processIntro: "Commercial oversight starts with a clear understanding of the asset, its tenants and the objectives behind every operating decision.",
      processDetails: ["Lease obligations, vendor agreements and historical performance establish the operating baseline.", "Clear controls align tenant experience, risk management and ownership priorities.", "Trusted local partners deliver consistent work with accountable scopes and timelines.", "Regular analysis turns operating information into practical recommendations."],
      processIcons: ["file-text", "sliders-horizontal", "handshake", "chart-no-axes-combined"],
      outcomes: ["Reliable operations", "Stronger tenant relationships", "Controlled operating costs", "Decision-ready reporting"],
      outcomeIcons: ["settings-2", "users", "badge-dollar-sign", "chart-no-axes-combined"],
      outcomeDetails: ["Defined standards keep complex property operations consistent.", "Responsive service strengthens trust across commercial tenancies.", "Budget controls and vendor oversight improve cost discipline.", "Concise context helps ownership act with greater confidence."],
      outcomeImage: "assets/images/service-commercial-outcome.webp",
      insight: { icon: "building-2", label: "Operational alignment", value: "Asset goals, made practical", text: "Every operating priority is considered through the lens of tenant experience, risk and long-term asset value." },
      image: "assets/images/service-commercial.webp",
      imageAlt: "Refined modern commercial building with warm stone facade",
    },
    {
      number: "03",
      title: "Tenant Screening & Leasing",
      id: "tenant-screening",
      href: "tenant-screening.html",
      heroImage: "assets/images/service-leasing-hero.webp",
      heroImageAlt: "Welcoming contemporary apartment entrance with secure access and warm natural light",
      detailImage: "assets/images/service-leasing-overview.webp",
      detailImageAlt: "Welcoming premium apartment entrance with oak door and secure access panel",
      processImage: "assets/images/service-leasing-process.webp",
      processImageAlt: "Welcoming apartment threshold prepared for a professionally managed tenancy",
      eyebrow: "Tenant Screening & Leasing",
      summary: "A considered leasing process designed to reduce vacancy and build dependable tenancies.",
      overview: "From positioning and enquiries to screening, documentation and move-in, we manage every leasing stage with care. Our approach balances speed with diligence, helping owners secure qualified tenants while giving applicants a polished, responsive experience.",
      includes: ["Rental positioning and marketing", "Enquiry and showing coordination", "Consistent applicant screening", "Lease preparation and execution", "Deposit and move-in administration", "Tenant onboarding"],
      includeIcons: ["megaphone", "calendar-days", "user-check", "file-check", "badge-dollar-sign", "key-round"],
      includeDetails: [
        { description: "Market context, property condition and owner priorities shape a clear rental position before launch.", points: ["Comparable review", "Pricing recommendation", "Marketing plan"] },
        { description: "Qualified enquiries are handled promptly and showings are coordinated around a polished applicant experience.", points: ["Enquiry response", "Showing schedules", "Applicant follow-up"] },
        { description: "Every applicant follows the same documented assessment process, applied consistently and carefully.", points: ["Identity checks", "Income review", "Rental-history review"] },
        { description: "Approved terms are translated into clear documentation and coordinated through complete execution.", points: ["Lease preparation", "Required disclosures", "Digital execution"] },
        { description: "Deposits, initial funds and property access are organized before the agreed move-in date.", points: ["Deposit administration", "Move-in funds", "Access coordination"] },
        { description: "A structured welcome gives tenants the contacts, expectations and property information they need from day one.", points: ["Welcome information", "Condition record", "Resident orientation"] },
      ],
      process: ["We assess the property and recommend rental positioning.", "We present the home and respond promptly to qualified enquiries.", "Applicants follow a consistent documented screening process.", "We execute the lease and coordinate a clear, professional move-in."],
      processIntro: "A considered leasing process balances market speed with careful qualification and a polished applicant experience.",
      processDetails: ["Property condition, comparable rents and owner priorities inform the positioning strategy.", "Thoughtful presentation and prompt responses create stronger qualified interest.", "Every applicant moves through the same documented and compliant review.", "Clear documentation and onboarding create a confident start for everyone."],
      processIcons: ["scan-search", "megaphone", "user-check", "key-round"],
      outcomes: ["Reduced vacancy time", "Qualified applicants", "Consistent documentation", "Better tenant starts"],
      outcomeIcons: ["timer", "user-check", "files", "key-round"],
      outcomeDetails: ["Clear positioning and responsive enquiries keep momentum high.", "Documented screening supports careful and consistent selection.", "Every stage follows an organized and repeatable paper trail.", "Professional onboarding creates clarity from the first day."],
      outcomeImage: "assets/images/service-leasing-outcome.webp",
      insight: { icon: "key-round", label: "A better tenancy begins early", value: "Diligent from first enquiry", text: "Consistent screening and responsive leasing create stronger starts without compromising the applicant experience." },
      image: "assets/images/service-leasing.webp",
      imageAlt: "Welcoming and secure premium apartment entry corridor",
    },
    {
      number: "04",
      title: "Maintenance Services",
      id: "maintenance-services",
      href: "maintenance-services.html",
      heroImage: "assets/images/service-maintenance-hero.webp",
      heroImageAlt: "Precisely maintained residential utility system with neatly arranged professional tools",
      detailImage: "assets/images/service-maintenance-overview.webp",
      detailImageAlt: "Integrated residential utility cabinet with orderly brass plumbing and professional tool case",
      processImage: "assets/images/service-maintenance-process.webp",
      processImageAlt: "Open residential utility cabinet prepared for preventive maintenance",
      eyebrow: "Property Maintenance Services",
      summary: "Responsive maintenance coordination that protects the property and keeps tenants informed.",
      overview: "Good maintenance is quiet, timely and documented. We combine preventive planning with responsive issue management, coordinating trusted vendors, approvals and tenant access while keeping owners informed about cost, urgency and long-term implications.",
      includes: ["Maintenance request management", "Preventive maintenance planning", "Vendor sourcing and coordination", "Emergency response support", "Estimate and approval management", "Completion documentation"],
      includeIcons: ["message-square-warning", "calendar-clock", "hard-hat", "siren", "badge-check", "clipboard-check"],
      includeDetails: [
        { description: "Every request is recorded, assessed and routed according to urgency, responsibility and property risk.", points: ["Request intake", "Urgency triage", "Status communication"] },
        { description: "Recurring property needs are scheduled to protect condition, reliability and long-term operating cost.", points: ["Maintenance calendar", "Seasonal checks", "Service reminders"] },
        { description: "Appropriate vendors are selected for the scope, availability and service standard each job requires.", points: ["Vendor sourcing", "Scope confirmation", "Schedule coordination"] },
        { description: "Urgent incidents follow a clear response path designed to protect people, property and communication.", points: ["Rapid assessment", "Emergency dispatch", "Owner notification"] },
        { description: "Estimates are reviewed against scope and urgency before work proceeds through the agreed approval path.", points: ["Estimate review", "Approval controls", "Cost visibility"] },
        { description: "Completed work is checked and recorded so owners have a reliable history of property care.", points: ["Completion evidence", "Invoice matching", "Maintenance history"] },
      ],
      process: ["We triage each request by urgency and responsibility.", "The right vendor is dispatched with a clear scope.", "We coordinate access, approvals and tenant updates.", "Work is reviewed, documented and reflected in owner reporting."],
      processIntro: "Responsive maintenance works best when every request follows a clear path from assessment to documented completion.",
      processDetails: ["Urgency, responsibility and property risk determine the correct response.", "A defined scope helps the right professional arrive prepared and work efficiently.", "Owners and tenants receive timely updates while access and approvals stay coordinated.", "Completed work is checked, recorded and considered in future maintenance planning."],
      processIcons: ["siren", "hard-hat", "calendar-clock", "clipboard-check"],
      outcomes: ["Faster resolution", "Protected property condition", "Controlled maintenance spend", "Better tenant communication"],
      outcomeIcons: ["gauge", "shield-check", "circle-dollar-sign", "messages-square"],
      outcomeDetails: ["Clear triage and vendor coordination reduce unnecessary delay.", "Preventive care limits deterioration and repeat issues.", "Scoped work and approval controls keep costs transparent.", "Timely status updates reduce uncertainty for residents and owners."],
      outcomeImage: "assets/images/service-maintenance-outcome.webp",
      insight: { icon: "shield-check", label: "Preventive by design", value: "Resolve today. Protect tomorrow.", text: "Every completed request also informs future planning, helping reduce repeat issues and unexpected property risk." },
      image: "assets/images/service-maintenance.webp",
      imageAlt: "Professional maintenance tools beside a precisely fitted brass hinge",
    },
    {
      number: "05",
      title: "Rent Collection & Accounting",
      id: "property-accounting",
      href: "property-accounting.html",
      heroImage: "assets/images/service-accounting-hero.webp",
      heroImageAlt: "Elegant property accounting workspace with ledger, calculator and understated charts",
      detailImage: "assets/images/service-accounting-overview.webp",
      detailImageAlt: "Warm property accounting workspace with open ledger, calculator and muted reporting chart",
      processImage: "assets/images/service-accounting-process.webp",
      processImageAlt: "Organized property accounting workspace with ledger, calculator and reports",
      eyebrow: "Rent Collection & Accounting",
      summary: "Accurate collection, disciplined bookkeeping and reporting owners can use with confidence.",
      overview: "We create a consistent financial rhythm around every managed property. Rent collection, owner distributions, invoice tracking and monthly statements are handled through clear controls, giving ownership a reliable view of income, expenses and property performance.",
      includes: ["Online rent collection", "Arrears monitoring and follow-up", "Invoice and expense tracking", "Owner distributions", "Monthly financial statements", "Year-end reporting support"],
      includeIcons: ["wallet-cards", "badge-alert", "receipt-text", "landmark", "file-chart-column", "calendar-check"],
      includeDetails: [
        { description: "Residents receive a consistent digital payment path while owners gain timely visibility into collections.", points: ["Online payments", "Payment posting", "Collection visibility"] },
        { description: "Outstanding balances are identified early and followed through a documented, consistent process.", points: ["Balance monitoring", "Resident follow-up", "Exception reporting"] },
        { description: "Property expenses are recorded against clear categories with supporting documentation retained.", points: ["Invoice capture", "Expense coding", "Approval matching"] },
        { description: "Available owner funds are calculated and distributed through a reliable monthly cycle.", points: ["Cash review", "Owner payment", "Distribution record"] },
        { description: "Monthly statements bring income, expenses and balances together in one reconciled view.", points: ["Income statement", "Owner ledger", "Bank reconciliation"] },
        { description: "Organized year-end records support a smoother handoff to the owner’s accounting and tax professionals.", points: ["Annual summaries", "Document package", "Accountant coordination"] },
      ],
      process: ["We establish accounts, balances and reporting preferences.", "Rent and property expenses are tracked throughout the month.", "Exceptions are followed up and documented promptly.", "Owners receive reconciled statements and concise financial context."],
      processIntro: "Reliable property accounting is built on consistent controls, timely follow-up and reporting that makes performance easy to understand.",
      processDetails: ["Opening balances and owner preferences create a clean reporting foundation.", "Income, invoices and distributions are recorded through a consistent monthly rhythm.", "Late payments and financial exceptions receive prompt documented attention.", "Reconciled statements arrive with the context owners need to make decisions."],
      processIcons: ["landmark", "receipt-text", "badge-alert", "chart-column-increasing"],
      outcomes: ["Consistent cash flow", "Accurate records", "Transparent expenses", "Simpler owner oversight"],
      outcomeIcons: ["waves", "book-check", "receipt-text", "eye"],
      outcomeDetails: ["Disciplined collection and follow-up support predictable income.", "Reconciled ledgers create a reliable financial record.", "Invoices and expense categories remain easy to review.", "Decision-ready statements reduce the burden on ownership."],
      outcomeImage: "assets/images/service-accounting-outcome.webp",
      insight: { icon: "chart-no-axes-combined", label: "Clarity behind every number", value: "Reporting built for decisions", text: "Reconciled records and concise context give owners a dependable view of income, expenses and performance." },
      image: "assets/images/service-accounting.webp",
      imageAlt: "Organized property accounting workspace with ledger and calculator",
    },
  ],
  about: {
    eyebrow: "About Us",
    heading: "Property management, with ownership kept in view.",
    lead:
      "Alder & Stone is an Austin-based property management company built for owners who want professional oversight without losing visibility.",
    body: [
      "We combine disciplined operating systems with hands-on local attention. Leasing, maintenance, financial reporting and tenant care stay connected through one accountable team.",
      "Our role is to make the daily work feel quiet while keeping every important decision clear. That means protecting the property, respecting the people who use it and giving ownership useful context—not more noise.",
    ],
    primaryImage: "assets/images/about-exterior.webp",
    primaryImageAlt:
      "Refined contemporary residential property with warm stone facade and carefully maintained entrance landscaping",
    secondaryImage: "assets/images/about-operations.webp",
    secondaryImageAlt:
      "Property management professional reviewing an inspection checklist in a contemporary residential lobby",
    principles: [
      { label: "Our focus", value: "Long-term asset value" },
      { label: "Our approach", value: "Proactive, transparent care" },
      { label: "Our standard", value: "Accountability without noise" },
    ],
  },
  contactPage: {
    metaDescription:
      "Contact Alder & Stone for property management, rental analysis, professional services, advertising and tailored business collaborations.",
    eyebrow: "Contact Alder & Stone",
    heading: "A clear conversation is the best place to begin.",
    body:
      "Tell us about your property, operating priorities or partnership idea. We’ll review the details and respond with a practical next step.",
    image: "assets/images/service-commercial-overview.webp",
    imageAlt:
      "Warmly illuminated entrance of a carefully maintained contemporary commercial property",
    emailLabel: "Write to us",
    addressLabel: "Our office",
    responseLabel: "Response time",
    responseValue: "Within one business day",
    formEyebrow: "Start a Conversation",
    formHeading: "Tell us what you’re working on.",
    formBody:
      "Share as much detail as you have. Required fields are kept to a minimum, and every request is reviewed by our team.",
  },
  trust: {
    eyebrow: "Why Owners Trust Us",
    heading: "We treat every property as if it were our own.",
    body:
      "Deep local knowledge, disciplined operations and personal accountability protect each asset while strengthening the experience of every tenant.",
    signature: "The Alder & Stone Standard",
    factors: [
      { title: "Dedicated Account Managers" },
      { title: "Transparent Communication" },
      { title: "Data-Driven Decisions" },
      { title: "Proven Track Record" },
    ],
  },
  performance: {
    eyebrow: "Quiet Work. Measurable Results.",
    heading: "Stewardship you can see in the numbers.",
    body:
      "Our systems are built around stable occupancy, responsive care and reporting that gives owners a clear view of performance.",
    image: "assets/images/stats-property.webp",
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
    note:
      "No onboarding fee for qualifying properties. Final rates depend on location, unit count and service scope.",
    ctaLabel: "Request a Free Rental Analysis",
    ctaHref: "#contact",
    plans: [
      {
        name: "Residential Management",
        price: "From 8%",
        cadence: "of monthly rent",
        description: "Single-family homes and individual residences.",
      },
      {
        name: "Multi-Unit Portfolio",
        price: "Custom",
        cadence: "volume rate",
        description: "Apartment communities and growing owner portfolios.",
      },
      {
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
      image: "assets/images/testimonial-james.webp",
      imageAlt: "Portrait of James Anderson, residential portfolio owner",
    },
    {
      quote:
        "They understand that a commercial property is both an operating business and a long-term asset. The team is precise, responsive and consistently one step ahead.",
      name: "Elena Marquez",
      role: "Commercial Property Owner",
      image: "assets/images/testimonial-elena.webp",
      imageAlt: "Portrait of Elena Marquez, commercial property owner",
    },
    {
      quote:
        "Our residents feel heard and our board finally has reporting everyone can understand. The difference is not louder management — it is better management.",
      name: "David Chen",
      role: "HOA Board President",
      image: "assets/images/testimonial-david.webp",
      imageAlt: "Portrait of David Chen, HOA board president",
    },
    {
      quote:
        "With six buildings and dozens of residents, we needed structure without bureaucracy. Alder & Stone brought consistency, sound judgment and a noticeably calmer rhythm to every property.",
      name: "Sarah Whitmore",
      role: "Multi-Unit Portfolio Owner",
      image: "assets/images/testimonial-sarah.webp",
      imageAlt: "Portrait of Sarah Whitmore, multi-unit portfolio owner",
    },
    {
      quote:
        "Vacancies, vendor decisions and operating costs are finally discussed in one clear rhythm. I can focus on the portfolio because the daily work is genuinely under control.",
      name: "Marcus Bennett",
      role: "Commercial Real Estate Investor",
      image: "assets/images/testimonial-marcus.webp",
      imageAlt: "Portrait of Marcus Bennett, commercial real estate investor",
    },
    {
      quote:
        "Managing from another state used to mean constant follow-up. Now I receive clear updates, thoughtful recommendations and the confidence that nothing important will become a surprise.",
      name: "Priya Shah",
      role: "Remote Property Owner",
      image: "assets/images/testimonial-priya.webp",
      imageAlt: "Portrait of Priya Shah, remote property owner",
    },
  ],
  forms: {
    endpoint: "send-mail.php",
    submitLabel: "Send My Request",
    sendingLabel: "Sending Request",
    successMessage:
      "Thank you! We have successfully received your request. Our team will review your information and get back to you shortly.",
    errorMessage:
      "We could not send your request right now. Please try again or email us directly.",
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
  faq: {
    eyebrow: "Common Questions",
    heading: "Clarity before we begin.",
    intro:
      "Straightforward answers about our scope, pricing and the transition into professional management.",
    ctaLabel: "Ask a Different Question",
    ctaHref: "#contact",
    items: [
      {
        question: "What types of properties do you manage?",
        answer:
          "We manage single-family homes, multi-unit residential buildings, commercial spaces and community associations. Each management plan is shaped around the property, ownership structure and level of support required.",
      },
      {
        question: "How is management pricing determined?",
        answer:
          "Pricing reflects property type, unit count, location and the services you choose. After a brief rental analysis, we provide a clear proposal with the management fee and any one-time costs explained before work begins.",
      },
      {
        question: "Can you take over an already occupied property?",
        answer:
          "Yes. We coordinate the handover of leases, deposits, ledgers, tenant communication and vendor information, then establish a practical transition plan designed to keep operations uninterrupted.",
      },
      {
        question: "How do owners receive financial reporting?",
        answer:
          "Owners receive organized monthly statements covering income, expenses and reconciliations, supported by the context needed to understand performance and make informed decisions.",
      },
      {
        question: "How are maintenance requests handled?",
        answer:
          "Requests are assessed by urgency, routed to qualified vendors and documented through completion. We agree on approval thresholds in advance, so routine work moves quickly while larger decisions remain in your control.",
      },
      {
        question: "Do you offer tenant screening as a standalone service?",
        answer:
          "Yes. Screening and leasing support can be tailored as a focused service or included within full management. We will confirm the scope, criteria and handoff process before marketing begins.",
      },
    ],
  },
  finalCta: {
    eyebrow: "A Better-Managed Property Starts Here",
    heading: "Let’s take care of your property.",
    body: "Tell us what you own and where you need support. We’ll take it from there.",
    ctaLabel: "Request a Management Quote",
    ctaHref: "#contact",
    image: "assets/images/cta-interior.webp",
    imageAlt: "Warmly lit contemporary residential lounge overlooking landscaped grounds",
  },
  cookieConsent: {
    version: "2026-08-06-v1",
    cookieName: "alder_cookie_preferences",
    maxAgeDays: 180,
    title: "Your privacy, clearly handled.",
    body:
      "We use one necessary cookie to remember your choice. Optional analytics and marketing technologies are currently inactive.",
    acceptAllLabel: "Accept All",
    necessaryOnlyLabel: "Necessary Only",
    manageLabel: "Manage Preferences",
    settingsEyebrow: "Privacy Controls",
    settingsTitle: "Cookie Preferences",
    settingsBody:
      "Choose which optional categories we may use. Necessary technology remains active because it records and respects your selection.",
    saveLabel: "Save Preferences",
    closeLabel: "Close cookie preferences",
    policyLabel: "Cookie Policy",
    policyHref: "cookie-policy.html",
    privacyLabel: "Privacy Policy",
    privacyHref: "privacy-policy.html",
    categories: [
      {
        id: "necessary",
        title: "Strictly Necessary",
        description:
          "Stores your consent version and selected categories so the website can remember and respect this choice for 180 days.",
        required: true,
      },
      {
        id: "analytics",
        title: "Analytics",
        description:
          "Would allow privacy-conscious measurement of website performance and usage. No analytics technology is currently installed.",
        required: false,
      },
      {
        id: "marketing",
        title: "Marketing",
        description:
          "Would allow advertising measurement or personalization. No marketing or cross-site tracking technology is currently installed.",
        required: false,
      },
    ],
  },
  legal: {
    lastUpdated: "August 6, 2026",
    pages: {
      privacy: {
        eyebrow: "Legal / Privacy",
        title: "Privacy Policy",
        summary:
          "This Privacy Policy explains how {{companyName}} collects, uses, discloses, retains and protects personal information when you visit our website or contact us about our services.",
        sections: [
          {
            title: "About This Policy",
            paragraphs: [
              "{{companyName}} (referred to as “{{brandName}},” “we,” “us” or “our”) respects the privacy of property owners, prospective clients, tenants, vendors, business partners and website visitors. This policy describes our practices for information collected through the {{siteName}} public website, its contact and quote forms, and related email communications initiated through the website.",
              "This policy does not replace a management agreement, lease, applicant disclosure, tenant-screening authorization, owner-portal notice, employee notice or another privacy notice provided for a specific relationship. If a separate notice applies to a service or transaction, that notice will control for the information covered by it.",
            ],
          },
          {
            title: "Plain-Language Summary",
            items: [
              "We collect the information you submit and limited technical information needed to deliver and secure the website.",
              "We use that information to answer inquiries, prepare proposals or rental analyses, provide requested services, maintain records and protect our website.",
              "We do not sell personal information for money or use website-form information for targeted advertising.",
              "The public website is not intended for Social Security numbers, payment credentials, screening reports or other highly sensitive records.",
              "Depending on your residence and applicable law, you may request access, correction, deletion or a portable copy of certain personal information.",
            ],
          },
          {
            title: "What Personal Information Means",
            paragraphs: [
              "In this policy, “personal information” or “personal data” means information that identifies, relates to, describes, is reasonably capable of being associated with, or can reasonably be linked to an individual or household. It generally does not include publicly available information, lawfully obtained government records, aggregated information or information that has been deidentified so that it cannot reasonably be linked to an individual.",
            ],
          },
          {
            title: "Information You Provide",
            paragraphs: [
              "We collect information you voluntarily provide when requesting a management quote, rental analysis, professional service, advertising opportunity, collaboration or general information. The fields you choose to complete determine the information collected.",
            ],
            items: [
              "Contact information, including your name and email address.",
              "Inquiry information, including the service requested, property type, property address, approximate unit count and ownership or management goals.",
              "Communication content, including your message, follow-up emails, attachments you intentionally send and notes needed to respond to the inquiry.",
              "Business-partnership information provided when asking about advertising, collaboration or professional services.",
              "Consent and preference records, including confirmation that we may respond to your request by email.",
            ],
          },
          {
            title: "Information Collected Automatically",
            paragraphs: [
              "When a browser requests a page or submits a form, our hosting environment and security infrastructure may automatically create technical records. These records may include an IP address, browser and device type, operating system, referring page, requested URL, response status, date and time, and information used to identify errors or potentially abusive activity.",
              "The current public website uses one strictly necessary first-party cookie to remember and respect cookie preferences. It does not intentionally use advertising pixels, behavioral analytics, browser fingerprinting, local storage or session storage. More detail appears in our Cookie Policy.",
            ],
          },
          {
            title: "Sources of Information",
            items: [
              "Directly from you through forms, emails and other communications.",
              "Automatically from your browser, device and interactions with the public website.",
              "From a person or organization acting with your authorization, such as a co-owner, representative or referring professional.",
              "From public records or publicly available sources when reasonably necessary to evaluate a property or requested service.",
              "From service providers that help us operate the website, deliver email, prevent abuse or support a requested business process.",
            ],
          },
          {
            title: "Why We Use Information",
            items: [
              "To receive, review, route and respond to your inquiry.",
              "To prepare a rental analysis, service recommendation, management quote or tailored collaboration proposal.",
              "To communicate about requested property-management services, appointments, documents and next steps.",
              "To operate, maintain, troubleshoot, secure and improve the website and form-delivery workflow.",
              "To confirm consent, prevent spam, fraud, misuse or security incidents, and enforce applicable website terms.",
              "To maintain appropriate business, tax, compliance and dispute-resolution records.",
              "To comply with law, legal process and lawful requests, and to protect the rights, safety and property of our company, users and others.",
            ],
          },
          {
            title: "When We Disclose Information",
            paragraphs: [
              "We disclose personal information only when reasonably related to the purposes described in this policy, when you direct us to do so, or when disclosure is otherwise permitted or required by law. Recipients may include:",
            ],
            items: [
              "Website hosting, email-delivery, security, document, IT and other vendors that process information on our behalf under appropriate instructions.",
              "Property-management vendors or professional advisers when needed to evaluate or provide a service you requested.",
              "Accountants, insurers, auditors, attorneys and other advisers supporting legitimate business, compliance or legal needs.",
              "Government authorities, courts, regulators or other parties when we reasonably believe disclosure is required by law or necessary to protect rights, safety or property.",
              "A buyer, lender, investor, successor or adviser in connection with a proposed or completed merger, financing, reorganization, sale of assets or similar business transaction, subject to appropriate protections.",
            ],
          },
          {
            title: "Sale, Sharing and Targeted Advertising",
            paragraphs: [
              "We do not sell personal information for money. We do not share personal information submitted through the public website for cross-context behavioral advertising, and we do not process it for targeted advertising or qualifying profiling. We do not offer financial incentives in exchange for personal information through this website.",
              "If these practices change, we will update this policy and provide any notice, opt-out method or consent mechanism required before the new practice begins.",
            ],
          },
          {
            title: "Sensitive Information and Screening Data",
            paragraphs: [
              "The public website form is not designed to collect Social Security numbers, government identification numbers, bank or payment-card details, account credentials, precise geolocation, health information, biometric identifiers, tenant-screening reports or similar sensitive records. Please do not include this information in a public-form message.",
              "Tenant applications, background checks, credit reports and other consumer-report information may be subject to separate authorization, disclosure, retention and security requirements, including the Fair Credit Reporting Act and applicable housing laws. When such information is required for an actual screening process, it must be submitted through the separate method and notice provided for that process—not through the public inquiry form.",
            ],
          },
          {
            title: "How Long We Keep Information",
            paragraphs: [
              "We retain personal information only for as long as reasonably necessary for the purpose for which it was collected, including responding to the request, evaluating or providing services, maintaining records, enforcing agreements, resolving disputes and meeting tax, accounting, insurance or legal obligations.",
            ],
            items: [
              "General inquiries and proposals that do not become an active engagement are ordinarily retained for a reasonable follow-up period and then deleted or deidentified when no longer useful for a legitimate business or legal purpose.",
              "Records connected with an active or former client, property, vendor or contractual relationship may be retained for the relationship and an appropriate period afterward based on contractual, tax, insurance, limitation-period and regulatory requirements.",
              "Consent, request and suppression records may be kept as needed to document compliance and respect future communication preferences.",
              "Security and server logs are generally retained according to operational, hosting and incident-response schedules and may be preserved longer when needed to investigate misuse or a security event.",
            ],
          },
          {
            title: "Data Security",
            paragraphs: [
              "We use reasonable administrative, technical and organizational safeguards designed for the nature and volume of information handled through the website. Measures may include limiting access to people with a business need, using reputable service providers, maintaining software and security controls, and disposing of information when it is no longer required.",
              "No internet transmission, email message or storage system can be guaranteed completely secure. Please use care when deciding what to send, and notify us promptly at {{email}} if you believe information submitted through the website may have been accessed or used without authorization.",
            ],
          },
          {
            title: "Your Privacy Rights",
            paragraphs: [
              "Depending on your state of residence, the nature of our relationship, whether a particular law applies to us and applicable exceptions, you may have the right to:",
            ],
            items: [
              "Confirm whether we process your personal information and obtain access to it.",
              "Correct inaccuracies in personal information maintained about you.",
              "Request deletion of personal information provided by or obtained about you.",
              "Obtain a portable copy of certain personal information in a usable format.",
              "Opt out of qualifying sale, targeted advertising or profiling activities.",
              "Appeal a decision concerning a privacy request where applicable.",
              "Receive equal service and not be discriminated against for exercising an applicable privacy right.",
            ],
          },
          {
            title: "Submitting a Privacy Request",
            paragraphs: [
              "Email {{email}} with the subject line “Privacy Request,” or use the Contact page, select General Information and begin the message with “Privacy Request.” Describe the right you want to exercise and the information or interaction involved. You do not need to create an account to submit a request.",
              "We may ask for information reasonably necessary to verify your identity, authority and relationship to the information. We will use verification information only for the request. If we cannot verify a request, an exception applies, or the information is not subject to the relevant law, we will explain the decision where required. We will respond within the period required by applicable law and will not charge a fee unless the law permits one for requests that are excessive, repetitive or manifestly unfounded.",
            ],
          },
          {
            title: "Authorized Agents and Appeals",
            paragraphs: [
              "Where applicable, an authorized agent may submit a request for you. We may require proof that you authorized the agent and may ask you to verify your identity directly unless applicable law provides otherwise.",
              "If we deny an appealable request, reply to our decision or email {{email}} with the subject line “Privacy Appeal.” Explain why you believe the decision should be reconsidered. We will review the appeal and provide any regulator-complaint information required by applicable law if the appeal is denied.",
            ],
          },
          {
            title: "California and Other State Notices",
            paragraphs: [
              "If a comprehensive state privacy law applies to a request, the categories described in this policy are also our general disclosure of the categories collected, sources, purposes and recipient categories. During the preceding 12 months, our public website practices have involved contact identifiers, inquiry and property details, communication content, consent records and limited internet or network activity generated by ordinary server requests.",
              "We have not knowingly sold or shared personal information collected through this website for cross-context behavioral advertising, and we do not have actual knowledge that we sell or share personal information of consumers under 16. Because we do not currently conduct qualifying sale or targeted-advertising activity, an opt-out preference signal such as Global Privacy Control does not change the website’s present processing. If that changes, we will recognize applicable signals and provide required controls.",
            ],
          },
          {
            title: "Children's Privacy",
            paragraphs: [
              "The public website is intended for property owners, prospective clients, tenants conducting ordinary business, vendors and professional contacts. It is not directed to children under 13, and we do not knowingly collect personal information from children through the public website. If you believe a child has submitted personal information, contact {{email}} so we can review and, where appropriate, delete it.",
            ],
          },
          {
            title: "Third-Party Sites and Portals",
            paragraphs: [
              "The website may link to or load limited resources from third-party services. An owner portal, tenant portal, screening platform, payment service, map, social network or other third-party destination may have its own terms and privacy notice. We do not control those independent practices, and this policy does not apply after you leave our website or use a separately operated service.",
            ],
          },
          {
            title: "International Visitors",
            paragraphs: [
              "{{companyName}} is based in the United States, and information submitted through the website is processed in the United States. If you access the website from another country, local law may provide additional rights or impose requirements not described here. Please contact us before submitting information if you need details about an international transfer or a jurisdiction-specific request.",
            ],
          },
          {
            title: "Changes to This Policy",
            paragraphs: [
              "We may update this Privacy Policy when the website, our practices or applicable requirements change. We will post the revised version on this page and change the “Last updated” date. If a change materially affects how previously collected information is used, we will provide additional notice or obtain consent when required.",
            ],
          },
          {
            title: "Contact Us",
            paragraphs: [
              "Questions about this policy or our information practices may be sent to {{email}} or mailed to {{companyName}}, {{address}}. For the clearest routing, use the subject line “Privacy Question.”",
            ],
          },
        ],
      },
      terms: {
        eyebrow: "Legal / Website Use",
        title: "Terms of Use",
        summary:
          "These Terms of Use govern access to the {{siteName}} public website, its content and its inquiry features. Please read them before using the website.",
        sections: [
          {
            title: "Agreement to These Terms",
            paragraphs: [
              "These Terms of Use are a binding agreement between you and {{companyName}} (“{{brandName}},” “we,” “us” or “our”). By accessing, browsing or using this website, submitting a form or using a website feature, you acknowledge that you have read and agree to these terms and our Privacy Policy. If you do not agree, do not use the website.",
              "These terms apply only to the public website. A signed property-management agreement, lease, tenant-screening authorization, owner-portal agreement, vendor contract or other transaction document may contain separate terms. If there is a conflict concerning that specific relationship, the applicable signed or service-specific document controls.",
            ],
          },
          {
            title: "Eligibility and Authority",
            paragraphs: [
              "You must be at least 18 years old and legally capable of agreeing to these terms to use an interactive website feature. If you use the website for a company, ownership group, association or another person, you represent that you have authority to act for that party and to provide the submitted information.",
            ],
          },
          {
            title: "Website Information",
            paragraphs: [
              "The website provides general information about residential and commercial property management, tenant screening and leasing, maintenance coordination, rent collection, accounting, rental analysis and related professional services. We try to keep public information clear and current, but website content may be incomplete, illustrative or changed without notice.",
              "Website content is not legal, tax, accounting, investment, insurance, construction, fair-housing or other professional advice. You should consult an appropriately qualified adviser about decisions for a particular property, transaction, applicant or legal obligation.",
            ],
          },
          {
            title: "No Relationship Created",
            paragraphs: [
              "Visiting the website, submitting a form, requesting a rental analysis, receiving an automated confirmation or exchanging preliminary emails does not create a property-management, brokerage, fiduciary, landlord-tenant, attorney-client, accountant-client, vendor or other professional relationship. A service relationship begins only when the relevant parties sign an agreement that expressly establishes it.",
              "We may accept, decline or stop evaluating an inquiry in our discretion, subject to applicable law. No property is under our management and no applicant, tenant, owner or vendor instruction is accepted merely because information was sent through the public website.",
            ],
          },
          {
            title: "Quotes, Pricing and Rental Analyses",
            paragraphs: [
              "Website pricing, service descriptions, estimated rents, occupancy observations, timelines and projected outcomes are general examples unless confirmed in a written proposal or agreement. A quote or analysis may depend on location, property type, condition, unit count, tenancy, legal requirements, requested scope and information supplied by you.",
              "A rental analysis is an opinion based on available information and market conditions at the time prepared. It is not an appraisal, guarantee of rent, promise of occupancy or assurance of investment performance. Final scope, fees and responsibilities are stated only in the applicable written agreement.",
            ],
          },
          {
            title: "Forms and Electronic Communications",
            paragraphs: [
              "When you submit a form, you consent to receive an email response and related communications about that request. You are responsible for providing an accurate email address and reviewing messages sent to it. Standard internet and email systems can be delayed, misdirected or unavailable, so do not use the public form for emergencies, urgent maintenance, legal notices, rent payments or time-sensitive tenant matters.",
              "An automated confirmation only means the website received a submission. It does not confirm acceptance of an engagement, completeness of the information, availability of a service or receipt by a particular employee.",
            ],
          },
          {
            title: "Your Information and Submissions",
            paragraphs: [
              "You represent that information submitted through the website is accurate, lawful, not misleading and yours to provide. You retain ownership of original content in your submission, but you grant us a non-exclusive permission to receive, copy, review, store and use it as reasonably necessary to respond, evaluate a potential engagement, protect the website and comply with law.",
              "Do not submit Social Security numbers, government identification, bank or card details, passwords, screening reports, confidential tenant files, protected health information, unlawful content or another person’s sensitive data through the public form. Our handling of submitted personal information is described in the Privacy Policy.",
            ],
          },
          {
            title: "Permitted Use",
            paragraphs: [
              "We grant you a limited, revocable, non-exclusive and non-transferable right to access and use the public website for lawful personal or internal business evaluation of our services. This permission does not transfer ownership of any website content or technology.",
            ],
          },
          {
            title: "Prohibited Conduct",
            items: [
              "Interfere with the website, its servers, form delivery, security controls or another person’s access.",
              "Introduce malware, malicious code or harmful content, or attempt to probe, scan, bypass or defeat a security measure.",
              "Use bots, scripts, scraping tools or automated requests in a manner that creates an unreasonable load, extracts protected content or circumvents access controls.",
              "Impersonate another person, misrepresent authority, submit deceptive information or use the website for fraud, harassment, discrimination or unlawful activity.",
              "Collect personal information about others from the website without lawful authority.",
              "Copy, frame, mirror, republish, sell, license, reverse engineer or commercially exploit website content or code except as expressly permitted by law or written authorization.",
              "Use our name, branding or website in a way that suggests sponsorship, endorsement or affiliation without written permission.",
            ],
          },
          {
            title: "Intellectual Property",
            paragraphs: [
              "The website design, text, branding, trade names, logos, photographs, graphics, layout, software and other content are owned by {{companyName}}, licensed to us or used with permission and are protected by copyright, trademark and other laws. All rights not expressly granted are reserved.",
              "You may print or save a reasonable portion of publicly available content solely for personal or internal business evaluation of our services, provided notices remain intact and the content is not modified or redistributed. Requests for broader use should be sent to {{email}}.",
            ],
          },
          {
            title: "Fair Housing and Screening",
            paragraphs: [
              "Nothing on the website authorizes discriminatory housing practices or the use of screening information contrary to applicable fair-housing, consumer-reporting, privacy or landlord-tenant law. Property owners and applicants remain responsible for truthful information and for following all notices, authorizations, criteria and legal requirements applicable to a specific decision.",
              "Public website content is not a tenant-screening decision. Screening, adverse-action and application processes, when offered, are handled through separate workflows and documents.",
            ],
          },
          {
            title: "Owner and Tenant Portals",
            paragraphs: [
              "Links labeled as an owner portal, tenant portal, application, payment service or similar feature may lead to a separately operated system. Access may require separate credentials and acceptance of additional terms. Do not attempt to access an account or record unless you are authorized to do so.",
            ],
          },
          {
            title: "Third-Party Services and Links",
            paragraphs: [
              "The website may link to or load resources from third parties for convenience or functionality. We do not control and do not endorse every third-party statement, product, policy or security practice. Your use of a third-party destination is at your own risk and may be governed by separate terms and privacy notices.",
            ],
          },
          {
            title: "Website Availability and Changes",
            paragraphs: [
              "We may change, suspend, restrict or discontinue any public website feature or content at any time. We do not promise uninterrupted availability, preservation of a submission or compatibility with every browser or device. We may block access reasonably believed to threaten security, violate these terms or interfere with operation of the website.",
              "If a disability prevents you from accessing information or using a feature, contact {{email}} and describe the information or assistance needed. We will make reasonable efforts to provide an alternative method where appropriate.",
            ],
          },
          {
            title: "Disclaimer of Warranties",
            paragraphs: [
              "To the fullest extent permitted by law, the public website and its content are provided “as is” and “as available.” We disclaim implied warranties of merchantability, fitness for a particular purpose, title and non-infringement. We do not warrant that the website will be uninterrupted, error-free, secure, free of harmful components, complete or current, or that an estimate, analysis or general statement will produce a particular result.",
              "Some jurisdictions do not permit certain warranty exclusions, so part of this section may not apply to you.",
            ],
          },
          {
            title: "Limitation of Liability",
            paragraphs: [
              "To the fullest extent permitted by law, {{companyName}}, its affiliates, owners, officers, employees, contractors and service providers will not be liable for indirect, incidental, special, exemplary, consequential or punitive damages, lost profits, lost data, business interruption or loss arising from reliance on, use of or inability to use the public website, even if advised that such loss was possible.",
              "To the fullest extent permitted by law, our aggregate liability for claims arising solely from the public website will not exceed one hundred U.S. dollars (US $100). This limitation does not apply to liability that cannot lawfully be excluded or limited, and it does not alter liability governed by a separately signed agreement.",
            ],
          },
          {
            title: "Indemnification",
            paragraphs: [
              "To the extent permitted by law, you agree to defend, indemnify and hold harmless {{companyName}} and its affiliates, owners, officers, employees and service providers from third-party claims, liabilities, losses and reasonable costs arising from your unlawful use of the website, material violation of these terms, infringement of another person’s rights, or submission of information you were not authorized to provide. We reserve the right to control the defense of a covered matter, and you agree to cooperate reasonably.",
            ],
          },
          {
            title: "Governing Law and Venue",
            paragraphs: [
              "These Terms of Use and disputes relating solely to the public website are governed by the laws of the State of Texas, without regard to conflict-of-law principles. Subject to any non-waivable law, exclusive venue will lie in the state or federal courts serving Travis County, Texas, and you consent to their jurisdiction.",
              "Before filing a claim concerning the public website, each party is encouraged to send a written description of the issue and allow a reasonable opportunity to discuss an informal resolution. This paragraph does not prevent either party from seeking urgent injunctive relief where appropriate.",
            ],
          },
          {
            title: "Changes to These Terms",
            paragraphs: [
              "We may revise these terms by posting an updated version and changing the “Last updated” date. Changes apply prospectively when posted unless another date is stated. Your continued use of the website after an update constitutes acceptance of the revised terms; if you do not agree, stop using the website.",
            ],
          },
          {
            title: "General Provisions",
            paragraphs: [
              "If any provision is held invalid or unenforceable, it will be limited or removed only to the minimum extent necessary and the remaining provisions will continue in effect. Our failure to enforce a provision is not a waiver. You may not assign your rights under these terms without our written consent; we may assign them in connection with a reorganization, financing, sale or transfer of the website or business. Section headings are for convenience and do not affect interpretation.",
            ],
          },
          {
            title: "Contact",
            paragraphs: [
              "Questions about these Terms of Use may be sent to {{email}} or mailed to {{companyName}}, {{address}}. Website forms are not an approved method for formal service of process or legal notice unless we expressly agree otherwise in writing.",
            ],
          },
        ],
      },
      cookies: {
        eyebrow: "Legal / Website Technology",
        title: "Cookie Policy",
        summary:
          "This Cookie Policy explains cookies and similar technologies, identifies what the {{siteName}} public website currently uses, and describes the choices available to visitors.",
        sections: [
          {
            title: "Scope of This Policy",
            paragraphs: [
              "This policy applies to the public website operated by {{companyName}}. It should be read with our Privacy Policy, which explains how we handle information submitted through forms and ordinary technical records. A separately operated owner portal, tenant portal, application system, payment service or other linked platform may use different technologies under its own cookie and privacy notices.",
            ],
          },
          {
            title: "Current Status at a Glance",
            paragraphs: [
              "As of the “Last updated” date, the public website sets one strictly necessary first-party cookie named “alder_cookie_preferences.” It records the consent-policy version, selected categories and time of the choice for up to 180 days. It is not used to identify you, measure browsing behavior or deliver advertising.",
              "The website displays a cookie banner when no valid preference is stored. Optional analytics and marketing choices are available, but no analytics, advertising, social-media, personalization or cross-site tracking technology is currently installed. Accepting an optional category therefore does not currently activate a tracker.",
            ],
            items: [
              "Strictly necessary first-party cookie: alder_cookie_preferences; purpose: remember and respect consent settings; duration: up to 180 days; provider: {{companyName}}.",
              "Preference or functionality cookies: none currently set by the public website.",
              "Analytics or performance cookies: none currently set by the public website.",
              "Advertising or cross-site tracking cookies: none currently set by the public website.",
              "Browser local storage and session storage: not intentionally used by the public website.",
              "Tracking pixels, browser fingerprinting and advertising SDKs: not intentionally used by the public website.",
            ],
          },
          {
            title: "What Cookies and Similar Technologies Are",
            paragraphs: [
              "A cookie is a small text record a website or service can ask a browser to store and return on later requests. A session cookie usually expires when the browser closes; a persistent cookie remains until its expiration date or until it is deleted. A first-party cookie is associated with the site you are visiting, while a third-party cookie is associated with another domain whose content or service is used on that site.",
              "Similar technologies can include local storage, session storage, pixels, tags, software-development kits, device identifiers and fingerprinting techniques. They can support essential functions, remember preferences, measure performance or track activity, depending on how they are configured.",
            ],
          },
          {
            title: "Typical Cookie Categories",
            paragraphs: [
              "Websites commonly describe cookies by purpose. The categories below explain the terminology; they do not mean that our public website currently uses every category.",
            ],
            items: [
              "Strictly necessary technologies support functions requested by a visitor, such as security, session continuity or form delivery.",
              "Preference technologies remember choices such as language, region or display settings.",
              "Analytics technologies help a site understand visits, page performance and errors, often through aggregated measurements.",
              "Advertising technologies measure campaigns, build interest profiles or recognize a browser across services for personalized advertising.",
              "Social-media technologies support embedded feeds or sharing tools and may allow a platform to recognize its users.",
            ],
          },
          {
            title: "Server Logs Are Different",
            paragraphs: [
              "When your browser requests a page or submits a form, the hosting server may create a technical log. A log can include an IP address, browser type, requested URL, date and time, response status, referring page and security information. These records are stored on server systems rather than placed as cookies in your browser.",
              "We use ordinary server records for delivery, troubleshooting, security, abuse prevention and operational maintenance—not to build advertising profiles. Server-log retention is governed by operational, hosting and security needs as described in the Privacy Policy.",
            ],
          },
          {
            title: "Third-Party Content Delivery",
            paragraphs: [
              "The website currently requests a limited icon-library resource from a third-party content-delivery network. To deliver that file, the provider receives the ordinary network information required for the request, such as IP address, browser details, requested asset, date and time. We do not configure that resource for analytics, behavioral advertising or cross-site profiling. The provider’s independent handling of request data is governed by its own policy.",
              "Fonts, photographs and the main website code are served as local website assets. If additional embedded maps, videos, social feeds, scheduling tools or analytics services are introduced, they may use cookies or similar technologies and this policy will be updated before or when those features are enabled as required.",
            ],
          },
          {
            title: "Forms and Email Delivery",
            paragraphs: [
              "Submitting a contact or quote form sends the information you enter to our server-side form handler for delivery to our corporate email. The form itself does not need an additional browser cookie, local storage or session storage; the consent cookie is unrelated to form delivery. An email system or hosting provider may create delivery, anti-spam or security records on its own systems, but those server-side records are not browser cookies.",
            ],
          },
          {
            title: "Browser and Device Controls",
            paragraphs: [
              "Most browsers allow you to view, block or delete cookies and site data, restrict third-party cookies, clear local storage and receive warnings about storage attempts. Instructions vary by browser and device. If you block or delete the consent cookie, the banner may appear again because the website can no longer remember your selection. The public contact form will still work.",
              "Deleting browser data does not remove information you voluntarily submitted through a form, emails already delivered, or ordinary records stored in server logs. Requests concerning personal information should be submitted under the process described in our Privacy Policy.",
            ],
          },
          {
            title: "Do Not Track and Global Privacy Control",
            paragraphs: [
              "Some browsers transmit “Do Not Track” or opt-out preference signals such as Global Privacy Control. Because the current public website does not engage in qualifying sale, targeted advertising or cross-site behavioral tracking, these signals do not change its present operation. If we introduce a practice for which applicable law requires recognition of an opt-out signal, we will update our controls and notices accordingly.",
            ],
          },
          {
            title: "Future Use and Consent",
            paragraphs: [
              "If we introduce optional analytics, advertising, personalization, embedded-media or other consent-based technologies, we will review their purpose, provider, duration and data use. We will update this policy, change the consent-policy version and request a new choice before optional technologies are activated where required.",
              "The current preference tool stores the strictly necessary consent record described above so the website can remember and respect your choice. If the tool or its storage changes, the revised purpose and duration will be described in this policy or the preference interface.",
            ],
          },
          {
            title: "Changes to This Policy",
            paragraphs: [
              "We may update this Cookie Policy when the website, its service providers or applicable requirements change. The revised version will be posted on this page with a new “Last updated” date. A material change involving optional tracking will be accompanied by any additional notice or consent mechanism required by law.",
            ],
          },
          {
            title: "Contact",
            paragraphs: [
              "Questions about website cookies or similar technologies may be sent to {{email}} with the subject line “Cookie Question,” or mailed to {{companyName}}, {{address}}.",
            ],
          },
        ],
      },
    },
  },
  footer: {
    summary:
      "Full-service residential and commercial property management, delivered with quiet precision.",
    copyright: "© 2026 Alder & Stone Property Management LLC. All rights reserved.",
    serviceLinks: [
      { label: "Residential Management", href: "residential-management.html" },
      { label: "Commercial Management", href: "commercial-management.html" },
      { label: "Tenant Screening & Leasing", href: "tenant-screening.html" },
      { label: "Maintenance Services", href: "maintenance-services.html" },
      { label: "Rent Collection & Accounting", href: "property-accounting.html" },
      { label: "Free Rental Analysis", href: "#contact" },
    ],
    companyLinks: [
      { label: "About Us", href: "#about" },
      { label: "Why Owners Trust Us", href: "#owners" },
      { label: "Pricing", href: "#pricing" },
      { label: "Advertise & Collaborate", href: "#contact" },
      { label: "Owner Portal", href: "#contact" },
      { label: "Contact", href: "contact.html" },
    ],
    legalLinks: [
      { label: "Privacy Policy", href: "privacy-policy.html" },
      { label: "Terms of Use", href: "terms-of-use.html" },
      { label: "Cookie Policy", href: "cookie-policy.html" },
    ],
  },
});
