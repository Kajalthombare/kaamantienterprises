import type { Metadata } from 'next';
import Link from 'next/link';
import { Code2, Package, Receipt, Globe, BarChart3, Compass, ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { CTASection } from '@/components/ui/CTASection';

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Explore IT services by Kaamanti Enterprises — custom software development, inventory management, billing automation, website development, dashboards and digital transformation consulting.',
};

const services = [
  {
    icon: Code2,
    title: 'Custom Software Development',
    href: '/services/custom-software-development',
    description: 'We design and develop custom software applications that match your exact business processes. No compromises, no workarounds — just software that works the way your business does.',
    features: ['Business management applications', 'Custom web applications', 'Workflow management systems', 'Industry-specific software', 'API development & integration', 'Legacy system modernisation'],
  },
  {
    icon: Package,
    title: 'Inventory Management Solutions',
    href: '/services/inventory-management',
    description: 'Take full control of your inventory with real-time tracking, automated alerts and comprehensive reporting. From stock management to supplier coordination, we build systems that eliminate guesswork.',
    features: ['Real-time stock tracking', 'Purchase & sales management', 'Supplier management', 'Inventory reports & analytics', 'Low-stock alerts & notifications', 'Multi-user access control'],
  },
  {
    icon: Receipt,
    title: 'Billing & Business Automation',
    href: '/services/billing-automation',
    description: 'Automate your invoicing, payment tracking and financial reporting. Our billing solutions reduce manual effort, minimise errors and give you a clear picture of your finances at all times.',
    features: ['Invoice generation & management', 'Payment tracking & reminders', 'Financial dashboards', 'Automated report generation', 'Business workflow automation', 'Recurring billing & subscriptions'],
  },
  {
    icon: Globe,
    title: 'Website Development',
    href: '/services/website-development',
    description: 'Your website is often the first impression your business makes. We build professional, fast, responsive websites that reflect your brand and drive business results.',
    features: ['Corporate websites', 'Business websites', 'Portfolio websites', 'Landing pages', 'Responsive web design', 'SEO optimisation'],
  },
  {
    icon: BarChart3,
    title: 'Dashboard & Data Solutions',
    href: '/services/dashboard-data-solutions',
    description: 'Turn your business data into actionable insights. We build interactive dashboards and reporting systems that help you monitor performance, spot trends and make informed decisions.',
    features: ['Business intelligence dashboards', 'Interactive data visualisation', 'Automated reporting systems', 'Real-time analytics', 'Data integration & aggregation', 'Custom KPI tracking'],
  },
  {
    icon: Compass,
    title: 'Digital Transformation Consulting',
    href: '/services/digital-transformation',
    description: 'Not sure where to start with technology? We help you analyse your business processes, identify improvement opportunities and create a practical roadmap for digital transformation.',
    features: ['Business process analysis', 'Digital workflow improvement', 'Software integration strategy', 'Technology consulting & roadmaps', 'Change management support', 'Performance optimisation'],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Services"
        subtitle="Comprehensive IT solutions designed to simplify your operations, automate your workflows and accelerate your growth."
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Services' }]}
      />

      <section className="section-padding bg-white">
        <div className="container-max space-y-16 lg:space-y-24">
          {services.map((service, i) => (
            <div
              key={service.href}
              className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${i % 2 !== 0 ? 'lg:direction-rtl' : ''}`}
            >
              <div className={i % 2 !== 0 ? 'lg:order-2' : ''}>
                <div className="w-14 h-14 rounded-2xl bg-royal/10 flex items-center justify-center mb-5">
                  <service.icon className="w-7 h-7 text-royal" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-navy mb-4">{service.title}</h2>
                <p className="text-grey-text leading-relaxed mb-6">{service.description}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-charcoal">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan mt-2 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href={service.href} className="btn-primary">
                  Learn More <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
              <div className={`${i % 2 !== 0 ? 'lg:order-1' : ''}`}>
                <div className="bg-grey-bg rounded-2xl p-8 flex items-center justify-center min-h-[280px]">
                  <service.icon className="w-24 h-24 text-royal/20" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection
        title="Need a Custom Solution?"
        subtitle="Every business is unique. Tell us your challenges and we'll design a solution that fits."
        buttonText="Discuss Your Project"
      />
    </>
  );
}
