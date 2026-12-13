import { useState } from 'react';
import { COMPLETED_TOURNAMENT_NOTICE, OPERATIONAL_NOTES, SCHEDULE_HEADING } from '../data/schedule';
import { TOURNAMENT } from '../data/tournament';
import { ScheduleTimeline } from '../components/schedule/ScheduleTimeline';
import { SectionHeader } from '../components/ui/SectionHeader';
import { usePageSeo } from '../lib/seo';

export default function Schedule() {
  const [filter, setFilter] = useState<'all' | 'crown' | 'relay'>('all');

  usePageSeo({
    title: 'Event Timetable & Court Schedule | RELAY TOURNAMENT 2026',
    description:
      'Complete 13 December 2026 event schedule, completed group-stage fixtures, and Grand Final outcome for RELAY TOURNAMENT 2026 at Muthooth Badminton Academy.',
  });

  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          index="01"
          kicker={`${TOURNAMENT.date} · ${TOURNAMENT.venue}`}
          title={SCHEDULE_HEADING}
          subtitle="Two separate competitions on one tournament day. Crown Tournament Finals ran from 6:30 AM to 7:30 AM, followed by the RELAY TOURNAMENT 2026 programme from 8:30 AM."
          action={
            <div
              className="inline-flex items-center bg-[#15191D] border border-[#292E33] p-1"
              role="group"
              aria-label="Filter schedule by competition"
            >
              {[
                { key: 'all', label: 'Full Day' },
                { key: 'relay', label: 'Relay 2026' },
                { key: 'crown', label: 'Crown Finals' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key as 'all' | 'crown' | 'relay')}
                  className={`px-3.5 py-2 text-xs font-bold uppercase tracking-[0.12em] whitespace-nowrap transition-colors ${
                    filter === tab.key
                      ? 'bg-[#C6FF00] text-[#090B0D]'
                      : 'text-[#A0A6AD] hover:text-[#F4F4F0]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          }
        />

        {/* Event Parameters & Completed Status Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#292E33] bg-[#15191D]">
          <div className="lg:col-span-8 p-6 grid grid-cols-2 sm:grid-cols-4 gap-6 border-b lg:border-b-0 lg:border-r border-[#292E33]">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#777E86]">Date</div>
              <div className="mt-1 font-display text-xl font-bold uppercase text-[#F4F4F0]">
                {TOURNAMENT.date}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#777E86]">Relay Teams</div>
              <div className="mt-1 font-display text-xl font-bold uppercase text-[#C6FF00] tabular-nums">
                06 Teams
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#777E86]">Relay Add. Players</div>
              <div className="mt-1 font-display text-xl font-bold uppercase text-[#F4F4F0] tabular-nums">
                45 Players
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#777E86]">Relay Courts</div>
              <div className="mt-1 font-display text-xl font-bold uppercase text-[#F4F4F0] tabular-nums">
                2 Courts
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 p-6 bg-[#090B0D] flex flex-col justify-center">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#C6FF00]">
              Championship Status
            </div>
            <div className="mt-1 font-display text-xl font-extrabold uppercase tracking-wide text-[#F4F4F0]">
              {COMPLETED_TOURNAMENT_NOTICE}
            </div>
          </div>
        </div>

        {/* Full Broadcast Timeline */}
        <ScheduleTimeline filter={filter} />

        {/* Important Event Operational Notes */}
        <section
          className="bg-[#15191D] border border-[#292E33] p-6 sm:p-8 lg:p-10 space-y-6"
          aria-labelledby="operational-notes-heading"
        >
          <div className="pb-5 border-b border-[#292E33] flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6FF00]">
                Court & Officiating Protocol
              </div>
              <h2
                id="operational-notes-heading"
                className="mt-1 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#F4F4F0]"
              >
                Important Event Operational Notes
              </h2>
            </div>
            <span className="text-xs text-[#A0A6AD]">Mandatory for all six teams</span>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            {OPERATIONAL_NOTES.map((note, idx) => (
              <li key={note} className="flex items-start gap-3.5 text-sm sm:text-base text-[#F4F4F0]">
                <span className="font-display text-lg font-extrabold text-[#C6FF00] tabular-nums shrink-0 leading-snug">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <span className="leading-relaxed text-[#A0A6AD]">{note}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
