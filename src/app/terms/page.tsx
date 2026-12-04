import { createPageMetadata } from '@/lib/metadata';
import { siteConfig } from '@/config/site';
import { PageHero } from '@/components/ui/PageHero';

export const metadata = createPageMetadata({
  title: 'Terms of Service',
  description: 'Terms of Service governing use of the Kaamanti Enterprises website.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        badge="Legal"
        title="Terms of Service"
        subtitle="Terms governing access to and use of the Kaamanti Enterprises corporate website."
        breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Terms of Service' }]}
      />

      <section className="section-shell bg-[#050B18]">
        <div className="container-xl max-w-4xl glass-panel rounded-3xl p-6 sm:p-10 space-y-6 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-white mb-2">1. Website Purpose</h2>
            <p>
              This website provides general information regarding IT solutions, website development, custom software engineering, workflow automation, and the InvenPro platform offered by {siteConfig.name}. Specific project scope, timelines, pricing, and deliverables are governed exclusively by separate written proposals or client agreements.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white mb-2">2. Intellectual Property</h2>
            <p>
              All website content, custom software interfaces, text, graphics, and brand marks displayed on this site belong to {siteConfig.name} or respective showcased project owners and may not be copied or redistributed without written permission.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white mb-2">3. Acceptable Use</h2>
            <p>
              You agree not to misuse the enquiry forms, attempt automated scraping or denial-of-service requests against our endpoints, or submit unlawful or deceptive content.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white mb-2">4. External Links</h2>
            <p>
              Links to completed external client sites or social profiles (such as LinkedIn and Instagram) are provided for reference. {siteConfig.name} is not responsible for third-party platform availability or external content changes.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white mb-2">5. Contact</h2>
            <p>
              Questions regarding these terms may be directed to{' '}
              <a href={`mailto:${siteConfig.email}`} className="text-[#00D9FF] hover:underline">
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
