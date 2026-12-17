import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface ClipPathRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'center' | 'right';
  delay?: number;
}

export function ClipPathReveal({
  children,
  className = '',
  direction = 'up',
  delay = 0,
}: ClipPathRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    const initialClip =
      direction === 'center'
        ? 'inset(12% 10% 12% 10% round 24px)'
        : direction === 'right'
          ? 'inset(0% 0% 0% 100% round 16px)'
          : 'inset(18% 0% 0% 0% round 16px)';

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          clipPath: initialClip,
          opacity: 0.2,
          scale: 1.04,
          filter: 'blur(6px)',
        },
        {
          clipPath: 'inset(0% 0% 0% 0% round 16px)',
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          duration: 1.05,
          delay,
          ease: 'power3.out',
          clearProps: 'filter,clipPath,transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [direction, delay, reducedMotion]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
