import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../../data/gallery';
import { GalleryItem } from '../../types/tournament';
import { ArenaImage } from '../ui/ArenaImage';

interface GalleryGridProps {
  limit?: number;
}

function BlueprintVisual({ code }: { code?: string }) {
  if (code === 'MILESTONES_100') {
    return (
      <div className="w-full h-full bg-[#090B0D] bg-arena-grid p-6 flex flex-col justify-between border-b border-[#292E33]">
        <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A0A6AD]">
          100-Point Match Architecture
        </div>
        <div className="my-4 grid grid-cols-4 gap-2 text-center">
          {[
            { pts: '25', label: 'Elim 1', color: '#FF5A36' },
            { pts: '50', label: 'Elim 2', color: '#FF5A36' },
            { pts: '75', label: 'Elim 3', color: '#FF5A36' },
            { pts: '100', label: 'Win', color: '#C6FF00' },
          ].map((m) => (
            <div key={m.pts} className="p-2.5 bg-[#15191D] border border-[#292E33]">
              <div className="font-display text-2xl font-extrabold tabular-nums" style={{ color: m.color }}>
                {m.pts}
              </div>
              <div className="text-[10px] uppercase tracking-wider text-[#A0A6AD]">{m.label}</div>
            </div>
          ))}
        </div>
        <div className="text-xs text-[#777E86]">Design Blueprint · Mandatory Elimination Sequence</div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#090B0D] bg-arena-grid p-6 flex flex-col justify-between border-b border-[#292E33]">
      <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A0A6AD]">
        Arena Allocation
      </div>
      <div className="my-4 grid grid-cols-3 gap-2">
        <div className="p-3 bg-[#15191D] border border-[#C6FF00]/50 text-center">
          <div className="font-display text-xl font-extrabold text-[#C6FF00]">COURT 05</div>
          <div className="text-[11px] text-[#F4F4F0] mt-1">Group A</div>
        </div>
        <div className="p-3 bg-[#15191D] border border-[#F4F4F0]/50 text-center">
          <div className="font-display text-xl font-extrabold text-[#F4F4F0]">COURT 04</div>
          <div className="text-[11px] text-[#C6FF00] mt-1">Grand Final</div>
        </div>
        <div className="p-3 bg-[#15191D] border border-[#FF5A36]/50 text-center">
          <div className="font-display text-xl font-extrabold text-[#FF5A36]">COURT 03</div>
          <div className="text-[11px] text-[#F4F4F0] mt-1">Group B</div>
        </div>
      </div>
      <div className="text-xs text-[#777E86]">Design Blueprint · Muthooth Badminton Academy</div>
    </div>
  );
}

export function GalleryGrid({ limit }: GalleryGridProps) {
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const items = limit ? GALLERY_ITEMS.slice(0, limit) : GALLERY_ITEMS;

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeItem]);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {items.map((item, idx) => {
          const spanClass =
            idx === 0
              ? 'md:col-span-7'
              : idx === 1
                ? 'md:col-span-5'
                : idx === 4
                  ? 'md:col-span-8'
                  : 'md:col-span-4';

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveItem(item)}
              className={`group text-left bg-[#15191D] border border-[#292E33] hover:border-[#C6FF00] transition-colors flex flex-col overflow-hidden ${spanClass}`}
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#090B0D]">
                {item.imageUrl ? (
                  <ArenaImage
                    src={item.imageUrl}
                    alt={item.title}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackLabel={item.title}
                  />
                ) : (
                  <BlueprintVisual code={item.visualCode} />
                )}
                <div className="absolute top-3 right-3 w-9 h-9 bg-[#090B0D]/85 border border-[#292E33] flex items-center justify-center text-[#F4F4F0] opacity-80 group-hover:opacity-100 group-hover:border-[#C6FF00]">
                  <Expand className="w-4 h-4" />
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C6FF00]">
                    {item.category} · {item.isPlaceholderVisual ? 'Design Visual' : 'Official Event Photo'}
                  </div>
                  <h3 className="mt-1 font-display text-xl font-bold uppercase tracking-tight text-[#F4F4F0]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2 text-xs text-[#A0A6AD] leading-relaxed">{item.caption}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-[#090B0D]/95 p-4 sm:p-8 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-[#15191D] border border-[#292E33] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#292E33]">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C6FF00]">
                  {activeItem.category} · {activeItem.isPlaceholderVisual ? 'Design Placeholder' : 'Official Event Photo'}
                </div>
                <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#F4F4F0]">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="w-11 h-11 border border-[#292E33] bg-[#090B0D] text-[#F4F4F0] hover:border-[#C6FF00] flex items-center justify-center"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[16/9] bg-[#090B0D] flex items-center justify-center overflow-hidden">
              {activeItem.imageUrl ? (
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="w-full max-w-lg p-6">
                  <BlueprintVisual code={activeItem.visualCode} />
                </div>
              )}
            </div>

            <div className="px-5 py-4 border-t border-[#292E33] text-sm text-[#A0A6AD]">
              {activeItem.caption}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
