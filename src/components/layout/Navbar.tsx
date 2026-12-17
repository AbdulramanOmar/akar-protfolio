import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpLeft } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../../data/portfolio';

interface NavItem {
  id: string;
  labelAr: string;
  code: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'hero', labelAr: 'البداية', code: '01' },
  { id: 'work', labelAr: 'الأعمال', code: '02' },
  { id: 'universe', labelAr: 'التقنيات', code: '03' },
  { id: 'about', labelAr: 'عنّي', code: '04' },
  { id: 'expertise', labelAr: 'القدرات', code: '05' },
  { id: 'process', labelAr: 'المنهجية', code: '06' },
  { id: 'contact', labelAr: 'تواصل', code: '07' },
];

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>('hero');
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0.01 }
    );

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    setActiveId(id);
    onNavigate(`#${id}`);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 lg:px-10 pt-4 pointer-events-none">
        <div
          className={`mx-auto flex items-center justify-between rounded-full border transition-all duration-500 pointer-events-auto ${
            scrolled
              ? 'max-w-5xl bg-[#050508]/85 border-white/15 px-4 sm:px-6 py-2.5 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
              : 'max-w-7xl bg-[#0B0B14]/45 border-white/10 px-5 sm:px-7 py-3 backdrop-blur-md'
          }`}
        >
          {/* Brand Identity */}
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            className="flex items-center gap-3 text-right group"
            data-cursor="magnetic"
          >
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#2563FF]/40 bg-[#0B0B14] shadow-[0_0_20px_rgba(37,99,255,0.25)] transition-transform duration-300 group-hover:scale-105">
              <svg viewBox="0 0 36 36" className="h-5 w-5" fill="none" aria-hidden="true">
                <path
                  d="M18 5L30 29H24.5L18 15.5L11.5 29H6L18 5Z"
                  fill="url(#navLogoGrad)"
                />
                <circle cx="18" cy="26" r="2.6" fill="#00C8FF" />
                <defs>
                  <linearGradient id="navLogoGrad" x1="6" y1="5" x2="30" y2="29" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#00C8FF" />
                    <stop offset="0.55" stopColor="#2563FF" />
                    <stop offset="1" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display text-sm sm:text-base font-extrabold tracking-wide text-[#F7F7FF]">
                {DEVELOPER_PROFILE.brandAr}
                <span className="mx-1.5 text-[#00C8FF]/60">/</span>
                <span className="font-latin text-xs tracking-[0.2em] text-[#9999AD]">
                  {DEVELOPER_PROFILE.brandEn}
                </span>
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[10px] text-[#9999AD]" dir="ltr">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#00C8FF] shadow-[0_0_8px_#00C8FF] animate-pulse" />
                FULL-STACK UNIVERSE
              </span>
            </div>
          </button>

          {/* Desktop Navigation Pills */}
          <nav aria-label="التنقل الرئيسي" className="hidden lg:flex items-center gap-1 rounded-full bg-white/[0.03] p-1 border border-white/[0.06]">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    isActive ? 'text-[#F7F7FF]' : 'text-[#9999AD] hover:text-[#F7F7FF]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-l from-[#2563FF]/80 to-[#8B5CF6]/70 border border-[#00C8FF]/40 shadow-[0_0_20px_rgba(37,99,255,0.45)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span className="font-mono text-[10px] opacity-60">{item.code}</span>
                    <span>{item.labelAr}</span>
                  </span>
                </button>
              );
            })}
          </nav>

          {/* CTA + Mobile Trigger */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#00C8FF]/35 bg-[#2563FF]/15 px-4 py-2 text-xs font-semibold text-[#F7F7FF] transition-all duration-300 hover:bg-[#2563FF] hover:shadow-[0_0_24px_rgba(37,99,255,0.55)]"
              data-cursor="magnetic"
            >
              <span>ابدأ مشروعك</span>
              <ArrowUpLeft className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0B0B14]/80 text-[#F7F7FF] transition-colors hover:border-[#00C8FF]/60"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Cinematic Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at 8% 6%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 8% 6%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 8% 6%)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#050508]/95 px-6 pt-28 pb-10 backdrop-blur-2xl lg:hidden"
          >
            <div className="cyber-grid absolute inset-0 opacity-40 pointer-events-none" />
            <nav className="relative z-10 flex flex-col gap-3">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + idx * 0.045, duration: 0.4 }}
                    onClick={() => handleLinkClick(item.id)}
                    className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-right transition-all ${
                      isActive
                        ? 'border-[#00C8FF]/50 bg-[#2563FF]/15 text-[#F7F7FF]'
                        : 'border-white/10 bg-[#0B0B14]/70 text-[#9999AD] hover:text-[#F7F7FF]'
                    }`}
                  >
                    <span className="font-display text-2xl font-bold">{item.labelAr}</span>
                    <span className="font-mono text-xs text-[#00C8FF]">{item.code}</span>
                  </motion.button>
                );
              })}
            </nav>

            <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-[#9999AD]">
              <span>{DEVELOPER_PROFILE.roleAr}</span>
              <span className="font-mono text-[#00C8FF]" dir="ltr">
                {DEVELOPER_PROFILE.email}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
