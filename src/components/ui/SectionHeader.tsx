interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}

export function SectionHeader({
  label,
  title,
  subtitle,
  align = 'center',
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 lg:mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      {label && (
        <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-[#00D9FF] mb-3">
          {label}
        </p>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-[1.15] mb-4">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base sm:text-lg text-[#94A3B8] leading-relaxed ${
            align === 'center' ? 'max-w-2xl mx-auto' : 'max-w-2xl'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
