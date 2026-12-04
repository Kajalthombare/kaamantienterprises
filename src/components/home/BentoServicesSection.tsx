import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { servicesList } from '@/data/services';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard } from '@/components/ui/TiltCard';
import { ServiceIcon } from '@/components/services/ServiceIconMap';

export function BentoServicesSection() {
  return (
    <section className="section-shell bg-[#050B18]">
      <div className="container-xl">
        <SectionHeader
          label="Core Capabilities"
          title="Software & Digital Systems Engineered for Growth"
          subtitle="Interactive engineering across websites, custom applications, inventory platforms, and workflow automation — built around real business operations."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {servicesList.map((service) => {
            const colSpan =
              service.bentoSpan === 'wide' ? 'lg:col-span-6' : 'lg:col-span-6';
            const firstIcon = service.capabilities[0]?.iconName || 'Code2';

            return (
              <TiltCard key={service.slug} className={`${colSpan} p-6 sm:p-8 flex flex-col justify-between`}>
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${
                        service.accent === 'cyan'
                          ? 'bg-[#00D9FF]/10 border-[#00D9FF]/30 text-[#00D9FF]'
                          : 'bg-[#2563EB]/15 border-[#2563EB]/40 text-[#60A5FA]'
                      }`}
                    >
                      <ServiceIcon name={firstIcon} className="w-6 h-6" />
                    </div>
                    <Link
                      href={`/${service.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-mono text-[#94A3B8] hover:text-[#00D9FF] transition-colors"
                    >
                      {`Explore ${service.shortTitle}`}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed mb-5">
                    {service.shortDescription}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.benefits.slice(0, 2).map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2 text-xs sm:text-sm text-white/85">
                        <CheckCircle2 className="w-4 h-4 text-[#00D9FF] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {service.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 font-mono text-[11px] text-[#94A3B8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/${service.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#00D9FF] hover:gap-2 transition-all"
                  >
                    {`View ${service.shortTitle}`}
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
