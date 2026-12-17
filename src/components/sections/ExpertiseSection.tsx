import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERTISE_PILLARS, type ExpertisePillar } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SplitText } from '../motion/SplitText';

gsap.registerPlugin(ScrollTrigger);

const ACCENT_MAP = {
  electric: {
    hex: '#2563FF',
    borderHover: 'hover:border-[#2563FF]/60',
    glow: 'rgba(37, 99, 255, 0.22)',
    badge: 'bg-[#2563FF]/15 text-[#7CA4FF] border-[#2563FF]/35',
  },
  cyan: {
    hex: '#00C8FF',
    borderHover: 'hover:border-[#00C8FF]/60',
    glow: 'rgba(0, 200, 255, 0.22)',
    badge: 'bg-[#00C8FF]/15 text-[#00C8FF] border-[#00C8FF]/35',
  },
  purple: {
    hex: '#8B5CF6',
    borderHover: 'hover:border-[#8B5CF6]/60',
    glow: 'rgba(139, 92, 246, 0.22)',
    badge: 'bg-[#8B5CF6]/15 text-[#C4B5FD] border-[#8B5CF6]/35',
  },
};

function PillarCard({ pillar, index }: { pillar: ExpertisePillar; index: number }) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const style = ACCENT_MAP[pillar.accent];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--px', `${e.clientX - rect.left}px`);
    el.style.setProperty('--py', `${e.clientY - rect.top}px`);
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`expertise-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0B0B14]/85 p-6 sm:p-7 transition-all duration-300 ${style.borderHover}`}
    >
      {/* Pointer-tracked neon spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(280px circle at var(--px, 50%) var(--py, 50%), ${style.glow}, transparent 72%)`,
        }}
      />

      {/* Animated geometric architecture signal SVG */}
      <div className="relative z-10 mb-6 flex items-start justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] tracking-widest text-[#9999AD]" dir="ltr">
            {pillar.code}
          </span>
          <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold leading-[1.35] text-[#F7F7FF]">
            {pillar.titleAr}
          </h3>
          <p className="mt-0.5 font-mono text-[11px] text-[#9999AD]" dir="ltr">
            {pillar.titleEn}
          </p>
        </div>

        {/* Custom vector constellation badge instead of progress bar */}
        <svg
          viewBox="0 0 64 64"
          className="h-14 w-14 shrink-0 text-[#F7F7FF]/70 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="32"
            cy="32"
            r="26"
            stroke={style.hex}
            strokeOpacity="0.28"
            strokeDasharray="4 4"
          />
          <circle
            cx="32"
            cy="32"
            r={12 + (index % 3) * 3}
            stroke={style.hex}
            strokeOpacity="0.65"
            strokeWidth="1.4"
          />
          <path
            d="M14 32H50M32 14V50"
            stroke={style.hex}
            strokeOpacity="0.25"
            strokeWidth="1"
          />
          <circle cx="32" cy="32" r="4" fill={style.hex} />
          <circle cx="50" cy="32" r="2.5" fill="#F7F7FF" />
          <circle cx="32" cy="14" r="2" fill={style.hex} />
        </svg>
      </div>

      <p className="relative z-10 text-sm leading-relaxed text-[#9999AD]">
        {pillar.summaryAr}
      </p>

      {/* Architectural capabilities & node matrix */}
      <div className="relative z-10 mt-6 space-y-4 border-t border-white/[0.08] pt-5">
        <ul className="space-y-1.5 text-xs text-[#F7F7FF]/85">
          {pillar.capabilitiesAr.map((cap) => (
            <li key={cap} className="flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 rounded-full shrink-0"
                style={{ backgroundColor: style.hex, boxShadow: `0 0 8px ${style.hex}` }}
              />
              <span>{cap}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5" dir="ltr">
          {pillar.nodes.map((node) => (
            <span
              key={node}
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${style.badge}`}
            >
              {node}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function ExpertiseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.expertise-card',
        { y: 40, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.75,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.expertise-grid',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050508] py-24 sm:py-32"
    >
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-[#8B5CF6]">05 // EXPERTISE</span>
              <span className="h-px w-10 bg-gradient-to-l from-[#8B5CF6] to-transparent" />
              <span className="text-xs text-[#9999AD]">القدرات الهندسية الشاملة</span>
            </div>
            <SplitText
              as="h2"
              mode="words"
              text="مَعْمَارِيَّةُ السَّيْطَرَةِ الكَامِلَةِ"
              className="font-display text-3xl sm:text-5xl font-black leading-[1.38] py-1 text-[#F7F7FF]"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9999AD]">
            ست ركائز هندسية مترابطة تغطي دورة حياة المنتج الرقمي بالكامل؛ من أول تفاعل على الشاشة
            وحتى استقرار الحاويات على السحابة.
          </p>
        </div>

        <div className="expertise-grid grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {EXPERTISE_PILLARS.map((pillar, idx) => (
            <PillarCard key={pillar.id} pillar={pillar} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
