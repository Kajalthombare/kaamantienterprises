export interface ServiceDefinition {
  slug: string;
  legacySlug: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  heroSubtitle: string;
  shortDescription: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  benefits: string[];
  technologies: string[];
  capabilities: {
    title: string;
    description: string;
    iconName:
      | 'Code2'
      | 'Layers'
      | 'Workflow'
      | 'Wrench'
      | 'Database'
      | 'Shield'
      | 'Package'
      | 'TrendingUp'
      | 'Users'
      | 'FileText'
      | 'AlertTriangle'
      | 'BarChart3'
      | 'Receipt'
      | 'CreditCard'
      | 'FileOutput'
      | 'Clock'
      | 'Globe'
      | 'Smartphone'
      | 'Search'
      | 'Zap'
      | 'Palette'
      | 'PieChart'
      | 'Activity'
      | 'Eye'
      | 'Bell'
      | 'Compass'
      | 'GitBranch'
      | 'Puzzle'
      | 'LineChart'
      | 'RefreshCw'
      | 'CheckCircle';
  }[];
  useCasesTitle: string;
  useCasesIntro: string;
  useCases: string[];
  approach: { title: string; description: string }[];
  bentoSpan: 'wide' | 'normal';
  accent: 'cyan' | 'blue';
}

export const servicesList: ServiceDefinition[] = [
  {
    slug: 'website-development',
    legacySlug: 'website-development',
    title: 'Website Development',
    shortTitle: 'Websites & 3D Web',
    metaTitle: 'Website Development Company in Navi Mumbai & Panvel',
    metaDescription:
      'Professional, fast, SEO-ready corporate websites, interactive 3D web experiences, and business portals built by Kaamanti Enterprises in Panvel & Navi Mumbai.',
    keywords: [
      'Website development company in Navi Mumbai',
      'Website developer in Panvel',
      'Professional website development services',
      '3D website development services',
      'Affordable website development for small businesses',
    ],
    heroSubtitle:
      'High-speed, SEO-engineered corporate websites and interactive digital experiences built to convert visitors into enquiries.',
    shortDescription:
      'Fast, responsive corporate websites, interactive 3D showcases, and lead-focused business portals engineered for search visibility.',
    overviewTitle: 'Your Digital Flagship, Engineered for Trust & Enquiries',
    overviewParagraphs: [
      'Most small and mid-sized businesses rely on slow template websites that fail to reflect their real credibility or capture enquiries effectively. At Kaamanti Enterprises, we design and build custom corporate websites that combine refined visual hierarchy, clean semantic architecture, and conversion-focused user journeys.',
      'From responsive corporate platforms for infrastructure and manufacturing companies to interactive product showcases and service portals, every site is engineered for Core Web Vitals, technical SEO, and effortless mobile usability across Navi Mumbai, Mumbai, and India.',
      'We pair modern web engineering with structured metadata, schema markup, and fast edge delivery so your website works reliably as an always-on business development asset.',
    ],
    benefits: [
      'Engineered for fast load times and high mobile usability',
      'Built-in technical SEO, schema markup, and clean URL structure',
      'Conversion-focused inquiry flows with WhatsApp and form validation',
      'Custom visual architecture tailored to your industry — never generic templates',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Three.js', 'Cloudflare Edge'],
    capabilities: [
      { iconName: 'Globe', title: 'Corporate & Business Websites', description: 'Authoritative multi-page websites structured to earn trust with enterprise buyers, tenders, and local clients.' },
      { iconName: 'Layers', title: 'Interactive 3D & Motion Experiences', description: 'Purposeful WebGL and CSS 3D product showcases with automatic reduced-motion and mobile fallbacks.' },
      { iconName: 'Search', title: 'Technical SEO Architecture', description: 'Canonical URLs, Open Graph cards, JSON-LD schema, XML sitemaps, and clean heading hierarchy.' },
      { iconName: 'Smartphone', title: 'Mobile-First Responsiveness', description: 'Tested across smartphones, tablets, laptops, and wide monitors with zero layout shift.' },
      { iconName: 'Zap', title: 'Edge Performance Optimisation', description: 'Static-first builds, compressed imagery, modern font loading, and minimal client JavaScript.' },
      { iconName: 'Shield', title: 'Security Headers & Reliable Hosting', description: 'HTTPS-enforced deployments with CSP, clean form validation, and spam protection.' },
    ],
    useCasesTitle: 'Ideal for Businesses Ready to Upgrade Their Presence',
    useCasesIntro:
      'Whether launching a first digital presence or modernising an outdated corporate site, we build websites aligned with real sales workflows.',
    useCases: [
      'Infrastructure, construction, and engineering firms sharing capabilities with developers and institutions',
      'Startups and SMEs in Panvel, Navi Mumbai, and Mumbai looking for credible digital positioning',
      'Healthcare clinics, diagnostic labs, and service providers needing clear service discovery',
      'Wholesalers and manufacturers showcasing product catalogues and capturing B2B enquiries',
    ],
    approach: [
      { title: 'Positioning & Information Architecture', description: 'Define buyer questions, page hierarchy, and target search intent before visual design begins.' },
      { title: 'UI/UX & Interactive Prototyping', description: 'Craft dark or light brand systems with clear CTAs, device mockups, and accessible contrast.' },
      { title: 'Engineering & SEO Implementation', description: 'Build in TypeScript/Next.js with structured data, responsive images, and validated enquiry flows.' },
      { title: 'QA, Performance Audit & Launch', description: 'Verify links, responsiveness, accessibility, and production edge headers prior to release.' },
    ],
    bentoSpan: 'wide',
    accent: 'cyan',
  },
  {
    slug: 'custom-software-development',
    legacySlug: 'custom-software-development',
    title: 'Custom Software Development',
    shortTitle: 'Custom Software',
    metaTitle: 'Custom Software Development Company in Mumbai & Navi Mumbai',
    metaDescription:
      'Custom business applications, web software, workflow portals, and ERP software built around your exact operations by Kaamanti Enterprises.',
    keywords: [
      'Custom software development company in Mumbai',
      'Custom ERP software development',
      'IT solutions company in Navi Mumbai',
      'Custom business applications India',
    ],
    heroSubtitle:
      'Bespoke business applications, internal portals, and workflow systems engineered around the exact way your organisation operates.',
    shortDescription:
      'Tailored web applications, internal ERP modules, and workflow platforms built specifically around your business logic.',
    overviewTitle: 'Software Designed Around Your Operations — Not Generic Workarounds',
    overviewParagraphs: [
      'Ready-made software often forces growing teams to change how they operate or manage critical gaps in scattered spreadsheets. Custom software puts your operational workflow at the centre.',
      'We design and build maintainable web applications, multi-role management portals, and custom ERP modules for businesses that need reliable data flow across departments — from order intake and approvals to dispatch and reporting.',
      'Every engagement starts with mapping your actual processes and bottlenecks so the software fits your team cleanly on day one and scales smoothly as volume grows.',
    ],
    benefits: [
      'Exact alignment with your approval chains, pricing rules, and reporting formats',
      'Role-based access control so staff, managers, and leadership see what they need',
      'Eliminates manual spreadsheet reconciliation and duplicate data entry',
      'Clean, modular codebase you own without rigid per-seat SaaS lock-in',
    ],
    technologies: ['TypeScript', 'Next.js', 'React', 'Node.js', 'PostgreSQL', 'Cloudflare Workers'],
    capabilities: [
      { iconName: 'Code2', title: 'Custom Web Applications', description: 'Browser-accessible portals for internal operations, dealer networks, and customer self-service.' },
      { iconName: 'Layers', title: 'Custom ERP & Operations Modules', description: 'Unified order, inventory, procurement, billing, and branch management built to your workflow.' },
      { iconName: 'Workflow', title: 'Approval & Task Workflows', description: 'Structured multi-step reviews, status tracking, and audit histories across teams.' },
      { iconName: 'Database', title: 'API & Third-Party Integrations', description: 'Clean REST integrations connecting accounting, messaging, and operational data sources.' },
      { iconName: 'Wrench', title: 'Legacy System Modernisation', description: 'Replace fragile spreadsheets or outdated desktop tools with responsive cloud-ready apps.' },
      { iconName: 'Shield', title: 'Access Control & Data Hygiene', description: 'Input validation, role permissions, and clean audit logs built into the architecture.' },
    ],
    useCasesTitle: 'Built for Operational Complexity',
    useCasesIntro:
      'Custom applications deliver the highest return when off-the-shelf tools leave your team stitching spreadsheets together.',
    useCases: [
      'Manufacturers tracking raw material consumption, work orders, and finished goods dispatch',
      'Distributors and wholesalers managing multi-tier pricing, credit limits, and branch stock',
      'Construction and contracting firms coordinating site requests, vendor bills, and project trackers',
      'Service organisations managing client onboarding, job cards, and recurring deliverables',
    ],
    approach: [
      { title: 'Process Discovery', description: 'Interview operational stakeholders and document current spreadsheets, exceptions, and bottlenecks.' },
      { title: 'System & Data Modelling', description: 'Design entities, user roles, validation rules, and clean UI screens before writing code.' },
      { title: 'Iterative Milestones', description: 'Deliver working modules progressively so your team validates real workflows early.' },
      { title: 'Rollout & Support', description: 'Assist with data import, team onboarding, and ongoing enhancements after launch.' },
    ],
    bentoSpan: 'normal',
    accent: 'blue',
  },
  {
    slug: 'inventory-management-software',
    legacySlug: 'inventory-management',
    title: 'Inventory Management Solutions',
    shortTitle: 'Inventory Software',
    metaTitle: 'Inventory Management Software for Small Businesses',
    metaDescription:
      'Real-time inventory management software for small businesses, retailers, wholesalers, and warehouses — powered by InvenPro & custom systems.',
    keywords: [
      'Inventory management software for small businesses',
      'Stock management software India',
      'InvenPro inventory platform',
      'Purchase and sales inventory software',
    ],
    heroSubtitle:
      'Real-time stock visibility, purchase and sales tracking, supplier management, and automated low-stock alerts built for growing businesses.',
    shortDescription:
      'Complete stock tracking, purchase orders, supplier ledgers, and low-stock alerts — available via InvenPro or custom builds.',
    overviewTitle: 'Eliminate Stockouts, Overstocking, and Manual Reconciliation',
    overviewParagraphs: [
      'When stock is tracked across notebooks or disconnected spreadsheets, businesses suffer silent losses — fast-moving SKUs run out unexpectedly while slow-moving inventory ties up working capital.',
      'Our inventory management solutions — including our dedicated InvenPro platform and tailored multi-location builds — give retailers, wholesalers, and manufacturers clear, real-time visibility from purchase order to final sale.',
      'With low-stock thresholds, supplier tracking, integrated billing, and multi-user permissions, your store and warehouse teams stay aligned without manual handoffs.',
    ],
    benefits: [
      'Instant stock visibility across items, categories, and storage locations',
      'Automated low-stock notifications before fast-moving items run out',
      'Connected purchase, supplier, sales, and invoicing records in one flow',
      'Multi-user role permissions to keep stock adjustments accountable',
    ],
    technologies: ['InvenPro Platform', 'TypeScript', 'React', 'PostgreSQL', 'REST APIs', 'Exportable Reports'],
    capabilities: [
      { iconName: 'Package', title: 'Real-Time Stock Ledger', description: 'Automatic stock additions on purchases and deductions on sales with movement history.' },
      { iconName: 'TrendingUp', title: 'Purchase & Sales Management', description: 'Track purchase orders, goods received, sales entries, and returns seamlessly.' },
      { iconName: 'Users', title: 'Supplier & Vendor Directory', description: 'Centralised supplier contacts, item sourcing records, and purchase histories.' },
      { iconName: 'AlertTriangle', title: 'Low-Stock Alerts', description: 'Custom minimum-quantity thresholds that surface reorder alerts early.' },
      { iconName: 'FileText', title: 'Inventory Valuation & Reports', description: 'Clear stock summaries, movement logs, and printable/exportable operational reports.' },
      { iconName: 'Shield', title: 'Multi-User Access Control', description: 'Separate permissions for billing clerks, warehouse staff, and business owners.' },
    ],
    useCasesTitle: 'Who Uses Our Inventory Solutions',
    useCasesIntro:
      'Purpose-built for small and medium businesses where accurate stock control protects cash flow and customer trust.',
    useCases: [
      'Retail shops and multi-counter stores tracking fast-moving SKUs and daily billing',
      'Wholesale traders and distributors managing bulk inward/outward stock movements',
      'Small manufacturers monitoring raw materials alongside finished product inventory',
      'Hardware, electrical, medical, and FMCG businesses moving off paper/Excel stock books',
    ],
    approach: [
      { title: 'Catalogue & Unit Mapping', description: 'Organise SKUs, units of measure, tax categories, and reorder thresholds.' },
      { title: 'Workflow Alignment', description: 'Configure InvenPro or customise purchase, sales, and billing screens to match your counter/warehouse flow.' },
      { title: 'Stock Onboarding', description: 'Structure opening stock import cleanly without disrupting daily billing.' },
      { title: 'Team Training & Ongoing Care', description: 'Hands-on walkthroughs for staff plus continuous operational support.' },
    ],
    bentoSpan: 'normal',
    accent: 'cyan',
  },
  {
    slug: 'business-automation',
    legacySlug: 'billing-automation',
    title: 'Billing & Business Automation',
    shortTitle: 'Billing & Automation',
    metaTitle: 'Billing & Business Automation Solutions in India',
    metaDescription:
      'Automate invoicing, payment tracking, financial summaries, and repetitive operational workflows with Kaamanti Enterprises.',
    keywords: [
      'Business automation solutions in India',
      'Billing software development',
      'Invoice management automation',
      'Workflow automation for SMEs',
    ],
    heroSubtitle:
      'Streamlined invoicing, payment tracking, automated notifications, and workflow automation that reclaim hours every week.',
    shortDescription:
      'Automated invoice generation, payment tracking, recurring workflows, and financial summaries that reduce manual errors.',
    overviewTitle: 'Stop Losing Productive Hours to Repetitive Manual Tasks',
    overviewParagraphs: [
      'Manually typing invoices, chasing overdue payment status across chats, and compiling weekly status sheets drains valuable team time and introduces costly human errors.',
      'Kaamanti Enterprises builds billing and business automation systems that standardise document generation, automate payment status tracking, trigger timely notifications, and keep your operational records accurate.',
      'Whether automating invoice lifecycles or connecting enquiry intake to task follow-ups, we focus on practical automation that delivers immediate clarity.',
    ],
    benefits: [
      'Consistent, accurate invoices generated in seconds from item or service records',
      'Clear tracking of paid, partial, and pending receivables at a glance',
      'Automated reminders, summaries, and rule-based workflow handoffs',
      'Reduces manual copy-paste mistakes across billing and reporting',
    ],
    technologies: ['TypeScript', 'Next.js', 'Cloudflare Workers', 'PDF Generation', 'Webhook Integrations'],
    capabilities: [
      { iconName: 'Receipt', title: 'Invoice Generation & History', description: 'Clean sequential numbering, tax breakdowns, client details, and printable PDF outputs.' },
      { iconName: 'CreditCard', title: 'Payment & Receivable Tracking', description: 'Monitor settled, partial, and due invoices cleanly without hunting through folders.' },
      { iconName: 'BarChart3', title: 'Financial & Billing Summaries', description: 'Period-wise billing totals, pending dues, and category summaries in one view.' },
      { iconName: 'FileOutput', title: 'Automated Report Exports', description: 'Generate structured CSV or printable summaries ready for accounting review.' },
      { iconName: 'Workflow', title: 'Operational Workflow Rules', description: 'Automate approvals, status updates, and enquiry routing across your team.' },
      { iconName: 'Clock', title: 'Recurring Billing Schedules', description: 'Streamline repeat retainer or subscription invoicing with pre-configured cycles.' },
    ],
    useCasesTitle: 'Where Automation Creates Immediate Relief',
    useCasesIntro:
      'Designed for growing teams handling regular client billing, vendor payouts, or multi-step operational approvals.',
    useCases: [
      'Agencies, consultants, and B2B service providers sending recurring or milestone invoices',
      'Wholesalers and trading firms reconciling daily bills and pending client balances',
      'Operations teams replacing manual email/WhatsApp follow-up loops with structured status workflows',
      'Businesses pairing inventory movements directly with invoice generation',
    ],
    approach: [
      { title: 'Bottleneck Mapping', description: 'Identify the repetitive data entry and manual handoffs costing your team the most time.' },
      { title: 'Rule & Template Design', description: 'Standardise invoice layouts, numbering formats, status triggers, and validation checks.' },
      { title: 'System Build & Verification', description: 'Develop and test calculations, edge cases, and access roles thoroughly.' },
      { title: 'Rollout & Refinement', description: 'Launch smoothly alongside existing operations and fine-tune workflows from real usage.' },
    ],
    bentoSpan: 'normal',
    accent: 'blue',
  },
  {
    slug: 'dashboard-development',
    legacySlug: 'dashboard-data-solutions',
    title: 'Dashboard & Data Analytics',
    shortTitle: 'Dashboards & BI',
    metaTitle: 'Business Dashboard Development & Data Analytics Solutions',
    metaDescription:
      'Custom business intelligence dashboards, KPI tracking, and automated reporting systems engineered by Kaamanti Enterprises.',
    keywords: [
      'Business dashboard development India',
      'Custom analytics dashboard',
      'Reporting systems for SMEs',
      'Data visualisation solutions',
    ],
    heroSubtitle:
      'Interactive business intelligence dashboards and reporting systems that turn operational data into clear daily visibility.',
    shortDescription:
      'Real-time KPI dashboards, operational reporting consoles, and visual analytics built for faster leadership decisions.',
    overviewTitle: 'Turn Scattered Spreadsheets Into Clear Operational Visibility',
    overviewParagraphs: [
      'Many businesses already collect sales, stock, billing, and enquiry data — yet leadership still has to wait days for someone to manually merge spreadsheets just to answer basic operational questions.',
      'We build custom web dashboards that bring your key metrics, branch summaries, inventory alerts, and financial indicators into one fast, role-aware interface.',
      'Instead of overwhelming charts nobody opens, we design focused executive and operational views tailored to the exact decisions your managers make daily.',
    ],
    benefits: [
      'Unified overview of sales, stock, collections, and operations in one interface',
      'Filterable date ranges, categories, and branch-level drilldowns',
      'Faster weekly and monthly review prep with structured report exports',
      'Clear visual hierarchy designed for non-technical managers and founders',
    ],
    technologies: ['React', 'TypeScript', 'Next.js', 'SVG/Canvas Visualisation', 'SQL Aggregation', 'REST APIs'],
    capabilities: [
      { iconName: 'BarChart3', title: 'Executive KPI Consoles', description: 'Clean summary cards and trend views highlighting revenue, orders, and operational health.' },
      { iconName: 'PieChart', title: 'Interactive Data Visualisation', description: 'Responsive charts, category breakdowns, and comparison views built for clarity.' },
      { iconName: 'Activity', title: 'Operational Monitoring Views', description: 'Track pending tasks, stock thresholds, and branch activity in real time.' },
      { iconName: 'Database', title: 'Multi-Source Data Aggregation', description: 'Consolidate inputs from billing, inventory, and enquiry modules into unified views.' },
      { iconName: 'Eye', title: 'Role-Based Metric Visibility', description: 'Give owners full financial views while giving department leads focused operational panels.' },
      { iconName: 'Bell', title: 'Threshold Alerts & Exports', description: 'Highlight exceptions automatically and export clean tables for stakeholder review.' },
    ],
    useCasesTitle: 'Visibility for Leaders & Operations Teams',
    useCasesIntro:
      'Ideal when decision-makers need reliable answers without waiting for manual spreadsheet compilation.',
    useCases: [
      'Business owners reviewing daily sales, receivables, and stock health from mobile or desktop',
      'Operations managers monitoring inventory turnover, purchase pipelines, and fulfilment delays',
      'Multi-branch retailers or distributors comparing location performance side by side',
      'Service firms tracking project progress, enquiries, and billing milestones',
    ],
    approach: [
      { title: 'Metric Definition', description: 'Agree on the exact KPIs, filters, and decisions each user role needs to support.' },
      { title: 'Data Pipeline Mapping', description: 'Verify source tables, calculation formulas, and update frequency.' },
      { title: 'Interface & Chart Design', description: 'Prototype clean layouts focused on scannability, contrast, and speed.' },
      { title: 'Integration & Validation', description: 'Cross-check dashboard totals against source records before go-live.' },
    ],
    bentoSpan: 'normal',
    accent: 'cyan',
  },
  {
    slug: 'digital-transformation',
    legacySlug: 'digital-transformation',
    title: 'Digital Transformation Consulting',
    shortTitle: 'Digital Consulting',
    metaTitle: 'Digital Transformation Consulting for Businesses in India',
    metaDescription:
      'Practical business process analysis, workflow modernisation, software integration, and technology consulting for SMEs and growing enterprises.',
    keywords: [
      'Digital transformation consulting India',
      'IT solutions company in Navi Mumbai',
      'Business process digitisation',
      'Technology consulting for SMEs',
    ],
    heroSubtitle:
      'Practical process analysis, system integration strategy, and phased digitisation roadmaps built for real-world businesses.',
    shortDescription:
      'Business process audits, system integration planning, and practical technology roadmaps without unnecessary complexity.',
    overviewTitle: 'Modernise Operations Step-by-Step Without Disrupting Daily Work',
    overviewParagraphs: [
      'Digital transformation fails when businesses buy expensive tools before fixing underlying workflows — or try to overhaul everything at once and overwhelm their staff.',
      'We work closely with founders and operational teams to audit existing manual steps, identify disconnected tools, and design a phased, cost-effective modernisation plan.',
      'Because we both advise and engineer, our recommendations are grounded in practical software architecture, realistic budgets, and what your team will actually adopt.',
    ],
    benefits: [
      'Clear diagnosis of where manual processes or disconnected tools slow growth',
      'Prioritised phased roadmap aligned with budget and operational urgency',
      'Objective guidance on build-vs-buy decisions without vendor lock-in bias',
      'End-to-end execution support from planning through staff adoption',
    ],
    technologies: ['Process Mapping', 'System Architecture', 'API Integration', 'Cloud Migration', 'Web & ERP Stack'],
    capabilities: [
      { iconName: 'Compass', title: 'Business Process Analysis', description: 'Map end-to-end operational flows across enquiries, billing, inventory, and reporting.' },
      { iconName: 'GitBranch', title: 'Digital Workflow Redesign', description: 'Convert paper registers and scattered chat approvals into structured digital steps.' },
      { iconName: 'Puzzle', title: 'Software Integration Planning', description: 'Connect websites, enquiry forms, inventory, and accounting tools cleanly.' },
      { iconName: 'LineChart', title: 'Practical Tech Roadmaps', description: 'Phased implementation plans prioritised by operational impact and ROI.' },
      { iconName: 'RefreshCw', title: 'Adoption & Change Support', description: 'Clear documentation and team walkthroughs so staff transition smoothly.' },
      { iconName: 'CheckCircle', title: 'Build vs. Buy Advisory', description: 'Honest guidance on when to adopt off-the-shelf software vs. build custom modules.' },
    ],
    useCasesTitle: 'When Consulting Saves Costly Rework',
    useCasesIntro:
      'Best suited for growing companies preparing to replace manual coordination with dependable digital infrastructure.',
    useCases: [
      'Traditional businesses transitioning from paper registers and Excel files to structured software',
      'Growing companies whose website, billing, and stock tools operate in disconnected silos',
      'Founders evaluating custom software vs. packaged platforms before committing budget',
      'SMEs planning multi-branch expansion that requires standardised operational systems',
    ],
    approach: [
      { title: 'Operational Audit', description: 'Observe how work currently moves across departments and where errors or delays occur.' },
      { title: 'Gap & Priority Analysis', description: 'Separate high-impact quick wins from longer-term system architecture upgrades.' },
      { title: 'Roadmap & Architecture', description: 'Deliver a clear, actionable technology plan with realistic phases and scope.' },
      { title: 'Guided Implementation', description: 'Execute priority phases cleanly with continuous review and staff onboarding.' },
    ],
    bentoSpan: 'wide',
    accent: 'blue',
  },
];

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return servicesList.find((s) => s.slug === slug);
}

export function getServiceByLegacySlug(legacySlug: string): ServiceDefinition | undefined {
  return servicesList.find((s) => s.legacySlug === legacySlug);
}
