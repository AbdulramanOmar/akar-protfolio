import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Cpu, Globe2, ShieldCheck } from 'lucide-react';
import { ABOUT_STATS, DEVELOPER_PROFILE } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SplitText } from '../motion/SplitText';
import { ClipPathReveal } from '../motion/ClipPathReveal';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (parallaxRef.current) {
        gsap.to(parallaxRef.current, {
          y: -48,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        });
      }

      gsap.fromTo(
        '.about-stat-card',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-stats-grid',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050508] py-24 sm:py-32 lg:py-40"
    >
      {/* Background atmospheric depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full bg-[#2563FF]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/5 h-[360px] w-[360px] rounded-full bg-[#8B5CF6]/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Technical Label */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#00C8FF]">04 // ABOUT</span>
            <span className="h-px w-10 bg-gradient-to-l from-[#00C8FF] to-transparent" />
            <span className="text-xs font-medium tracking-wider text-[#9999AD]">
              الهوية الهندسية والرؤية
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#9999AD]" dir="ltr">
            ARCH // FULL-STACK CORE
          </span>
        </div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Right Column (Primary Narrative in RTL) */}
          <div className="lg:col-span-7 space-y-8">
            <SplitText
              as="h2"
              mode="words"
              text="مِنْ نَوَاةِ قَاعِدَةِ البَيَانَاتِ إِلَى تَفَاصِيلِ البِكْسِلِ الأَخِيرِ."
              className="font-display text-3xl sm:text-5xl lg:text-6xl font-black leading-[1.38] py-1 tracking-tight text-[#F7F7FF]"
            />

            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#9999AD]">
              أنا{' '}
              <span className="font-bold text-[#F7F7FF]">{DEVELOPER_PROFILE.brandAr}</span>، مطور{' '}
              <span className="font-latin text-[#00C8FF]" dir="ltr">
                Full-Stack
              </span>{' '}
              أتعامل مع كل مشروع بوصفه منظومة رقمية حية؛ أجمع بين حسّ التصميم السينمائي الجريء
              والانضباط الصارم لهندسة الخوادم، قواعد البيانات، وأمن واجهات البرمجة.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl border border-white/10 bg-[#0B0B14]/80 p-5 transition-colors hover:border-[#00C8FF]/40">
                <div className="mb-3 flex items-center gap-2.5 text-[#00C8FF]">
                  <Code2 className="h-5 w-5" />
                  <span className="font-display text-sm font-bold text-[#F7F7FF]">
                    تجربة أمامية تفاعلية
                  </span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#9999AD]">
                  واجهات React وNext.js مدعومة بـ TypeScript وThree.js وGSAP تتحول فيها التفاعلات إلى
                  تجربة بصرية سلسة بسرعة 60 إطاراً في الثانية.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0B0B14]/80 p-5 transition-colors hover:border-[#8B5CF6]/40">
                <div className="mb-3 flex items-center gap-2.5 text-[#8B5CF6]">
                  <Cpu className="h-5 w-5" />
                  <span className="font-display text-sm font-bold text-[#F7F7FF]">
                    بنية خلفية وسحابية صلبة
                  </span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#9999AD]">
                  خوادم Node.js وPostgreSQL وRedis مهيأة على Linux مع Nginx وDocker وAWS لتحمّل
                  الضغط العالي وتشغيل الأنظمة الحيوية بلا انقطاع.
                </p>
              </div>
            </div>
          </div>

          {/* Left Column (Parallax Holographic Telemetry Card) */}
          <div ref={parallaxRef} className="lg:col-span-5">
            <ClipPathReveal direction="center">
              <div className="relative overflow-hidden rounded-3xl border border-[#2563FF]/30 bg-[#0B0B14]/90 p-6 sm:p-8 shadow-[0_24px_80px_rgba(37,99,255,0.16)]">
                <div className="cyber-grid-fine absolute inset-0 opacity-60 pointer-events-none" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -left-20 h-56 w-56 rounded-full bg-[#2563FF]/25 blur-[70px]"
                />

                <div className="relative z-10 space-y-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <p className="font-mono text-[11px] text-[#00C8FF]" dir="ltr">
                        SYSTEM DOSSIER // 2026
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold text-[#F7F7FF]">
                        {DEVELOPER_PROFILE.fullNameAr}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00C8FF]/40 bg-[#00C8FF]/10 px-3 py-1 font-mono text-[10px] text-[#00C8FF]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#00C8FF] animate-pulse" />
                      ACTIVE
                    </span>
                  </div>

                  <div className="space-y-3 text-xs sm:text-sm">
                    <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
                      <span className="flex items-center gap-2 text-[#9999AD]">
                        <Globe2 className="h-4 w-4 text-[#00C8FF]" />
                        التخصص الأساسي
                      </span>
                      <span className="font-mono text-xs text-[#F7F7FF]" dir="ltr">
                        Full-Stack Web Systems
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
                      <span className="flex items-center gap-2 text-[#9999AD]">
                        <ShieldCheck className="h-4 w-4 text-[#8B5CF6]" />
                        معيار الجودة
                      </span>
                      <span className="font-semibold text-[#F7F7FF]">هندسة نظيفة + أداء فائق</span>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="about-stats-grid grid grid-cols-2 gap-3 pt-2">
                    {ABOUT_STATS.map((stat) => (
                      <div
                        key={stat.labelAr}
                        className="about-stat-card rounded-2xl border border-white/10 bg-[#050508]/80 p-4"
                      >
                        <div
                          className="font-latin text-2xl sm:text-3xl font-black leading-[1.3] text-cyber-gradient"
                          dir="ltr"
                        >
                          {stat.value}
                        </div>
                        <div className="mt-1 text-xs leading-snug text-[#9999AD]">
                          {stat.labelAr}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ClipPathReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
