import { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowUpLeft, Sparkles } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../../data/portfolio';
import { useIsMobile, useReducedMotion } from '../../hooks/useReducedMotion';
import { MagneticButton } from '../motion/MagneticButton';
import { SplitText } from '../motion/SplitText';

const LazyHeroUniverseCanvas = lazy(() =>
  import('./HeroUniverseCanvas').then((m) => ({ default: m.HeroUniverseCanvas }))
);

interface HeroSectionProps {
  onNavigate: (target: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile(768);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        '.hero-badge',
        { y: -18, opacity: 0, filter: 'blur(6px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.75, clearProps: 'filter' }
      )
        .fromTo(
          '.hero-name-giant',
          { y: 36, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 0.9 },
          '-=0.45'
        )
        .fromTo(
          '.hero-desc',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.35'
        )
        .fromTo(
          '.hero-cta-group',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75 },
          '-=0.45'
        )
        .fromTo(
          '.hero-scroll-cue',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.3'
        );
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#050508] pt-24 pb-24"
    >
      {/* Atmospheric volumetric radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2563FF]/16 blur-[160px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 right-1/3 h-[420px] w-[420px] rounded-full bg-[#8B5CF6]/14 blur-[150px]"
      />
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-45" />

      {/* 3D Interactive Universe + Orbiting Tech Logos (Lazy Loaded) */}
      <Suspense
        fallback={
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,255,0.12)_0%,transparent_65%)]" />
        }
      >
        <LazyHeroUniverseCanvas isMobile={isMobile} reducedMotion={reducedMotion} />
      </Suspense>

      <div className="relative z-20 mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-6 pointer-events-none">
        <div className="hero-name-giant mb-3 flex flex-col items-center">
          <div className="flex items-center gap-3 sm:gap-5">
            <span className="h-px w-8 sm:w-14 bg-gradient-to-l from-[#00C8FF] to-transparent" />
            <span className="font-display text-2xl sm:text-4xl lg:text-5xl font-black leading-[1.38] py-1 tracking-tight text-[#F7F7FF]">
              {DEVELOPER_PROFILE.brandAr}
            </span>
            <span
              className="font-latin text-xl sm:text-3xl lg:text-4xl font-black leading-[1.35] py-1 tracking-[0.28em] text-cyber-gradient"
              dir="ltr"
            >
              {DEVELOPER_PROFILE.brandEn}
            </span>
            <span className="h-px w-8 sm:w-14 bg-gradient-to-r from-[#8B5CF6] to-transparent" />
          </div>
          <span className="mt-1.5 font-mono text-[11px] sm:text-xs tracking-[0.26em] text-[#9999AD]" dir="ltr">
            {DEVELOPER_PROFILE.roleEn}
          </span>
        </div>

        {/* Main Oversized Headline (Arabic + Signature English Tag) */}
        <SplitText
          as="h1"
          mode="words"
          triggerOnScroll={false}
          delay={0.2}
          stagger={0.07}
          text={DEVELOPER_PROFILE.heroHeadlineAr}
          className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-black leading-[1.35] py-1 tracking-tight text-[#F7F7FF] drop-shadow-[0_10px_40px_rgba(5,5,8,0.95)]"
        />

        <SplitText
          as="p"
          mode="chars"
          dir="ltr"
          triggerOnScroll={false}
          delay={0.45}
          stagger={0.022}
          text={DEVELOPER_PROFILE.heroHeadlineEn}
          className="mt-3 font-latin text-sm sm:text-lg font-extrabold leading-[1.4] tracking-[0.3em] text-[#00C8FF] drop-shadow-[0_0_20px_rgba(0,200,255,0.45)]"
        />

        {/* Crisp Arabic Description */}
        <p className="hero-desc mt-5 max-w-2xl rounded-2xl border border-white/[0.06] bg-[#050508]/65 px-5 py-3 text-sm sm:text-base md:text-lg leading-relaxed text-[#9999AD] backdrop-blur-sm">
          {DEVELOPER_PROFILE.heroSubheadlineAr}
        </p>

        {/* Primary Magnetic CTA Buttons */}
        <div className="hero-cta-group pointer-events-auto mt-8 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton
            variant="primary"
            cursorLabel="المشاريع"
            onClick={() => onNavigate('#work')}
          >
            <span>استكشف المشاريع</span>
            <ArrowUpLeft className="h-4 w-4" />
          </MagneticButton>

          <MagneticButton
            variant="secondary"
            cursorLabel="تواصل"
            onClick={() => onNavigate('#contact')}
          >
            <span>لنعمل معاً</span>
            <span className="font-mono text-[11px] text-[#00C8FF]" dir="ltr">
              LET&apos;S TALK
            </span>
          </MagneticButton>
        </div>

        {/* Subtle interaction hint for orbiting 3D logos */}
        <p className="mt-6 font-mono text-[11px] text-[#9999AD]/80">
          مرّر المؤشر أو المس أي شعار تقني في الفضاء الثلاثي لاستكشاف دوره
        </p>
      </div>

      {/* Bottom Animated Scroll Indicator */}
      <button
        type="button"
        onClick={() => onNavigate('#work')}
        className="hero-scroll-cue group absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-xs text-[#9999AD] transition-colors hover:text-[#00C8FF]"
      >
        <span className="font-mono text-[10px] tracking-[0.25em]" dir="ltr">
          SCROLL TO EXPLORE
        </span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1 group-hover:border-[#00C8FF]/60">
          <ArrowDown className="h-3 w-3 animate-bounce text-[#00C8FF]" />
        </span>
      </button>
    </section>
  );
}
