import type { Metadata } from 'next';
import Link from 'next/link';
import { Package, Receipt, LayoutDashboard, Building2, Globe, FileBarChart, ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CTASection } from '@/components/ui/CTASection';

export const metadata: Metadata = {
  title: 'Solutions',
  description: 'Explore business solutions by Kaamanti Enterprises — inventory management, billing systems, business dashboards, ERP applications, corporate websites and automated reporting.',
};

const solutions = [
  {
    icon: Package,
    title: 'Inventory Management System',
    description: 'Complete stock tracking, purchase management and inventory control with real-time updates, automated low-stock alerts and multi-user access. Designed for retail, wholesale and manufacturing businesses.',
    features: ['Real-time stock levels', 'Purchase order management', 'Supplier database', 'Automated alerts', 'Role-based access', 'Export reports'],
  },
  {
    icon: Receipt,
    title: 'Billing & Invoice System',
    description: 'Automated invoicing, payment tracking and financial reporting to streamline your billing operations. Generate professional invoices, track payments and get a clear view of your finances.',
    features: ['Invoice generation', 'Payment reminders', 'Tax calculations', 'Financial reports', 'Client management', 'Recurring billing'],
  },
  {
    icon: LayoutDashboard,
    title: 'Business Management Dashboard',
    description: 'Centralised dashboard bringing all your business metrics, KPIs and reports into one unified view. Monitor performance, spot trends and make data-driven decisions effortlessly.',
    features: ['Custom KPI widgets', 'Real-time data', 'Interactive charts', 'Team performance', 'Goal tracking', 'Scheduled reports'],
  },
  {
    icon: Building2,
    title: 'Custom ERP Applications',
    description: 'End-to-end enterprise resource planning tailored to your industry and business processes. Integrate operations, finance, HR, inventory and more into a single unified platform.',
    features: ['Module-based design', 'Process automation', 'Multi-department', 'Role management', 'Audit trails', 'Custom workflows'],
  },
  {
    icon: Globe,
    title: 'Corporate Websites',
    description: 'Professional, responsive websites designed to establish credibility, showcase your services and drive business growth. Built with modern technologies for speed and SEO performance.',
    features: ['Responsive design', 'SEO optimised', 'Fast loading', 'CMS integration', 'Contact forms', 'Analytics ready'],
  },
  {
    icon: FileBarChart,
    title: 'Automated Reporting Systems',
    description: 'Scheduled reports, data aggregation and visual analytics delivered automatically to stakeholders. Never miss a deadline with automated, accurate reports generated on schedule.',
    features: ['Scheduled generation', 'Multiple formats', 'Email delivery', 'Data aggregation', 'Visual charts', 'Custom templates'],
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        title="Solutions That Drive Results"
        subtitle="Purpose-built technology solutions designed to solve specific business challenges across industries."
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Solutions' }]}
      />

      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionHeader
            label="What We Build"
            title="Solutions for Every Business Need"
            subtitle="Each solution is built from the ground up to address specific operational challenges businesses face every day."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((sol) => (
              <div key={sol.title} className="card group">
                <div className="w-14 h-14 rounded-2xl bg-royal/10 flex items-center justify-center mb-5 group-hover:bg-royal transition-colors duration-300">
                  <sol.icon className="w-7 h-7 text-royal group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">{sol.title}</h3>
                <p className="text-sm text-grey-text leading-relaxed mb-5">{sol.description}</p>
                <div className="flex flex-wrap gap-2">
                  {sol.features.map((f) => (
                    <span key={f} className="text-xs px-3 py-1 rounded-full bg-grey-bg text-grey-text border border-grey-border">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Solution CTA */}
      <section className="section-padding bg-grey-bg">
        <div className="container-max text-center">
          <h2 className="section-title">Don&apos;t See What You Need?</h2>
          <p className="text-grey-text text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Every business is unique. If you need a solution that isn&apos;t listed here, we can build it. Share your requirements and we&apos;ll design a custom solution tailored to your specific needs.
          </p>
          <Link href="/contact" className="btn-primary">
            Discuss a Custom Solution <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </section>

      <CTASection />
    </>
  );
}
