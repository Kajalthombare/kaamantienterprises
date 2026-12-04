import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Layers } from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { getProjectBySlug, portfolioProjects } from '@/data/portfolio';
import { PageHero } from '@/components/ui/PageHero';
import { CTASection } from '@/components/ui/CTASection';
import { JsonLd, breadcrumbSchema } from '@/components/seo/JsonLd';

export function generateStaticParams() {
  return portfolioProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return createPageMetadata({
      title: 'Case Study Not Found',
      description: 'Requested project case study could not be found.',
      path: `/portfolio/${slug}`,
      noIndex: true,
    });
  }
  return createPageMetadata({
    title: `${project.title} — Case Study`,
    description: project.overview,
    path: `/portfolio/${project.slug}`,
    keywords: [project.title, project.category, 'Kaamanti Enterprises portfolio'],
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
          { name: project.title, path: `/portfolio/${project.slug}` },
        ])}
      />

      <PageHero
        badge={project.category}
        title={project.title}
        subtitle={project.subtitle}
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Portfolio', href: '/portfolio' },
          { name: project.title },
        ]}
      />

      <section className="section-shell bg-[#050B18]">
        <div className="container-xl space-y-12">
          {/* Preview Frame */}
          <div className="glass-panel rounded-3xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-[#0B1628]/80">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#00D9FF]" />
                <span className="ml-2 font-mono text-xs text-[#94A3B8]">
                  {project.clientType}
                </span>
              </div>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target={project.liveUrl.startsWith('http') ? '_blank' : undefined}
                  rel={project.liveUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#00D9FF] hover:underline"
                >
                  View Live Project
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            {project.image ? (
              <div className="max-h-[460px] overflow-hidden bg-[#050B18]">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="w-full h-full max-h-[460px] object-cover object-center"
                />
              </div>
            ) : (
              <div className="p-8 sm:p-12 bg-gradient-to-br from-[#0B1628] to-[#050B18] flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="space-y-2 max-w-xl">
                  <p className="font-mono text-xs text-[#00D9FF]">INVENPRO PLATFORM</p>
                  <h2 className="text-2xl font-bold text-white">
                    Unified Inventory, Billing &amp; Low-Stock Alert System
                  </h2>
                  <p className="text-sm text-[#94A3B8]">
                    Explore the interactive InvenPro product experience on its dedicated showcase page.
                  </p>
                </div>
                <Link href="/invenpro" className="cta-primary shrink-0">
                  <Layers className="w-4 h-4" />
                  Open InvenPro Showcase
                </Link>
              </div>
            )}
          </div>

          {/* Challenge & Solution */}
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-3">
                <p className="font-mono text-xs uppercase tracking-wider text-[#00D9FF]">
                  01 // Overview
                </p>
                <h2 className="text-2xl font-bold text-white">Project Scope</h2>
                <p className="text-[#94A3B8] leading-relaxed">{project.overview}</p>
              </div>

              <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-3">
                <p className="font-mono text-xs uppercase tracking-wider text-[#00D9FF]">
                  02 // Business Challenge
                </p>
                <h2 className="text-2xl font-bold text-white">Problem to Solve</h2>
                <p className="text-[#94A3B8] leading-relaxed">{project.challenge}</p>
              </div>

              <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-3">
                <p className="font-mono text-xs uppercase tracking-wider text-[#00D9FF]">
                  03 // Solution Delivered
                </p>
                <h2 className="text-2xl font-bold text-white">Engineering Approach</h2>
                <p className="text-[#94A3B8] leading-relaxed">{project.solution}</p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-4">
                <h3 className="text-lg font-bold text-white">Key Features Delivered</h3>
                <ul className="space-y-3">
                  {project.keyFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-white/90">
                      <CheckCircle2 className="w-4 h-4 text-[#00D9FF] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-4">
                <h3 className="text-lg font-bold text-white">Deliverables &amp; Stack</h3>
                <ul className="space-y-2 text-sm text-[#94A3B8]">
                  {project.deliverables.map((d) => (
                    <li key={d}>• {d}</li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-white/10 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 font-mono text-xs text-[#00D9FF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link href="/portfolio" className="cta-secondary">
                  <ArrowLeft className="w-4 h-4" />
                  All Projects
                </Link>
                <Link href="/contact" className="cta-primary">
                  Start Similar Project
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
