const founder = {
  name: "Apurva Bhakat",
  role: "Founder & Software Developer",
  linkedInUrl: "https://www.linkedin.com/in/apurva-bhakat-a01911213/"
};

export const company = {
  name: "A&M Tech Solutions",
  shortName: "A&M",
  founder,
  aboutDescription: `Meet ${founder.name}, founder of A&M Tech Solutions, a Jamshedpur studio building websites, web applications, and custom software.`,
  positioning: "We build digital products that move businesses forward.",
  description: "From your first website to the systems that run your business, we turn complex ideas into practical digital products.",
  availability: "Project enquiries open",
  city: "Jamshedpur",
  region: "Jharkhand",
  country: "India",
  contactEmail: "hello.amtechsolutions@outlook.com",
  contactPhone: "+91 70043 75813"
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
    slug: "buildestimate-ai",
    name: "BuildEstimate AI",
    category: "Construction / Estimation",
    status: "Interactive prototype",
    short: "A construction estimating workspace for material budgets, supplier quotations, and rate comparison.",
    problem: "Early construction estimates and supplier prices are often spread across documents, manual calculations, and one-off comparisons that are difficult to review or reuse.",
    solution: "The prototype combines project setup, editable material estimates, contingency, CSV and print exports, quotation upload and review, a supplier price book, and a project-aware assistant interface.",
    highlights: ["Editable material estimates", "Quotation extraction review", "Supplier price comparison", "Project-aware assistant UI"],
    technologies: ["HTML", "CSS", "JavaScript"],
    demoStatus: "Guided prototype demo",
    downloadSummary: "The interactive prototype is shared for evaluation after the intended use and project context are reviewed.",
    visual: "estimate",
    visualCode: "EST",
    visualLine: "Area / Quantity / Rate",
    note: "This is an interactive planning prototype. Estimate assumptions must be reviewed by qualified project professionals before real construction use."
  },
  {
    slug: "onsite-teams-replica",
    name: "Custom Inventory System",
    category: "Construction operations / ERP",
    status: "Full-stack prototype",
    short: "An independent full-stack product study covering company and project operations for construction teams.",
    problem: "The project explored how a large construction operations product coordinates company dashboards, projects, finance, payroll, CRM, reporting, and field-level workspaces without losing navigational clarity.",
    solution: "The replica maps those workflows into a responsive interface backed by an Express API, role checks, Prisma data access, audit logging, protected uploads, and company-scoped operational records.",
    highlights: ["Company and project workspaces", "Finance, payroll and CRM flows", "Role-aware REST API", "Audit logs and protected uploads"],
    technologies: ["JavaScript", "Express", "Prisma", "SQLite"],
    demoStatus: "Private local demo",
    downloadSummary: "The full-stack study is not distributed publicly. Demo or source access requires administrator approval.",
    visual: "onsite",
    visualCode: "ON",
    visualLine: "Projects / Finance / Field",
    media: "/projects/onsite-replica-login-1090.webp",
    note: "Independent full-stack prototype built for product study and implementation practice. Public demo and source access require administrator approval."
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
    intro: "A working draft for the use of this website and future service engagements. Project-specific terms must be set out in a signed proposal or agreement.",
    sections: [
      ["1. Status of this draft", "These terms are a publication-ready structure, not confirmed legal advice. Company registration details, governing law, addresses, payment rules, and acceptance procedures must be reviewed and completed before publication."],
      ["2. Website use and eligibility", "Use the website lawfully and do not attempt to disrupt, probe, scrape abusively, or gain unauthorised access to any system. If a future service requires an account, additional eligibility and account terms may apply."],
      ["3. Enquiries, proposals, and scope", "An enquiry does not create a client relationship. Services, deliverables, responsibilities, timelines, assumptions, acceptance criteria, fees, taxes, and change control are binding only when recorded in an agreed project document."],
      ["4. User and client responsibilities", "Clients may be required to provide accurate requirements, content, approvals, access, licences, and feedback on time. Delays or incorrect information can affect delivery and cost."],
      ["5. Intellectual property", "Ownership and licensing of deliverables, pre-existing materials, open-source software, tools, and third-party assets must be defined in the applicable agreement. Website content may not be copied or misrepresented without permission."],
      ["6. Third-party services", "Projects and this website may rely on hosting, domains, analytics, payment, email, identity, or other providers. Their own terms, availability, pricing, and data practices may apply."],
      ["7. Payments and taxes", "Payment schedules, accepted methods, late-payment terms, currency, and applicable taxes must be confirmed in the relevant agreement. No unstated refund or payment commitment is made by this draft."],
      ["8. Availability and warranties", "The public website is provided on an as-available basis. Service warranties, defect periods, support coverage, and service levels apply only where expressly agreed."],
      ["9. Liability", "Any exclusions, caps, and exceptions must be reviewed for the confirmed jurisdiction and included in the final legal terms. Nothing in this draft is intended to exclude liability that cannot lawfully be excluded."],
      ["10. Termination and disputes", "Project termination rights, fees due, handover obligations, governing law, venue, and dispute procedure must be confirmed in the signed agreement and final published terms."],
      ["11. Contact", "Insert the verified legal entity name, registered contact details, and legal notice email before publication."]
    ]
  },
  "privacy-policy": {
    title: "Privacy Policy",
    intro: "This draft reflects the current marketing website, including consent-based Google Analytics and Formspree enquiry delivery. It does not create user accounts, accept payments, or use advertising cookies. Legal entity, jurisdiction, retention, and effective-date details still require confirmation before final publication.",
    sections: [
      ["1. Controller details", "Insert the verified legal entity, business address, jurisdiction, and privacy contact before publication."],
      ["2. Information submitted by you", "The project enquiry form may collect name, business email, company, service interest, budget range, project description, and contact preference. Software access requests may additionally collect a phone number, requested product, access type, consent, and an optional message. Submitted forms are delivered through the configured Formspree endpoint to the verified administrator email."],
      ["3. Technical and analytics information", "Netlify may process IP address, browser, request, and security log information to deliver the site. If you accept analytics, Google Analytics may receive page views, referral source, approximate location, device and browser information, and interactions such as CTA, contact, and successful form events. Form field values are not intentionally sent to analytics."],
      ["4. Purposes and legal basis", "Enquiry information should be used to respond to requested business communications, assess potential work, prevent abuse, and maintain necessary records. The applicable legal bases depend on the confirmed jurisdiction and operations."],
      ["5. Sharing and processors", "Current providers include Netlify for hosting, Formspree for form delivery, and Google Analytics for optional measurement after consent. Information should otherwise only be shared with necessary service providers and authorised personnel."],
      ["6. International transfers", "Document any cross-border processing safeguards used by actual providers. Do not publish a generic transfer claim without confirming the data path."],
      ["7. Retention", "Define enquiry, client, security log, and account retention periods according to operational and legal needs. Keep personal information only as long as necessary."],
      ["8. Your rights", "Depending on location, individuals may have rights to access, correct, delete, restrict, object, or request portability of personal information and to complain to an authority."],
      ["9. Security", "Use access controls, encrypted transport, provider safeguards, input validation, and limited data collection. No system can promise absolute security."],
      ["10. Changes and contact", "Add a verified effective date, explain material updates, and provide the confirmed privacy contact before publication."]
    ]
  },
  "free-trial-terms": {
    title: "Free Trial Terms",
    intro: "A future-facing draft only. A&M Tech Solutions does not currently advertise an active public product trial on this website.",
    sections: [
      ["1. Availability", "Trials may be offered only for specifically identified products, plans, regions, and eligible users. Displayed eligibility, duration, included features, and expiry behavior must match the implemented product."],
      ["2. Eligibility", "A future product may limit one trial per person, organisation, account, or payment method and may exclude previous subscribers or abuse. Exact rules must be disclosed at sign-up."],
      ["3. Start and expiry", "The trial should start and expire according to server-recorded times. A browser countdown is informational only and must never control entitlement."],
      ["4. Payment and renewal", "Whether payment details are required, the post-trial price, billing period, taxes, renewal date, and cancellation deadline must be shown clearly before consent. No payment method should be collected unless the implemented flow requires it."],
      ["5. Use and limits", "Acceptable-use, account-security, data, support, and fair-use limits for the actual product must be incorporated or linked during sign-up."],
      ["6. Cancellation and data", "Explain how to cancel before renewal, what access remains, and how trial data is exported or deleted. These statements must match the implemented product."],
      ["7. Changes and termination", "Trial changes, suspension, abuse handling, and termination rights must be lawful, clear, and specific to the available offer."],
      ["8. Confirmation required", "Complete the product name, trial length, eligibility, billing provider, pricing, renewal, jurisdiction, and contact details before any trial goes live."]
    ]
  },
  "refund-cancellation-policy": {
    title: "Refund & Cancellation Policy",
    intro: "This draft separates custom project work from future software subscriptions. Actual commitments must be confirmed in signed agreements and product checkout terms.",
    sections: [
      ["1. Custom services", "Deposits, milestone payments, cancellation fees, completed work, committed third-party costs, and handover obligations must be defined in each project agreement. This page does not promise refunds for bespoke work."],
      ["2. Change or cancellation by a client", "A client should give written notice through the agreed channel. Charges may apply for completed work, reserved capacity, and non-cancellable costs, subject to the signed agreement and applicable law."],
      ["3. Cancellation by the provider", "Any right to suspend or end work, together with notice, payment, and handover consequences, must be stated in the relevant agreement."],
      ["4. Future subscriptions", "Product cancellation timing, access through the billing period, renewal prevention, data export, and deletion must match the implemented billing system and checkout disclosure."],
      ["5. Refund eligibility", "If a product offers refunds, state the exact window, exclusions, request method, processing time, and treatment of taxes and usage. Do not publish an unconditional commitment unless approved."],
      ["6. Statutory rights", "Nothing in the final policy should remove mandatory consumer or other rights that apply in the confirmed jurisdiction."],
      ["7. Contact and review", "Insert the verified billing contact, entity details, jurisdiction, and approved policy rules before publication."]
    ]
  },
  "saas-subscription-terms": {
    title: "SaaS Subscription Terms",
    intro: "A modular legal draft for future hosted software. No current product, price, uptime commitment, or subscription is represented by this page.",
    sections: [
      ["1. Product and account", "Identify the product, contracting entity, eligible account holder, authorised users, account security duties, and applicable order or plan."],
      ["2. Subscription licence", "Define the limited, non-exclusive right to use the service during the paid term, including plan, user, usage, territorial, and fair-use limits."],
      ["3. Fees, taxes, and renewal", "Show price, currency, billing frequency, taxes, renewal mechanism, price-change notice, and payment-failure consequences before purchase."],
      ["4. Trials and promotions", "State eligibility, duration, included access, expiry, conversion, and cancellation in terms consistent with the actual server-side entitlement and billing flow."],
      ["5. Customer data", "Define ownership, permitted processing, instructions, export, deletion, retention, backups, and any data-processing agreement relevant to the actual product."],
      ["6. Acceptable use", "Prohibit unlawful, abusive, infringing, harmful, unauthorised, or security-disrupting activity and define proportionate enforcement."],
      ["7. Availability and support", "State only verified availability targets, planned maintenance, exclusions, support channels, and service credits. Do not imply a service level that is not operationally supported."],
      ["8. Security and third parties", "Describe the actual shared-responsibility model, provider dependencies, and material security practices without promising absolute protection."],
      ["9. Intellectual property", "Clarify service ownership, customer materials, feedback, third-party components, and the licence needed to operate the service."],
      ["10. Suspension, termination, and liability", "Confirm triggers, notice, cure, post-termination access, liability caps, exclusions, governing law, and dispute process with legal review."]
    ]
  },
  "cookie-policy": {
    title: "Cookie Policy",
    intro: "This website uses local storage to remember your analytics choice. Google Analytics is loaded only after you accept optional analytics. The site does not intentionally use advertising cookies.",
    sections: [
      ["1. What cookies are", "Cookies and similar storage allow a website to remember information or support functions across requests or visits."],
      ["2. Essential preference storage", "The key am-analytics-consent-v1 is stored in your browser to remember whether you accepted or declined analytics. It contains only that choice and is not used for advertising."],
      ["3. Optional analytics", "After acceptance, Google Analytics uses measurement ID G-XR1LG3SVB8 to measure visits, pages, referral sources, device categories, approximate geography, CTA and contact clicks, and successful enquiry events. Form field values are not intentionally included in analytics events."],
      ["4. Consent", "Google Analytics is not loaded before acceptance. Rejecting optional analytics is available alongside acceptance, and the choice can be reopened through Cookie settings in the footer."],
      ["5. Managing or withdrawing consent", "Use Cookie settings in the footer to change your choice. Withdrawing consent disables further analytics collection for the browser and attempts to remove accessible Google Analytics cookies. Browser controls can also inspect or remove stored data."],
      ["6. Providers and future changes", "Netlify may use technologies required to deliver and secure the site. Any future advertising, embedded media, chat, payment, or account technology must be assessed and documented before activation. Verified legal contact and effective-date details still require confirmation."]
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
