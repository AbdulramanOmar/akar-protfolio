import { useEffect, useState } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useLenisScroll } from './hooks/useLenisScroll';
import { CustomCursor } from './components/motion/CustomCursor';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { WorkSection } from './components/sections/WorkSection';
import { TechnologyUniverseSection } from './components/sections/TechnologyUniverseSection';
import { AboutSection } from './components/sections/AboutSection';
import { ExpertiseSection } from './components/sections/ExpertiseSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { ContactSection } from './components/sections/ContactSection';

export function App() {
  const reducedMotion = useReducedMotion();
  const { scrollToSection } = useLenisScroll(reducedMotion);
  const [curtainVisible, setCurtainVisible] = useState(true);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setTimeout(() => setCurtainVisible(false), 620);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  const showCurtain = curtainVisible && !reducedMotion;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050508] text-[#F7F7FF] selection:bg-[#2563FF]/40">
        {/* Global Subtle Noise Film Texture */}
        <div aria-hidden="true" className="cyber-noise fixed inset-0 z-[9990]" />

        {/* Cinematic Entry Curtain */}
        <AnimatePresence>
          {showCurtain && (
            <motion.div
              initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
              animate={{ clipPath: 'inset(0% 0% 100% 0%)' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.72, ease: [0.77, 0, 0.175, 1] }}
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-[9995] flex items-center justify-center bg-[#050508]"
            >
              <div className="flex flex-col items-center gap-3">
                <span className="font-display text-2xl font-black tracking-widest text-cyber-gradient leading-[1.35]">
                  عكار // AKAR
                </span>
                <span className="font-mono text-[10px] tracking-[0.35em] text-[#00C8FF]">
                  INITIALIZING DIGITAL UNIVERSE
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Custom Interactive Cursor (Fine Pointer Only) */}
        <CustomCursor />

        {/* Fluid Navigation */}
        <Navbar onNavigate={scrollToSection} />

        {/* Main 7-Section Experience */}
        <main>
          <HeroSection onNavigate={scrollToSection} />
          <WorkSection />
          <TechnologyUniverseSection />
          <AboutSection />
          <ExpertiseSection />
          <ProcessSection />
        </main>

        <ContactSection />
      </div>
    </MotionConfig>
  );
}

export default App;
