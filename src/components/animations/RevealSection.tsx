import { ReactNode, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  staggerSelector?: string;
  delay?: number;
}

export function RevealSection({
  children,
  className = '',
  staggerSelector,
  delay = 0,
}: RevealSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      const targets = staggerSelector ? el.querySelectorAll(staggerSelector) : el;
      gsap.from(targets, {
        y: 18,
        opacity: 0,
        duration: 0.5,
        delay,
        stagger: staggerSelector ? 0.06 : 0,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [delay, reducedMotion, staggerSelector]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
