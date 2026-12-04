import Link from 'next/link';
import {
  ArrowRight,
  Settings,
  Target,
  Layers,
  Monitor,
  Headphones,
  IndianRupee,
  CheckCircle2,
} from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard } from '@/components/ui/TiltCard';
import { CTASection } from '@/components/ui/CTASection';
import { JsonLd, breadcrumbSchema, localBusinessSchema } from '@/components/seo/JsonLd';

export const metadata = createPageMetadata({
  title: 'About Kaamanti Enterprises | IT Solutions Partner in Navi Mumbai',
  description:
    'Learn how Kaamanti Enterprises helps small and medium businesses, startups, manufacturers, and retailers simplify operations with practical software and web solutions.',
  path: '/about',
  keywords: [
    'IT solutions company in Navi Mumbai',
    'Custom software development company in Mumbai',
    'Website developer in Panvel',
  ],
});

const strengths = [
  {
    icon: Settings,
    title: 'Customised Development',
    description:
      'Every application and website is structured around your actual operational requirements rather than forcing generic template compromises.',
  },
  {
    icon: Target,
    title: 'Business-Focused Approach',
    description:
      'We evaluate workflows, bottlenecks, and conversion goals first so technology serves measurable operational clarity.',
  },
  {
    icon: Layers,
    title: 'Scalable Architecture',
    description:
      'Built on TypeScript, modern React/Next.js, and edge-ready APIs so new branches, users, and modules integrate cleanly.',
  },
  {
    icon: Monitor,
    title: 'User-Friendly Applications',
    description:
      'Interfaces designed for fast daily adoption by store counters, billing staff, field teams, and founders alike.',
  },
  {
    icon: Headphones,
    title: 'Reliable Support',
    description:
      'Direct communication, clear documentation, and dependable post-launch support without slow ticket queues.',
  },
  {
    icon: IndianRupee,
    title: 'Cost-Effective Digital Solutions',
    description:
      'Focused scope planning and lean edge architecture designed to deliver lasting capability at practical SME budgets.',
  },
];

const audiences = [
  'Small and medium businesses upgrading from manual Excel and paper workflows',
  'Startups needing an authoritative product website or custom web MVP',
  'Retailers and wholesalers requiring real-time stock, supplier, and billing visibility',
  'Manufacturing companies coordinating raw material, production, and dispatch logs',
  'Construction and infrastructure firms presenting capabilities for tender audiences',
  'Organisations seeking practical digital transformation without bloated consulting overhead',
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ]}
      />

      <PageHero
        badge="About Us"
        title="Technology That Solves Real Operational Challenges."
        subtitle="Kaamanti Enterprises partners with growing businesses across Panvel, Navi Mumbai, Mumbai, and India to build practical, dependable digital systems."
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'About' }]}
      />

      {/* Story & Who We Serve */}
      <section className="section-shell bg-[#050B18]">
        <div className="container-xl grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D9FF]">
              Our Positioning
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              Bridging Business Operations and Modern Engineering
            </h2>
            <div className="space-y-4 text-[#94A3B8] leading-relaxed">
              <p>
                Many growing businesses get stuck between two extremes: off-the-shelf software that does not match how their team actually works, or overcomplicated agency proposals that stretch timelines and budgets without solving core operational problems.
              </p>
              <p>
                Kaamanti Enterprises focuses on practical engineering. Whether building an institutional corporate website, deploying our InvenPro inventory and billing platform, or engineering a bespoke operational dashboard, we start by understanding how work flows through your organisation.
              </p>
              <p>
                The result is clean, fast, maintainable technology your team can use confidently every day — backed by transparent communication from initial discovery through ongoing support.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link href="/contact" className="cta-primary">
                Discuss Your Project
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/portfolio" className="cta-secondary">
                Explore Completed Work
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00D9FF] mb-3">
              Who We Work With
            </p>
            <h3 className="text-xl font-bold text-white mb-5">
              Industries &amp; Teams We Support
            </h3>
            <ul className="space-y-3.5">
              {audiences.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/90">
                  <CheckCircle2 className="w-4 h-4 text-[#00D9FF] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-shell bg-[#0B1628]/55 border-y border-white/10">
        <div className="container-xl grid md:grid-cols-2 gap-6">
          <TiltCard className="p-7 sm:p-9 border-t-2 border-t-[#00D9FF]">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00D9FF] mb-3">
              Our Mission
            </p>
            <h2 className="text-2xl font-bold text-white mb-4 leading-snug">
              Empower businesses with practical, scalable software and digital systems that simplify daily operations.
            </h2>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              We focus on building software that staff genuinely enjoy using — reducing manual errors, saving hours every week, and helping founders see their business clearly.
            </p>
          </TiltCard>

          <TiltCard className="p-7 sm:p-9 border-t-2 border-t-[#2563EB]">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
              Our Vision
            </p>
            <h2 className="text-2xl font-bold text-white mb-4 leading-snug">
              Be a trusted long-term technology partner for SMEs and growth-focused enterprises across India.
            </h2>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              We believe modern web architecture, automation, and clean product engineering should be accessible to growing companies without enterprise-level bloat.
            </p>
          </TiltCard>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="section-shell bg-[#050B18]">
        <div className="container-xl">
          <SectionHeader
            label="Why Kaamanti"
            title="Six Pillars Behind Every Deliverable"
            subtitle="Principles that guide how we architect, design, and support client engagements."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {strengths.map((item) => {
              const Icon = item.icon;
              return (
                <TiltCard key={item.title} className="p-6 sm:p-7">
                  <div className="w-11 h-11 rounded-xl bg-[#00D9FF]/10 border border-[#00D9FF]/30 text-[#00D9FF] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">{item.description}</p>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
