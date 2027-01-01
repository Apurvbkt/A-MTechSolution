const founder = {
  name: "Apurva Bhakat",
  role: "Founder & Software Developer",
  linkedInUrl: "https://www.linkedin.com/in/apurva-bhakat-a01911213/"
};

export const company = {
  name: "A&M Tech Solutions",
  shortName: "A&M",
  linkedInServicesUrl: "https://www.linkedin.com/services/page/80008a349764997a14/",
  instagramUrl: "https://www.instagram.com/amteches.in/",
  founder,
  aboutDescription: `Meet ${founder.name}, founder of A&M Tech Solutions, a Jamshedpur studio building websites, web applications, and custom software.`,
  positioning: "We build digital products that move businesses forward.",
  description: "From your first website to the systems that run your business, we turn complex ideas into practical digital products.",
  availability: "Project enquiries open",
  city: "Jamshedpur",
  region: "Jharkhand",
  country: "India",
  contactEmail: "hello.amtechsolutions@outlook.com",
  contactPhone: "+91 70043 75813",
  supportPhone: "+91 80511 91568"
};

export const services = [
  {
    slug: "website-development",
    number: "01",
    title: "Website Development",
    short: "Fast, distinctive websites that make the business clear and the next step obvious.",
    intro: "We design and build digital storefronts that earn attention, explain your value, and give visitors a confident path to action.",
    problems: ["An outdated or unclear digital presence", "A site that looks fine but produces poor enquiries", "Slow pages and awkward mobile experiences", "Content that is difficult to maintain"],
    capabilities: ["Business and marketing websites", "Landing pages and campaign sites", "Portfolio and editorial experiences", "E-commerce foundations", "Content architecture and CMS-ready builds", "Performance, accessibility, and SEO fundamentals"],
    useCases: ["Launching a new business", "Repositioning an established company", "Replacing a template that no longer fits", "Turning a complex offer into a clear visitor journey"],
    approach: "We start with the decisions your visitors need to make, then shape the content, interface, and technology around that journey. The result is deliberate—not a theme with your logo added.",
    technology: "The stack is selected for the content model, editing needs, integrations, and hosting constraints. We prefer standards-based, maintainable solutions over unnecessary complexity.",
    localContext: ["For businesses in Jamshedpur and across Jharkhand, the website often becomes the first place a potential customer checks credibility, services, and contact details. We build that experience to work clearly on the mobile connections and devices people actually use.", "Projects can begin with a face-to-face discovery session in the Jamshedpur area when useful, or run remotely for teams elsewhere in India and worldwide. Location changes how we collaborate—not the care given to strategy, accessibility, performance, and maintainable delivery."],
    faqs: [
      ["Can you work with our existing website?", "Yes. We first review its structure, technology, content, and performance, then recommend whether focused improvements or a rebuild is the more sensible investment."],
      ["Will we be able to update content?", "That can be part of the scope. We can connect an appropriate content system or structure the site so routine updates remain straightforward."],
      ["Do you guarantee search rankings?", "No responsible team can guarantee rankings. We build a strong technical and content foundation and can define further SEO work separately."]
    ],
    related: ["ui-ux-product-design", "maintenance-support", "web-application-development"]
  },
  {
    slug: "web-application-development",
    number: "02",
    title: "Web Application Development",
    short: "Purpose-built portals, internal tools, and workflow applications for real operational needs.",
    intro: "When spreadsheets, inboxes, and disconnected tools start slowing the business down, a focused web application can turn the workflow into one dependable system.",
    problems: ["The same data is re-entered across multiple tools", "Customers or teams lack a clear self-service portal", "Critical workflows depend on fragile spreadsheets", "Off-the-shelf software forces the wrong process"],
    capabilities: ["Custom web applications", "Customer and partner portals", "Internal operations tools", "Workflow and approval systems", "Role-based experiences", "API and third-party integrations"],
    useCases: ["Digitising a manual service", "Giving customers secure access to information", "Coordinating multi-step internal work", "Connecting fragmented systems"],
    approach: "We model the workflow before the interface. Key roles, states, permissions, exceptions, and reporting needs are made explicit, then delivered in useful, testable increments.",
    technology: "Architecture depends on data sensitivity, scale, integrations, and ownership. Authentication, authorization, validation, and audit needs are treated as system concerns—not visual add-ons.",
    localContext: ["Jamshedpur businesses in services, construction, distribution, and operations often coordinate work through spreadsheets, calls, and messaging apps. A focused web application can bring the records, approvals, and next actions into one browser-based workflow without forcing a generic enterprise platform.", "We can study the process on-site in the Jamshedpur area when the workflow is easier to understand in person, then continue design and development remotely. The same delivery model supports teams elsewhere in Jharkhand, across India, and internationally."],
    faqs: [
      ["Can you replace a spreadsheet process?", "Often, yes—but the right first step is mapping what the spreadsheet actually controls, including exceptions and informal workarounds."],
      ["Can the application connect to our existing tools?", "Where stable APIs or supported integration paths exist, they can be assessed and scoped as part of the solution."],
      ["How is access controlled?", "Access rules are designed around user roles and enforced on the server. Exact identity and security choices depend on the agreed architecture."]
    ],
    related: ["custom-software-automation", "crm-development", "ui-ux-product-design"]
  },
  {
    slug: "crm-development",
    number: "03",
    title: "CRM Development",
    short: "Customer and sales systems shaped around the way your team actually follows up.",
    intro: "A useful CRM should help the team act, not create more administration. We design the pipeline, customer history, and follow-up workflow around your sales process.",
    problems: ["Leads disappear between inboxes and spreadsheets", "No shared view of customer conversations", "Follow-ups depend on individual memory", "Generic CRM stages do not match the sales process"],
    capabilities: ["Lead capture and qualification", "Custom sales pipelines", "Customer and activity history", "Tasks and follow-up workflows", "Permission-aware dashboards", "Reporting and supported integrations"],
    useCases: ["Service businesses managing enquiries", "Teams moving beyond spreadsheets", "Businesses with a non-standard sales cycle", "Operations that need sales and delivery context connected"],
    approach: "We document how a lead enters, moves, stalls, converts, and hands over. The initial release focuses on the smallest workflow that gives the whole team a trustworthy source of truth.",
    technology: "A CRM may be a custom application, an extension of an existing platform, or an integration layer. We recommend the practical option after understanding the process and ownership requirements.",
    localContext: ["For service businesses in Jamshedpur, a missed call, delayed WhatsApp reply, or forgotten follow-up can mean a lost enquiry. A practical CRM should make ownership and the next action visible while preserving the communication channels the team already uses.", "We first compare a custom build with established CRM options instead of assuming custom software is always better. Discovery is available locally in Jamshedpur and remotely for sales teams throughout India and beyond."],
    faqs: [
      ["Should we build or configure an existing CRM?", "That decision depends on how distinctive your workflow is, which integrations matter, and the total cost of ownership. We assess both options honestly."],
      ["Can follow-up be automated?", "Supported reminders and communications can be automated where useful, with clear rules and appropriate consent."],
      ["Can existing data be migrated?", "Migration can be scoped after reviewing its structure, quality, ownership, and required history."]
    ],
    related: ["web-application-development", "custom-software-automation", "maintenance-support"]
  },
  {
    slug: "erp-business-systems",
    number: "04",
    title: "ERP & Business Systems",
    short: "Connected inventory, procurement, operations, and reporting without forcing the wrong workflow.",
    intro: "We help growing businesses replace fragmented operational records with a system that reflects how stock, work, and decisions move through the company.",
    problems: ["Inventory records disagree across locations", "Purchases and approvals are hard to trace", "Operational reporting arrives too late", "Teams rely on isolated documents and manual reconciliation"],
    capabilities: ["Inventory and stock movement", "Procurement workflows", "Operations and job tracking", "Role-based approvals", "Management reporting", "Supported accounting or commerce integrations"],
    useCases: ["Construction and project operations", "Retail and distribution workflows", "Multi-location stock control", "Growing businesses formalising operations"],
    approach: "ERP work begins with process boundaries and data ownership. We prioritise the operational core, define controls and exceptions, and avoid turning every wish into an oversized first release.",
    technology: "Data integrity, permissions, auditability, backups, and integration reliability shape the architecture. Infrastructure and deployment choices follow the agreed operational risk.",
    localContext: ["Jamshedpur and Jharkhand have businesses where stock, purchasing, site activity, dispatch, and management reporting must stay connected. We translate those real hand-offs into a staged system instead of applying a one-size-fits-all ERP structure.", "Local process discovery can include in-person workflow sessions where appropriate. Delivery can then continue with documented reviews and remote collaboration for organisations operating across multiple locations in India."],
    faqs: [
      ["Is a custom ERP always the right choice?", "No. Established platforms can be better when the business fits them. Custom work is most useful where the workflow creates real advantage or cannot be supported sensibly elsewhere."],
      ["Can modules be delivered in stages?", "Yes. A staged rollout often reduces risk and lets the team validate one operational area before expanding."],
      ["Will it include accounting?", "Accounting features or integrations must be scoped carefully. We do not imply regulated or compliance-critical capability without verified requirements and review."]
    ],
    related: ["custom-software-automation", "web-application-development", "maintenance-support"]
  },
  {
    slug: "saas-product-development",
    number: "05",
    title: "SaaS Product Development",
    short: "A structured path from product idea to a secure, usable subscription software foundation.",
    intro: "We help shape and build software products with a clear audience, focused first release, and architecture that can grow without pretending every feature belongs in version one.",
    problems: ["A strong idea lacks a focused first release", "Product scope keeps growing before validation", "Billing, identity, and tenancy decisions are unclear", "The interface does not make the product easy to adopt"],
    capabilities: ["Product discovery and release planning", "Multi-tenant application foundations", "Authentication and account flows", "Subscription and billing integration", "Product dashboards", "Trial and entitlement architecture"],
    useCases: ["Validating a B2B software concept", "Turning an internal tool into a product", "Rebuilding an early prototype", "Launching a focused paid workflow"],
    approach: "We define who the product is for, what job it performs, and which evidence the first release should produce. Product, design, engineering, and operational requirements move together.",
    technology: "Trials, subscriptions, and entitlements require server-side enforcement. Billing and authentication use established providers where appropriate; provider choice and compliance scope are confirmed before implementation.",
    localContext: ["A&M Tech Solutions is based in Jamshedpur and works with product ideas that may serve customers anywhere. We help founders turn an early concept into a focused release plan without presenting unfinished billing, trial, or account features as if they already exist.", "Product discovery and reviews can happen in person in the Jamshedpur area or remotely across India and worldwide. The delivery plan accounts for ownership, support, hosting, and the operational work required after launch—not only the interface."],
    faqs: [
      ["Can you build a minimum viable product?", "Yes, when 'minimum' still means coherent, secure, and useful. We define the smallest release that can test the product's key assumption."],
      ["Can a free trial be added?", "Yes, once a real product backend and billing model exist. Trial dates and access must be enforced server-side, with clear renewal disclosures."],
      ["Do you provide product strategy?", "We can support product framing and delivery decisions within the agreed engagement, while business ownership and market validation remain collaborative responsibilities."]
    ],
    related: ["ui-ux-product-design", "web-application-development", "maintenance-support"]
  },
  {
    slug: "custom-software-automation",
    number: "06",
    title: "Custom Software & Automation",
    short: "Practical systems and integrations that remove repetitive work and connect the tools you keep.",
    intro: "Not every problem needs a giant platform. Sometimes the highest-value move is one reliable tool, integration, or automation that gives the team time and visibility back.",
    problems: ["Teams repeat the same transfer or reporting work", "Important systems do not exchange data", "A specialist workflow has no suitable off-the-shelf tool", "Manual processes introduce delays and errors"],
    capabilities: ["Business-specific software", "API integrations", "Process automation", "Reporting and data workflows", "Third-party service connections", "Operational utilities"],
    useCases: ["Generating recurring operational reports", "Synchronising supported systems", "Replacing repetitive administrative steps", "Building a focused specialist tool"],
    approach: "We quantify the friction, map failure cases, and identify which decisions need human oversight. Automation is designed to be observable and recoverable—not an invisible chain nobody can support.",
    technology: "Integration feasibility depends on supported APIs, rate limits, authentication, and data responsibilities. We verify these constraints before promising an automated path.",
    localContext: ["For teams in Jamshedpur and Jharkhand, useful automation may be as focused as turning recurring spreadsheet work into a reliable report, connecting supported business tools, or giving a specialist workflow its own small application. The goal is measurable operational relief, not automation for display.", "We can observe the current process locally when context matters, while implementation and support can continue remotely for businesses across India and worldwide. AI automation or agent features are proposed only when the data, review, and failure-handling model makes them responsible and useful."],
    faqs: [
      ["Can any manual process be automated?", "No. Some processes are too variable, too risky, or depend on unavailable systems. We identify where automation is reliable and where human review remains important."],
      ["Will the automation be monitored?", "Monitoring, alerts, logs, and maintenance expectations can be included according to the operational importance of the workflow."],
      ["Can you integrate with a specific platform?", "We first verify that platform's supported API, account access, limits, and terms before confirming scope."]
    ],
    related: ["web-application-development", "erp-business-systems", "maintenance-support"]
  },
  {
    slug: "ui-ux-product-design",
    number: "07",
    title: "UI/UX & Product Design",
    short: "Clear interfaces and resilient design systems for products people need to use every day.",
    intro: "We turn dense requirements into understandable journeys, then build an interface language that stays consistent as the product grows.",
    problems: ["Users struggle to understand the next action", "A product has grown without a coherent interface system", "Mobile and desktop experiences feel disconnected", "Requirements have not been tested through realistic flows"],
    capabilities: ["Product and workflow mapping", "Wireframes and interactive prototypes", "Dashboard and interface design", "Responsive experience design", "Component and design systems", "Accessibility-aware interaction design"],
    useCases: ["Designing a new application before build", "Improving a complex workflow", "Unifying an inconsistent product", "Preparing a product team to scale delivery"],
    approach: "We work from real tasks and information, not isolated screens. Prototypes make assumptions visible early; the design system captures the decisions that should stay consistent.",
    technology: "Design outputs are created with implementation in mind. Component states, responsive behavior, accessibility, and data edge cases are specified at the level the engagement requires.",
    localContext: ["Product teams in Jamshedpur do not need to choose between local context and contemporary digital design. We can work closely with stakeholders to understand the language, tasks, and device conditions behind the interface, then translate them into clear flows and a maintainable visual system.", "Workshops can be held locally when useful, with prototypes and design reviews shared remotely for teams elsewhere in India or abroad. The outcome stays grounded in real user tasks rather than visual trends alone."],
    faqs: [
      ["Can you design without developing the product?", "Yes. A design-only scope can be defined with appropriate handoff, though close collaboration with the implementation team is recommended."],
      ["Do you create design systems?", "Yes, at a scale appropriate to the product. A small, useful system is often more valuable than a large catalogue that does not match real screens."],
      ["How do you handle accessibility?", "We account for semantic structure, keyboard use, focus, contrast, motion preferences, and understandable interaction states, then validate in implementation when included."]
    ],
    related: ["website-development", "web-application-development", "saas-product-development"]
  },
  {
    slug: "maintenance-support",
    number: "08",
    title: "Maintenance & Technical Support",
    short: "Agreed support for the fixes, improvements, and operational care a live product needs.",
    intro: "Launch is the start of real usage. We offer clearly scoped support arrangements that keep software dependable and create a practical path for improvement.",
    problems: ["Small issues accumulate without clear ownership", "Dependencies and integrations need planned attention", "Performance declines as content or usage grows", "The team needs a reliable path for enhancements"],
    capabilities: ["Bug investigation and fixes", "Planned product improvements", "Performance optimisation", "Dependency and compatibility work", "Operational support", "Technical review and recommendations"],
    useCases: ["Supporting a newly launched product", "Stabilising an existing application", "Managing an improvement backlog", "Providing technical continuity for a small team"],
    approach: "Support starts with a defined system boundary, response expectations, access model, and priority framework. Work is tracked transparently; emergency coverage is only included when explicitly agreed.",
    technology: "Effective support requires appropriate repository, hosting, monitoring, and provider access. We review the system before confirming service levels or responsibility.",
    localContext: ["Businesses in Jamshedpur can use A&M Tech Solutions as a local technical contact for agreed website and software maintenance without assuming every issue is covered by an unlimited support promise. We begin with a review of the system, access, hosting, and current risks.", "Planned fixes and improvements are handled through a visible backlog and agreed priorities. Remote support is also available for suitable systems across India and worldwide, subject to the same access and scope review."],
    faqs: [
      ["Do you offer 24/7 support?", "Not by default. Coverage and response times must be agreed in writing for each support arrangement."],
      ["Can you maintain software built by another team?", "Potentially. We first conduct a technical review to understand its condition, dependencies, deployment process, and risks."],
      ["Is maintenance included after launch?", "Only the support and warranty terms stated in the project agreement apply. Ongoing improvements are scoped separately or covered by an agreed plan."]
    ],
    related: ["website-development", "web-application-development", "custom-software-automation"]
  }
];

