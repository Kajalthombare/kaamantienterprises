'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Search,
  BarChart2,
  PenTool,
  Code2,
  ShieldCheck,
  Rocket,
  LifeBuoy,
} from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';

const processSteps = [
  {
    step: '01',
    title: 'Discover',
    description:
      'We align on business goals, operational bottlenecks, target users, and real-world workflows before scoping.',
    icon: Search,
  },
  {
    step: '02',
    title: 'Analyse',
    description:
      'Map spreadsheets, manual handoffs, data models, and edge cases to architect a practical solution.',
    icon: BarChart2,
  },
  {
    step: '03',
    title: 'Design',
    description:
      'Craft clean UI/UX prototypes, responsive layouts, and clear navigation with conversion and accessibility built in.',
    icon: PenTool,
  },
  {
    step: '04',
    title: 'Develop',
    description:
      'Engineer fast, modular software and SEO-ready web interfaces in iterative milestones you can review.',
    icon: Code2,
  },
  {
    step: '05',
    title: 'Test',
    description:
      'Verify mobile responsiveness, form validation, security headers, speed targets, and operational accuracy.',
    icon: ShieldCheck,
  },
  {
    step: '06',
    title: 'Deploy',
    description:
      'Launch reliably on edge infrastructure with SSL, DNS/domain configuration, and search indexing readiness.',
    icon: Rocket,
  },
  {
    step: '07',
    title: 'Support',
    description:
      'Provide staff walkthroughs, proactive maintenance, and continuous iterations as your business grows.',
    icon: LifeBuoy,
  },
];

export function ScrollProcessTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = Array.from(section.querySelectorAll<HTMLElement>('[data-process-step]'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-process-step') || '0');
            setActiveIndex((prev) => Math.max(prev, idx));
          }
        });
      },
      { threshold: 0.35 }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  const progressPct = Math.round(((activeIndex + 1) / processSteps.length) * 100);

  return (
    <section ref={sectionRef} className="section-shell bg-[#0B1628]/60 border-y border-white/10">
      <div className="container-xl">
        <SectionHeader
          label="How We Deliver"
          title="A Structured 7-Stage Engineering Process"
          subtitle="Transparent execution from initial discovery through deployment and ongoing support — built so nothing gets lost between business goals and code."
        />

        {/* Progress Track (Desktop) */}
        <div className="hidden lg:block mb-10">
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${progressPct}%`,
                background: 'linear-gradient(90deg, #2563EB 0%, #00D9FF 100%)',
              }}
            />
          </div>
        </div>

        {/* 7 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4">
          {processSteps.map((item, idx) => {
            const Icon = item.icon;
            const highlighted = idx <= activeIndex;
            return (
              <article
                key={item.step}
                data-process-step={idx}
                className={`relative rounded-2xl p-5 border transition-all duration-300 ${
                  highlighted
                    ? 'glass-panel border-[#00D9FF]/35 shadow-lg shadow-[#00D9FF]/5'
                    : 'bg-[#050B18]/70 border-white/10'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                      highlighted
                        ? 'bg-[#00D9FF]/15 text-[#00D9FF] border border-[#00D9FF]/40'
                        : 'bg-white/5 text-[#94A3B8] border border-white/10'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs text-[#94A3B8]">{item.step}</span>
                </div>

                <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
