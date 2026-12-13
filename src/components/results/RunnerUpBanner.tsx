import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Award } from 'lucide-react';
import { RUNNER_UP_SLUG } from '../../data/results';
import { getTeamBySlug } from '../../data/teams';
import { HARIJITH_TEAM_PHOTO } from '../../data/tournament';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { TeamBadge } from '../teams/TeamBadge';
import { ArenaImage } from '../ui/ArenaImage';
import { ChampionshipParticles } from './ChampionshipParticles';

gsap.registerPlugin(ScrollTrigger);

export function RunnerUpBanner() {
  const runnerUp = getTeamBySlug(RUNNER_UP_SLUG)!;
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      const card = section.querySelector('[data-runnerup-card]');
      const lightSweep = section.querySelector('[data-runnerup-sweep]');
      const staggerItems = section.querySelectorAll('[data-runnerup-reveal]');
      const photo = section.querySelector('[data-runnerup-photo]');
      const awardIcon = section.querySelector('[data-runnerup-award]');
      const accentPulse = section.querySelector('[data-runnerup-pulse]');
      const badgePulse = section.querySelector('[data-runnerup-badge-pulse]');
      const badgeGlow = section.querySelector('[data-runnerup-badge-glow]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 94%',
          once: true,
        },
      });

      if (card) {
        tl.from(card, {
          y: 28,
          scale: 0.985,
          opacity: 0,
          duration: 0.6,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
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
            opacity: 0.4,
            duration: 1.1,
            ease: 'power2.inOut',
            clearProps: 'opacity',
          },
          '-=0.6'
        );
      }

      if (awardIcon) {
        gsap.to(awardIcon, {
          scale: 1.18,
          duration: 1.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (accentPulse) {
        gsap.to(accentPulse, {
          scaleX: 1.35,
          opacity: 0.45,
          transformOrigin: 'left center',
          duration: 1.7,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (badgePulse) {
        gsap.to(badgePulse, {
          scale: 1.11,
          opacity: 0.25,
          duration: 1.65,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (badgeGlow) {
        gsap.to(badgeGlow, {
          scale: 1.24,
          opacity: 0.78,
          duration: 1.85,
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
      aria-label="RELAY TOURNAMENT 2026 Runner-Up"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-10 sm:pb-14">
        <div
          data-runnerup-card
          className="relative bg-[#15191D] border border-[#292E33] grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden"
        >
          <ChampionshipParticles variant="runnerup" />

          {/* Diagonal Light Sheen */}
          <div
            data-runnerup-sweep
            className="absolute inset-y-0 left-0 w-1/3 pointer-events-none z-10 -skew-x-12 will-change-transform"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255, 90, 54, 0.11) 50%, transparent 100%)',
              opacity: 0,
            }}
            aria-hidden="true"
          />

          <div
            data-runnerup-photo
            className="relative z-10 lg:col-span-5 min-h-[240px] lg:min-h-full border-b lg:border-b-0 lg:border-r border-[#292E33] order-2 lg:order-1 overflow-hidden"
          >
            <ArenaImage
              src={HARIJITH_TEAM_PHOTO}
              alt="Team Harijith holding runner-up trophies at RELAY TOURNAMENT 2026"
              containerClassName="w-full h-full"
              className="w-full h-full object-cover object-center"
              fallbackLabel="Team Harijith — 2026 Runners-Up"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#090B0D]/80 via-transparent to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F4F4F0]">
              <span>Team Harijith · 2nd Place</span>
              <span className="text-[#FF5A36]">Undefeated Group A (4 PTS)</span>
            </div>
          </div>

          <div className="relative z-10 lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6 order-1 lg:order-2">
            <div>
              <div
                data-runnerup-pulse
                className="h-[2px] w-16 bg-[#FF5A36] mb-5"
                style={{ boxShadow: '0 0 12px rgba(255, 90, 54, 0.45)' }}
                aria-hidden="true"
              />
              <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                <div data-runnerup-reveal className="relative shrink-0 self-start">
                  <div
                    data-runnerup-badge-glow
                    className="absolute -inset-3 rounded-full blur-xl pointer-events-none will-change-transform opacity-40"
                    style={{ backgroundColor: 'rgba(255, 90, 54, 0.35)' }}
                    aria-hidden="true"
                  />
                  <div
                    data-runnerup-badge-pulse
                    className="absolute -inset-1.5 border border-[#FF5A36]/75 pointer-events-none will-change-transform"
                    style={{ boxShadow: '0 0 16px rgba(255, 90, 54, 0.3)' }}
                    aria-hidden="true"
                  />
                  <TeamBadge team={runnerUp} size="lg" />
                </div>

                <div className="min-w-0">
                  <div
                    data-runnerup-reveal
                    className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold uppercase tracking-[0.16em] text-[#FF5A36]"
                  >
                    <span
                      data-runnerup-award
                      className="inline-flex shrink-0 will-change-transform"
                      style={{ filter: 'drop-shadow(0 0 8px rgba(255, 90, 54, 0.6))' }}
                    >
                      <Award className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span>RELAY TOURNAMENT 2026 RUNNERS-UP</span>
                    <span aria-hidden="true" className="text-[#777E86]">·</span>
                    <span className="text-[#A0A6AD]">Grand Finalist · Court 4</span>
                  </div>

                  <h2
                    data-runnerup-reveal
                    className="mt-2 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#F4F4F0] leading-[0.95]"
                  >
                    Team {runnerUp.number} — {runnerUp.name}
                  </h2>

                  <p
                    data-runnerup-reveal
                    className="mt-3 text-sm sm:text-base text-[#A0A6AD] leading-relaxed max-w-2xl"
                  >
                    Team Harijith topped Group A undefeated (2W–0L, 4 points) across Court 5 fixtures before finishing
                    as championship Runners-Up against Team Denny in the Court 4 Grand Final.
                  </p>

                  <div
                    data-runnerup-reveal
                    className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#F4F4F0]"
                  >
                    <span>Captain: {runnerUp.captain}</span>
                    <span aria-hidden="true" className="text-[#777E86]">·</span>
                    <span>Group A Winner (Court 5)</span>
                    <span aria-hidden="true" className="text-[#777E86]">·</span>
                    <span className="tabular-nums text-[#C6FF00]">4 Points (2W–0L)</span>
                  </div>
                </div>
              </div>
            </div>

            <div
              data-runnerup-reveal
              className="pt-4 border-t border-[#292E33] flex flex-wrap items-center gap-3"
            >
              <Link
                to={`/teams/${runnerUp.slug}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#090B0D] text-[#F4F4F0] border border-[#292E33] hover:border-[#FF5A36] font-display font-bold text-sm uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Runner-Up Squad</span>
                <ArrowRight className="w-4 h-4 text-[#FF5A36]" />
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#090B0D] text-[#A0A6AD] border border-[#292E33] hover:text-[#F4F4F0] hover:border-[#C6FF00] font-display font-bold text-sm uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Team Photos</span>
                <ArrowRight className="w-4 h-4 text-[#C6FF00]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
