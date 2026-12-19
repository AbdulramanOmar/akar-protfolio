import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpLeft, ExternalLink, Layers, X } from 'lucide-react';
import { SELECTED_PROJECTS, type ProjectItem } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SplitText } from '../motion/SplitText';
import { ProjectImageSlider } from './ProjectImageSlider';

gsap.registerPlugin(ScrollTrigger);

function getProjectImages(project: ProjectItem): string[] {
  if (project.images && project.images.length > 0) return project.images;
  return project.image ? [project.image] : [];
}

export function WorkSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const triggerEl = triggerRef.current;
    const trackEl = trackRef.current;
    if (!section || !triggerEl || !trackEl || reducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const getScrollAmount = () => (trackEl.scrollWidth - window.innerWidth + 120);

      const tween = gsap.to(trackEl, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top top',
          end: () => `+=${Math.max(trackEl.scrollWidth - window.innerWidth , 1200)}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollTriggerRef.current = self;
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(-${self.progress})`;
            }
            const idx = Math.min(
              SELECTED_PROJECTS.length - 1,
              Math.floor(self.progress * SELECTED_PROJECTS.length)
            );
            setActiveIdx(idx);
          },
        },
      });
      scrollTriggerRef.current = tween.scrollTrigger ?? null;

      // Subtle inner image parallax as cards glide horizontally
      gsap.utils.toArray<HTMLElement>('.work-card-image').forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.12, xPercent: -4 },
          {
            scale: 1.02,
            xPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: triggerEl,
              start: 'top top',
              end: () => `+=${Math.max(trackEl.scrollWidth - window.innerWidth + 320, 1200)}`,
              scrub: true,
            },
          }
        );
      });

      return () => {
        scrollTriggerRef.current = null;
        tween.kill();
      };
    });

    // Mobile/Tablet vertical card reveal
    mm.add('(max-width: 1023px)', () => {
      gsap.utils.toArray<HTMLElement>('.work-project-card').forEach((card) => {
        gsap.fromTo(
          card,
          { y: 40, opacity: 0, clipPath: 'inset(10% 0% 0% 0% round 24px)' },
          {
            y: 0,
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0% round 24px)',
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    });

    return () => {
      mm.revert();
    };
  }, [reducedMotion]);

  const jumpToProject = (index: number) => {
    const st = scrollTriggerRef.current;
    if (!st) return;
    const ratio = SELECTED_PROJECTS.length > 1 ? index / (SELECTED_PROJECTS.length - 1) : 0;
    const targetScroll = st.start + (st.end - st.start) * ratio;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative border-t border-white/[0.06] bg-[#050508]"
    >
      {/* Pinned Horizontal Container on Desktop / Vertical on Mobile */}
      <div
        ref={triggerRef}
        className="relative flex flex-col justify-between overflow-hidden py-14 sm:py-20 lg:h-screen lg:py-0 lg:pt-20 lg:pb-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 left-1/4 h-[460px] w-[460px] rounded-full bg-[#2563FF]/10 blur-[150px]"
        />

        {/* Header Strip */}
        <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-4 sm:pb-5">
            <div>
              <div className="mb-1.5 sm:mb-2 flex items-center gap-2.5 sm:gap-3">
                <span className="font-mono text-[11px] sm:text-xs text-[#00C8FF]">02 // SELECTED WORK</span>
                <span className="h-px w-6 sm:w-8 bg-[#00C8FF]/50" />
                <span className="text-[11px] sm:text-xs text-[#9999AD]">مشاريع وأنظمة حقيقية</span>
              </div>
              <SplitText
                as="h2"
                mode="words"
                text="أَعْمَالٌ وَمَنْظُومَاتٌ مُخْتَارَة"
                className="font-display text-2xl sm:text-5xl font-black leading-[1.35] py-1 text-[#F7F7FF]"
              />
            </div>

            <div className="hidden lg:flex items-center gap-4">
              <span className="font-mono text-xs text-[#9999AD]">
                تصفح أفقي تفاعلي مع التمرير ({SELECTED_PROJECTS.length} مشاريع)
              </span>
              <span className="rounded-full border border-[#00C8FF]/40 bg-[#0B0B14] px-4 py-1.5 font-mono text-xs text-[#00C8FF]" dir="ltr">
                {String(activeIdx + 1).padStart(2, '0')} / {String(SELECTED_PROJECTS.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>

        {/* Horizontal Track (dir="ltr" ensures smooth left-to-right GSAP translation while card internals stay dir="rtl") */}
        <div className="relative z-10 mt-7 sm:mt-10 lg:mt-0 lg:flex lg:flex-1 lg:items-center overflow-visible">
          <div
            ref={trackRef}
            dir="rtl"
            className="flex flex-col gap-5 sm:gap-8 px-4 sm:px-6 lg:w-max lg:flex-row lg:items-center lg:gap-9 lg:px-16"
          >
            {SELECTED_PROJECTS.map((project) => (
              <article
                key={project.id}
                dir="rtl"
                data-cursor="project"
                data-cursor-label="استكشف"
                onClick={() => setSelectedProject(project)}
                className="work-project-card group relative flex w-full flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 bg-[#0B0B14]/90 transition-all duration-500 hover:border-[#00C8FF]/50 lg:h-[62vh] lg:min-h-[450px] lg:max-h-[570px] lg:w-[58vw] lg:max-w-[840px] lg:flex-row cursor-pointer shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
              >
                {/* Visual Showcase Image / Slider Side */}
                <div className="relative h-48 sm:h-72 lg:h-full lg:w-[52%] overflow-hidden bg-[#050508]">
                  <ProjectImageSlider
                    images={getProjectImages(project)}
                    alt={`${project.titleAr} - ${project.titleEn}`}
                    accent={project.accent}
                    variant="card"
                    imageClassName="work-card-image transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Cinematic gradient vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B14] via-transparent to-[#050508]/35 lg:bg-gradient-to-l lg:from-[#0B0B14] lg:via-[#0B0B14]/20 lg:to-transparent"
                  />

                  {/* Top floating project code */}
                  <div className="pointer-events-none absolute top-3 right-3 sm:top-4 sm:right-4 z-10 flex items-center gap-1.5 sm:gap-2 rounded-full border border-white/15 bg-[#050508]/80 px-2.5 py-1 sm:px-3.5 sm:py-1.5 backdrop-blur-md">
                    <span
                      className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full"
                      style={{
                        backgroundColor: project.accent,
                        boxShadow: `0 0 10px ${project.accent}`,
                      }}
                    />
                    <span className="font-mono text-[10px] sm:text-[11px] font-bold text-[#F7F7FF]" dir="ltr">
                      PRJ // {project.index}
                    </span>
                  </div>

                  {/* Year badge */}
                  <div className="pointer-events-none absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-10 rounded-full border border-white/10 bg-[#050508]/80 px-2.5 py-0.5 sm:px-3 sm:py-1 font-mono text-[10px] sm:text-[11px] text-[#9999AD] backdrop-blur-md">
                    {project.year}
                  </div>
                </div>

                {/* Details Side */}
                <div className="relative flex flex-1 flex-col justify-between p-4 sm:p-6 lg:p-8">
                  <div className="space-y-3 sm:space-y-4">
                    <div>
                      <span
                        className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] sm:tracking-[0.18em]"
                        style={{ color: project.accent }}
                        dir="ltr"
                      >
                        {project.categoryEn}
                      </span>
                      <h3 className="mt-1 sm:mt-1.5 font-display text-lg sm:text-2xl lg:text-3xl font-black leading-[1.35] text-[#F7F7FF]">
                        {project.titleAr}
                      </h3>
                      <p className="mt-0.5 font-latin text-[11px] sm:text-xs font-medium text-[#9999AD]" dir="ltr">
                        {project.titleEn}
                      </p>
                    </div>

                    <p className="hidden md:block text-sm leading-relaxed text-[#9999AD]">
                      {project.descriptionAr}
                    </p>

                    {/* Telemetry Metrics */}
                    <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 pt-0.5 sm:pt-1">
                      {project.metrics.map((m) => (
                        <div
                          key={m.labelAr}
                          className="rounded-xl sm:rounded-2xl border border-white/[0.08] bg-[#050508]/75 p-2 sm:p-2.5 text-center"
                        >
                          <div
                            className="font-mono text-[11px] sm:text-sm font-bold text-[#F7F7FF] truncate"
                            dir="ltr"
                          >
                            {m.value}
                          </div>
                          <div className="mt-0.5 text-[9px] sm:text-[10px] leading-tight text-[#9999AD]">
                            {m.labelAr}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stack & Action Footer */}
                  <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4 border-t border-white/[0.08] pt-3 sm:pt-4">
                    <div className="flex flex-wrap gap-1.5" dir="ltr">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 sm:px-2.5 font-mono text-[9px] sm:text-[10px] text-[#F7F7FF]/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-bold text-[#00C8FF] group-hover:underline">
                        <Layers className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        <span>استعراض الملف المعماري</span>
                      </span>
                      <span className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#F7F7FF] transition-colors group-hover:border-[#00C8FF] group-hover:bg-[#2563FF]">
                        <ArrowUpLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom Horizontal Scroll Progress Bar & Quick Jump Pills (Desktop) */}
        <div className="relative z-20 mx-auto hidden w-full max-w-7xl px-10 lg:block">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] text-[#9999AD]" dir="ltr">
              ARCHIVE PROGRESS
            </span>
            <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-white/10">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#00C8FF] via-[#2563FF] to-[#8B5CF6]"
              />
            </div>
            <div className="flex items-center gap-1.5" dir="ltr">
              {SELECTED_PROJECTS.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  title={p.titleAr}
                  onClick={() => jumpToProject(idx)}
                  className={`rounded-full px-2 py-0.5 font-mono text-[10px] transition-all ${
                    activeIdx === idx
                      ? 'bg-[#2563FF] text-[#F7F7FF] shadow-[0_0_12px_rgba(37,99,255,0.6)]'
                      : 'bg-white/[0.04] text-[#9999AD] hover:bg-white/10 hover:text-[#F7F7FF]'
                  }`}
                >
                  {p.index}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Project Dossier Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050508]/85 p-4 backdrop-blur-xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#00C8FF]/35 bg-[#0B0B14] shadow-[0_30px_100px_rgba(0,0,0,0.85)]"
            >
              <button
                type="button"
                aria-label="إغلاق تفاصيل المشروع"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 left-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#050508]/85 text-[#F7F7FF] hover:border-[#00C8FF]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-[#050508]">
                <ProjectImageSlider
                  key={selectedProject.id}
                  images={getProjectImages(selectedProject)}
                  alt={selectedProject.titleAr}
                  accent={selectedProject.accent}
                  variant="modal"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B14]/70 via-transparent to-transparent" />
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                <div className="border-b border-white/10 pb-4">
                  <span className="font-mono text-xs text-[#00C8FF]" dir="ltr">
                    {selectedProject.categoryEn} // {selectedProject.year}
                  </span>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-black leading-[1.35] text-[#F7F7FF]">
                    {selectedProject.titleAr}
                  </h3>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-[#9999AD]">
                  {selectedProject.descriptionAr}
                </p>

                <div className="rounded-2xl border border-[#2563FF]/30 bg-[#2563FF]/10 p-4">
                  <span className="block font-mono text-[11px] text-[#00C8FF]">
                    الأثر الهندسي والنتائج
                  </span>
                  <p className="mt-1 text-sm font-medium text-[#F7F7FF]">
                    {selectedProject.impactAr}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {selectedProject.metrics.map((m) => (
                    <div
                      key={m.labelAr}
                      className="rounded-2xl border border-white/10 bg-[#050508] p-3 text-center"
                    >
                      <div className="font-mono text-base font-bold text-[#00C8FF]" dir="ltr">
                        {m.value}
                      </div>
                      <div className="mt-1 text-xs text-[#9999AD]">{m.labelAr}</div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2" dir="ltr">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-xs text-[#F7F7FF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#2563FF] px-5 py-2.5 text-xs font-bold text-[#F7F7FF] shadow-[0_0_20px_rgba(37,99,255,0.45)] hover:bg-[#00C8FF] hover:text-[#050508] transition-colors"
                    >
                      <span>معاينة النظام</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#050508] px-5 py-2.5 font-mono text-xs text-[#F7F7FF] hover:border-[#8B5CF6]"
                    >
                      <span>GitHub Repository</span>
                      <ArrowUpLeft className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
