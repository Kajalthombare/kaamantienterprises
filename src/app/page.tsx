import Link from 'next/link';
import {
  ArrowRight,
  Settings,
  Target,
  Layers,
  Monitor,
  Headphones,
  IndianRupee,
  BookOpen,
} from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { HeroSection } from '@/components/home/HeroSection';
import { BentoServicesSection } from '@/components/home/BentoServicesSection';
import { InvenProLaptop3D } from '@/components/product/InvenProLaptop3D';
import { PortfolioShowcaseSection } from '@/components/home/PortfolioShowcaseSection';
import { ScrollProcessTimeline } from '@/components/home/ScrollProcessTimeline';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard } from '@/components/ui/TiltCard';
import { CTASection } from '@/components/ui/CTASection';
import { insightsArticles } from '@/data/insights';
import { JsonLd, localBusinessSchema } from '@/components/seo/JsonLd';

export const metadata = createPageMetadata({
  title: 'IT Solutions, Custom Software & Website Development Company in Navi Mumbai',
  description:
    'Kaamanti Enterprises builds intelligent websites, custom business software, InvenPro inventory management, and workflow automation for SMEs and startups in Panvel, Navi Mumbai, and India.',
  path: '/',
  keywords: [
    'Website development company in Navi Mumbai',
    'Website developer in Panvel',
    'Custom software development company in Mumbai',
    'IT solutions company in Navi Mumbai',
    'Inventory management software for small businesses',
    'Business automation solutions in India',
  ],
});

const aboutPillars = [
  {
    icon: Settings,
    title: 'Customised Development',
    description:
      'Software and websites engineered around your exact pricing, inventory, and approval workflows.',
  },
  {
    icon: Target,
    title: 'Business-Focused Approach',
    description:
      'We solve operational friction and conversion bottlenecks before writing a single line of code.',
  },
  {
    icon: Layers,
    title: 'Scalable Architecture',
    description:
      'Clean TypeScript and modular cloud architecture built to grow alongside new branches and users.',
  },
  {
    icon: Monitor,
    title: 'User-Friendly Applications',
    description:
      'Intuitive interfaces your billing clerks, managers, and clients can navigate without long training.',
  },
  {
    icon: Headphones,
    title: 'Reliable Support',
    description:
      'Responsive post-launch maintenance, team onboarding, and direct technical assistance when needed.',
  },
  {
    icon: IndianRupee,
    title: 'Cost-Effective Digital Solutions',
    description:
      'Practical scope planning and modern edge hosting that deliver strong capability without bloated overhead.',
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={localBusinessSchema()} />

      {/* 1. Interactive 3D Hero */}
      <HeroSection />

      {/* 2. Interactive Bento Services */}
      <BentoServicesSection />

      {/* 3. Featured Product — InvenPro */}
      <section className="section-shell bg-[#0B1628]/55 border-y border-white/10">
        <div className="container-xl">
          <InvenProLaptop3D />
        </div>
      </section>

      {/* 4. Portfolio & Case Studies */}
      <PortfolioShowcaseSection />

      {/* 5. About Kaamanti Enterprises */}
      <section className="section-shell bg-[#050B18]">
        <div className="container-xl">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-[#00D9FF] mb-3">
                About Kaamanti Enterprises
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-5">
                A Practical Technology Partner for Growing Businesses.
              </h2>
              <p className="text-[#94A3B8] leading-relaxed mb-6">
                Based in Panvel, Navi Mumbai, Kaamanti Enterprises partners with startups, retailers, wholesalers, manufacturers, and infrastructure firms to turn daily operational bottlenecks into dependable digital systems.
              </p>
              <Link href="/about" className="cta-secondary">
                Learn About Our Approach
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {aboutPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <TiltCard key={pillar.title} className="p-5 sm:p-6">
                    <div className="w-10 h-10 rounded-xl bg-[#00D9FF]/10 border border-[#00D9FF]/25 text-[#00D9FF] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-white mb-2">{pillar.title}</h3>
                    <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                      {pillar.description}
                    </p>
                  </TiltCard>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Animated 7-Step Process Timeline */}
      <ScrollProcessTimeline />

      {/* 7. Insights Preview */}
      <section className="section-shell bg-[#050B18]">
        <div className="container-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <SectionHeader
                label="Insights & Guides"
                title="Practical Perspectives on Software & Growth"
                subtitle="Clear guides for business owners evaluating websites, custom software, inventory tools, and automation."
                align="left"
              />
            </div>
            <Link href="/insights" className="cta-secondary shrink-0 self-start md:self-end mb-2">
              Browse All Insights
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {insightsArticles.slice(0, 3).map((article) => (
              <TiltCard key={article.slug} className="p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#00D9FF] mb-3">
                    <span>{article.category}</span>
                    <span className="text-[#94A3B8]">{article.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3 leading-snug">
                    <Link href={`/insights/${article.slug}`} className="hover:text-[#00D9FF] transition-colors">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
                    {article.excerpt}
                  </p>
                </div>

                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#00D9FF] transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-[#00D9FF]" />
                  Read Article
                </Link>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Conversion CTA */}
      <CTASection />
    </>
  );
}
