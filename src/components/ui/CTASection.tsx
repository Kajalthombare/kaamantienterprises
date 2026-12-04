import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { siteConfig } from '@/config/site';

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
}

export function CTASection({
  title = 'Ready to Engineer a Better System for Your Business?',
  subtitle = 'Tell us what is slowing your team down — manual billing, disconnected spreadsheets, or an outdated website — and get a clear, practical technical plan.',
  buttonText = 'Get a Free Consultation',
  buttonHref = '/contact',
}: CTASectionProps) {
  return (
    <section className="section-shell bg-[#050B18] border-t border-white/10 overflow-hidden">
      <div className="container-xl">
        <div className="relative rounded-3xl glass-panel p-8 sm:p-12 lg:p-16 text-center overflow-hidden">
          <div
            className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[560px] h-[280px] rounded-full opacity-25 blur-3xl"
            style={{ background: 'radial-gradient(circle, #00D9FF 0%, #2563EB 50%, transparent 72%)' }}
          />
          <div className="relative z-10 max-w-3xl mx-auto">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#00D9FF] mb-4">
              Start a Conversation
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-tight mb-5">
              {title}
            </h2>
            <p className="text-base sm:text-lg text-[#94A3B8] max-w-2xl mx-auto mb-8 leading-relaxed">
              {subtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href={buttonHref} className="cta-primary w-full sm:w-auto">
                {buttonText}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a href={siteConfig.phoneHref} className="cta-secondary w-full sm:w-auto">
                <Phone className="w-4 h-4 text-[#00D9FF]" />
                Call {siteConfig.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
