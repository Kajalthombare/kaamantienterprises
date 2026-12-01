import Link from 'next/link';
import { type LucideIcon, ArrowRight } from 'lucide-react';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

export function ServiceCard({ icon: Icon, title, description, href }: ServiceCardProps) {
  return (
    <div className="card group">
      <div className="w-12 h-12 rounded-xl bg-[#3157D5]/10 flex items-center justify-center mb-5 group-hover:bg-[#3157D5] transition-colors duration-300">
        <Icon className="w-6 h-6 text-[#3157D5] group-hover:text-white transition-colors duration-300" />
      </div>
      <h3 className="text-lg font-bold text-[#101D35] mb-3">{title}</h3>
      <p className="text-sm text-[#526078] leading-relaxed mb-5">{description}</p>
      <Link
        href={href}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3157D5] hover:gap-3 transition-all duration-300"
      >
        Learn More
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