export const solutions = [
  { icon: "↗", title: "Startups", problem: "A promising idea needs a credible first release without carrying every future feature.", solution: "Shape the core journey, test assumptions early, and build a focused foundation that is ready to learn from real use." },
  { icon: "⌁", title: "Small businesses", problem: "Spreadsheets, messages, and memory are doing the work of a system.", solution: "Map the operational friction and replace the most expensive manual steps with one practical, shared workflow." },
  { icon: "▤", title: "Construction & operations", problem: "Stock, procurement, jobs, and approvals are difficult to see in one place.", solution: "Create an operational view around the business's actual handoffs, roles, and reporting needs." },
  { icon: "◇", title: "Retailers", problem: "Product, stock, order, and customer information becomes fragmented as channels grow.", solution: "Connect the right records and tools so the team can make faster, more reliable decisions." },
  { icon: "◎", title: "Service businesses", problem: "Enquiries and follow-ups slip between inboxes while delivery context stays scattered.", solution: "Design a clear path from lead to customer to ongoing work, with the right information visible at each stage." },
  { icon: "＋", title: "Growing companies", problem: "Independent tools no longer provide a trustworthy picture of the business.", solution: "Build or integrate the systems that need to share context—without replacing useful tools just for the sake of it." }
];

export const process = [
  ["01", "Discover", "Understand the business, the people involved, and the problem worth solving."],
  ["02", "Plan", "Define scope, workflows, priorities, constraints, and a delivery roadmap."],
  ["03", "Design", "Make the experience tangible before committing to implementation detail."],
  ["04", "Build", "Develop, integrate, and test the agreed product in useful increments."],
  ["05", "Launch", "Deploy carefully and verify the production experience and critical paths."],
  ["06", "Improve", "Support agreed fixes, learning, and the next high-value improvements."]
];

