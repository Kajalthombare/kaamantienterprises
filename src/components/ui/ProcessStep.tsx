interface ProcessStepProps {
  number: number;
  title: string;
  description: string;
  isLast?: boolean;
}

export default function ProcessStep({ number, title, description, isLast = false }: ProcessStepProps) {
  return (
    <div className="flex gap-6 relative">
      {/* Number circle + connecting line */}
      <div className="flex flex-col items-center">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-royal text-white font-bold text-sm">
          {number}
        </div>
        {!isLast && (
          <div className="w-px flex-1 bg-grey-border mt-3" />
        )}
      </div>

      {/* Content */}
      <div className={`pb-10 ${isLast ? 'pb-0' : ''}`}>
        <h3 className="text-lg font-bold text-navy mb-2">{title}</h3>
        <p className="text-grey-text leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
