'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Package,
  TrendingUp,
  Receipt,
  BarChart3,
  AlertTriangle,
  Workflow,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

const invenProModules = [
  {
    id: 'stock',
    label: 'Stock Management',
    icon: Package,
    headline: 'Real-Time SKU & Warehouse Stock Control',
    summary:
      'Maintain live stock balances across items, categories, and storage points with automatic adjustments on every purchase or sale.',
    highlights: [
      'Instant item search by SKU, category, or supplier',
      'Live inward and outward stock movement history',
      'Multi-user access with role-level controls',
    ],
    previewHeader: 'INVENPRO // LIVE STOCK LEDGER',
    previewRows: [
      { col1: 'Industrial Valve Set — SKU-104', col2: '142 Units', status: 'In Stock', badge: 'ok' },
      { col1: 'PVC Conduit 25mm — SKU-218', col2: '18 Bundles', status: 'Reorder Soon', badge: 'warn' },
      { col1: 'Copper Cable Roll — SKU-309', col2: '64 Coils', status: 'In Stock', badge: 'ok' },
    ],
  },
  {
    id: 'purchase-sales',
    label: 'Purchase & Sales',
    icon: TrendingUp,
    headline: 'Connected Supplier Purchases & Sales Orders',
    summary:
      'Keep supplier purchase entries, inward stock receipts, and customer sales orders synchronised without manual re-entry.',
    highlights: [
      'Supplier directory with item sourcing history',
      'Purchase order to stock-in conversion in one flow',
      'Clear daily sales volume & return tracking',
    ],
    previewHeader: 'INVENPRO // PURCHASE & SALES FLOW',
    previewRows: [
      { col1: 'PO #PO-2041 — Supplier Entry', col2: 'Verified', status: 'Received', badge: 'ok' },
      { col1: 'SO #SO-8812 — Wholesale Dispatch', col2: 'Processed', status: 'Billed', badge: 'ok' },
      { col1: 'PO #PO-2042 — Pending Approval', col2: 'Awaiting', status: 'In Review', badge: 'warn' },
    ],
  },
  {
    id: 'billing',
    label: 'Billing & Invoicing',
    icon: Receipt,
    headline: 'Fast Invoice Generation Tied Directly to Stock',
    summary:
      'Generate structured, sequential invoices directly from stock items while automatically deducting sold quantities.',
    highlights: [
      'Clean printable invoice layouts with tax breakdowns',
      'Paid, partial, and pending payment tracking',
      'Eliminates mismatches between bills and stock sheets',
    ],
    previewHeader: 'INVENPRO // BILLING & INVOICE QUEUE',
    previewRows: [
      { col1: 'INV-1108 • Retail Counter', col2: 'Auto-Deducted', status: 'Settled', badge: 'ok' },
      { col1: 'INV-1109 • Trade Client', col2: 'Tax Calculated', status: 'Due Soon', badge: 'warn' },
      { col1: 'INV-1110 • Bulk Order', col2: 'PDF Ready', status: 'Settled', badge: 'ok' },
    ],
  },
  {
    id: 'reports',
    label: 'Reports & Dashboards',
    icon: BarChart3,
    headline: 'Clear Operational & Financial Visibility',
    summary:
      'Review stock summaries, fast-moving items, purchase totals, and billing reports without waiting for manual spreadsheets.',
    highlights: [
      'Daily, weekly, and custom date-range summaries',
      'Top-moving SKU and category visibility',
      'Clean CSV / printable exports for accounting',
    ],
    previewHeader: 'INVENPRO // EXECUTIVE REPORT VIEW',
    previewRows: [
      { col1: 'Stock Valuation Summary', col2: 'Live Snapshot', status: 'Export Ready', badge: 'ok' },
      { col1: 'Monthly Purchase vs Sales', col2: 'Trend View', status: 'Updated', badge: 'ok' },
      { col1: 'Receivables Ageing Log', col2: 'Filtered', status: 'Active', badge: 'ok' },
    ],
  },
  {
    id: 'alerts',
    label: 'Low-Stock Alerts',
    icon: AlertTriangle,
    headline: 'Prevent Stockouts Before They Cost Sales',
    summary:
      'Set custom minimum reorder quantities per item so InvenPro surfaces timely warnings before shelves run empty.',
    highlights: [
      'Item-level minimum threshold configuration',
      'Instant dashboard highlights for low-stock SKUs',
      'Faster reorder planning with supplier details at hand',
    ],
    previewHeader: 'INVENPRO // THRESHOLD MONITOR',
    previewRows: [
      { col1: 'Fastener Box M10 (Min: 25)', col2: '12 Remaining', status: 'Low Stock', badge: 'warn' },
      { col1: 'Packing Tape 48mm (Min: 40)', col2: '16 Remaining', status: 'Low Stock', badge: 'warn' },
      { col1: 'Steel Bracket L4 (Min: 20)', col2: '58 Remaining', status: 'Healthy', badge: 'ok' },
    ],
  },
  {
    id: 'automation',
    label: 'Business Automation',
    icon: Workflow,
    headline: 'Automate Routine Stock & Billing Handoffs',
    summary:
      'Connect invoicing, stock updates, reorder checks, and summary generation so your team spends less time on repetitive admin.',
    highlights: [
      'Automatic stock deduction upon invoice finalisation',
      'Standardised sequential numbering and audit trails',
      'Structured workflows adaptable to your business rules',
    ],
    previewHeader: 'INVENPRO // AUTOMATION RULES',
    previewRows: [
      { col1: 'Rule: Invoice -> Stock Deduction', col2: 'Active', status: 'Running', badge: 'ok' },
      { col1: 'Rule: Threshold -> Alert Flag', col2: 'Active', status: 'Running', badge: 'ok' },
      { col1: 'Rule: Receipt -> Ledger Update', col2: 'Active', status: 'Running', badge: 'ok' },
    ],
  },
];

