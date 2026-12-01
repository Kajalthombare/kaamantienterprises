'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown } from 'lucide-react';

const services = [
  { name: 'Custom Software Development', href: '/services/custom-software-development' },
  { name: 'Inventory Management Solutions', href: '/services/inventory-management' },
  { name: 'Billing & Business Automation', href: '/services/billing-automation' },
  { name: 'Website Development', href: '/services/website-development' },
  { name: 'Dashboard & Data Solutions', href: '/services/dashboard-data-solutions' },
  { name: 'Digital Transformation Consulting', href: '/services/digital-transformation' },
];

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services', hasDropdown: true },
  { name: 'Solutions', href: '/solutions' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Contact', href: '/contact' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${
        isScrolled ? 'shadow-md' : 'shadow-sm'
      }`}
    >
      <div className="container-max">
        <nav className="flex items-center justify-between h-[72px] px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1 shrink-0">
            <span className="text-xl font-bold tracking-tight text-[#101D35]">
              Kaamanti
            </span>
            <span className="text-xl font-bold tracking-tight text-[#20C5D7]">
              Enterprises
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => link.hasDropdown && setIsDropdownOpen(true)}
                onMouseLeave={() => link.hasDropdown && setIsDropdownOpen(false)}
              >
                <Link
                  href={link.href}
                  className="flex items-center gap-1 text-sm font-medium text-[#101D35] transition-colors duration-200 hover:text-[#3157D5]"
                >
                  {link.name}
                  {link.hasDropdown && <ChevronDown className="w-3.5 h-3.5" />}
                </Link>

                {/* Dropdown */}
                {link.hasDropdown && isDropdownOpen && (
                  <div className="absolute top-full left-0 pt-3 w-72">
                    <div className="bg-white rounded-xl shadow-xl border border-[#E2E8F0] p-2">
                      {services.map((service) => (
                        <Link
                          key={service.href}
                          href={service.href}
                          className="block px-4 py-2.5 text-sm text-[#101D35] hover:bg-[#F5F7FA] hover:text-[#3157D5] rounded-lg transition-colors"
                        >
                          {service.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-2.5 bg-[#3157D5] text-white text-sm font-semibold rounded-lg transition-all duration-300 hover:bg-[#2745b0] hover:shadow-lg hover:shadow-[#3157D5]/20"
            >
              Get a Consultation
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden p-2 rounded-lg text-[#101D35] hover:bg-[#F5F7FA] transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 top-[72px] bg-white z-40 overflow-y-auto">
          <div className="px-4 py-6 space-y-1">
            {navLinks.map((link) => (
              <div key={link.name}>
                <Link
                  href={link.href}
                  onClick={() => !link.hasDropdown && setIsMobileOpen(false)}
                  className="block px-4 py-3 text-base font-medium text-[#101D35] hover:text-[#3157D5] hover:bg-[#F5F7FA] rounded-lg transition-colors"
                >
                  {link.name}
                </Link>
                {link.hasDropdown && (
                  <div className="ml-4 mt-1 space-y-1 border-l-2 border-[#E2E8F0] pl-4">
                    {services.map((service) => (
                      <Link
                        key={service.href}
                        href={service.href}
                        onClick={() => setIsMobileOpen(false)}
                        className="block px-4 py-2 text-sm text-[#526078] hover:text-[#3157D5] hover:bg-[#F5F7FA] rounded-lg transition-colors"
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 px-4">
              <Link
                href="/contact"
                onClick={() => setIsMobileOpen(false)}
                className="block w-full text-center px-6 py-3 bg-[#3157D5] text-white text-sm font-semibold rounded-lg hover:bg-[#2745b0] transition-colors"
              >
                Get a Consultation
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
