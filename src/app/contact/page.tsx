import { Suspense } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  Linkedin,
  Instagram,
} from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { siteConfig } from '@/config/site';
import { PageHero } from '@/components/ui/PageHero';
import { ContactFormClientWrapper } from '@/components/ui/ContactFormClientWrapper';
import { JsonLd, breadcrumbSchema, localBusinessSchema } from '@/components/seo/JsonLd';

export const metadata = createPageMetadata({
  title: 'Contact Kaamanti Enterprises — Free Consultation & Quote',
  description:
    'Contact Kaamanti Enterprises in Panvel / Navi Mumbai for custom software, website development, InvenPro inventory demos, or business automation quotes.',
  path: '/contact',
  keywords: [
    'Contact Kaamanti Enterprises',
    'Website developer in Panvel',
    'IT solutions company in Navi Mumbai',
    'InvenPro demo request',
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />

      <PageHero
        badge="Start a Project"
        title="Let's Discuss Your Business Solution"
        subtitle="Share your requirements for a website, custom application, InvenPro demo, or workflow automation project. We reply within one business day."
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Contact' }]}
      />

      <section className="section-shell bg-[#050B18]">
        <div className="container-xl grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="glass-panel rounded-2xl p-6 space-y-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#00D9FF] mb-1">
                  Direct Channels
                </p>
                <h2 className="text-2xl font-bold text-white">Reach Us Directly</h2>
              </div>

              <div className="space-y-4">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#050B18]/80 border border-white/10 hover:border-[#00D9FF]/40 transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#00D9FF] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-mono uppercase text-[#94A3B8]">Click to Email</p>
                    <p className="text-sm font-semibold text-white">{siteConfig.email}</p>
                  </div>
                </a>

                <a
                  href={siteConfig.phoneHref}
                  className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#050B18]/80 border border-white/10 hover:border-[#00D9FF]/40 transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#00D9FF] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-mono uppercase text-[#94A3B8]">Click to Call</p>
                    <p className="text-sm font-semibold text-white">{siteConfig.phoneDisplay}</p>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hello%20Kaamanti%20Enterprises%2C%20I%20would%20like%20to%20request%20a%20consultation.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#050B18]/80 border border-white/10 hover:border-[#25D366]/50 transition-colors"
                >
                  <MessageCircle className="w-5 h-5 text-[#25D366] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-mono uppercase text-[#94A3B8]">WhatsApp Enquiry</p>
                    <p className="text-sm font-semibold text-white">Chat on WhatsApp</p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#050B18]/80 border border-white/10">
                  <MapPin className="w-5 h-5 text-[#00D9FF] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-mono uppercase text-[#94A3B8]">Service Location</p>
                    <p className="text-sm font-semibold text-white">
                      {siteConfig.location.city}, {siteConfig.location.region}, {siteConfig.location.state} – {siteConfig.location.postalCode}
                    </p>
                    <p className="text-xs text-[#94A3B8] mt-0.5">
                      Serving Panvel, Navi Mumbai, Mumbai &amp; businesses across India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#050B18]/80 border border-white/10">
                  <Clock className="w-5 h-5 text-[#00D9FF] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-mono uppercase text-[#94A3B8]">Business Hours</p>
                    <p className="text-sm font-semibold text-white">{siteConfig.businessHours}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white hover:border-[#00D9FF]/40 transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-[#00D9FF]" />
                  LinkedIn
                </a>
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white hover:border-[#00D9FF]/40 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#00D9FF]" />
                  Instagram
                </a>
              </div>
            </div>
          </div>

          {/* Quote & Consultation Form */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 lg:p-10">
            <p className="font-mono text-xs uppercase tracking-wider text-[#00D9FF] mb-2">
              Request a Quote / Demo
            </p>
            <h2 className="text-2xl font-bold text-white mb-6">
              Tell Us About Your Project
            </h2>
            <Suspense fallback={<div className="text-sm text-[#94A3B8]">Loading form...</div>}>
              <ContactFormClientWrapper />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
