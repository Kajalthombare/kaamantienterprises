import Link from 'next/link';
import { ArrowRight, Target, Lightbulb, Layers, Shield, Settings, TrendingUp, Monitor, Headphones, IndianRupee, Code2, Package, Receipt, Globe, BarChart3, Compass } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { CTASection } from '@/components/ui/CTASection';

/* ─── Dashboard Illustration (SVG) ─── */
function DashboardIllustration() {
  return (
    <svg viewBox="0 0 520 420" fill="none" className="w-full h-auto" aria-hidden="true">
      {/* Shadow */}
      <ellipse cx="260" cy="400" rx="180" ry="12" fill="#101D35" opacity="0.06" />
      {/* Main card */}
      <rect x="20" y="20" width="480" height="360" rx="18" fill="#101D35" />
      <rect x="20" y="20" width="480" height="360" rx="18" stroke="#3157D5" strokeWidth="0.5" opacity="0.3" />
      {/* Header bar */}
      <rect x="20" y="20" width="480" height="52" rx="18" fill="#162440" />
      <rect x="20" y="54" width="480" height="2" fill="#3157D5" opacity="0.1" />
      <circle cx="50" cy="46" r="7" fill="#20C5D7" />
      <circle cx="72" cy="46" r="7" fill="#3157D5" />
      <circle cx="94" cy="46" r="7" fill="#3157D5" opacity="0.4" />
      <rect x="360" y="36" width="110" height="22" rx="11" fill="#3157D5" opacity="0.25" />
      <rect x="374" y="43" width="60" height="8" rx="4" fill="white" opacity="0.4" />

      {/* Metric cards */}
      <rect x="44" y="92" width="136" height="78" rx="12" fill="#1a2d4d" />
      <rect x="58" y="106" width="50" height="8" rx="4" fill="#20C5D7" opacity="0.6" />
      <rect x="58" y="122" width="85" height="18" rx="4" fill="white" opacity="0.95" />
      <rect x="58" y="148" width="44" height="7" rx="3.5" fill="#20C5D7" opacity="0.35" />

      <rect x="192" y="92" width="136" height="78" rx="12" fill="#1a2d4d" />
      <rect x="206" y="106" width="50" height="8" rx="4" fill="#3157D5" opacity="0.6" />
      <rect x="206" y="122" width="85" height="18" rx="4" fill="white" opacity="0.95" />
      <rect x="206" y="148" width="44" height="7" rx="3.5" fill="#3157D5" opacity="0.35" />

      <rect x="340" y="92" width="136" height="78" rx="12" fill="#1a2d4d" />
      <rect x="354" y="106" width="50" height="8" rx="4" fill="#20C5D7" opacity="0.6" />
      <rect x="354" y="122" width="85" height="18" rx="4" fill="white" opacity="0.95" />
      <rect x="354" y="148" width="44" height="7" rx="3.5" fill="#20C5D7" opacity="0.35" />

      {/* Chart area */}
      <rect x="44" y="188" width="280" height="170" rx="12" fill="#1a2d4d" />
      <rect x="58" y="200" width="60" height="8" rx="4" fill="white" opacity="0.3" />
      {/* Bar chart */}
      <rect x="68" y="308" width="24" height="34" rx="4" fill="#3157D5" opacity="0.5" />
      <rect x="102" y="275" width="24" height="67" rx="4" fill="#20C5D7" opacity="0.85" />
      <rect x="136" y="290" width="24" height="52" rx="4" fill="#3157D5" opacity="0.5" />
      <rect x="170" y="255" width="24" height="87" rx="4" fill="#20C5D7" opacity="0.85" />
      <rect x="204" y="270" width="24" height="72" rx="4" fill="#3157D5" opacity="0.5" />
      <rect x="238" y="245" width="24" height="97" rx="4" fill="#20C5D7" opacity="0.85" />
      <rect x="272" y="262" width="24" height="80" rx="4" fill="#3157D5" opacity="0.5" />

      {/* Sidebar list */}
      <rect x="340" y="188" width="136" height="170" rx="12" fill="#1a2d4d" />
      <rect x="354" y="206" width="100" height="11" rx="5.5" fill="white" opacity="0.4" />
      <rect x="354" y="228" width="70" height="8" rx="4" fill="#20C5D7" opacity="0.4" />
      <rect x="354" y="250" width="100" height="11" rx="5.5" fill="white" opacity="0.4" />
      <rect x="354" y="272" width="70" height="8" rx="4" fill="#3157D5" opacity="0.4" />
      <rect x="354" y="294" width="100" height="11" rx="5.5" fill="white" opacity="0.4" />
      <rect x="354" y="316" width="70" height="8" rx="4" fill="#20C5D7" opacity="0.4" />
      <rect x="354" y="338" width="100" height="11" rx="5.5" fill="white" opacity="0.25" />

      {/* Progress ring */}
      <circle cx="160" cy="232" r="16" stroke="#20C5D7" strokeWidth="3" fill="none" opacity="0.3" />
      <path d="M160 216 A16 16 0 1 1 146 243" stroke="#20C5D7" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/* ─── Solution Mockup SVGs ─── */
function MockupSVG({ type }: { type: string }) {
  const configs: Record<string, React.ReactNode> = {
    inventory: (
      <svg viewBox="0 0 280 180" fill="none" className="w-full h-40" aria-hidden="true">
        <rect width="280" height="180" rx="8" fill="#F5F7FA" />
        <rect x="15" y="15" width="250" height="20" rx="4" fill="#3157D5" opacity="0.1" />
        <rect x="20" y="20" width="60" height="10" rx="3" fill="#3157D5" opacity="0.4" />
        {[0,1,2,3,4].map(i => (
          <g key={i}>
            <rect x="15" y={45 + i * 26} width="250" height="22" rx="4" fill="white" stroke="#E2E8F0" strokeWidth="0.5" />
            <rect x="22" y={50 + i * 26} width={40 + Math.random() * 30} height="8" rx="3" fill="#3157D5" opacity="0.3" />
            <rect x="120" y={50 + i * 26} width="30" height="8" rx="3" fill="#20C5D7" opacity="0.4" />
            <rect x="200" y={50 + i * 26} width="50" height="12" rx="6" fill={i === 1 ? '#ef4444' : '#22c55e'} opacity="0.2" />
          </g>
        ))}
      </svg>
    ),
    billing: (
      <svg viewBox="0 0 280 180" fill="none" className="w-full h-40" aria-hidden="true">
        <rect width="280" height="180" rx="8" fill="#F5F7FA" />
        <rect x="15" y="15" width="120" height="60" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="0.5" />
        <rect x="25" y="25" width="40" height="6" rx="3" fill="#20C5D7" opacity="0.5" />
        <rect x="25" y="38" width="70" height="12" rx="3" fill="#3157D5" opacity="0.6" />
        <rect x="25" y="56" width="30" height="6" rx="3" fill="#22c55e" opacity="0.4" />
        <rect x="145" y="15" width="120" height="60" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="0.5" />
        <rect x="155" y="25" width="40" height="6" rx="3" fill="#3157D5" opacity="0.5" />
        <rect x="155" y="38" width="70" height="12" rx="3" fill="#20C5D7" opacity="0.6" />
        <rect x="155" y="56" width="30" height="6" rx="3" fill="#3157D5" opacity="0.4" />
        <rect x="15" y="85" width="250" height="80" rx="8" fill="white" stroke="#E2E8F0" strokeWidth="0.5" />
        <rect x="25" y="95" width="80" height="8" rx="4" fill="#3157D5" opacity="0.3" />
        {[0,1,2].map(i => (
          <rect key={i} x="25" y={112 + i * 16} width={180 - i * 30} height="10" rx="3" fill="#20C5D7" opacity={0.15 + i * 0.1} />
        ))}
      </svg>
    ),
    dashboard: (
      <svg viewBox="0 0 280 180" fill="none" className="w-full h-40" aria-hidden="true">
        <rect width="280" height="180" rx="8" fill="#F5F7FA" />
        <rect x="15" y="15" width="80" height="50" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="0.5" />
        <circle cx="55" cy="40" r="16" stroke="#20C5D7" strokeWidth="4" fill="none" />
        <path d="M55 24 A16 16 0 0 1 71 40" stroke="#3157D5" strokeWidth="4" fill="none" />
        <rect x="105" y="15" width="80" height="50" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="0.5" />
        <rect x="115" y="25" width="30" height="6" rx="3" fill="#3157D5" opacity="0.4" />
        <rect x="115" y="38" width="50" height="12" rx="3" fill="#20C5D7" opacity="0.6" />
        <rect x="195" y="15" width="70" height="50" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="0.5" />
        <rect x="205" y="25" width="30" height="6" rx="3" fill="#20C5D7" opacity="0.4" />
        <rect x="205" y="38" width="45" height="12" rx="3" fill="#3157D5" opacity="0.6" />
        <rect x="15" y="75" width="250" height="90" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="0.5" />
        <polyline points="30,145 60,125 90,135 120,110 150,120 180,100 210,115 240,95" stroke="#3157D5" strokeWidth="2" fill="none" />
        <polyline points="30,145 60,130 90,140 120,118 150,128 180,112 210,125 240,105" stroke="#20C5D7" strokeWidth="2" fill="none" strokeDasharray="4 2" />
      </svg>
    ),
    erp: (
      <svg viewBox="0 0 280 180" fill="none" className="w-full h-40" aria-hidden="true">
        <rect width="280" height="180" rx="8" fill="#F5F7FA" />
        <rect x="15" y="15" width="55" height="150" rx="6" fill="#101D35" />
        <rect x="22" y="25" width="40" height="6" rx="3" fill="#20C5D7" opacity="0.6" />
        {[0,1,2,3,4].map(i => (
          <rect key={i} x="22" y={45 + i * 22} width="40" height="8" rx="4" fill="white" opacity={i === 1 ? 0.9 : 0.3} />
        ))}
        <rect x="80" y="15" width="185" height="30" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="0.5" />
        <rect x="90" y="25" width="60" height="8" rx="4" fill="#3157D5" opacity="0.3" />
        <rect x="80" y="55" width="88" height="55" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="0.5" />
        <rect x="177" y="55" width="88" height="55" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="0.5" />
        <rect x="80" y="118" width="185" height="47" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="0.5" />
        <rect x="90" y="65" width="30" height="6" rx="3" fill="#20C5D7" opacity="0.5" />
        <rect x="90" y="78" width="50" height="10" rx="3" fill="#3157D5" opacity="0.4" />
        <rect x="187" y="65" width="30" height="6" rx="3" fill="#3157D5" opacity="0.5" />
        <rect x="187" y="78" width="50" height="10" rx="3" fill="#20C5D7" opacity="0.4" />
      </svg>
    ),
    website: (
      <svg viewBox="0 0 280 180" fill="none" className="w-full h-40" aria-hidden="true">
        <rect width="280" height="180" rx="8" fill="#F5F7FA" />
        <rect x="15" y="15" width="250" height="150" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="0.5" />
        <rect x="15" y="15" width="250" height="24" rx="6" fill="#101D35" />
        <circle cx="30" cy="27" r="4" fill="#20C5D7" />
        <rect x="100" y="23" width="60" height="8" rx="4" fill="white" opacity="0.3" />
        <rect x="30" y="50" width="100" height="12" rx="4" fill="#3157D5" opacity="0.5" />
        <rect x="30" y="68" width="150" height="6" rx="3" fill="#E2E8F0" />
        <rect x="30" y="80" width="130" height="6" rx="3" fill="#E2E8F0" />
        <rect x="30" y="96" width="70" height="22" rx="6" fill="#3157D5" />
        <rect x="175" y="50" width="75" height="68" rx="6" fill="#20C5D7" opacity="0.1" />
        <rect x="30" y="130" width="55" height="25" rx="4" fill="#F5F7FA" stroke="#E2E8F0" strokeWidth="0.5" />
        <rect x="92" y="130" width="55" height="25" rx="4" fill="#F5F7FA" stroke="#E2E8F0" strokeWidth="0.5" />
        <rect x="154" y="130" width="55" height="25" rx="4" fill="#F5F7FA" stroke="#E2E8F0" strokeWidth="0.5" />
      </svg>
    ),
    reporting: (
      <svg viewBox="0 0 280 180" fill="none" className="w-full h-40" aria-hidden="true">
        <rect width="280" height="180" rx="8" fill="#F5F7FA" />
        <rect x="15" y="15" width="120" height="75" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="0.5" />
        <rect x="25" y="25" width="40" height="6" rx="3" fill="#3157D5" opacity="0.4" />
        {[0,1,2,3].map(i => (
          <rect key={i} x={30 + i * 24} y={70 - [25,40,30,50][i]} width="16" height={[25,40,30,50][i]} rx="3" fill={i % 2 === 0 ? '#3157D5' : '#20C5D7'} opacity="0.6" />
        ))}
        <rect x="145" y="15" width="120" height="75" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="0.5" />
        <rect x="155" y="25" width="40" height="6" rx="3" fill="#20C5D7" opacity="0.4" />
        <circle cx="205" cy="55" r="20" stroke="#3157D5" strokeWidth="6" fill="none" opacity="0.3" />
        <path d="M205 35 A20 20 0 0 1 225 55" stroke="#20C5D7" strokeWidth="6" fill="none" />
        <rect x="15" y="100" width="250" height="65" rx="6" fill="white" stroke="#E2E8F0" strokeWidth="0.5" />
        <rect x="25" y="110" width="60" height="6" rx="3" fill="#3157D5" opacity="0.3" />
        {[0,1,2].map(i => (
          <rect key={i} x="25" y={124 + i * 12} width={200 - i * 40} height="8" rx="4" fill={i === 0 ? '#20C5D7' : '#3157D5'} opacity={0.15 + i * 0.05} />
        ))}
      </svg>
    ),
  };
  return <>{configs[type]}</>;
}

/* ─── Data ─── */
const servicesData = [
  { icon: Code2, title: 'Custom Software Development', description: 'Tailored applications designed to match your unique business processes and operational requirements.', href: '/services/custom-software-development' },
  { icon: Package, title: 'Inventory Management Solutions', description: 'Comprehensive stock tracking, purchase management and inventory control systems for your business.', href: '/services/inventory-management' },
  { icon: Receipt, title: 'Billing & Business Automation', description: 'Streamlined invoicing, payment tracking and automated business workflows that save time and reduce errors.', href: '/services/billing-automation' },
  { icon: Globe, title: 'Website Development', description: 'Professional, responsive websites that establish your digital presence and drive business growth.', href: '/services/website-development' },
  { icon: BarChart3, title: 'Dashboard & Data Solutions', description: 'Interactive dashboards and reporting systems that turn your business data into actionable insights.', href: '/services/dashboard-data-solutions' },
  { icon: Compass, title: 'Digital Transformation Consulting', description: 'Strategic guidance to modernise your business processes and implement the right technology solutions.', href: '/services/digital-transformation' },
];

const solutions = [
  { title: 'Inventory Management System', description: 'Real-time stock tracking with purchase management, supplier control and automated low-stock alerts.', mockup: 'inventory' },
  { title: 'Billing & Invoice System', description: 'Automated invoicing, payment tracking and financial reporting to streamline your billing operations.', mockup: 'billing' },
  { title: 'Business Management Dashboard', description: 'Centralised dashboard bringing all your business metrics, KPIs and reports into one unified view.', mockup: 'dashboard' },
  { title: 'Custom ERP Applications', description: 'End-to-end enterprise resource planning tailored to your industry and business processes.', mockup: 'erp' },
  { title: 'Corporate Websites', description: 'Professional, responsive websites designed to establish credibility and drive business growth.', mockup: 'website' },
  { title: 'Automated Reporting Systems', description: 'Scheduled reports, data aggregation and visual analytics delivered automatically to stakeholders.', mockup: 'reporting' },
];

const whyChooseUs = [
  { icon: Settings, title: 'Customised Solutions', description: 'Every solution is built specifically for your business needs, not off-the-shelf templates.' },
  { icon: Target, title: 'Business-Focused Approach', description: 'We start with understanding your business challenges before writing a single line of code.' },
  { icon: TrendingUp, title: 'Scalable Technology', description: 'Our solutions grow with your business, from startup to enterprise scale.' },
  { icon: Monitor, title: 'User-Friendly Interfaces', description: 'Intuitive designs that your team can use from day one, with minimal training.' },
  { icon: Headphones, title: 'Reliable Support', description: 'Dedicated support and maintenance to keep your systems running smoothly.' },
  { icon: IndianRupee, title: 'Cost-Effective Development', description: 'High-quality solutions at competitive pricing, maximising your technology investment.' },
];

const processSteps = [
  { title: 'Understand', description: 'Deep dive into your requirements, goals and business context.' },
  { title: 'Analyse', description: 'Study your business processes, identify challenges and map solutions.' },
  { title: 'Design', description: 'Create intuitive UI/UX designs and robust solution architecture.' },
  { title: 'Develop', description: 'Build, test and refine your application with agile methodology.' },
  { title: 'Deliver', description: 'Deploy your solution and provide ongoing support and maintenance.' },
];

export default function HomePage() {
  return (
    <>
      {/* ═══════ SECTION 1 — HERO ═══════ */}
      <section className="relative bg-white overflow-hidden pt-[72px]">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage: 'radial-gradient(#3157D5 1px, transparent 1px)', backgroundSize: '24px 24px'}} />
        {/* Soft gradient accent */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#F0F4FF] to-transparent" />

        <div className="container-max px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            {/* Left — Content */}
            <div className="max-w-xl">
              <p className="text-[#3157D5] font-semibold text-sm tracking-widest uppercase mb-5">
                IT Solutions & Software Development
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-[#101D35] leading-[1.12] mb-6">
                Technology That Works For Your Business.
              </h1>
              <p className="text-base sm:text-lg text-[#526078] leading-relaxed mb-8 max-w-lg">
                We design and develop intelligent digital solutions that simplify business operations, automate workflows and accelerate growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/solutions"
                  className="inline-flex items-center justify-center px-7 py-3.5 bg-[#3157D5] text-white font-semibold rounded-lg transition-all duration-300 hover:bg-[#2745b0] hover:shadow-lg hover:shadow-[#3157D5]/25 hover:-translate-y-0.5 text-sm tracking-wide"
                >
                  Explore Our Solutions
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-7 py-3.5 border-2 border-[#E2E8F0] text-[#101D35] font-semibold rounded-lg transition-all duration-300 hover:border-[#3157D5] hover:text-[#3157D5] hover:shadow-md text-sm tracking-wide bg-white"
                >
                  Let&apos;s Discuss Your Project
                </Link>
              </div>
            </div>

            {/* Right — Illustration */}
            <div className="hidden lg:flex justify-center items-center">
              <div className="w-full max-w-[480px]" style={{animation: 'float 6s ease-in-out infinite'}}>
                <DashboardIllustration />
              </div>
            </div>
          </div>
        </div>
        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-12px); }
          }
        `}</style>
      </section>

      {/* ═══════ SECTION 2 — TRUST & INTRO ═══════ */}
      <section className="section-padding bg-[#F5F7FA]">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="text-[#3157D5] font-semibold text-sm tracking-widest uppercase mb-3">Who We Are</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#101D35] leading-tight mb-5">
                Your Technology Partner for Smarter Business.
              </h2>
              <p className="text-[#526078] leading-relaxed mb-4">
                Kaamanti Enterprises combines technology expertise, engineering thinking and deep business understanding to deliver practical digital solutions. We don&apos;t just build software — we solve business problems.
              </p>
              <p className="text-[#526078] leading-relaxed">
                Whether you need a custom application to manage your operations, an inventory system to track your stock, or a dashboard to visualise your business data, we work closely with you to understand your challenges and build solutions that make a real difference.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { icon: Target, title: 'Business-Focused', desc: 'Solutions built around your actual business workflows and challenges.' },
                { icon: Lightbulb, title: 'Innovative Approach', desc: 'Modern technologies applied to solve traditional business problems.' },
                { icon: Layers, title: 'Scalable Architecture', desc: 'Systems designed to grow as your business expands and evolves.' },
                { icon: Shield, title: 'Reliable & Secure', desc: 'Robust, tested solutions with security built into every layer.' },
              ].map((item) => (
                <div key={item.title} className="bg-white p-5 rounded-xl border border-[#E2E8F0] hover:border-[#3157D5]/20 hover:shadow-lg hover:shadow-[#101D35]/5 transition-all duration-300">
                  <item.icon className="w-8 h-8 text-[#3157D5] mb-3" />
                  <h3 className="text-sm font-bold text-[#101D35] mb-1.5">{item.title}</h3>
                  <p className="text-xs text-[#526078] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ SECTION 3 — SERVICES ═══════ */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionHeader
            label="What We Do"
            title="Solutions Engineered for Your Business"
            subtitle="From custom software to digital transformation, we provide end-to-end technology services that drive real business results."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesData.map((service) => (
              <ServiceCard key={service.href} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ SECTION 4 — FEATURED SOLUTIONS ═══════ */}
      <section className="section-padding bg-[#F5F7FA]">
        <div className="container-max">
          <SectionHeader
            label="Our Solutions"
            title="Built to Solve Real Business Problems"
            subtitle="Explore the types of solutions we design and develop for businesses across industries."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((sol) => (
              <div key={sol.title} className="card group overflow-hidden">
                <div className="mb-5 rounded-lg overflow-hidden bg-[#F5F7FA] p-2 group-hover:bg-[#EBF0FF] transition-colors duration-300">
                  <MockupSVG type={sol.mockup} />
                </div>
                <h3 className="text-lg font-bold text-[#101D35] mb-2">{sol.title}</h3>
                <p className="text-sm text-[#526078] leading-relaxed">{sol.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ SECTION 5 — WHY CHOOSE US ═══════ */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionHeader
            label="Why Kaamanti"
            title="What Sets Us Apart"
            subtitle="We bring a unique combination of technical expertise and business understanding to every project."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="card">
                <div className="w-12 h-12 rounded-xl bg-[#20C5D7]/10 flex items-center justify-center mb-5">
                  <item.icon className="w-6 h-6 text-[#20C5D7]" />
                </div>
                <h3 className="text-lg font-bold text-[#101D35] mb-2">{item.title}</h3>
                <p className="text-sm text-[#526078] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ SECTION 6 — DEVELOPMENT PROCESS ═══════ */}
      <section className="section-padding bg-[#F5F7FA]">
        <div className="container-max">
          <SectionHeader
            label="Our Process"
            title="From Idea to Execution"
            subtitle="A structured, transparent approach that keeps you informed at every stage of development."
          />
          {/* Desktop: horizontal */}
          <div className="hidden md:flex items-start justify-between relative">
            <div className="absolute top-6 left-[10%] right-[10%] h-0.5 bg-[#E2E8F0]" />
            {processSteps.map((step, i) => (
              <div key={step.title} className="relative flex flex-col items-center text-center w-1/5 px-2">
                <div className="w-12 h-12 rounded-full bg-[#3157D5] text-white flex items-center justify-center font-bold text-lg relative z-10 mb-4 shadow-lg shadow-[#3157D5]/20">
                  {i + 1}
                </div>
                <h3 className="text-base font-bold text-[#101D35] mb-2">{step.title}</h3>
                <p className="text-xs text-[#526078] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
          {/* Mobile: vertical */}
          <div className="md:hidden space-y-8">
            {processSteps.map((step, i) => (
              <div key={step.title} className="flex gap-4 items-start relative">
                {i < processSteps.length - 1 && (
                  <div className="absolute left-6 top-12 w-0.5 h-full bg-[#E2E8F0] -translate-x-1/2" />
                )}
                <div className="w-12 h-12 rounded-full bg-[#3157D5] text-white flex items-center justify-center font-bold text-lg shrink-0 relative z-10 shadow-lg shadow-[#3157D5]/20">
                  {i + 1}
                </div>
                <div className="pt-1">
                  <h3 className="text-base font-bold text-[#101D35] mb-1">{step.title}</h3>
                  <p className="text-sm text-[#526078] leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ SECTION 7 — CTA ═══════ */}
      <CTASection />
    </>
  );
}
