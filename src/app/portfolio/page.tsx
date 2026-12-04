import Link from 'next/link';
import { ArrowUpRight, ExternalLink, Layers, CheckCircle2 } from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { portfolioProjects } from '@/data/portfolio';
import { PageHero } from '@/components/ui/PageHero';
import { TiltCard } from '@/components/ui/TiltCard';
import { CTASection } from '@/components/ui/CTASection';
import { JsonLd, breadcrumbSchema } from '@/components/seo/JsonLd';

export const metadata = createPageMetadata({
  title: 'Portfolio & Case Studies',
  description:
    'Completed corporate websites, InvenPro inventory software, and custom web deliverables engineered by Kaamanti Enterprises.',
  path: '/portfolio',
  keywords: [
    'Website development portfolio Navi Mumbai',
    'R.R. Infraprojects website',
    'InvenPro inventory software',
  ],
});

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
        ])}
      />

      <PageHero
        badge="Case Studies"
        title="Verified Projects & Product Engineering"
        subtitle="A transparent showcase of completed websites, industry web deliverables, and our flagship InvenPro platform."
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Portfolio' }]}
      />

      <section className="section-shell bg-[#050B18]">
        <div className="container-xl space-y-10">
          {portfolioProjects.map((project) => (
            <TiltCard key={project.slug} className="overflow-hidden">
              <div className="grid lg:grid-cols-12">
                {/* Media Preview */}
                <div className="lg:col-span-5 relative min-h-[260px] bg-[#0B1628] border-b lg:border-b-0 lg:border-r border-white/10">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full p-8 flex flex-col justify-between bg-gradient-to-br from-[#0B1628] to-[#050B18]">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-[#00D9FF]">
                          INVENPRO // PRODUCT PLATFORM
                        </span>
                        <Layers className="w-5 h-5 text-[#00D9FF]" />
                      </div>
                      <div className="space-y-3 my-6">
                        <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between text-xs">
                          <span className="text-white font-medium">Stock &amp; Purchase Tracking</span>
                          <span className="font-mono text-[#00D9FF]">Unified</span>
                        </div>
                        <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between text-xs">
                          <span className="text-white font-medium">Billing &amp; Low-Stock Alerts</span>
                          <span className="font-mono text-emerald-400">Automated</span>
                        </div>
                      </div>
                      <p className="font-mono text-[11px] text-[#94A3B8]">
                        Flagship SME Inventory System by Kaamanti Enterprises
                      </p>
                    </div>
                  )}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#050B18]/85 border border-white/15 font-mono text-xs text-[#00D9FF]">
                    {project.status}
                  </span>
                </div>

                {/* Details */}
                <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between space-y-6">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#00D9FF] mb-2">
                      {project.category} • {project.clientType}
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                      {project.title}
                    </h2>
                    <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed mb-5">
                      {project.overview}
                    </p>

                    <div className="grid sm:grid-cols-2 gap-2.5 mb-5">
                      {project.keyFeatures.slice(0, 4).map((feature) => (
                        <div key={feature} className="flex items-start gap-2 text-xs sm:text-sm text-white/90">
                          <CheckCircle2 className="w-4 h-4 text-[#00D9FF] shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 font-mono text-[11px] text-[#94A3B8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-4">
                    <Link href={`/portfolio/${project.slug}`} className="cta-primary">
                      Read Case Study
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target={project.liveUrl.startsWith('http') ? '_blank' : undefined}
                        rel={project.liveUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="cta-secondary"
                      >
                        View Live Project
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      <CTASection
        title="Planning Your Own Digital Upgrade?"
        subtitle="Tell us about your website or custom software requirement and we'll map out a practical plan."
      />
    </>
  );
}
