import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Trophy } from 'lucide-react';
import { CHAMPION_SLUG, RUNNER_UP_SLUG } from '../../data/results';
import { getTeamBySlug } from '../../data/teams';
import { DENNY_TEAM_PHOTO } from '../../data/tournament';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { TeamBadge } from '../teams/TeamBadge';
import { ArenaImage } from '../ui/ArenaImage';
import { ChampionshipParticles } from './ChampionshipParticles';

gsap.registerPlugin(ScrollTrigger);

export function ChampionBanner() {
  const champion = getTeamBySlug(CHAMPION_SLUG)!;
  const runnerUp = getTeamBySlug(RUNNER_UP_SLUG)!;
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      const topBar = section.querySelector('[data-champion-bar]');
      const card = section.querySelector('[data-champion-card]');
      const lightSweep = section.querySelector('[data-champion-sweep]');
      const staggerItems = section.querySelectorAll('[data-champion-reveal]');
      const photo = section.querySelector('[data-champion-photo]');
      const trophy = section.querySelector('[data-champion-trophy]');
      const badgePulse = section.querySelector('[data-champion-pulse]');
      const badgeGlow = section.querySelector('[data-champion-badge-glow]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 92%',
          once: true,
        },
      });

      if (topBar) {
        tl.from(topBar, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform',
        });
      }

      if (card) {
        tl.from(
          card,
          {
            y: 28,
            scale: 0.985,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.5'
        );
      }

      if (staggerItems.length > 0) {
        tl.from(
          staggerItems,
          {
            y: 18,
            opacity: 0,
            duration: 0.48,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.38'
        );
      }

      if (photo) {
        tl.from(
          photo,
          {
            scale: 1.08,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          '-=0.55'
        );
      }

      if (lightSweep) {
        tl.fromTo(
          lightSweep,
          { xPercent: -130, opacity: 0 },
          {
            xPercent: 240,
            opacity: 0.45,
            duration: 1.1,
            ease: 'power2.inOut',
            clearProps: 'opacity',
          },
          '-=0.6'
        );
      }

      if (trophy) {
        gsap.to(trophy, {
          scale: 1.2,
          duration: 1.25,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (badgePulse) {
        gsap.to(badgePulse, {
          scale: 1.12,
          opacity: 0.25,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (badgeGlow) {
        gsap.to(badgeGlow, {
          scale: 1.25,
          opacity: 0.8,
          duration: 1.7,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0D1014] border-b border-[#292E33] relative overflow-hidden"
      aria-label="RELAY TOURNAMENT 2026 Champion"
    >
      <div
        data-champion-bar
        className="h-[3px] w-full"
        style={{
          background: `linear-gradient(90deg, ${champion.identity.primaryHex}, #C6FF00, #FF5A36)`,
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-6">
        <div
          data-champion-card
          className="relative bg-[#15191D] border border-[#292E33] grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden"
        >
          <ChampionshipParticles variant="champion" />

          {/* Diagonal Light Sheen */}
          <div
            data-champion-sweep
            className="absolute inset-y-0 left-0 w-1/3 pointer-events-none z-10 -skew-x-12 will-change-transform"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(198, 255, 0, 0.12) 50%, transparent 100%)',
              opacity: 0,
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-start gap-5">
              <div data-champion-reveal className="relative shrink-0 self-start">
                <div
                  data-champion-badge-glow
                  className="absolute -inset-3 rounded-full blur-xl pointer-events-none will-change-transform opacity-45"
                  style={{ backgroundColor: 'rgba(198, 255, 0, 0.35)' }}
                  aria-hidden="true"
                />
                <div
                  data-champion-pulse
                  className="absolute -inset-1.5 border border-[#C6FF00]/80 pointer-events-none will-change-transform"
                  style={{ boxShadow: '0 0 18px rgba(198, 255, 0, 0.32)' }}
                  aria-hidden="true"
                />
                <TeamBadge team={champion} size="lg" />
              </div>

              <div className="min-w-0">
                <div
                  data-champion-reveal
                  className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold uppercase tracking-[0.16em] text-[#C6FF00]"
                >
                  <span
                    data-champion-trophy
                    className="inline-flex shrink-0 will-change-transform"
                    style={{ filter: 'drop-shadow(0 0 8px rgba(198, 255, 0, 0.65))' }}
                  >
                    <Trophy className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span>RELAY TOURNAMENT 2026 CHAMPIONS</span>
                  <span aria-hidden="true" className="text-[#777E86]">·</span>
                  <span className="text-[#A0A6AD]">Grand Final · Court 4</span>
                </div>

                <h2
                  data-champion-reveal
                  className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-[#F4F4F0] leading-[0.95]"
                >
                  Team {champion.number} — {champion.name}
                </h2>

                <p
                  data-champion-reveal
                  className="mt-3 text-sm sm:text-base text-[#A0A6AD] leading-relaxed max-w-2xl"
                >
                  Team Denny defeated Group A winner Team {runnerUp.name} in the 100-point Grand Final on Court 4 at
                  Muthooth Badminton Academy to lift the 2026 championship trophy.
                </p>

                <div
                  data-champion-reveal
                  className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#F4F4F0]"
                >
                  <span>Captain: {champion.captain}</span>
                  <span aria-hidden="true" className="text-[#777E86]">·</span>
                  <span>Group B Qualifier (Court 3)</span>
                  <span aria-hidden="true" className="text-[#777E86]">·</span>
                  <span className="text-[#A0A6AD]">Committee Tie-Breaker Winner</span>
                </div>
              </div>
            </div>

            <div
              data-champion-reveal
              className="pt-4 border-t border-[#292E33] flex flex-wrap items-center gap-3"
            >
              <Link
                to={`/teams/${champion.slug}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C6FF00] text-[#090B0D] font-display font-extrabold text-sm uppercase tracking-[0.12em] hover:bg-[#d8ff4d] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Champion Squad</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/results"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#090B0D] text-[#F4F4F0] border border-[#292E33] hover:border-[#C6FF00] font-display font-bold text-sm uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0"
              >
                <span>All Match Results</span>
                <ArrowRight className="w-4 h-4 text-[#C6FF00]" />
              </Link>
            </div>
          </div>

          <div
            data-champion-photo
            className="relative z-10 lg:col-span-5 min-h-[260px] lg:min-h-full border-t lg:border-t-0 lg:border-l border-[#292E33] overflow-hidden"
          >
            <ArenaImage
              src={DENNY_TEAM_PHOTO}
              alt="Team Denny holding championship trophies after winning RELAY TOURNAMENT 2026"
              containerClassName="w-full h-full"
              className="w-full h-full object-cover object-center"
              fallbackLabel="Team Denny — 2026 Champions"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#090B0D]/80 via-transparent to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F4F4F0]">
              <span>Team Denny · 1st Place</span>
              <span className="text-[#C6FF00]">Court 4 Grand Final</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