export const articles = [
  {
    slug: "business-website-cost-jamshedpur",
    category: "Website planning",
    title: "What does a business website cost in Jamshedpur?",
    description: "A practical guide to website cost factors, quotation comparison, and planning a business website in Jamshedpur without choosing on price alone.",
    published: "19 November 2026",
    readTime: "7 min read",
    intro: "A useful website quotation is not only a price for pages. It should explain what is being designed, written, built, connected, tested, launched, and supported. This guide helps Jamshedpur businesses compare proposals without pretending that every website has one standard price.",
    sections: [
      ["Why website prices vary", ["A focused five-page business website and a catalogue, booking flow, membership portal, or e-commerce store are different products. Cost changes with content strategy, custom interface design, the number of page templates, forms, integrations, editing tools, accessibility, performance work, analytics, and post-launch responsibility.", "The cheapest quotation may reuse a generic theme and expect you to supply finished content. A higher quotation may include discovery, information architecture, responsive design, copy guidance, quality assurance, deployment, and a maintainable editing workflow. Compare the scope behind the number—not only the number itself."]],
      ["What a clear quotation should include", ["Ask which pages and reusable templates are included, who prepares the copy and images, whether mobile layouts are designed deliberately, and how enquiries will reach you. The proposal should state the hosting approach, domain responsibilities, analytics or SEO setup, revision boundaries, delivery stages, and what happens after launch.", "If a feature depends on a third-party service—payments, email, maps, booking, chat, or a content platform—the proposal should identify that dependency and any recurring provider cost. Private credentials should never be placed in frontend code."]],
      ["SEO is not a single switch", ["Technical foundations matter: descriptive URLs, useful titles and descriptions, semantic headings, crawlable content, a sitemap, canonical URLs, mobile performance, and accurate structured data. They help search engines understand the site, but they do not guarantee a ranking.", "Sustained visibility also depends on helpful original content, a complete Google Business Profile, genuine reviews, consistent business details, reputable mentions, and evidence that people find the pages useful. A quotation promising an instant number-one position should be treated carefully."]],
      ["How to choose the right first version", ["Start with the decision a visitor must make: understand the service, trust the business, view relevant proof, and contact the right person. Build the smallest website that supports that journey well, then add complex catalogues, portals, or automation when there is a clear operating reason.", "A&M Tech Solutions can meet businesses in the Jamshedpur area when in-person discovery is useful, and can deliver remotely across India and worldwide. The recommended stack and scope depend on the business, not on a preselected template."]],
      ["Questions to ask before approving", ["Who owns the domain, source code, content, and accounts? Which claims and images still need approval? How will the form be tested? What is included in maintenance? What would count as a change request? A good proposal makes these answers visible before development begins.", "The most useful next step is a short requirements conversation. Bring the business goal, target audience, must-have content, examples you like, deadline constraints, and any systems the website must connect to."]]
    ]
  },
  {
    slug: "inventory-system-vs-spreadsheets",
    category: "Business systems",
    title: "When should a business replace spreadsheets with an inventory system?",
    description: "Signs that inventory spreadsheets are becoming risky, and how businesses can move to a practical stock system in stages.",
    published: "19 November 2026",
    readTime: "8 min read",
    intro: "Spreadsheets are useful. They become a problem when several people, locations, approvals, and stock movements depend on one file that no longer provides a trustworthy operational picture. The right time to change is determined by risk and workflow—not by company size alone.",
    sections: [
      ["The warning signs", ["Frequent stock differences, duplicate item names, overwritten formulas, unclear ownership, late updates, and multiple versions of the same file are strong signals. So are repeated calls to confirm availability, purchases that cannot be traced to a request, and reports that require hours of manual reconciliation.", "One occasional correction does not justify custom software. The case becomes stronger when the same problems delay orders, hide shortages, create excess purchasing, or prevent management from understanding what moved and why."]],
      ["What a practical inventory system changes", ["A useful system records items, locations, receipts, issues, transfers, adjustments, and the person responsible for each action. Roles can control who views, requests, approves, or edits information. Dashboards and reports should be generated from those records rather than reconstructed at the end of the month.", "The interface must match the operating environment. A warehouse desk, construction site, retail counter, and multi-location distributor need different capture flows. Mobile usability and low-friction search may matter more than a large feature list."]],
      ["Do not automate a broken process", ["Before development, define item identity, units, location rules, approval thresholds, stock states, and the exceptions people handle informally today. Decide which record is authoritative and who owns data quality. Software cannot resolve an unclear policy by itself.", "A&M Tech Solutions begins with workflow discovery because the best outcome may be a cleaner spreadsheet, configuration of an existing product, an integration, or a focused custom module. Custom development is not automatically the first answer."]],
      ["Move in stages", ["A lower-risk rollout usually starts with a controlled item list and one important movement flow. Existing data is reviewed and cleaned before migration. Users test real scenarios, including corrections and returns, before the system becomes the daily source of truth.", "Later stages can add procurement, approvals, supplier records, job allocation, alerts, or management reporting. Each stage should have an owner, acceptance criteria, a backup plan, and a way to confirm that records remain accurate."]],
      ["Local discovery, wider delivery", ["For construction, service, retail, and distribution teams in Jamshedpur and Jharkhand, observing the real hand-offs in person can expose details that a feature checklist misses. When useful, discovery can happen at the operating location and development can continue through documented remote reviews.", "The decision to replace spreadsheets should be based on measurable friction: time lost, errors repeated, decisions delayed, or risk increased. Start by documenting one week of stock-related problems and the people involved; that evidence creates a much better software brief."]]
    ]
  },
  {
    slug: "ai-automation-readiness-small-business",
    category: "AI & automation",
    title: "Is your business ready for AI automation or an AI agent?",
    description: "A practical readiness checklist for businesses considering AI automation, AI agents, and workflow integration without the hype.",
    published: "19 November 2026",
    readTime: "7 min read",
    intro: "AI automation is useful when it supports a clear task, reliable information, and a defined review process. An agent cannot compensate for missing access rules, inconsistent data, or a workflow nobody owns. Readiness begins with the business decision—not the model name.",
    sections: [
      ["Choose a narrow job", ["Start with a repeated task that has a visible input and output: classifying enquiries, drafting a structured summary, extracting fields for human review, searching approved internal information, or preparing a recurring report. Avoid beginning with a vague goal such as ‘automate the business.’", "Document what a correct result looks like, how often exceptions occur, and what happens when the system is uncertain. If nobody can evaluate the output, the automation is not ready for production responsibility."]],
      ["Check the data and permissions", ["List the information the workflow needs, where it comes from, who owns it, and whether it may be sent to an external model provider. Remove unnecessary personal or confidential data. Accounts, API credentials, and permissions must be enforced server-side and kept out of public frontend code.", "An AI agent should only access the tools and records required for its job. Logging, rate limits, approval steps, and revocation matter as much as the prompt. High-impact actions should remain reviewable and reversible."]],
      ["Design for failure", ["Model outputs can be incomplete or wrong. The interface should show sources or context where possible, ask for clarification when confidence is low, and route important decisions to a person. Monitoring should reveal failures instead of silently repeating them.", "A safe pilot uses representative examples, including unusual cases, and measures useful outcomes such as time saved, corrections required, and tasks completed—not only whether the response sounds impressive."]],
      ["Agent, automation, or ordinary software?", ["A deterministic rule is often better for calculations, permissions, and predictable data movement. AI is more useful where language, classification, summarisation, or flexible retrieval is genuinely required. Many strong solutions combine conventional software with one bounded AI step.", "We compare custom development with existing tools and supported integrations before recommending an agent. The ongoing cost of model usage, monitoring, updates, and human oversight belongs in the decision."]],
      ["A sensible first pilot", ["Choose one owner, one workflow, a small approved dataset, and a short evaluation period. Define success and stop conditions before connecting production systems. Keep a manual fallback until the process is understood.", "A&M Tech Solutions can map AI automation and agent opportunities with businesses in Jamshedpur, across India, and remotely worldwide. We do not present an experimental interface as proof that a secure backend workflow is ready."]]
    ]
  }
];

