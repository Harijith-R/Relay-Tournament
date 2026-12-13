import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface ParticleSpec {
  id: string;
  left: string;
  top: string;
  size: number;
  dx: number;
  dy: number;
  duration: number;
  delay: number;
  opacity: number;
  color: string;
}

const CHAMPION_PARTICLES: ParticleSpec[] = [
  { id: 'c1', left: '6%', top: '22%', size: 5, dx: 14, dy: -26, duration: 2.8, delay: 0.05, opacity: 0.85, color: '#C6FF00' },
  { id: 'c2', left: '12%', top: '68%', size: 4, dx: -10, dy: -22, duration: 3.4, delay: 0.12, opacity: 0.7, color: '#10B981' },
  { id: 'c3', left: '18%', top: '38%', size: 6, dx: 18, dy: -32, duration: 3.1, delay: 0.18, opacity: 0.9, color: '#C6FF00' },
  { id: 'c4', left: '26%', top: '78%', size: 4, dx: 12, dy: -24, duration: 2.6, delay: 0.24, opacity: 0.65, color: '#F4F4F0' },
  { id: 'c5', left: '34%', top: '18%', size: 5, dx: -14, dy: -20, duration: 3.6, delay: 0.1, opacity: 0.8, color: '#C6FF00' },
  { id: 'c6', left: '42%', top: '52%', size: 3, dx: 16, dy: -28, duration: 2.9, delay: 0.28, opacity: 0.75, color: '#10B981' },
  { id: 'c7', left: '49%', top: '82%', size: 5, dx: -12, dy: -26, duration: 3.3, delay: 0.16, opacity: 0.8, color: '#C6FF00' },
  { id: 'c8', left: '54%', top: '28%', size: 4, dx: 12, dy: -22, duration: 2.7, delay: 0.2, opacity: 0.7, color: '#F4F4F0' },
  { id: 'c9', left: '8%', top: '48%', size: 7, dx: 20, dy: -30, duration: 3.8, delay: 0.08, opacity: 0.75, color: '#C6FF00' },
  { id: 'c10', left: '22%', top: '14%', size: 3, dx: -8, dy: -18, duration: 2.5, delay: 0.3, opacity: 0.65, color: '#10B981' },
  { id: 'c11', left: '38%', top: '72%', size: 6, dx: 14, dy: -28, duration: 3.5, delay: 0.14, opacity: 0.85, color: '#C6FF00' },
  { id: 'c12', left: '46%', top: '15%', size: 4, dx: -10, dy: -24, duration: 3.0, delay: 0.22, opacity: 0.7, color: '#10B981' },
];

const RUNNERUP_PARTICLES: ParticleSpec[] = [
  { id: 'r1', left: '46%', top: '24%', size: 5, dx: 14, dy: -24, duration: 3.0, delay: 0.08, opacity: 0.8, color: '#FF5A36' },
  { id: 'r2', left: '54%', top: '72%', size: 4, dx: -12, dy: -22, duration: 3.5, delay: 0.14, opacity: 0.7, color: '#F59E0B' },
  { id: 'r3', left: '62%', top: '34%', size: 6, dx: 16, dy: -28, duration: 3.2, delay: 0.2, opacity: 0.85, color: '#FF5A36' },
  { id: 'r4', left: '70%', top: '80%', size: 4, dx: 10, dy: -20, duration: 2.8, delay: 0.26, opacity: 0.65, color: '#F4F4F0' },
  { id: 'r5', left: '78%', top: '20%', size: 5, dx: -14, dy: -22, duration: 3.7, delay: 0.12, opacity: 0.75, color: '#FF5A36' },
  { id: 'r6', left: '86%', top: '58%', size: 3, dx: 12, dy: -26, duration: 2.9, delay: 0.24, opacity: 0.7, color: '#F59E0B' },
  { id: 'r7', left: '92%', top: '76%', size: 5, dx: -10, dy: -24, duration: 3.4, delay: 0.18, opacity: 0.8, color: '#FF5A36' },
  { id: 'r8', left: '66%', top: '16%', size: 4, dx: 14, dy: -18, duration: 2.7, delay: 0.22, opacity: 0.65, color: '#F4F4F0' },
  { id: 'r9', left: '50%', top: '52%', size: 6, dx: 16, dy: -28, duration: 3.8, delay: 0.1, opacity: 0.75, color: '#FF5A36' },
  { id: 'r10', left: '82%', top: '38%', size: 4, dx: -10, dy: -20, duration: 3.1, delay: 0.28, opacity: 0.7, color: '#F59E0B' },
];

interface ChampionshipParticlesProps {
  variant: 'champion' | 'runnerup';
}

export function ChampionshipParticles({ variant }: ChampionshipParticlesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const particles = variant === 'champion' ? CHAMPION_PARTICLES : RUNNERUP_PARTICLES;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    const ctx = gsap.context(() => {
      const nodes = container.querySelectorAll<HTMLElement>('[data-particle-idx]');
      const ambientGlow = container.querySelector<HTMLElement>('[data-ambient-glow]');

      if (ambientGlow) {
        gsap.fromTo(
          ambientGlow,
          { opacity: 0, scale: 0.85 },
          {
            opacity: 0.55,
            scale: 1,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: container,
              start: 'top 95%',
              once: true,
            },
          }
        );

        gsap.to(ambientGlow, {
          opacity: 0.85,
          scale: 1.12,
          duration: 2.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      nodes.forEach((node, index) => {
        const spec = particles[index];
        if (!spec) return;

        gsap.fromTo(
          node,
          { opacity: 0, scale: 0 },
          {
            opacity: spec.opacity,
            scale: 1,
            duration: 0.65,
            delay: spec.delay,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: container,
              start: 'top 95%',
              once: true,
            },
          }
        );

        gsap.to(node, {
          x: spec.dx,
          y: spec.dy,
          scale: 1.35,
          opacity: spec.opacity * 0.35,
          duration: spec.duration,
          delay: spec.delay + 0.3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [particles, reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
      aria-hidden="true"
    >
      {/* Ambient Radial Spotlight Aura */}
      <div
        data-ambient-glow
        className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl will-change-transform"
        style={{
          left: variant === 'champion' ? '6%' : '56%',
          top: '-18%',
          background:
            variant === 'champion'
              ? 'radial-gradient(circle, rgba(198,255,0,0.22) 0%, rgba(16,185,129,0.08) 50%, transparent 75%)'
              : 'radial-gradient(circle, rgba(255,90,54,0.2) 0%, rgba(245,158,11,0.08) 50%, transparent 75%)',
        }}
      />

      {/* Glowing Particle Motes */}
      {particles.map((p, idx) => (
        <span
          key={p.id}
          data-particle-idx={idx}
          className="absolute rounded-full will-change-transform"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 2.5}px ${p.color}, 0 0 ${p.size * 5}px ${p.color}`,
          }}
        />
      ))}
    </div>
  );
}
