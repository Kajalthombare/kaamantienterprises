import Link from 'next/link';
import { type LucideIcon, ArrowRight, CheckCircle } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CTASection } from '@/components/ui/CTASection';

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface Step {
  title: string;
  description: string;
}

interface ServiceDetailProps {
  title: string;
  heroSubtitle: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  features: Feature[];
  useCasesTitle: string;
  useCasesIntro: string;
  useCases: string[];
  approach: Step[];
  mainIcon: LucideIcon;
}

export function ServiceDetailLayout({
  title,
  heroSubtitle,
  overviewTitle,
  overviewParagraphs,
  features,
  useCasesTitle,
  useCasesIntro,
  useCases,
  approach,
  mainIcon: MainIcon,
}: ServiceDetailProps) {
  return (
    <>
      <PageHero
        title={title}
        subtitle={heroSubtitle}
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Services', href: '/services' },
          { name: title },
        ]}
      />

      {/* Overview */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="section-label">Overview</p>
              <h2 className="section-title">{overviewTitle}</h2>
              <div className="space-y-4 text-grey-text leading-relaxed">
                {overviewParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/contact" className="btn-primary">
                  Discuss Your Requirements <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>
            <div className="bg-grey-bg rounded-2xl p-12 flex items-center justify-center min-h-[300px]">
              <MainIcon className="w-32 h-32 text-royal/15" />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-grey-bg">
        <div className="container-max">
          <SectionHeader
            label="Capabilities"
            title="What's Included"
            subtitle="Key features and capabilities that make our solution comprehensive and effective."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="card">
                <div className="w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-royal" />
                </div>
                <h3 className="text-lg font-bold text-navy mb-2">{feature.title}</h3>
                <p className="text-sm text-grey-text leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="section-label">Who It&apos;s For</p>
              <h2 className="section-title">{useCasesTitle}</h2>
              <p className="text-grey-text leading-relaxed mb-6">{useCasesIntro}</p>
              <ul className="space-y-3">
                {useCases.map((uc) => (
                  <li key={uc} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-cyan shrink-0 mt-0.5" />
                    <span className="text-charcoal text-sm">{uc}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="bg-grey-bg rounded-2xl p-8">
                <p className="section-label">Our Approach</p>
                <h3 className="text-xl font-bold text-navy mb-6">How We Deliver</h3>
                <div className="space-y-6">
                  {approach.map((step, i) => (
                    <div key={step.title} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-royal text-white flex items-center justify-center font-bold text-sm shrink-0">
                        {i + 1}
                      </div>
                      <div>
                        <h4 className="font-semibold text-navy mb-1">{step.title}</h4>
                        <p className="text-sm text-grey-text">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Get Started?"
        subtitle="Tell us about your requirements and we'll show you how we can help."
        buttonText="Request a Free Consultation"
      />
    </>
  );
}
