'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

const HeroEcosystem3D = dynamic(
  () => import('@/components/three/HeroEcosystem3D').then((m) => m.HeroEcosystem3D),
  {
    ssr: false,
    loading: () => <LightweightHeroStage />,
  }
);

function LightweightHeroStage() {
  return (
    <div className="relative w-full h-[340px] sm:h-[420px] lg:h-[520px] flex items-center justify-center perspective-stage">
      <div className="relative w-full max-w-[460px] rounded-2xl glass-panel p-5 shadow-2xl border border-[#00D9FF]/30 transition-transform duration-500 hover:-translate-y-1">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00D9FF]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
            <span className="font-mono text-[11px] text-[#94A3B8]">KAAMANTI // ECOSYSTEM</span>
          </div>
          <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#00D9FF]/15 text-[#00D9FF]">
            WEB + INVENPRO + API
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 mb-4">
          <div className="rounded-xl bg-[#050B18]/85 border border-white/10 p-3">
            <p className="font-mono text-[10px] text-[#00D9FF]">INVENTORY</p>
            <p className="text-xs sm:text-sm font-semibold text-white mt-1">Stock Sync</p>
          </div>
          <div className="rounded-xl bg-[#050B18]/85 border border-white/10 p-3">
            <p className="font-mono text-[10px] text-[#60A5FA]">BILLING</p>
            <p className="text-xs sm:text-sm font-semibold text-white mt-1">Auto Invoices</p>
          </div>
          <div className="rounded-xl bg-[#050B18]/85 border border-white/10 p-3">
            <p className="font-mono text-[10px] text-emerald-400">ANALYTICS</p>
            <p className="text-xs sm:text-sm font-semibold text-white mt-1">Live KPIs</p>
          </div>
        </div>

        <div className="h-32 sm:h-40 rounded-xl bg-[#050B18]/85 border border-white/10 p-4 flex items-end justify-between gap-2">
          {[38, 62, 48, 76, 66, 88, 74, 96].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-md"
              style={{
                height: `${h}%`,
                background: 'linear-gradient(180deg, #00D9FF 0%, #2563EB 100%)',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const [enableDesktop3D, setEnableDesktop3D] = useState(false);

  useEffect(() => {
    const isDesktop = window.innerWidth >= 768;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isDesktop || reducedMotion) return;

    const timer = window.setTimeout(() => {
      setEnableDesktop3D(true);
    }, 120);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden bg-[#050B18] tech-grid">
      {/* Cinematic Background Glow */}
      <div
        className="pointer-events-none absolute -top-32 right-[-10%] w-[720px] h-[640px] rounded-full opacity-30 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(0,217,255,0.34) 0%, rgba(37,99,235,0.22) 45%, transparent 72%)',
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-40 left-[-8%] w-[520px] h-[520px] rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(37,99,235,0.45) 0%, transparent 70%)',
        }}
      />

      <div className="container-xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Semantic HTML Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-xs font-mono uppercase tracking-[0.16em]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Panvel • Navi Mumbai • India</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[3.75rem] font-bold text-white leading-[1.08] tracking-tight">
              Engineering Digital Solutions.{' '}
              <span className="bg-gradient-to-r from-[#00D9FF] to-[#2563EB] bg-clip-text text-transparent">
                Empowering Businesses.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-xl">
              We build intelligent websites, custom software and automated business solutions that simplify operations, improve productivity and accelerate growth.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link href="/contact" className="cta-primary">
                Start Your Project
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/portfolio" className="cta-secondary">
                Explore Our Work
              </Link>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono text-[#94A3B8]">
              <span>Custom Web &amp; 3D Interfaces</span>
              <span>•</span>
              <span>InvenPro Inventory Platform</span>
              <span>•</span>
              <span>Workflow &amp; Billing Automation</span>
            </div>
          </div>

          {/* Interactive 3D Ecosystem (Desktop WebGL / Mobile Lightweight Stage) */}
          <div className="lg:col-span-6">
            {enableDesktop3D ? <HeroEcosystem3D /> : <LightweightHeroStage />}
          </div>
        </div>
      </div>
    </section>
  );
}