export const projects = [
  {
    slug: "costarica-labourtrack",
    name: "Costarica LabourTrack",
    category: "Labour operations / Attendance",
    status: "Active full-stack project",
    short: "A role-aware labour attendance and settlement system designed for practical construction-site operations.",
    problem: "Site teams needed one dependable workflow for labour records, daily attendance, overtime, advances, settlements, and historical financial activity without weakening role boundaries or record safety.",
    solution: "The application connects site-scoped access, labour management, Present and Half Day attendance, manual overtime, advances, fixed settlement periods, payment history, and operational dashboard views in one responsive system.",
    highlights: ["Site-scoped roles and access", "Attendance, Half Day and overtime", "Advances and settlement history", "Responsive field-first workflows"],
    technologies: ["React", "TypeScript", "Express", "Prisma"],
    demoStatus: "Private guided demo",
    downloadSummary: "Install access is approved for authorised Costarica LabourTrack users after identity and organisation details are reviewed.",
    visual: "attendance",
    visualCode: "ATT",
    visualLine: "Present / OT / Settlement",
    outcome: "The application brings site-scoped labour records, attendance, overtime, advances, and settlement history into a single workflow. Supervisors can check the recorded entries and settlement history in the same system.",
    note: "Project details are based on the active Costarica LabourTrack source and handoff documentation. No client performance statistics are claimed."
  },
  {
    slug: "paytrack",
    name: "PayTrack",
    category: "Payments / PWA / Mobile",
    status: "Production PWA",
    short: "A responsive payment and due-date manager built for iPhone, Android, and desktop workflows.",
    problem: "Payment obligations, due dates, proof records, and reminders needed to stay organised across mobile and desktop without turning routine follow-up into another spreadsheet process.",
    solution: "PayTrack brings clients, obligations, payments, proof uploads, staff permissions, reminders, web push, and installable mobile experiences into a shared product with a Cloudflare deployment path.",
    highlights: ["Client and obligation tracking", "Payments and proof uploads", "Role-aware administration", "PWA and native mobile projects"],
    technologies: ["React", "TypeScript", "Cloudflare Workers", "D1", "Capacitor"],
    demoStatus: "Public web demo",
    demoUrl: "https://paytrack.paytrack-apurv.workers.dev",
    downloadSummary: "Android test builds and version archives are access-controlled. Submit a request so the administrator can share the appropriate release.",
    visual: "paytrack",
    visualCode: "PAY",
    visualLine: "Due / Paid / Reminder",
    note: "A production deployment exists. Demo credentials and private administrative access are intentionally not published here."
  },
  {
    slug: "hisab-kitab",
    name: "Hisab Kitab",
    category: "Expenses / Mobile ledger",
    status: "Live web app",
    short: "A mobile-first ledger for tracking advances, expenses, returned cash, and monthly balances.",
    problem: "When a manager receives cash for day-to-day expenses, advances, purchases, and returned amounts can end up in separate notes. Reconciling those records at the end of the month takes extra work.",
    solution: "Hisab Kitab records each advance, expense, and return by date and purpose in a private ledger. It keeps a running balance, shows the month's activity, and generates a PDF report for review.",
    highlights: ["Date-wise advance, expense, and return entries", "Running balance and monthly transaction history", "Monthly PDF reports", "Google or email OTP sign-in"],
    technologies: ["JavaScript", "Neon Postgres", "Firebase Hosting"],
    demoStatus: "Live web app · sign-in required",
    demoUrl: "https://hisab-kitab-amtech-2026.web.app/",
    demoRequiresSignIn: true,
    downloadSummary: "Open the live ledger in your browser, or contact the administrator for an app walkthrough or installation help.",
    visual: "ledger",
    media: "/projects/hisab-kitab-report.png",
    mediaAlt: "Hisab Kitab monthly expense report with sample advances, expenses, returned cash, and running balances",
    mediaLabel: "Monthly PDF · sample data",
    note: "The mobile-friendly web app is installable from supported browsers. The report shown here uses sample transactions."
  },
  {
    slug: "buildestimate-ai",
    name: "BuildEstimate AI",
    category: "Construction / Estimation",
    status: "Interactive prototype",
    short: "An interactive construction estimating prototype for material budgets and supplier rate comparisons.",
    problem: "Early construction estimates and supplier prices are often spread across documents, manual calculations, and one-off comparisons that are difficult to review or reuse.",
    solution: "The browser prototype turns project area, material quantities, rates, and contingency into an editable estimate with CSV and print exports. It also demonstrates supplier rate comparison, a simulated quotation-review workflow, and a rules-based assistant.",
    highlights: ["Editable material quantities and rates", "Contingency, CSV export and print views", "Supplier price comparison with sample rates", "Simulated quotation review and assistant"],
    technologies: ["HTML", "CSS", "JavaScript"],
    demoStatus: "Guided prototype demo",
    downloadSummary: "The interactive prototype is shared for evaluation after the intended use and project context are reviewed.",
    visual: "estimate",
    visualCode: "EST",
    visualLine: "Area / Quantity / Rate",
    media: "/projects/buildestimate-workspace.webp",
    mediaAlt: "BuildEstimate AI prototype dashboard with a sample construction project and estimate",
    mediaLabel: "Prototype screen · sample data",
    outcome: "The prototype lets an estimator adjust a material budget in the browser and export it for review. The screenshot uses sample data, including example prices and savings.",
    note: "This is a planning prototype. Quotation extraction is simulated and the assistant uses predefined rules. Have quantities, rates, and assumptions checked by qualified project professionals before construction use."
  },
  {
    slug: "custom-inventory-system",
    name: "Custom Inventory System",
    category: "Construction / Materials management",
    status: "Full-stack prototype",
    short: "A full-stack prototype for organising construction materials by project, with quantities, rates, and reorder levels.",
    problem: "When several construction projects track materials separately, teams need to see which records belong to each project and which items need reviewing.",
    solution: "The prototype ties material records to project workspaces. Each record can hold a unit, quantity, rate, and reorder level. Company scope and role checks govern access through the backend, alongside audit logging.",
    highlights: ["Project-scoped material records", "Quantity, unit, rate, and reorder-level fields", "Company-scoped access and role checks", "Audit logging"],
    technologies: ["JavaScript", "Express", "Prisma", "SQLite"],
    demoStatus: "Private local demo",
    downloadSummary: "The full-stack study is not distributed publicly. Demo or source access requires administrator approval.",
    visual: "inventory",
    media: "/projects/custom-inventory-workflow.svg",
    mediaAlt: "Illustration of the inventory workflow: choose a project, record material details, and review quantities against reorder levels",
    mediaLabel: "Workflow illustration",
    note: "This is a development prototype. The illustration explains the workflow. Demo and source access require administrator approval."
  },
  {
    slug: "inventory-management-system",
    name: "Inventory Management System",
    category: "Inventory / Operations",
    status: "Project archive",
    short: "An inventory-focused A&M project whose public scope, technology details, and approved media are being prepared.",
    problem: "The project has been confirmed for the A&M portfolio, but its operating context and approved public problem statement have not yet been documented for this website.",
    solution: "The portfolio record is published without inventing features or outcomes. Workflow details, screenshots, release status, and technology choices will be added after the source material is confirmed.",
    highlights: ["Inventory-focused project", "Documentation in progress", "Public media pending"],
    technologies: [],
    demoStatus: "Demo details pending",
    downloadSummary: "Public media and release files are still being verified. You can register interest without receiving an automatic download.",
    visual: "inventory",
    visualCode: "INV",
    visualLine: "Project details pending",
    note: "Public details are intentionally limited until the project source, screenshots, and approved claims are available."
  }
];

