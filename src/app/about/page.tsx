import type { Metadata } from 'next';
import { Target, Lightbulb, Users, Award, Handshake, RefreshCw, Eye, Rocket } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CTASection } from '@/components/ui/CTASection';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Kaamanti Enterprises — an IT solutions and software development company helping businesses simplify operations through customised technology.',
};

const values = [
  { icon: Lightbulb, title: 'Innovation', description: 'We embrace modern technologies and creative thinking to solve complex business challenges.' },
  { icon: Award, title: 'Quality', description: 'Every solution we deliver is built to the highest standards of performance, security and reliability.' },
  { icon: Target, title: 'Client Focus', description: 'Your business goals drive every decision we make, from planning to deployment.' },
  { icon: Handshake, title: 'Integrity', description: 'Transparent communication, honest timelines and no hidden costs — that is how we work.' },
  { icon: Users, title: 'Collaboration', description: 'We work as an extension of your team, ensuring alignment at every stage of the project.' },
  { icon: RefreshCw, title: 'Adaptability', description: 'Business needs change, and our solutions are built to evolve with your requirements.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Kaamanti Enterprises"
        subtitle="Building technology that solves real business problems."
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'About Us' }]}
      />

      {/* Company Story */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="section-label">Our Story</p>
              <h2 className="section-title">Building Technology That Solves Real Problems</h2>
              <div className="space-y-4 text-grey-text leading-relaxed">
                <p>
                  Kaamanti Enterprises was founded with a clear mission: to bridge the gap between what businesses need and what technology can deliver. Too often, companies struggle with software that doesn&apos;t fit their workflows, systems that don&apos;t talk to each other, and tools that create more problems than they solve.
                </p>
                <p>
                  We take a different approach. Before writing a single line of code, we invest time in understanding your business — your processes, your challenges, your goals. This business-first thinking, combined with strong engineering capabilities, allows us to build solutions that actually work in the real world.
                </p>
                <p>
                  From custom software and inventory management systems to business dashboards and digital transformation consulting, we provide the technology backbone that modern businesses need to operate efficiently, make better decisions and grow sustainably.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-5">
              {[
                { icon: Target, label: 'Business-First Approach', desc: 'Understanding before building' },
                { icon: Rocket, label: 'Modern Technology', desc: 'Scalable, secure solutions' },
                { icon: Users, label: 'Collaborative Process', desc: 'Your team, our expertise' },
                { icon: Eye, label: 'Transparent Delivery', desc: 'Clear communication always' },
              ].map((item) => (
                <div key={item.label} className="p-5 rounded-xl border border-grey-border text-center hover:shadow-lg hover:border-royal/20 transition-all duration-300">
                  <item.icon className="w-8 h-8 text-royal mx-auto mb-3" />
                  <h3 className="text-sm font-bold text-navy mb-1">{item.label}</h3>
                  <p className="text-xs text-grey-text">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-grey-bg">
        <div className="container-max">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            <div className="card border-t-4 border-t-royal">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-royal mb-4">Our Mission</h3>
              <p className="text-2xl font-bold text-navy leading-snug mb-4">
                To empower businesses with practical, scalable technology solutions that simplify operations and drive growth.
              </p>
              <p className="text-grey-text leading-relaxed">
                We believe technology should be an enabler, not a burden. Our mission is to make powerful software accessible to businesses of all sizes, helping them compete, grow and succeed in a digital world.
              </p>
            </div>
            <div className="card border-t-4 border-t-cyan">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-cyan mb-4">Our Vision</h3>
              <p className="text-2xl font-bold text-navy leading-snug mb-4">
                To become India&apos;s most trusted technology partner for businesses seeking digital transformation.
              </p>
              <p className="text-grey-text leading-relaxed">
                We envision a future where every business, regardless of size, has access to custom technology solutions that are built for their specific needs — not generic products that require compromises.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionHeader
            label="Our Values"
            title="What Guides Everything We Do"
            subtitle="Our core values shape how we work, how we build and how we serve our clients."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value) => (
              <div key={value.title} className="card">
                <div className="w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center mb-5">
                  <value.icon className="w-6 h-6 text-royal" />
                </div>
                <h3 className="text-lg font-bold text-navy mb-2">{value.title}</h3>
                <p className="text-sm text-grey-text leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Work With Us?"
        subtitle="Let's discuss how we can help your business grow with the right technology."
        buttonText="Get in Touch"
      />
    </>
  );
}
