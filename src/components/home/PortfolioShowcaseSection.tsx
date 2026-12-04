import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ExternalLink, Layers } from 'lucide-react';
import { portfolioProjects } from '@/data/portfolio';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard } from '@/components/ui/TiltCard';

export function PortfolioShowcaseSection() {
  return (
    <section className="section-shell bg-[#050B18]">
      <div className="container-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <SectionHeader
              label="Selected Work"
              title="Verified Projects & Platforms Built by Us"
              subtitle="Real websites and operational platforms delivered for Indian businesses — engineered for clarity, speed, and everyday reliability."
              align="left"
            />
          </div>
          <Link href="/portfolio" className="cta-secondary shrink-0 self-start md:self-end mb-2">
            View Full Portfolio
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioProjects.map((project) => (
            <TiltCard key={project.slug} className="overflow-hidden flex flex-col">
              {/* Visual Frame */}
              <div className="relative h-56 bg-[#0B1628] border-b border-white/10 overflow-hidden">
                {project.image ? (
                  <>
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-transparent to-transparent opacity-70" />
                  </>
                ) : (
                  <div className="w-full h-full p-5 flex flex-col justify-between bg-gradient-to-br from-[#0B1628] to-[#050B18]">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] text-[#00D9FF]">INVENPRO // PLATFORM</span>
                      <Layers className="w-4 h-4 text-[#00D9FF]" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs">
                        <span className="text-white">Stock &amp; SKU Ledger</span>
                        <span className="font-mono text-[#00D9FF]">Real-Time</span>
                      </div>
                      <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs">
                        <span className="text-white">Billing &amp; Alerts</span>
                        <span className="font-mono text-emerald-400">Automated</span>
                      </div>
                    </div>
                  </div>
                )}

                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#050B18]/85 border border-white/15 font-mono text-[11px] text-[#00D9FF]">
                  {project.status}
                </span>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <p className="font-mono text-xs text-[#00D9FF] mb-1.5">{project.category}</p>
                  <h3 className="text-xl font-bold text-white mb-2.5">{project.title}</h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">{project.overview}</p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 font-mono text-[11px] text-[#94A3B8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#00D9FF] transition-colors"
                    >
                      View Case Study
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target={project.liveUrl.startsWith('http') ? '_blank' : undefined}
                        rel={project.liveUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center gap-1 text-xs font-mono text-[#00D9FF] hover:underline"
                      >
                        Live
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
