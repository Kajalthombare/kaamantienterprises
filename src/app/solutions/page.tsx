import Link from 'next/link';
import {
  Package,
  Receipt,
  LayoutDashboard,
  Building2,
  Globe,
  FileBarChart,
  ArrowRight,
} from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { TiltCard } from '@/components/ui/TiltCard';
import { CTASection } from '@/components/ui/CTASection';
import { JsonLd, breadcrumbSchema } from '@/components/seo/JsonLd';

export const metadata = createPageMetadata({
  title: 'Business Software & Digital Solutions',
  description:
    'Explore business solutions by Kaamanti Enterprises: InvenPro inventory software, billing systems, executive dashboards, custom ERP applications, and corporate websites.',
  path: '/solutions',
  keywords: [
    'Inventory management software for small businesses',
    'Custom ERP software development',
    'Business automation solutions in India',
  ],
});

const solutions = [
  {
    icon: Package,
    title: 'InvenPro Inventory System',
    href: '/invenpro',
    description:
      'Real-time stock tracking, purchase orders, supplier records, low-stock alerts, and multi-user access for SMEs.',
    tags: ['Stock Ledger', 'Low-Stock Alerts', 'Multi-User'],
  },
  {
    icon: Receipt,
    title: 'Billing & Invoicing Automation',
    href: '/business-automation',
    description:
      'Consistent sequential invoicing, tax calculations, payment status tracking, and automated report generation.',
    tags: ['Invoicing', 'Receivables', 'Workflows'],
  },
  {
    icon: LayoutDashboard,
    title: 'Executive KPI Dashboards',
    href: '/dashboard-development',
    description:
      'Unified operational and financial visibility combining sales, stock health, and branch summaries in one console.',
    tags: ['KPI Views', 'Charts', 'Exports'],
  },
  {
    icon: Building2,
    title: 'Custom ERP Applications',
    href: '/custom-software-development',
    description:
      'Tailored end-to-end systems built around your exact production, procurement, dispatch, and approval workflows.',
    tags: ['Custom Logic', 'Role Control', 'APIs'],
  },
  {
    icon: Globe,
    title: 'Corporate & 3D Websites',
    href: '/website-development',
    description:
      'High-speed, SEO-engineered corporate websites and interactive product showcases built to generate B2B enquiries.',
    tags: ['Next.js', 'Three.js', 'Technical SEO'],
  },
  {
    icon: FileBarChart,
    title: 'Process Digitisation Roadmaps',
    href: '/digital-transformation',
    description:
      'Practical workflow audits and integration planning to move off disconnected spreadsheets cleanly.',
    tags: ['Process Audit', 'Integrations', 'Advisory'],
  },
];

export default function SolutionsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Solutions', path: '/solutions' },
        ])}
      />

      <PageHero
        badge="Solutions"
        title="Solutions Engineered for Real Business Workflows"
        subtitle="Explore how we combine custom software, InvenPro, automation, and web engineering into practical systems."
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Solutions' }]}
      />

      <section className="section-shell bg-[#050B18]">
        <div className="container-xl grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((sol) => {
            const Icon = sol.icon;
            return (
              <TiltCard key={sol.title} className="p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#00D9FF]/10 border border-[#00D9FF]/30 text-[#00D9FF] flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h2 className="text-xl font-bold text-white mb-3">{sol.title}</h2>
                  <p className="text-sm text-[#94A3B8] leading-relaxed mb-5">
                    {sol.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {sol.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 font-mono text-[11px] text-[#94A3B8]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={sol.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00D9FF] hover:gap-2.5 transition-all"
                  >
                    Explore Solution
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </section>

      <CTASection />
    </>
  );
}
