import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<'default' | 'magnetic' | 'project' | 'tech'>('default');
  const labelRef = useRef<string>('');
  const [label, setLabel] = useState<string>('');
  const [mode, setMode] = useState<'default' | 'magnetic' | 'project' | 'tech'>('default');
  const reducedMotion = useReducedMotion();
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(pointer: fine)').matches;
  });

  useEffect(() => {
    if (reducedMotion || !enabled) return;

    document.body.classList.add('has-custom-cursor');

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const xDot = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3.out' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3.out' });
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      dot.style.opacity = '1';
      ring.style.opacity = '1';
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]');
      let nextMode: 'default' | 'magnetic' | 'project' | 'tech' = 'default';
      let nextLabel = '';
      if (target) {
        nextMode = (target.getAttribute('data-cursor') || 'magnetic') as
          | 'default'
          | 'magnetic'
          | 'project'
          | 'tech';
        nextLabel = target.getAttribute('data-cursor-label') || '';
      } else {
        const interactive = (e.target as HTMLElement | null)?.closest('a, button, [role="button"]');
        if (interactive) {
          nextMode = 'magnetic';
        }
      }

      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
      if (nextLabel !== labelRef.current) {
        labelRef.current = nextLabel;
        setLabel(nextLabel);
      }
    };

    const onLeaveWindow = () => {
      if (dot) dot.style.opacity = '0';
      if (ring) ring.style.opacity = '0';
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeaveWindow);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeaveWindow);
    };
  }, [reducedMotion, enabled]);

  if (!enabled || reducedMotion) return null;

  const ringSize =
    mode === 'project'
      ? 'h-20 w-20 bg-[#2563FF]/25 border-[#00C8FF] backdrop-blur-sm'
      : mode === 'magnetic'
        ? 'h-12 w-12 bg-[#8B5CF6]/15 border-[#8B5CF6]/80'
        : mode === 'tech'
          ? 'h-11 w-11 bg-[#00C8FF]/15 border-[#00C8FF]/80'
          : 'h-9 w-9 bg-transparent border-[#00C8FF]/45';

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9998] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,background-color,border-color] duration-200 flex items-center justify-center opacity-0 ${ringSize}`}
      >
        {label ? (
          <span className="text-[11px] font-bold tracking-wide text-[#F7F7FF] whitespace-nowrap">
            {label}
          </span>
        ) : null}
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-150 opacity-0 ${
          mode === 'project'
            ? 'h-1.5 w-1.5 scale-0 bg-[#00C8FF]'
            : 'h-2 w-2 bg-[#00C8FF] shadow-[0_0_12px_#00C8FF]'
        }`}
      />
    </>
  );
}
