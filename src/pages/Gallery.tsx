import { useState } from 'react';
import { GALLERY_ITEMS } from '../data/gallery';
import { GalleryItem } from '../types/tournament';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ArenaImage } from '../components/ui/ArenaImage';
import { Expand, X } from 'lucide-react';
import { useEffect } from 'react';
import { usePageSeo } from '../lib/seo';

type FilterCat = 'All' | GalleryItem['category'];

export default function Gallery() {
  const [category, setCategory] = useState<FilterCat>('All');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  usePageSeo({
    title: 'Gallery | RELAY TOURNAMENT 2026',
    description:
      'Visual archive and design previews for RELAY TOURNAMENT 2026 at Muthooth Badminton Academy.',
  });

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeItem]);

  const filtered =
    category === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === category);

  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          index="01"
          kicker="Visual Archive"
          title="Championship Gallery"
          subtitle="Official Team Denny and Team Harijith championship photographs alongside pre-event editorial visuals and court blueprints from Muthooth Badminton Academy."
          action={
            <div
              className="inline-flex flex-wrap items-center bg-[#15191D] border border-[#292E33] p-1"
              role="group"
              aria-label="Filter gallery"
            >
              {(['All', 'Team Photos', 'Action', 'Arena', 'Equipment', 'Court Blueprint'] as FilterCat[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-bold uppercase tracking-[0.1em] whitespace-nowrap transition-colors ${
                    category === cat
                      ? 'bg-[#C6FF00] text-[#090B0D]'
                      : 'text-[#A0A6AD] hover:text-[#F4F4F0]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          }
        />

        <div className="px-5 py-3.5 bg-[#15191D] border border-[#292E33] text-xs text-[#A0A6AD]">
          Gallery Note: Team Denny and Team Harijith photos are official 13 December 2026 event photographs; editorial
          arena and equipment frames remain labeled as pre-event design concepts.
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {filtered.map((item, idx) => {
            const spanClass =
              filtered.length >= 4 && idx === 0
                ? 'md:col-span-7'
                : filtered.length >= 4 && idx === 1
                  ? 'md:col-span-5'
                  : 'md:col-span-6';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveItem(item)}
                className={`group text-left bg-[#15191D] border border-[#292E33] hover:border-[#C6FF00] transition-colors flex flex-col overflow-hidden ${spanClass}`}
              >
                <div className="relative w-full aspect-[16/10] bg-[#090B0D] overflow-hidden">
                  {item.imageUrl ? (
                    <ArenaImage
                      src={item.imageUrl}
                      alt={item.title}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      fallbackLabel={item.title}
                    />
                  ) : (
                    <div className="w-full h-full bg-[#090B0D] bg-arena-grid p-8 flex flex-col justify-center items-center text-center">
                      <span className="font-display text-3xl font-extrabold uppercase text-[#C6FF00]">
                        {item.visualCode === 'MILESTONES_100'
                          ? '25 / 50 / 75 / 100'
                          : 'COURT 05 · COURT 04 · COURT 03'}
                      </span>
                      <span className="mt-2 text-xs uppercase tracking-[0.14em] text-[#A0A6AD]">
                        {item.title}
                      </span>
                    </div>
                  )}
                  <div className="absolute top-3 right-3 w-9 h-9 bg-[#090B0D]/85 border border-[#292E33] flex items-center justify-center text-[#F4F4F0] group-hover:border-[#C6FF00]">
                    <Expand className="w-4 h-4" />
                  </div>
                </div>
                <div className="p-5">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C6FF00]">
                    {item.category} · {item.isPlaceholderVisual ? 'Design Placeholder' : 'Official Event Photo'}
                  </div>
                  <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-tight text-[#F4F4F0]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs text-[#A0A6AD] leading-relaxed">{item.caption}</p>
                </div>
              </button>
            );
          })}
        </div>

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
                    {activeItem.category} ·{' '}
                    {activeItem.isPlaceholderVisual ? 'Design Placeholder' : 'Official Event Photo'}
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
                  <div className="p-8 text-center">
                    <div className="font-display text-5xl font-extrabold uppercase text-[#C6FF00]">
                      {activeItem.visualCode === 'MILESTONES_100'
                        ? '25 / 50 / 75 / 100'
                        : 'COURT 05 · COURT 04 · COURT 03'}
                    </div>
                    <p className="mt-3 text-sm text-[#A0A6AD]">{activeItem.caption}</p>
                  </div>
                )}
              </div>
              <div className="px-5 py-4 border-t border-[#292E33] text-sm text-[#A0A6AD]">
                {activeItem.caption}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
