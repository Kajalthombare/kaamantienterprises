import Link from 'next/link';
import { Mail, Phone, MapPin, Linkedin, Instagram } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { servicesList } from '@/data/services';

const companyLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'InvenPro Platform', href: '/invenpro' },
  { name: 'Portfolio & Case Studies', href: '/portfolio' },
  { name: 'Insights & Guides', href: '/insights' },
  { name: 'Contact Us', href: '/contact' },
];

export function Footer() {
  return (
    <footer className="bg-[#050B18] border-t border-white/10 text-white">
      <div className="container-xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-[#0B1628] border border-[#00D9FF]/35 flex items-center justify-center">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00D9FF]" />
              </span>
              <span className="font-display text-xl font-bold tracking-tight">
                <span className="text-white">Kaamanti</span>{' '}
                <span className="text-[#00D9FF]">Enterprises</span>
              </span>
            </Link>
            <p className="text-sm text-[#94A3B8] leading-relaxed max-w-sm">
              IT solutions, custom software development, InvenPro inventory software, and business automation partner serving Panvel, Navi Mumbai, Mumbai, and businesses across India.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kaamanti Enterprises on LinkedIn"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-[#00D9FF] hover:border-[#00D9FF]/40 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kaamanti Enterprises on Instagram"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#94A3B8] hover:text-[#00D9FF] hover:border-[#00D9FF]/40 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-[#00D9FF] mb-5">
              Navigation
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#94A3B8] hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-[#00D9FF] mb-5">
              Services
            </h3>
            <ul className="space-y-3">
              {servicesList.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/${service.slug}`}
                    className="text-sm text-[#94A3B8] hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-[#00D9FF] mb-5">
              Get in Touch
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-3 text-sm text-[#94A3B8] hover:text-[#00D9FF] transition-colors"
                >
                  <Mail className="w-4 h-4 mt-0.5 shrink-0 text-[#00D9FF]" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-start gap-3 text-sm text-[#94A3B8] hover:text-[#00D9FF] transition-colors"
                >
                  <Phone className="w-4 h-4 mt-0.5 shrink-0 text-[#00D9FF]" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-[#94A3B8]">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#00D9FF]" />
                <span>
                  {siteConfig.location.city}, {siteConfig.location.region}, {siteConfig.location.state} – {siteConfig.location.postalCode}
                </span>
              </li>
              <li className="text-xs text-[#94A3B8]/80 pl-7">
                {siteConfig.businessHours}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 pt-8 pb-12 sm:pb-4 lg:pb-0 sm:pr-16 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#94A3B8]">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="text-xs text-[#94A3B8] hover:text-[#00D9FF] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-xs text-[#94A3B8] hover:text-[#00D9FF] transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
