import { CLOSING_STATEMENT, RULE_SECTIONS } from '../data/rules';
import { RulesHighlightsSection } from '../components/rules/RulesHighlightsSection';
import { SectionHeader } from '../components/ui/SectionHeader';
import { RevealSection } from '../components/animations/RevealSection';
import { usePageSeo } from '../lib/seo';

export default function Rules() {
  usePageSeo({
    title: 'Match Rules & Regulations | RELAY TOURNAMENT 2026',
    description:
      "Official Men's Doubles 100-point rules, 25/50/75 mandatory eliminations, substitution rules, and player participation rules for RELAY TOURNAMENT 2026.",
  });

  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          index="01"
          kicker="Official Rulebook"
          title="Relay Tournament 2026 Match Rules"
          subtitle="Complete governance for Group Stage and Grand Final matches. Captains are responsible for rotations, participation minimums, and mandatory elimination execution."
          accent="orange"
        />

        {/* Core Numerical Highlights */}
        <RulesHighlightsSection />

        {/* Quick Jump Links */}
        <nav
          className="flex flex-wrap gap-2 pb-6 border-b border-[#292E33]"
          aria-label="Rule section shortcuts"
        >
          {RULE_SECTIONS.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="px-3.5 py-2 bg-[#15191D] border border-[#292E33] hover:border-[#C6FF00] text-xs font-semibold uppercase tracking-[0.1em] text-[#A0A6AD] hover:text-[#F4F4F0] transition-colors whitespace-nowrap"
            >
              {sec.code}. {sec.title}
            </a>
          ))}
        </nav>

        {/* Detailed Rule Sections */}
        <RevealSection className="grid grid-cols-1 lg:grid-cols-2 gap-6" staggerSelector="[data-rule-card]">
          {RULE_SECTIONS.map((section) => (
            <article
              key={section.id}
              id={section.id}
              data-rule-card
              className="bg-[#15191D] border border-[#292E33] p-6 sm:p-8 flex flex-col justify-between scroll-mt-24"
            >
              <div>
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#292E33]">
                  <span className="font-display text-2xl font-extrabold text-[#C6FF00] tabular-nums">
                    {section.code}
                  </span>
                  {section.highlight && (
                    <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#FF5A36]">
                      {section.highlight}
                    </span>
                  )}
                </div>

                <h2 className="mt-5 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F4F4F0]">
                  {section.title}
                </h2>
                <p className="mt-2 text-sm text-[#A0A6AD] leading-relaxed">{section.summary}</p>

                <ul className="mt-6 space-y-3 border-t border-[#292E33] pt-5">
                  {section.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-[#F4F4F0] leading-relaxed">
                      <span
                        className="mt-2 w-1.5 h-1.5 bg-[#C6FF00] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </RevealSection>

        {/* Closing Statement */}
        <section className="bg-[#15191D] border border-[#C6FF00]/50 p-6 sm:p-10 text-center">
          <p className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#F4F4F0]">
            {CLOSING_STATEMENT}
          </p>
        </section>
      </div>
    </div>
  );
}
