import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STAGES } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SplitText } from '../motion/SplitText';

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const spineRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.process-timeline',
              start: 'top 72%',
              end: 'bottom 70%',
              scrub: 0.8,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>('.process-stage-card').forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.25, y: 40, filter: 'blur(6px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'filter',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              once: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050508] py-24 sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#2563FF]/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <div className="mb-16 text-center space-y-4">
          <div className="inline-flex items-center gap-3">
            <span className="font-mono text-xs text-[#00C8FF]">06 // PROCESS</span>
            <span className="h-px w-8 bg-[#00C8FF]/50" />
            <span className="text-xs text-[#9999AD]">من الفكرة إلى السحابة</span>
          </div>
          <SplitText
            as="h2"
            mode="words"
            text="مِنْهَجِيَّةُ بِنَاءِ الأَنْظِمَةِ"
            className="font-display text-3xl sm:text-5xl lg:text-6xl font-black leading-[1.38] py-1 text-[#F7F7FF]"
          />
          <p className="mx-auto max-w-xl text-sm sm:text-base text-[#9999AD]" dir="ltr">
            DISCOVER → DESIGN → DEVELOP → DEPLOY
          </p>
        </div>

        {/* Connected Scroll-Driven Spine */}
        <div className="process-timeline relative">
          {/* Base dim track */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 right-5 md:right-1/2 w-px bg-white/10 md:translate-x-1/2"
          />
          {/* Animated glowing laser conduit */}
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute top-0 bottom-0 right-5 md:right-1/2 w-[2px] origin-top bg-gradient-to-b from-[#00C8FF] via-[#2563FF] to-[#8B5CF6] shadow-[0_0_20px_#00C8FF] md:translate-x-1/2"
          />

          <div className="space-y-12 md:space-y-16">
            {PROCESS_STAGES.map((stage, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={stage.id}
                  className={`process-stage-card relative flex flex-col md:flex-row items-start md:items-center ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Node Beacon */}
                  <div
                    className="absolute right-5 md:right-1/2 top-7 md:top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full border bg-[#050508]"
                    style={{
                      borderColor: stage.accent,
                      boxShadow: `0 0 22px ${stage.accent}66`,
                    }}
                  >
                    <span className="font-mono text-xs font-bold text-[#F7F7FF]">
                      {stage.step}
                    </span>
                  </div>

                  {/* Card Container */}
                  <div
                    className={`w-full pr-14 md:pr-0 md:w-[45%] ${
                      isEven ? 'md:pl-10' : 'md:pr-10'
                    }`}
                  >
                    <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0B0B14]/90 p-6 sm:p-8 transition-all duration-300 hover:border-white/25">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 right-0 h-1 w-full opacity-75"
                        style={{
                          background: `linear-gradient(90deg, transparent, ${stage.accent}, transparent)`,
                        }}
                      />

                      <div className="flex items-center justify-between gap-3">
                        <span
                          className="font-mono text-xs font-bold tracking-[0.2em]"
                          style={{ color: stage.accent }}
                          dir="ltr"
                        >
                          {stage.titleEn}
                        </span>
                        <span className="font-mono text-[11px] text-[#9999AD]">
                          STAGE // {stage.step}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-bold leading-[1.35] text-[#F7F7FF]">
                        {stage.titleAr}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#00C8FF]/85">
                        {stage.subtitleAr}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#9999AD]">
                        {stage.descriptionAr}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.07] pt-4">
                        {stage.deliverablesAr.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-[#F7F7FF]/85"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
