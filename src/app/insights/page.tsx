import Link from 'next/link';
import { BookOpen, ArrowRight } from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { insightsArticles } from '@/data/insights';
import { PageHero } from '@/components/ui/PageHero';
import { TiltCard } from '@/components/ui/TiltCard';
import { CTASection } from '@/components/ui/CTASection';
import { JsonLd, breadcrumbSchema } from '@/components/seo/JsonLd';

export const metadata = createPageMetadata({
  title: 'Insights & Guides on Software, Websites & Automation',
  description:
    'Practical guides for Indian small and medium businesses on inventory management software, website development costs, business automation, and technical SEO.',
  path: '/insights',
  keywords: [
    'Inventory management software for small businesses',
    'Website development cost in India',
    'Business automation solutions in India',
    'SEO-friendly website development',
  ],
});

export default function InsightsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights' },
        ])}
      />

      <PageHero
        badge="Insights & Guides"
        title="Practical Technology Insights for Growing Businesses"
        subtitle="Clear, straightforward guides to help founders and managers evaluate websites, custom software, inventory tools, and workflow automation."
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Insights' }]}
      />

      <section className="section-shell bg-[#050B18]">
        <div className="container-xl grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {insightsArticles.map((article) => (
            <TiltCard key={article.slug} className="p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-mono mb-3">
                  <span className="text-[#00D9FF]">{article.category}</span>
                  <span className="text-[#94A3B8]">{article.readTime}</span>
                </div>

                <h2 className="text-xl font-bold text-white mb-3 leading-snug">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="hover:text-[#00D9FF] transition-colors"
                  >
                    {article.title}
                  </Link>
                </h2>

                <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
                  {article.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="font-mono text-[11px] text-[#94A3B8]">
                  {article.publishedDate}
                </span>
                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00D9FF] hover:gap-2.5 transition-all"
                >
                  <BookOpen className="w-4 h-4" />
                  Read Guide
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
