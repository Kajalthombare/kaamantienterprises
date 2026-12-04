import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface PageHeroProps {
  badge?: string;
  title: string;
  subtitle?: string;
  breadcrumbs: { name: string; href?: string }[];
}

export function PageHero({ badge, title, subtitle, breadcrumbs }: PageHeroProps) {
  return (
    <section className="relative pt-32 pb-16 sm:pt-36 sm:pb-20 overflow-hidden bg-[#050B18] border-b border-white/10 tech-grid">
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[420px] rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(0,217,255,0.35) 0%, rgba(37,99,235,0.22) 45%, transparent 72%)' }}
      />
      <div className="container-xl px-4 sm:px-6 lg:px-8 relative z-10">
        <nav className="flex flex-wrap items-center gap-1.5 mb-6" aria-label="Breadcrumb">
          {breadcrumbs.map((crumb, i) => (
            <span key={crumb.name} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8]/60" />}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="text-xs sm:text-sm text-[#94A3B8] hover:text-[#00D9FF] transition-colors"
                >
                  {crumb.name}
                </Link>
              ) : (
                <span className="text-xs sm:text-sm text-white font-medium">
                  {crumb.name}
                </span>
              )}
            </span>
          ))}
        </nav>

        {badge && (
          <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-mono uppercase tracking-[0.16em] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00D9FF]" />
            {badge}
          </p>
        )}

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4 max-w-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="text-base sm:text-lg text-[#94A3B8] max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
