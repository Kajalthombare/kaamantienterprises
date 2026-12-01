import Link from 'next/link';
import { Mail, Phone, Linkedin, Instagram } from 'lucide-react';

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Solutions', href: '/solutions' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Contact', href: '/contact' },
];

const serviceLinks = [
  { name: 'Custom Software', href: '/services/custom-software-development' },
  { name: 'Inventory Management', href: '/services/inventory-management' },
  { name: 'Billing & Automation', href: '/services/billing-automation' },
  { name: 'Web Development', href: '/services/website-development' },
  { name: 'Dashboard Solutions', href: '/services/dashboard-data-solutions' },
  { name: 'Digital Consulting', href: '/services/digital-transformation' },
];

export function Footer() {
  return (
    <footer style={{ backgroundColor: '#101D35' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-1 mb-4">
              <span className="text-xl font-bold" style={{ color: '#ffffff' }}>Kaamanti</span>
              <span className="text-xl font-bold" style={{ color: '#20C5D7' }}>Enterprises</span>
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Turning Business Challenges Into Digital Solutions.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/in/kaamanti-enterprises-65b412452/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors hover:text-[#20C5D7]"
                style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: '#ffffff' }}
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/kaamanti_enterprises/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors hover:text-[#20C5D7]"
                style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: '#ffffff' }}
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-5" style={{ color: '#ffffff' }}>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-[#20C5D7]"
                    style={{ color: 'rgba(255,255,255,0.6)' }}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-5" style={{ color: '#ffffff' }}>
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-[#20C5D7]"
                    style={{ color: 'rgba(255,255,255,0.6)' }}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-5" style={{ color: '#ffffff' }}>
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:kaamanti22@gmail.com"
                  className="flex items-start gap-3 text-sm transition-colors hover:text-[#20C5D7]"
                  style={{ color: 'rgba(255,255,255,0.6)' }}
                >
                  <Mail className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>kaamanti22@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+918169415273"
                  className="flex items-start gap-3 text-sm transition-colors hover:text-[#20C5D7]"
                  style={{ color: 'rgba(255,255,255,0.6)' }}
                >
                  <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>+91 81694 15273</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/kaamanti-enterprises-65b412452/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm transition-colors hover:text-[#20C5D7]"
                  style={{ color: 'rgba(255,255,255,0.6)' }}
                >
                  <Linkedin className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/kaamanti_enterprises/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm transition-colors hover:text-[#20C5D7]"
                  style={{ color: 'rgba(255,255,255,0.6)' }}
                >
                  <Instagram className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>Instagram</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 pb-12 sm:pb-4 lg:pb-0 sm:pr-16" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
              © {new Date().getFullYear()} Kaamanti Enterprises. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/contact" className="text-xs transition-colors hover:text-[#20C5D7]" style={{ color: 'rgba(255,255,255,0.4)' }}>
                Privacy Policy
              </Link>
              <Link href="/contact" className="text-xs transition-colors hover:text-[#20C5D7]" style={{ color: 'rgba(255,255,255,0.4)' }}>
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
