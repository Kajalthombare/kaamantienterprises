import Link from 'next/link';
import {
  Package,
  TrendingUp,
  Receipt,
  BarChart3,
  AlertTriangle,
  Workflow,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard } from '@/components/ui/TiltCard';
import { InvenProLaptop3D } from '@/components/product/InvenProLaptop3D';
import { CTASection } from '@/components/ui/CTASection';
import { JsonLd, breadcrumbSchema, invenProSchema } from '@/components/seo/JsonLd';

export const metadata = createPageMetadata({
  title: 'InvenPro — Inventory Management & Billing Software for Small Businesses',
  description:
    'InvenPro by Kaamanti Enterprises: real-time stock management, purchase and sales tracking, billing and invoicing, reports, low-stock alerts, and workflow automation.',
  path: '/invenpro',
  keywords: [
    'Inventory management software for small businesses',
    'InvenPro by Kaamanti Enterprises',
    'Stock and billing software India',
    'Low stock alert inventory software',
  ],
});

const moduleCards = [
  {
    icon: Package,
    title: 'Stock Management',
    description:
      'Maintain live SKU balances across categories and locations with clear inward/outward movement logs.',
  },
  {
    icon: TrendingUp,
    title: 'Purchase & Sales Management',
    description:
      'Record supplier purchase entries, goods received, customer orders, and returns in one unified ledger.',
  },
  {
    icon: Receipt,
    title: 'Billing & Invoicing',
    description:
      'Generate sequential invoices tied directly to stock quantities, with clean payment status visibility.',
  },
  {
    icon: BarChart3,
    title: 'Reports & Dashboards',
    description:
      'View daily sales totals, stock valuation, and movement summaries without manual spreadsheet prep.',
  },
  {
    icon: AlertTriangle,
    title: 'Low-Stock Alerts',
    description:
      'Configure per-item reorder levels so fast-moving goods never run dry unexpectedly.',
  },
  {
    icon: Workflow,
    title: 'Business Automation',
    description:
      'Automate stock deductions upon billing, standardize numbering, and reduce manual data entry.',
  },
];

export default function InvenProPage() {
  return (
    <>
      <JsonLd
        data={[
          invenProSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'InvenPro', path: '/invenpro' },
          ]),
        ]}
      />

      <PageHero
        badge="Product Showcase"
        title="InvenPro by Kaamanti Enterprises"
        subtitle="Your Entire Inventory. One Intelligent Platform. Purpose-built for small businesses, retailers, wholesalers, and growing distribution teams."
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'InvenPro' }]}
      />

      {/* Interactive 3D Laptop Showcase */}
      <section className="section-shell bg-[#050B18]">
        <div className="container-xl">
          <InvenProLaptop3D compact />
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="section-shell bg-[#0B1628]/55 border-y border-white/10">
        <div className="container-xl">
          <SectionHeader
            label="Platform Modules"
            title="Everything You Need to Control Stock & Billing"
            subtitle="Designed to replace error-prone manual registers and disconnected spreadsheets with structured operational clarity."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {moduleCards.map((mod) => {
              const Icon = mod.icon;
              return (
                <TiltCard key={mod.title} className="p-6 sm:p-7">
                  <div className="w-12 h-12 rounded-xl bg-[#00D9FF]/10 border border-[#00D9FF]/30 text-[#00D9FF] flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2.5">{mod.title}</h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">{mod.description}</p>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ideal Businesses & Demo CTA */}
      <section className="section-shell bg-[#050B18]">
        <div className="container-xl grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D9FF]">
              Built for SMEs
            </p>
            <h2 className="text-3xl font-bold text-white leading-tight">
              Tailorable Deployment for Your Store, Warehouse, or Trading Workflow
            </h2>
            <p className="text-[#94A3B8] leading-relaxed">
              Unlike rigid packaged software that forces awkward workarounds, Kaamanti Enterprises configures and adapts InvenPro modules to match your tax formats, unit conversions, user permissions, and reporting habits.
            </p>
            <ul className="space-y-3">
              {[
                'Retail shops & multi-counter stores',
                'Wholesalers, traders, and regional distributors',
                'Small manufacturing units tracking raw materials & finished goods',
                'Hardware, electrical, FMCG, and supply businesses',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-white/90">
                  <CheckCircle2 className="w-4 h-4 text-[#00D9FF] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel rounded-3xl p-8 space-y-5">
            <h3 className="text-2xl font-bold text-white">See InvenPro in Action</h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Book a guided walkthrough tailored to your product catalogue and billing workflow, or request transparent deployment pricing for your team size.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href="/contact?service=InvenPro+Demo+%2F+Pricing"
                className="cta-primary"
              >
                Request a Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact?service=InvenPro+Demo+%2F+Pricing"
                className="cta-secondary"
              >
                Contact for Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
