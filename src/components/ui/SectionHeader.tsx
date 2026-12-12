import { ReactNode } from 'react';

interface SectionHeaderProps {
  index?: string;
  kicker?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  accent?: 'lime' | 'orange';
}

export function SectionHeader({
  index,
  kicker,
  title,
  subtitle,
  action,
  accent = 'lime',
}: SectionHeaderProps) {
  const accentColor = accent === 'lime' ? 'text-[#C6FF00]' : 'text-[#FF5A36]';

  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#292E33]">
      <div className="max-w-3xl">
        {(index || kicker) && (
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#A0A6AD] mb-3">
            {index && <span className={`tabular-nums ${accentColor}`}>{index}.</span>}
            {index && kicker && <span aria-hidden="true" className="text-[#777E86]">·</span>}
            {kicker && <span>{kicker}</span>}
          </div>
        )}
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-[#F4F4F0] leading-[0.98]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-sm sm:text-base text-[#A0A6AD] max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
