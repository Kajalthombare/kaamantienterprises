import type { Metadata } from 'next';
import { LayoutDashboard, Package, Receipt, Globe, BarChart3, Workflow } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CTASection } from '@/components/ui/CTASection';

export const metadata: Metadata = {
  title: 'Our Work',
  description: 'Explore the types of solutions Kaamanti Enterprises develops — business dashboards, inventory platforms, billing systems, corporate websites and more.',
};

const showcases = [
  {
    icon: LayoutDashboard,
    title: 'Business Dashboard Application',
    category: 'Dashboard & Analytics',
    description: 'Centralised business intelligence dashboards with real-time KPI tracking, interactive charts and automated reporting for management teams.',
    color: 'bg-royal/10',
    iconColor: 'text-royal',
  },
  {
    icon: Package,
    title: 'Inventory Management Platform',
    category: 'Inventory & Operations',
    description: 'Full-featured inventory tracking platforms with stock management, purchase orders, supplier databases, low-stock alerts and multi-location support.',
    color: 'bg-cyan/10',
    iconColor: 'text-cyan',
  },
  {
    icon: Receipt,
    title: 'Invoice & Billing System',
    category: 'Billing & Finance',
    description: 'Automated invoicing systems with payment tracking, tax calculations, financial dashboards, recurring billing and client management.',
    color: 'bg-royal/10',
    iconColor: 'text-royal',
  },
  {
    icon: Globe,
    title: 'Corporate Website',
    category: 'Web Development',
    description: 'Professional, responsive corporate websites with modern design, SEO optimisation, contact forms and content management systems.',
    color: 'bg-cyan/10',
    iconColor: 'text-cyan',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reporting Tool',
    category: 'Data & Analytics',
    description: 'Custom analytics platforms with data visualisation, automated report generation, trend analysis and scheduled email delivery.',
    color: 'bg-royal/10',
    iconColor: 'text-royal',
  },
  {
    icon: Workflow,
    title: 'Workflow Automation System',
    category: 'Business Automation',
    description: 'Process automation solutions that eliminate manual tasks, enforce business rules, trigger notifications and streamline team collaboration.',
    color: 'bg-cyan/10',
    iconColor: 'text-cyan',
  },
];

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        title="Our Work"
        subtitle="A glimpse into the types of solutions we design, develop and deliver for businesses across industries."
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Portfolio' }]}
      />

      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionHeader
            label="Solution Showcases"
            title="What We Build"
            subtitle="Every project we undertake is built with precision, designed for usability, and engineered for performance. Here are the types of solutions we develop."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {showcases.map((item) => (
              <div key={item.title} className="card group overflow-hidden">
                {/* Mockup area */}
                <div className="bg-grey-bg rounded-xl p-8 mb-6 flex items-center justify-center min-h-[180px] group-hover:bg-royal/5 transition-colors duration-300">
                  <item.icon className={`w-20 h-20 ${item.iconColor} opacity-30 group-hover:opacity-50 transition-opacity duration-300`} />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan mb-2 block">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-navy mb-2">{item.title}</h3>
                <p className="text-sm text-grey-text leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Have a Project in Mind?"
        subtitle="Let's discuss your requirements and explore how we can build the right solution for your business."
        buttonText="Start a Conversation"
      />
    </>
  );
}
