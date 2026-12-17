import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  strength?: number;
  cursorLabel?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  href?: string;
  target?: string;
  rel?: string;
}

export function MagneticButton({
  children,
  strength = 0.34,
  cursorLabel,
  variant = 'primary',
  className = '',
  href,
  onClick,
  ...rest
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLElement | null>(null);
  const sheenRef = useRef<HTMLSpanElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = btnRef.current;
    if (!el || reducedMotion) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      xTo(relX * strength);
      yTo(relY * strength);

      if (sheenRef.current) {
        const localX = e.clientX - rect.left;
        const localY = e.clientY - rect.top;
        sheenRef.current.style.setProperty('--mx', `${localX}px`);
        sheenRef.current.style.setProperty('--my', `${localY}px`);
        sheenRef.current.style.opacity = '1';
      }
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
      if (sheenRef.current) {
        sheenRef.current.style.opacity = '0';
      }
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [strength, reducedMotion]);

  const variantStyles =
    variant === 'primary'
      ? 'bg-[#2563FF] text-[#F7F7FF] border border-[#00C8FF]/45 shadow-[0_0_28px_rgba(37,99,255,0.4)] hover:shadow-[0_0_40px_rgba(0,200,255,0.55)]'
      : variant === 'secondary'
        ? 'bg-[#0B0B14]/85 text-[#F7F7FF] border border-[#F7F7FF]/20 hover:border-[#8B5CF6]/70 hover:shadow-[0_0_28px_rgba(139,92,246,0.3)]'
        : 'bg-transparent text-[#F7F7FF] border border-white/10 hover:border-[#00C8FF]/50';

  const sharedClass = `group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-300 ${variantStyles} ${className}`;

  const inner = (
    <>
      <span
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(120px circle at var(--mx, 50%) var(--my, 50%), rgba(0, 200, 255, 0.32), transparent 70%)',
        }}
      />
      <span className="relative z-10 flex items-center gap-2.5">{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        ref={(node) => {
          btnRef.current = node;
        }}
        href={href}
        data-cursor="magnetic"
        data-cursor-label={cursorLabel}
        className={sharedClass}
        target={rest.target}
        rel={rest.rel}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={(node) => {
        btnRef.current = node;
      }}
      type={rest.type ?? 'button'}
      onClick={onClick}
      data-cursor="magnetic"
      data-cursor-label={cursorLabel}
      className={sharedClass}
      {...rest}
    >
      {inner}
    </button>
  );
}
