import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { ServiceDefinition } from '@/data/services';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CTASection } from '@/components/ui/CTASection';
import { TiltCard } from '@/components/ui/TiltCard';
import { ServiceIcon } from '@/components/services/ServiceIconMap';
import { JsonLd, breadcrumbSchema, serviceSchema } from '@/components/seo/JsonLd';

export function ServicePageContent({ service }: { service: ServiceDefinition }) {
  const pagePath = `/${service.slug}`;

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: service.title,
            description: service.metaDescription,
            path: pagePath,
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: service.title, path: pagePath },
          ]),
        ]}
      />

      <PageHero
        badge="Service Capability"
        title={service.title}
        subtitle={service.heroSubtitle}
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Services', href: '/services' },
          { name: service.title },
        ]}
      />

      {/* Overview & Core Benefits */}
      <section className="section-shell bg-[#050B18]">
        <div className="container-xl grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D9FF]">
              Overview
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
              {service.overviewTitle}
            </h2>
            <div className="space-y-4 text-[#94A3B8] leading-relaxed">
              {service.overviewParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="cta-primary"
              >
                Request a Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/portfolio" className="cta-secondary">
                See Related Work
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="text-lg font-bold text-white mb-4">Business Benefits</h3>
              <ul className="space-y-3">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm text-white/90">
                    <CheckCircle2 className="w-4 h-4 text-[#00D9FF] shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-white/10">
              <p className="font-mono text-xs uppercase tracking-wider text-[#94A3B8] mb-3">
                Core Stack &amp; Tooling
              </p>
              <div className="flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs font-mono bg-[#050B18] border border-white/10 text-[#00D9FF]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="section-shell bg-[#0B1628]/55 border-y border-white/10">
        <div className="container-xl">
          <SectionHeader
            label="Capabilities"
            title="What We Engineer for Your Team"
            subtitle="Structured features designed for reliability, speed, and everyday usability."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.capabilities.map((cap) => (
              <TiltCard key={cap.title} className="p-6 sm:p-7">
                <div className="w-12 h-12 rounded-xl bg-[#00D9FF]/10 border border-[#00D9FF]/25 flex items-center justify-center text-[#00D9FF] mb-5">
                  <ServiceIcon name={cap.iconName} className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2.5">{cap.title}</h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">{cap.description}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases & Delivery Approach */}
      <section className="section-shell bg-[#050B18]">
        <div className="container-xl grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          <div className="glass-panel rounded-3xl p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D9FF] mb-2">
              Who It&apos;s For
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              {service.useCasesTitle}
            </h2>
            <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
              {service.useCasesIntro}
            </p>
            <ul className="space-y-3">
              {service.useCases.map((uc) => (
                <li key={uc} className="flex items-start gap-3 text-sm text-white/90">
                  <CheckCircle2 className="w-4 h-4 text-[#00D9FF] shrink-0 mt-0.5" />
                  <span>{uc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel rounded-3xl p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D9FF] mb-2">
              Execution Model
            </p>
            <h3 className="text-2xl font-bold text-white mb-6">How We Deliver This</h3>
            <div className="space-y-5">
              {service.approach.map((step, idx) => (
                <div key={step.title} className="flex gap-4">
                  <div className="w-9 h-9 rounded-xl bg-[#2563EB]/20 border border-[#00D9FF]/35 text-[#00D9FF] font-mono font-bold text-xs flex items-center justify-center shrink-0">
                    0{idx + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">{step.title}</h4>
                    <p className="text-sm text-[#94A3B8] leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title={`Discuss Your ${service.shortTitle} Project`}
        subtitle="Share your requirements and our team will reply with practical recommendations and a realistic implementation plan."
        buttonText="Get a Free Consultation"
        buttonHref={`/contact?service=${encodeURIComponent(service.title)}`}
      />
    </>
  );
}
