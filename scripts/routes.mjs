import { company, legalPages } from "../src/content.js";

export const legacyRoutes = {
  "/work/onsite-teams-replica/": "/work/custom-inventory-system/",
  "/downloads/onsite-teams-replica/": "/downloads/custom-inventory-system/"
};

export const routes = [
  ["/", "Websites, Apps & Custom Software in Jamshedpur | A&M Tech Solutions", "A&M Tech Solutions builds business websites, web apps, CRM, ERP, inventory systems, and custom software for businesses in Jamshedpur, Jharkhand, across India and worldwide."],
  ["/services/", "Website & Software Development Services in Jamshedpur — A&M Tech Solutions", "Website development, web applications, CRM, ERP, SaaS, automation, product design, and technical support in Jamshedpur, Jharkhand."],
  ["/services/website-development/", "Website Development Company in Jamshedpur — A&M Tech Solutions", "Custom business websites, landing pages, portfolios, and digital experiences from a website development company in Jamshedpur, Jharkhand."],
  ["/services/web-application-development/", "Web Application Development in Jamshedpur — A&M Tech Solutions", "Purpose-built web applications, client portals, and internal business tools from A&M Tech Solutions in Jamshedpur, Jharkhand."],
  ["/services/crm-development/", "CRM Development Company in Jamshedpur — A&M Tech Solutions", "Custom CRM development, lead tracking, sales pipelines, and follow-up workflows for businesses in Jamshedpur, Jharkhand and across India."],
  ["/services/erp-business-systems/", "ERP & Inventory Software in Jamshedpur — A&M Tech Solutions", "ERP, inventory, procurement, operations, and reporting systems built around workflows in Jamshedpur, Jharkhand and across India."],
  ["/services/saas-product-development/", "SaaS Product Development in India — A&M Tech Solutions", "Focused SaaS product discovery and development from Jamshedpur for founders and teams across India and worldwide."],
  ["/services/custom-software-automation/", "Custom Software Company in Jamshedpur — A&M Tech Solutions", "Custom software, workflow automation, reporting tools, and integrations for businesses in Jamshedpur, Jharkhand and across India."],
  ["/services/ui-ux-product-design/", "UI/UX Design Company in Jamshedpur — A&M Tech Solutions", "UI/UX design, product interfaces, responsive workflows, prototypes, and design systems from a Jamshedpur-based technology studio."],
  ["/services/maintenance-support/", "Website & Software Maintenance in Jamshedpur — A&M Tech Solutions", "Clearly scoped website and software maintenance, performance improvements, fixes, and technical support in Jamshedpur and remotely."],
  ["/solutions/", "Business Solutions — A&M Tech Solutions", "Practical software directions for startups, small businesses, operations, retail, services, and growing companies."],
  ["/work/", "Work — A&M Tech Solutions", "A&M Tech Solutions projects across payments, expense tracking, attendance, construction, inventory, and business operations."],
  ["/work/costarica-labourtrack/", "Costarica LabourTrack — A&M Tech Solutions", "A role-aware labour attendance and settlement system designed for practical construction-site operations."],
  ["/work/paytrack/", "PayTrack — A&M Tech Solutions", "A responsive payment and due-date manager built for iPhone, Android, and desktop workflows."],
  ["/work/hisab-kitab/", "Hisab Kitab — A&M Tech Solutions", "A mobile-first ledger for tracking advances, expenses, returned cash, and monthly balances."],
  ["/work/buildestimate-ai/", "BuildEstimate AI — A&M Tech Solutions", "An interactive construction estimating prototype for material budgets and supplier rate comparisons."],
  ["/work/custom-inventory-system/", "Custom Inventory System — A&M Tech Solutions", "A full-stack prototype for organising construction materials by project, with quantities, rates, and reorder levels."],
  ["/work/inventory-management-system/", "Inventory Management System — A&M Tech Solutions", "An inventory-focused A&M project whose public scope and approved media are being prepared."],
  ["/work/project-template/", "Project Case Study Template — A&M Tech Solutions", "The project detail template for future verified case studies."],
  ["/downloads/", "Software Access — A&M Tech Solutions", "Request approved demo, installation, or download access for A&M Tech Solutions software projects."],
  ["/downloads/costarica-labourtrack/", "Costarica LabourTrack Access — A&M Tech Solutions", "Request administrator-approved demo or installation access for Costarica LabourTrack."],
  ["/downloads/paytrack/", "PayTrack Access — A&M Tech Solutions", "Explore the PayTrack demo or request administrator-approved Android release access."],
  ["/downloads/hisab-kitab/", "Hisab Kitab Access — A&M Tech Solutions", "Open the Hisab Kitab web app or request installation help or a walkthrough from A&M Tech Solutions."],
  ["/downloads/buildestimate-ai/", "BuildEstimate AI Access — A&M Tech Solutions", "Request administrator-approved demo or evaluation access for BuildEstimate AI."],
  ["/downloads/custom-inventory-system/", "Custom Inventory System Access — A&M Tech Solutions", "Request administrator-approved guided demo access for the Custom Inventory System prototype."],
  ["/downloads/inventory-management-system/", "Inventory Management System Access — A&M Tech Solutions", "Register interest in the Inventory Management System while public release details are verified."],
  ["/products/", "Products — A&M Tech Solutions", "Current product concepts and future software categories from A&M Tech Solutions."],
  ["/products/operations-hub/", "Operations Hub — A&M Tech Solutions", "A coming-soon operations workspace concept. No public release or trial is currently available."],
  ["/insights/", "Website, Software & Automation Insights — A&M Tech Solutions", "Practical original guides for businesses planning websites, inventory systems, AI automation, and custom software in Jamshedpur and across India."],
  ["/insights/business-website-cost-jamshedpur/", "What does a business website cost in Jamshedpur? — A&M Tech Solutions", "A practical guide to website cost factors, quotation comparison, and planning a business website in Jamshedpur without choosing on price alone."],
  ["/insights/inventory-system-vs-spreadsheets/", "When should a business replace spreadsheets with an inventory system? — A&M Tech Solutions", "Signs that inventory spreadsheets are becoming risky, and how businesses can move to a practical stock system in stages."],
  ["/insights/ai-automation-readiness-small-business/", "Is your business ready for AI automation or an AI agent? — A&M Tech Solutions", "A practical readiness checklist for businesses considering AI automation, AI agents, and workflow integration without the hype."],
  ["/about/", "Creative Technology Studio in Jamshedpur — A&M Tech Solutions", company.aboutDescription],
  ["/contact/", "Start a Website or Software Project in Jamshedpur — A&M Tech Solutions", "Discuss a website, web application, business system, or custom software project with A&M Tech Solutions in Jamshedpur, Jharkhand."],
  ...Object.entries(legalPages).map(([slug, page]) => [
    `/legal/${slug}/`, `${page.title} — A&M Tech Solutions`, page.description
  ])
];
