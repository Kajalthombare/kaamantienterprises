import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { servicesList } from '@/data/services';
import { PageHero } from '@/components/ui/PageHero';
import { TiltCard } from '@/components/ui/TiltCard';
import { ServiceIcon } from '@/components/services/ServiceIconMap';
import { CTASection } from '@/components/ui/CTASection';
import { JsonLd, breadcrumbSchema } from '@/components/seo/JsonLd';

export const metadata = createPageMetadata({
  title: 'IT & Software Development Services',
  description:
    'Explore Kaamanti Enterprises services: website development, custom software, InvenPro inventory software, billing automation, BI dashboards, and digital consulting.',
  path: '/services',
  keywords: [
    'IT solutions company in Navi Mumbai',
    'Professional website development services',
    'Custom software development company in Mumbai',
    'Business automation solutions in India',
  ],
});

export default function ServicesOverviewPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ])}
      />

      <PageHero
        badge="Capabilities"
        title="Software, Web & Automation Services"
        subtitle="End-to-end engineering services tailored to simplify operations, elevate digital credibility, and eliminate repetitive manual work."
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Services' }]}
      />

      <section className="section-shell bg-[#050B18]">
        <div className="container-xl space-y-8">
          {servicesList.map((service, idx) => {
            const iconName = service.capabilities[0]?.iconName || 'Code2';
            return (
              <TiltCard key={service.slug} className="p-6 sm:p-10">
                <div className="grid lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#00D9FF]/10 border border-[#00D9FF]/30 text-[#00D9FF] flex items-center justify-center">
                        <ServiceIcon name={iconName} className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs text-[#94A3B8]">
                        {`0${idx + 1} // SERVICE`}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-white">
                      {service.title}
                    </h2>
                    <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                      {service.overviewParagraphs[0]}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {service.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 font-mono text-[11px] text-[#94A3B8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 flex flex-wrap gap-3">
                      <Link href={`/${service.slug}`} className="cta-primary">
                        Explore {service.shortTitle}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="cta-secondary"
                      >
                        Request Quote
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-5 rounded-2xl bg-[#050B18]/80 border border-white/10 p-6 space-y-3">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#00D9FF] mb-2">
                      Key Business Outcomes
                    </p>
                    {service.benefits.map((benefit) => (
                      <div key={benefit} className="flex items-start gap-2.5 text-sm text-white/90">
                        <CheckCircle2 className="w-4 h-4 text-[#00D9FF] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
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
