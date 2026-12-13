import { ORGANISING_COMMITTEE, TOURNAMENT, TOURNAMENT_FOUNDER } from '../../data/tournament';
import { RevealSection } from '../animations/RevealSection';

export function OrganisingCommitteeSection() {
  return (
    <RevealSection className="space-y-6" staggerSelector="[data-leadership-card]">
      {/* Featured Founder Card */}
      <article
        data-leadership-card
        className="relative bg-[#15191D] border border-[#292E33] overflow-hidden"
      >
        <div
          className="h-[2px] w-full"
          style={{
            background: 'linear-gradient(90deg, #C6FF00 0%, #FF5A36 60%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        <div className="p-6 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-5 sm:gap-7">
            <div
              className="w-16 h-16 sm:w-20 sm:h-20 bg-[#090B0D] flex items-center justify-center shrink-0 font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#C6FF00]"
              aria-hidden="true"
            >
              {TOURNAMENT_FOUNDER.initials}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#A0A6AD]">
                <span className="text-[#C6FF00]">Tournament Leadership</span>
                <span aria-hidden="true" className="text-[#777E86]">·</span>
                <span>{TOURNAMENT.officialName}</span>
              </div>
              <h3 className="mt-1.5 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#F4F4F0] leading-none">
                {TOURNAMENT_FOUNDER.name}
              </h3>
            </div>
          </div>

          <div className="pt-4 sm:pt-0 sm:pl-8 border-t sm:border-t-0 sm:border-l border-[#292E33] shrink-0">
            <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777E86]">
              Official Role
            </div>
            <div className="mt-1 font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-[0.04em] text-[#C6FF00]">
              {TOURNAMENT_FOUNDER.title}
            </div>
          </div>
        </div>
      </article>

      {/* 3-Column Organising Committee Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ORGANISING_COMMITTEE.map((member) => (
          <article
            key={member.id}
            data-leadership-card
            className="bg-[#15191D] border border-[#292E33] p-6 sm:p-8 flex flex-col justify-between gap-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#A0A6AD]">
                <span className="tabular-nums text-[#FF5A36]">{member.number}.</span>
                <span aria-hidden="true" className="text-[#777E86]">·</span>
                <span>Committee Member</span>
              </div>

              <div
                className="w-11 h-11 bg-[#090B0D] flex items-center justify-center shrink-0 font-display text-xl font-extrabold uppercase text-[#F4F4F0]"
                aria-hidden="true"
              >
                {member.initials}
              </div>
            </div>

            <div>
              <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#F4F4F0] leading-none">
                {member.name}
              </h3>
              <div className="mt-4 pt-4 border-t border-[#292E33] text-xs font-bold uppercase tracking-[0.14em] text-[#A0A6AD]">
                {member.title}
              </div>
            </div>
          </article>
        ))}
      </div>
    </RevealSection>
  );
}
