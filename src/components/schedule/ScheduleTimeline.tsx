import { SCHEDULE_SLOTS } from '../../data/schedule';
import { ScheduleSlot } from '../../types/tournament';
import { RevealSection } from '../animations/RevealSection';

interface ScheduleTimelineProps {
  compact?: boolean;
  filter?: 'all' | 'crown' | 'relay';
}

function getSlotAccent(slot: ScheduleSlot): {
  bar: string;
  timeText: string;
  label: string;
} {
  if (slot.category === 'crown') {
    return {
      bar: '#A0A6AD',
      timeText: 'text-[#A0A6AD]',
      label: 'CROWN TOURNAMENT (SEPARATE COMPETITION)',
    };
  }
  if (slot.category === 'relay-final') {
    return {
      bar: '#FF5A36',
      timeText: 'text-[#FF5A36]',
      label: 'RELAY CHAMPIONSHIP FINALE',
    };
  }
  return {
    bar: '#C6FF00',
    timeText: 'text-[#C6FF00]',
    label: 'RELAY TOURNAMENT 2026',
  };
}

export function ScheduleTimeline({ compact = false, filter = 'all' }: ScheduleTimelineProps) {
  const slots = SCHEDULE_SLOTS.filter((slot) => {
    if (filter === 'crown') return slot.competition === 'CROWN TOURNAMENT';
    if (filter === 'relay') return slot.competition === 'RELAY TOURNAMENT 2026';
    return true;
  });

  const displayedSlots = compact
    ? slots.filter((s) => s.category !== 'relay-break' || s.id === 'slot-08-calculation')
    : slots;

  return (
    <RevealSection className="space-y-4" staggerSelector="[data-schedule-slot]">
      {displayedSlots.map((slot) => {
        const accent = getSlotAccent(slot);
        const isCrown = slot.category === 'crown';

        return (
          <article
            key={slot.id}
            data-schedule-slot
            className={`border border-[#292E33] ${
              isCrown ? 'bg-[#111418]' : 'bg-[#15191D]'
            }`}
          >
            <div className="h-[2px] w-full" style={{ backgroundColor: accent.bar }} aria-hidden="true" />
            <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
              {/* Time Column */}
              <div className="lg:col-span-3">
                <div className={`font-display text-2xl sm:text-3xl font-extrabold tabular-nums ${accent.timeText}`}>
                  {slot.timeRange}
                </div>
                <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#777E86]">
                  {accent.label}
                </div>
              </div>

              {/* Event Content */}
              <div className="lg:col-span-9">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#F4F4F0]">
                    {slot.title}
                  </h3>
                  {slot.statusNotice && (
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C6FF00]">
                      {slot.statusNotice}
                    </span>
                  )}
                </div>

                <p className="mt-2 text-sm text-[#A0A6AD] leading-relaxed">{slot.description}</p>

                {slot.activities && slot.activities.length > 0 && (
                  <ul className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#292E33]">
                    {slot.activities.map((act) => (
                      <li key={act} className="text-sm text-[#F4F4F0]">
                        {act}
                      </li>
                    ))}
                  </ul>
                )}

                {slot.courts && slot.courts.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-[#292E33] grid grid-cols-1 md:grid-cols-2 gap-4">
                    {slot.courts.map((courtItem) => (
                      <div
                        key={`${slot.id}-${courtItem.court}`}
                        className="p-4 bg-[#090B0D] border border-[#292E33]"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.12em]">
                          <span className="text-[#C6FF00]">{courtItem.court}</span>
                          <span className="text-[#777E86]">
                            {courtItem.group === 'A vs B' ? 'Grand Final' : `Group ${courtItem.group}`}
                          </span>
                        </div>
                        <div className="mt-1.5 font-display text-xl font-bold uppercase tracking-tight text-[#F4F4F0]">
                          {courtItem.matchLabel}
                        </div>
                        {courtItem.winnerLabel && (
                          <div className="mt-2 text-xs font-bold uppercase tracking-[0.1em] text-[#C6FF00]">
                            {courtItem.winnerLabel}
                          </div>
                        )}
                        {courtItem.officiating && (
                          <div className="mt-1.5 text-xs text-[#A0A6AD]">
                            Officiating: <span className="text-[#F4F4F0] font-medium">{courtItem.officiating}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </RevealSection>
  );
}
