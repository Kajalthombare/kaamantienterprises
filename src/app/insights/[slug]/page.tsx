import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { getInsightBySlug, insightsArticles } from '@/data/insights';
import { PageHero } from '@/components/ui/PageHero';
import { CTASection } from '@/components/ui/CTASection';
import { JsonLd, articleSchema, breadcrumbSchema } from '@/components/seo/JsonLd';

export function generateStaticParams() {
  return insightsArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) {
    return createPageMetadata({
      title: 'Article Not Found',
      description: 'Requested insight article was not found.',
      path: `/insights/${slug}`,
      noIndex: true,
    });
  }
  return createPageMetadata({
    title: article.title,
    description: article.metaDescription,
    path: `/insights/${article.slug}`,
    keywords: article.keywords,
    type: 'article',
  });
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  const articlePath = `/insights/${article.slug}`;

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: article.title,
            description: article.metaDescription,
            path: articlePath,
            publishedDate: article.publishedDate,
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Insights', path: '/insights' },
            { name: article.title, path: articlePath },
          ]),
        ]}
      />

      <PageHero
        badge={`${article.category} • ${article.readTime}`}
        title={article.title}
        subtitle={article.excerpt}
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Insights', href: '/insights' },
          { name: article.title },
        ]}
      />

      <section className="section-shell bg-[#050B18]">
        <div className="container-xl grid lg:grid-cols-12 gap-10 items-start">
          <article className="lg:col-span-8 glass-panel rounded-3xl p-6 sm:p-10 space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl font-bold text-white">{section.heading}</h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-[#94A3B8] leading-relaxed">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2.5 pt-2">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-white/90">
                        <CheckCircle2 className="w-4 h-4 text-[#00D9FF] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <Link href="/insights" className="cta-secondary">
                <ArrowLeft className="w-4 h-4" />
                Back to Insights
              </Link>
              <Link href={`/${article.relatedServiceSlug}`} className="cta-primary">
                Explore {article.relatedServiceLabel}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </article>

          <aside className="lg:col-span-4 space-y-6">
            <div className="glass-panel rounded-2xl p-6 space-y-4">
              <p className="font-mono text-xs uppercase tracking-wider text-[#00D9FF]">
                Need Guidance?
              </p>
              <h3 className="text-xl font-bold text-white">
                Discuss Your Business Requirements
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                Get practical advice tailored to your team size, industry workflow, and budget.
              </p>
              <Link href="/contact" className="cta-primary w-full">
                Request Free Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="glass-panel rounded-2xl p-6 space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-[#00D9FF]">
                Related Service
              </p>
              <Link
                href={`/${article.relatedServiceSlug}`}
                className="block text-base font-bold text-white hover:text-[#00D9FF] transition-colors"
              >
                {article.relatedServiceLabel} →
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <CTASection />
    </>
  );
}
