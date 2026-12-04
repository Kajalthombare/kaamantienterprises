export interface PortfolioProject {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  clientType: string;
  status: string;
  liveUrl?: string;
  image?: string;
  imageAlt: string;
  overview: string;
  challenge: string;
  solution: string;
  technologies: string[];
  keyFeatures: string[];
  deliverables: string[];
}

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: 'rr-infraprojects',
    title: 'R.R. Infraprojects Corporate Website',
    subtitle: 'Corporate Web Platform for Infrastructure & Civil Engineering',
    category: 'Corporate Website & Digital Presence',
    clientType: 'Infrastructure & Civil Engineering Company (Panvel / Navi Mumbai)',
    status: 'Completed & Live',
    liveUrl: 'https://rr-infraprojects.netlify.app',
    image: '/images/portfolio/rr-infraprojects-hero.jpg',
    imageAlt: 'R.R. Infraprojects infrastructure and civil engineering project showcase',
    overview:
      'Designed and built a 6-page corporate website for M/s R.R. Infraprojects, a civil engineering and infrastructure contractor based in Panvel, Navi Mumbai, creating an institutional-grade digital profile suitable for developers, EPC contractors, and tender pre-qualifications.',
    challenge:
      'The company needed to upgrade from a basic web presence into a credible corporate platform that clearly presents civil engineering capabilities, completed project galleries, and direct enquiry channels to real estate developers, EPC partners, and institutional stakeholders.',
    solution:
      'Engineered a responsive 6-page web application (Home, About, Services, Projects, Gallery, Contact) featuring a navy-and-gold corporate design system, structured service breakdowns, curated project photography, technical SEO configuration (sitemap, robots, manifest), and streamlined enquiry integration.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Grid System', 'Technical SEO', 'Netlify Edge'],
    keyFeatures: [
      '6-page corporate architecture tailored for infrastructure & civil tender audiences',
      'Responsive mobile-first layout tested across desktop, tablet, and smartphone viewports',
      'Structured project portfolio and dedicated visual gallery',
      'Technical SEO setup including sitemap.xml, robots.txt, and web manifest',
      'Direct contact & enquiry flow with clean security headers',
    ],
    deliverables: [
      'Corporate UI/UX & Brand Layout',
      '6-Page Responsive Website',
      'Project Gallery & Asset Optimisation',
      'SEO Sitemap & Deployment Setup',
    ],
  },
  {
    slug: 'invenpro',
    title: 'InvenPro Inventory & Billing Platform',
    subtitle: 'Flagship Product by Kaamanti Enterprises for SME Stock & Billing',
    category: 'SaaS Product & Business Automation',
    clientType: 'Retailers, Wholesalers, Distributors & Small Businesses',
    status: 'Active Product Platform',
    liveUrl: '/invenpro/',
    imageAlt: 'InvenPro inventory management and billing platform interactive module showcase',
    overview:
      'InvenPro is Kaamanti Enterprises’ dedicated inventory management and billing platform built to help small and medium businesses replace scattered spreadsheets and paper registers with one unified operational system.',
    challenge:
      'Small retailers, wholesalers, and growing trading businesses frequently struggle with stock discrepancies, delayed reorder visibility, manual billing errors, and lack of daily reporting across purchase and sales workflows.',
    solution:
      'Architected a unified inventory, purchase, sales, and billing interface bringing real-time stock tracking, supplier records, invoice generation, automated low-stock alerts, and management dashboards into an intuitive multi-user platform.',
    technologies: ['TypeScript', 'React', 'Next.js', 'Structured Data Architecture', 'Role-Based Access'],
    keyFeatures: [
      'Real-time stock tracking across categories and transactions',
      'Integrated purchase order and sales billing management',
      'Supplier ledger and item sourcing organisation',
      'Automated low-stock alerts based on configurable thresholds',
      'Operational dashboards and exportable stock & billing reports',
    ],
    deliverables: [
      'Unified Stock & Billing Architecture',
      'Low-Stock Alert Engine',
      'Supplier & Purchase Workflows',
      'Management Reporting Interface',
    ],
  },
  {
    slug: 'haathkalaa',
    title: 'Haathkalaa (Hathkalaa) — 3D Luxury Gift Atelier',
    subtitle: 'Interactive 3D E-Commerce Platform for Handcrafted Indian Art & Gifts',
    category: '3D Web Engineering & E-Commerce',
    clientType: 'Artisanal Handcrafted Gifts & Luxury Keepsake Brand',
    status: 'Completed & Live',
    liveUrl: 'https://hathkalaa2026.vercel.app/',
    image: '/images/portfolio/haathkalaa-showcase.webp',
    imageAlt: 'Grand Red Rose Ribbon Bouquet handcrafted by Haathkalaa',
    overview:
      'Engineered an editorial 3D e-commerce web application for Haathkalaa — Roots of Nature, Hands of Art — showcasing handmade ribbon rose bouquets, personalised wedding keepsakes, pearl and kundan jewellery, embroidery art, and woolen rangoli.',
    challenge:
      'Standard e-commerce templates flatten the emotional craftsmanship of bespoke handmade gifts. Haathkalaa needed an elevated luxury storefront with smooth motion, rich product storytelling, and intuitive customisation flows.',
    solution:
      'Built a Next.js and React 19 storefront integrating Three.js / React Three Fiber 3D storytelling, GSAP & Motion transitions, Lenis smooth scrolling, an interactive Gift Builder, a 24-piece curated catalogue, and accessible Cart, Wishlist, Quick View, and Search overlays.',
    technologies: ['Next.js', 'React Three Fiber', 'Three.js', 'GSAP', 'Tailwind CSS', 'Zustand'],
    keyFeatures: [
      'Interactive 3D & story-driven hero experience with smooth scroll motion',
      'Curated 24-piece editorial catalogue with Shop by Occasion navigation',
      'Custom Gift Builder flow alongside Cart, Wishlist, Search & Quick View drawers',
      'Optimised WebP product imagery pipeline and custom serif/sans typography',
    ],
    deliverables: [
      'Luxury Editorial UI/UX & 3D Web Stage',
      'Interactive Catalogue & Custom Gift Builder',
      'State-Managed Cart, Wishlist & Search Overlays',
      'WebP Asset Pipeline & Vercel Production Deployment',
    ],
  },
  {
    slug: 'vithumauli-clinical-lab',
    title: 'VithuMauli Clinical Lab Digital Showcase',
    subtitle: 'Healthcare Diagnostic Services & Branch Discovery Portal',
    category: 'Healthcare Web Presence & UI Engineering',
    clientType: 'Clinical Diagnostic Laboratory (Nashik)',
    status: 'Completed Deliverable',
    image: '/images/portfolio/vithumauli-lab-preview.jpg',
    imageAlt: 'VithuMauli Clinical Lab diagnostic services and home visit healthcare preview',
    overview:
      'Built a fast, lightweight single-page digital service showcase and branch directory for VithuMauli Clinical Lab, helping patients quickly explore diagnostic departments, home-collection availability, and branch details on mobile devices.',
    challenge:
      'Patients searching on mobile phones need immediate, uncluttered access to diagnostic test categories, home visit information, and branch contacts without navigating heavy or slow-loading pages.',
    solution:
      'Developed a clean, high-contrast teal-and-gold responsive web experience using zero-bloat semantic HTML and modern CSS, paired with optimised diagnostic imagery for biochemistry, haematology, serology, thyroid, and home-collection services.',
    technologies: ['Semantic HTML5', 'Modern CSS', 'Responsive Design', 'Image Optimisation', 'Accessible UI'],
    keyFeatures: [
      'Clear presentation of diagnostic test departments and home visit services',
      'High-contrast, accessible typography optimised for patients on mobile devices',
      'Lightweight standalone delivery with rapid page rendering',
      'Consistent digital branding aligned with print letterheads and report formats',
    ],
    deliverables: [
      'Responsive Services & Branches Web Page',
      'Optimised Diagnostic Department Visuals',
      'Consistent Brand & Print Format Alignment',
    ],
  },
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return portfolioProjects.find((p) => p.slug === slug);
}
