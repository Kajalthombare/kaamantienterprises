import Link from 'next/link';

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
}

export function CTASection({
  title = "Let's Build Something That Moves Your Business Forward.",
  subtitle = "Share your business challenge with us and discover how the right technology can transform your operations.",
  buttonText = "Get a Free Consultation",
  buttonHref = "/contact",
}: CTASectionProps) {
  return (
    <section style={{ background: 'linear-gradient(135deg, #101D35 0%, #1a2d4d 40%, #182844 60%, #101D35 100%)' }}>
      <div className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h2
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight mb-5 max-w-3xl mx-auto"
            style={{ color: '#ffffff' }}
          >
            {title}
          </h2>
          <p
            className="text-lg max-w-xl mx-auto mb-8 leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.7)' }}
          >
            {subtitle}
          </p>
          <Link
            href={buttonHref}
            className="inline-flex items-center justify-center px-8 py-4 font-semibold rounded-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 text-sm tracking-wide"
            style={{ backgroundColor: '#ffffff', color: '#101D35' }}
          >
            {buttonText}
          </Link>
        </div>
      </div>
    </section>
  );
}
