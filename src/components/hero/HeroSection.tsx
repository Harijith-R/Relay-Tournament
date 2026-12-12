import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Calendar } from 'lucide-react';
import { HERO_IMAGE_URL, TOURNAMENT } from '../../data/tournament';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const content = contentRef.current;
    if (!section || !bg || !content || reducedMotion) return;

    const ctx = gsap.context(() => {
      const items = content.querySelectorAll('[data-hero-reveal]');
      gsap.from(items, {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.fromTo(
        bg,
        { scale: 1.08, opacity: 0.75 },
        {
          scale: 1.02,
          opacity: 1,
          duration: 1.1,
          ease: 'power2.out',
        }
      );

      gsap.to(bg, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#090B0D] border-b border-[#292E33] min-h-[600px] lg:min-h-[760px] flex items-end"
    >
      {/* Background Arena Smash Photography */}
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform pointer-events-none"
        aria-hidden="true"
      >
        <img
          src={HERO_IMAGE_URL}
          alt=""
          referrerPolicy="no-referrer"
          fetchPriority="high"
          decoding="sync"
          className="w-full h-full object-cover object-center lg:object-[65%_25%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090B0D] via-[#090B0D]/80 to-[#090B0D]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090B0D] via-[#090B0D]/35 to-transparent" />
        <div className="absolute inset-0 bg-arena-grid opacity-30" />
        <div className="absolute inset-0 bg-noise" />
      </div>

      {/* Foreground Hero Content */}
      <div
        ref={contentRef}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 sm:pt-32 sm:pb-20 lg:pb-24"
      >
        <div className="max-w-3xl">
          <div
            data-hero-reveal
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#C6FF00] mb-5"
          >
            <span>13 DECEMBER 2026</span>
            <span aria-hidden="true" className="text-[#777E86]">·</span>
            <span className="text-[#F4F4F0]">MUTHOOTH BADMINTON ACADEMY</span>
          </div>

          <h1
            data-hero-reveal
            className="font-display font-extrabold uppercase tracking-tight text-[#F4F4F0] leading-[0.9] text-5xl sm:text-7xl lg:text-[5.5rem]"
          >
            <span className="block text-[#C6FF00] text-2xl sm:text-3xl lg:text-4xl tracking-[0.08em] mb-2">
              {TOURNAMENT.shortBrand}
            </span>
            <span className="block">ONE COURT.</span>
            <span className="block">SIX TEAMS.</span>
            <span className="block">ONE CHAMPION.</span>
          </h1>

          <p
            data-hero-reveal
            className="mt-6 text-base sm:text-lg text-[#A0A6AD] max-w-xl leading-relaxed"
          >
            Six teams. Six captains. One shared battlefield. Every point brings us closer to glory.
          </p>

          <div data-hero-reveal className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/teams"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#C6FF00] text-[#090B0D] font-display font-extrabold text-base uppercase tracking-[0.1em] hover:bg-[#d8ff4d] transition-colors whitespace-nowrap shrink-0"
            >
              <span>EXPLORE TEAMS</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/schedule"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#15191D] text-[#F4F4F0] border border-[#292E33] hover:border-[#C6FF00] font-display font-bold text-base uppercase tracking-[0.1em] transition-colors whitespace-nowrap shrink-0"
            >
              <Calendar className="w-4 h-4 text-[#C6FF00]" />
              <span>VIEW EVENT SCHEDULE</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Broadcast Edge Accent */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#C6FF00] via-[#FF5A36] to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