export const productCategories = [
  { slug: "operations-hub", status: "Concept / coming soon", name: "Operations Hub", category: "Business operations", description: "A configurable workspace concept for coordinating stock, work, approvals, and reporting. No public release or trial is currently available.", audience: "Growing operational teams exploring a more connected way to work.", features: ["Configurable workflows", "Role-aware workspaces", "Operational records", "Reporting views"], trial: false },
  { status: "Future category", name: "CRM", category: "Customer management", description: "Lead, customer, pipeline, and follow-up tools may be introduced as verified products become available." },
  { status: "Future category", name: "Inventory", category: "Stock management", description: "Inventory and stock-control products will only be listed once a supported release exists." },
  { status: "Future category", name: "Workforce", category: "People operations", description: "Future workforce software may support practical scheduling and people workflows." },
  { status: "Future category", name: "Project tools", category: "Delivery operations", description: "Focused project and service-delivery tools are part of the future product direction." },
  { status: "Future category", name: "Automation", category: "Connected workflows", description: "Reusable automation products may be introduced after the workflows are validated." }
];

export const legalPages = {
  "terms-and-conditions": {
    title: "Terms & Conditions",
    description: "Website use, project enquiries, and how custom software engagements are agreed with A&M Tech Solutions.",
    intro: "These terms cover the A&M Tech Solutions marketing website and explain how we agree the scope of custom software and website projects.",
    reviewNotice: "Website terms are pending legal review. For an active project, refer to your signed agreement.",
    sections: [
      ["1. Using this website", "Use the site lawfully and respect access controls. Project previews describe the scope and status stated on their pages. Demo accounts and software downloads may require approval."],
      ["2. Enquiries and project scope", "An enquiry starts a conversation. The applicable project agreement sets the deliverables, timeline, acceptance criteria, fees, taxes, responsibilities, and how changes are handled."],
      ["3. Ownership and third-party services", "The project agreement sets ownership and licensing for deliverables and existing materials. Third-party platforms, fonts, or software may carry their own licences, fees, and terms."],
      ["4. Support and project disputes", "Use your project agreement to check support coverage, service commitments, cancellation, handover, liability and dispute terms. Any rights that apply under law remain available."],
      ["5. Contact", `For website or project questions, email <a href="mailto:${company.contactEmail}">${company.contactEmail}</a>.`]
    ]
  },
  "privacy-policy": {
    title: "Privacy Policy",
    description: "How A&M Tech Solutions handles enquiries, website hosting data, and optional analytics on amteches.in.",
    intro: "This policy explains what A&M Tech Solutions collects on amteches.in, how we use it, and how to contact us about your information.",
    sections: [
      ["1. Who handles your information", `A&amp;M Tech Solutions operates this website from ${company.city}, ${company.region}, ${company.country}. For privacy questions or requests, email <a href="mailto:${company.contactEmail}">${company.contactEmail}</a>.`],
      ["2. What the forms collect", "Project enquiries ask for your name, business email, requested service and project description, with optional company, budget and contact preferences. Software access requests ask for your name, phone, email, requested product and access type, with optional company and message. Please leave passwords, financial details and other sensitive information out of your message."],
      ["3. How we use submissions", "We use the details you provide to reply, understand your requirements, or arrange requested product access. Our form provider also helps screen for spam and deliver messages. This website does not take payments or create software accounts through either form."],
      ["4. Hosting and analytics", "Netlify hosts the site and may process technical request data, such as IP address and device or browser details, to deliver and protect it. If you accept optional analytics, Google Analytics can measure visits, approximate location, device information and interactions such as contact clicks and successful submissions. We do not include form field values in the analytics events we send."],
      ["5. Service providers and external links", '<a href="https://formspree.io/legal/privacy-policy/">Formspree</a> processes submissions for delivery. <a href="https://www.microsoft.com/en-us/privacy/privacystatement/">Microsoft Outlook</a> handles our business email. <a href="https://www.netlify.com/privacy/">Netlify</a> handles hosting, and Google Analytics runs after opt-in. These providers may process information outside your country. When you follow links to another service, such as WhatsApp, LinkedIn or a product login, that service handles your visit under its own privacy terms.'],
      ["6. How long information is kept", "Enquiries and access requests are kept while we handle them and as needed for follow-up, project records, security, or legal obligations. Provider records may be retained separately according to the applicable settings and requirements. Contact us if you need details about a specific submission."],
      ["7. Your privacy choices", `Contact <a href="mailto:${company.contactEmail}">${company.contactEmail}</a> to ask about your information or request access, correction or deletion, subject to applicable requirements. You can decline or withdraw optional analytics using Cookie settings in the footer.`]
    ]
  },
  "free-trial-terms": {
    title: "Free Trial Terms",
    label: "Trial availability",
    description: "Current trial availability and how to request a guided software demo.",
    intro: "Public free trial signup is currently unavailable on this website. You can request a guided demo for listed projects.",
    sections: [
      ["1. Guided access", "Our team reviews demo requests before sharing access. Submitting a request does not start a trial, open an account, or trigger a charge."],
      ["2. Future trials", "If a public trial is offered, its eligibility, duration, features, expiry, and any billing or renewal conditions will be shown for that product before signup."]
    ]
  },
  "refund-cancellation-policy": {
    title: "Refund & Cancellation Policy",
    description: "How to raise a refund or cancellation request for an A&M Tech Solutions project.",
    intro: "For custom projects, cancellation and refund terms depend on your agreement and applicable law. Contact us with your project details to discuss a request.",
    reviewNotice: "General refund and cancellation terms are pending legal review. Refer to your signed agreement for project-specific terms.",
    sections: [
      ["1. Custom projects", "Check your agreement for deposits, milestone payments, notice periods, completed work, third-party costs, and handover arrangements."],
      ["2. Request a change, cancellation, or refund", `Use the contact channel in your agreement or email <a href="mailto:${company.contactEmail}">${company.contactEmail}</a>. Include the project or invoice reference and the change you are requesting. Please do not send bank or card credentials.`],
      ["3. Website enquiries", "The marketing site does not charge for sending an enquiry or an access request. Any rights you have under applicable law remain available."]
    ]
  },
  "saas-subscription-terms": {
    title: "SaaS Subscription Terms",
    label: "Subscription availability",
    description: "Current subscription availability for A&M Tech Solutions software.",
    intro: "This website currently has no self-serve subscription checkout or recurring billing.",
    sections: [
      ["1. Existing software access", "If you have an agreement for a specific product or hosted service, refer to that agreement for access, support and payment terms."],
      ["2. Future plans", "If public subscriptions become available, product-specific terms will describe pricing, renewal, cancellation, usage limits and data handling before purchase."]
    ]
  },
  "cookie-policy": {
    title: "Cookie Policy",
    description: "How amteches.in remembers your preferences and uses Google Analytics with your permission.",
    intro: "Your browser remembers your analytics choice. Google Analytics loads only after you accept optional measurement.",
    sections: [
      ["1. What cookies are", "Cookies and similar storage allow a website to remember information or support functions across requests or visits."],
      ["2. Essential preference storage", "The key am-analytics-consent-v1 is stored in your browser to remember whether you accepted or declined analytics. It contains only that choice and is not used for advertising."],
      ["3. Optional analytics", 'With your permission, Google Analytics may set measurement cookies such as <code>_ga</code> and <code>_ga_*</code>. It helps us understand visits, referral sources, devices, approximate region and actions such as clicks and successful enquiries. Our website sends no form field values in its analytics events. Advertising features are disabled in our Google tag configuration.'],
      ["4. Consent", "Google Analytics is not loaded before acceptance. Rejecting optional analytics is available alongside acceptance, and the choice can be reopened through Cookie settings in the footer."],
      ["5. Managing or withdrawing consent", "Use Cookie settings in the footer to change your choice. Withdrawing consent disables further analytics collection for the browser and attempts to remove accessible Google Analytics cookies. Browser controls can also inspect or remove stored data."],
      ["6. Questions about your preferences", `Email <a href="mailto:${company.contactEmail}">${company.contactEmail}</a> if you have a question about analytics or browser storage. See <a href="https://policies.google.com/technologies/partner-sites">how Google handles information from sites that use its services</a>.`]
    ]
  }
};

export const navItems = [
  ["Services", "/services/"],
  ["Solutions", "/solutions/"],
  ["Work", "/work/"],
  ["Products", "/products/"],
  ["About", "/about/"],
  ["Contact", "/contact/"]
];