interface InvenProLaptop3DProps {
  compact?: boolean;
}

export function InvenProLaptop3D({ compact = false }: InvenProLaptop3DProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ rx: 4, ry: -6 });
  const active = invenProModules[activeIndex];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: 4 - y * 8, ry: -6 + x * 10 });
  };

  const handleMouseLeave = () => setTilt({ rx: 4, ry: -6 });

  return (
    <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      {/* Left: Feature Selector & Copy */}
      <div className="lg:col-span-5 space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-mono uppercase tracking-[0.16em]">
          <span>Flagship Product</span>
        </div>

        <div>
          <p className="text-sm font-mono text-[#00D9FF] mb-2">InvenPro by Kaamanti Enterprises</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-4">
            Your Entire Inventory. One Intelligent Platform.
          </h2>
          <p className="text-[#94A3B8] leading-relaxed">
            Built specifically for small businesses, retailers, wholesalers, and growing trading companies that want real-time stock control, fast billing, and automated alerts in one uncluttered interface.
          </p>
        </div>

        {/* Interactive Module Switcher */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5" role="tablist" aria-label="InvenPro feature modules">
          {invenProModules.map((mod, idx) => {
            const Icon = mod.icon;
            const isSelected = idx === activeIndex;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`flex items-center gap-2.5 px-3.5 py-3 rounded-xl text-left text-xs sm:text-sm font-medium transition-all border ${
                  isSelected
                    ? 'bg-[#2563EB]/20 border-[#00D9FF]/50 text-white shadow-lg shadow-[#00D9FF]/10'
                    : 'bg-white/[0.03] border-white/10 text-[#94A3B8] hover:text-white hover:border-white/20'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#00D9FF]' : 'text-[#94A3B8]'}`} />
                <span className="truncate">{mod.label}</span>
              </button>
            );
          })}
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap gap-3 pt-2">
          {!compact && (
            <Link href="/invenpro" className="cta-primary">
              Explore InvenPro
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
          <Link href="/contact?service=InvenPro+Demo+%2F+Pricing" className={compact ? 'cta-primary' : 'cta-secondary'}>
            Request a Demo
          </Link>
          <Link href="/contact?service=InvenPro+Demo+%2F+Pricing" className="cta-secondary">
            Contact for Pricing
          </Link>
        </div>
      </div>

      {/* Right: 3D Laptop Mockup */}
      <div
        className="lg:col-span-7 perspective-stage"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div
          className="transition-transform duration-300 ease-out"
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Laptop Screen Lid */}
          <div className="relative rounded-t-2xl bg-[#0B1628] border border-white/15 p-3 sm:p-4 shadow-2xl shadow-black/60">
            <div className="flex items-center justify-between mb-3 px-1">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#00D9FF]" />
              </div>
              <span className="font-mono text-[11px] text-[#94A3B8]">
                {active.previewHeader}
              </span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#00D9FF]/15 text-[#00D9FF]">
                Interactive UI Preview
              </span>
            </div>

            {/* Screen Body */}
            <div className="rounded-xl bg-[#050B18] border border-white/10 p-5 sm:p-6 min-h-[300px] flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#00D9FF] mb-1">
                      Module // {active.label}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      {active.headline}
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-[#94A3B8] leading-relaxed mb-5">
                  {active.summary}
                </p>

                <ul className="grid sm:grid-cols-1 gap-2 mb-6">
                  {active.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/90">
                      <CheckCircle2 className="w-4 h-4 text-[#00D9FF] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sample interface table */}
              <div className="rounded-xl bg-[#0B1628]/80 border border-white/10 divide-y divide-white/10 overflow-hidden">
                {active.previewRows.map((row) => (
                  <div
                    key={row.col1}
                    className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs"
                  >
                    <span className="text-white font-medium">{row.col1}</span>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[#94A3B8]">{row.col2}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full font-mono text-[10px] ${
                          row.badge === 'warn'
                            ? 'bg-amber-500/15 text-amber-300 border border-amber-400/30'
                            : 'bg-[#00D9FF]/15 text-[#00D9FF] border border-[#00D9FF]/30'
                        }`}
                      >
                        {row.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Laptop Base Deck */}
          <div className="relative h-5 mx-2 rounded-b-2xl bg-gradient-to-b from-[#1A2942] to-[#0B1628] border-x border-b border-white/15 shadow-xl">
            <div className="w-24 h-1.5 bg-white/15 rounded-b-full mx-auto" />
          </div>
          <p className="text-center text-[11px] font-mono text-[#94A3B8]/80 mt-3">
            Interactive module preview showing InvenPro workflows (sample placeholder entries). Request a live walkthrough for a full demo.
          </p>
        </div>
      </div>
    </div>
  );
}
