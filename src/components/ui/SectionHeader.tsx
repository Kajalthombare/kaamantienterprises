interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  light?: boolean;
}

export function SectionHeader({ label, title, subtitle, align = 'center', light = false }: SectionHeaderProps) {
  return (
    <div className={`mb-12 lg:mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      {label && (
        <p className={`text-sm font-semibold tracking-widest uppercase mb-3 ${light ? 'text-[#20C5D7]' : 'text-[#3157D5]'}`}>
          {label}
        </p>
      )}
      <h2 className={`text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight mb-4 ${light ? 'text-white' : 'text-[#101D35]'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg leading-relaxed ${align === 'center' ? 'max-w-2xl mx-auto' : 'max-w-2xl'} ${light ? 'text-white/70' : 'text-[#526078]'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
