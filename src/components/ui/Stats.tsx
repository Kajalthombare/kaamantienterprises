import type { LucideIcon } from 'lucide-react';

export interface StatItem {
  icon: LucideIcon;
  value: string;
  label: string;
}

interface StatsProps {
  stats: StatItem[];
}

export default function Stats({ stats }: StatsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="text-center p-6 rounded-xl bg-white border border-grey-border hover:shadow-lg hover:shadow-navy/5 transition-all duration-300"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-royal/10 text-royal mx-auto mb-4">
              <Icon className="h-6 w-6" />
            </div>
            <div className="text-3xl sm:text-4xl font-bold text-navy mb-1">{stat.value}</div>
            <div className="text-sm text-grey-text font-medium">{stat.label}</div>
          </div>
        );
      })}
    </div>
  );
}
