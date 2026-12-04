import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Page Not Found',
  description: 'The requested page could not be found on Kaamanti Enterprises.',
  path: '/404',
  noIndex: true,
});

export default function NotFound() {
  return (
    <section className="relative min-h-[82vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-28 pb-20 overflow-hidden bg-[#050B18] tech-grid">
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #00D9FF 0%, #2563EB 45%, transparent 72%)' }}
      />
      <div className="relative z-10 max-w-xl mx-auto text-center glass-panel rounded-3xl p-8 sm:p-12">
        <div className="w-14 h-14 rounded-2xl glass-pill flex items-center justify-center mx-auto mb-6">
          <Compass className="w-7 h-7" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#00D9FF] mb-3">
          Error 404
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          This route does not exist.
        </h1>
        <p className="text-[#94A3B8] leading-relaxed mb-8">
          The page you are looking for may have moved to a cleaner URL or no longer exists. Explore our core services, InvenPro platform, or get in touch directly.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/" className="cta-primary w-full sm:w-auto">
            <ArrowLeft className="w-4 h-4" />
            Back to Homepage
          </Link>
          <Link href="/contact" className="cta-secondary w-full sm:w-auto">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
