'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';
import { servicesList } from '@/data/services';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services', hasDropdown: true },
  { name: 'Products', href: '/invenpro' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Insights', href: '/insights' },
  { name: 'Contact', href: '/contact' },
];

function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  return path.replace(/\/+$/, '');
}

export function Header() {
  const pathname = usePathname() || '/';
  const current = normalizePath(pathname);

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsDropdownOpen(false);
        setIsMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const isServiceRoute =
    current === '/services' ||
    servicesList.some((s) => current === `/${s.slug}` || current === `/services/${s.legacySlug}`);

  const isActive = (href: string, hasDropdown?: boolean) => {
    const target = normalizePath(href);
    if (hasDropdown) return isServiceRoute;
    if (target === '/') return current === '/';
    return current === target || current.startsWith(`${target}/`);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileOpen
          ? 'bg-[#050B18]/85 backdrop-blur-xl border-b border-white/10 shadow-xl shadow-black/30'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container-xl">
        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-between h-[76px] px-4 sm:px-6 lg:px-8"
        >
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-[#00D9FF] focus-visible:outline-offset-4 rounded-md"
          >
            <span className="w-8 h-8 rounded-lg bg-[#0B1628] border border-[#00D9FF]/35 flex items-center justify-center shadow-inner">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00D9FF] shadow-[0_0_10px_#00D9FF]" />
            </span>
            <span className="font-display flex items-baseline gap-1 text-lg sm:text-xl font-bold tracking-tight">
              <span className="text-white">Kaamanti</span>
              <span className="text-[#00D9FF]">Enterprises</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const active = isActive(link.href, link.hasDropdown);

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.name}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setIsDropdownOpen(true)}
                    onMouseLeave={() => setIsDropdownOpen(false)}
                  >
                    <div className="flex items-center">
                      <Link
                        href={link.href}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-[#00D9FF] ${
                          active
                            ? 'text-[#00D9FF] bg-[#00D9FF]/10'
                            : 'text-[#94A3B8] hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {link.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setIsDropdownOpen((prev) => !prev)}
                        aria-label="Toggle services menu"
                        aria-expanded={isDropdownOpen}
                        aria-controls="services-desktop-dropdown"
                        className="p-1.5 -ml-1 rounded-md text-[#94A3B8] hover:text-white focus-visible:outline-2 focus-visible:outline-[#00D9FF]"
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isDropdownOpen ? 'rotate-180 text-[#00D9FF]' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {isDropdownOpen && (
                      <div
                        id="services-desktop-dropdown"
                        className="absolute top-full left-0 pt-2 w-80"
                      >
                        <div className="rounded-2xl bg-[#0B1628]/95 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/50 p-2">
                          {servicesList.map((service) => {
                            const subActive = current === `/${service.slug}`;
                            return (
                              <Link
                                key={service.slug}
                                href={`/${service.slug}`}
                                onClick={() => setIsDropdownOpen(false)}
                                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-colors ${
                                  subActive
                                    ? 'bg-[#2563EB]/20 text-[#00D9FF]'
                                    : 'text-white/85 hover:bg-white/5 hover:text-white'
                                }`}
                              >
                                <span>{service.title}</span>
                                <ArrowUpRight className="w-3.5 h-3.5 text-[#94A3B8]" />
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#00D9FF] ${
                    active
                      ? 'text-[#00D9FF] bg-[#00D9FF]/10'
                      : 'text-[#94A3B8] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Primary Header CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="cta-primary !py-2.5 !px-5 !text-xs xl:!text-sm"
            >
              Get a Free Consultation
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#00D9FF]"
            aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden fixed inset-x-0 top-[76px] bottom-0 bg-[#050B18]/98 backdrop-blur-2xl border-t border-white/10 overflow-y-auto z-40"
        >
          <div className="px-4 py-6 space-y-2 max-w-lg mx-auto">
            {navLinks.map((link) => {
              const active = isActive(link.href, link.hasDropdown);
              return (
                <div key={link.name}>
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      active
                        ? 'bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/25'
                        : 'text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#94A3B8]" />
                  </Link>
                  {link.hasDropdown && (
                    <div className="ml-4 mt-1.5 space-y-1 border-l border-white/10 pl-4">
                      {servicesList.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/${service.slug}`}
                          onClick={() => setIsMobileOpen(false)}
                          className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                            current === `/${service.slug}`
                              ? 'text-[#00D9FF] bg-[#00D9FF]/10'
                              : 'text-[#94A3B8] hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {service.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-4">
              <Link
                href="/contact"
                onClick={() => setIsMobileOpen(false)}
                className="cta-primary w-full"
              >
                Get a Free Consultation
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
