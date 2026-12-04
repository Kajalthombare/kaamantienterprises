import { createPageMetadata } from '@/lib/metadata';
import { siteConfig } from '@/config/site';
import { PageHero } from '@/components/ui/PageHero';

export const metadata = createPageMetadata({
  title: 'Privacy Policy',
  description: 'Privacy Policy for Kaamanti Enterprises website and enquiry handling.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        badge="Legal"
        title="Privacy Policy"
        subtitle="How Kaamanti Enterprises collects, uses, and safeguards enquiry information submitted through this website."
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Privacy Policy' }]}
      />

      <section className="section-shell bg-[#050B18]">
        <div className="container-xl max-w-4xl glass-panel rounded-3xl p-6 sm:p-10 space-y-6 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-white mb-2">1. Information We Collect</h2>
            <p>
              When you submit a consultation, demo, or quote enquiry on {siteConfig.name}, we collect only the contact and project details you voluntarily provide — such as your name, company name, email address, phone/WhatsApp number, service interest, estimated budget, and project description.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white mb-2">2. How We Use Information</h2>
            <p>
              Submitted details are used solely to review your enquiry, prepare technical recommendations or quotes, schedule demos of products such as InvenPro, and communicate directly with you regarding your project. We do not sell, rent, or trade your personal contact information with third parties.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white mb-2">3. Security &amp; Spam Protection</h2>
            <p>
              Our enquiry endpoint applies server-side input validation, sanitisation, and IP-based rate limiting to prevent abuse and protect service availability. All website traffic is served over HTTPS.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white mb-2">4. Analytics</h2>
            <p>
              If optional website analytics are enabled by the site administrator, aggregated usage data is used solely to improve site performance, usability, and search accessibility.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white mb-2">5. Contact for Privacy Requests</h2>
            <p>
              To request correction or deletion of enquiry records you have shared with us, please email{' '}
              <a href={`mailto:${siteConfig.email}`} className="text-[#00D9FF] hover:underline">
                {siteConfig.email}
              </a>{' '}
              or call{' '}
              <a href={siteConfig.phoneHref} className="text-[#00D9FF] hover:underline">
                {siteConfig.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
