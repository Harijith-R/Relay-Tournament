import { RULE_HIGHLIGHTS } from '../../data/rules';
import { RevealSection } from '../animations/RevealSection';

export function RulesHighlightsSection() {
  return (
    <RevealSection
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#292E33]"
      staggerSelector="[data-rule-highlight]"
    >
      {RULE_HIGHLIGHTS.map((item, idx) => (
        <div
          key={item.label}
          data-rule-highlight
          className={`p-6 border-r border-b border-[#292E33] bg-[#15191D] flex flex-col justify-between ${
            idx === 1 ? 'bg-[#191E23]' : ''
          }`}
        >
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A0A6AD]">
              0{idx + 1}. {item.label}
            </div>
            <div
              className={`mt-4 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight tabular-nums leading-none ${
                idx === 1 || idx === 4 ? 'text-[#FF5A36]' : 'text-[#C6FF00]'
              }`}
            >
              {item.value}
            </div>
          </div>
          <p className="mt-4 text-xs sm:text-sm text-[#A0A6AD] leading-relaxed">{item.detail}</p>
        </div>
      ))}
    </RevealSection>
  );
}
