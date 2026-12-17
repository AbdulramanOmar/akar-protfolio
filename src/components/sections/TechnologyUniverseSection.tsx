import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Network } from 'lucide-react';
import {
  TECHNOLOGIES,
  UNIVERSE_GROUPS,
  type TechUniverseGroup,
  type TechnologyItem,
} from '../../data/technologies';
import { TechBrandIcon } from '../icons/TechBrandIcon';
import { SplitText } from '../motion/SplitText';

/** Spatial coordinates (percentage 0-100 on X and Y) for the interactive Constellation Graph */
const NODE_POSITIONS: Record<string, { x: number; y: number }> = {
  // Frontend Cluster (Top-Right quadrant in spatial view)
  react: { x: 76, y: 22 },
  nextjs: { x: 64, y: 15 },
  typescript: { x: 84, y: 34 },
  javascript: { x: 88, y: 18 },
  tailwindcss: { x: 60, y: 31 },
  redux: { x: 71, y: 38 },
  html5: { x: 92, y: 30 },
  css3: { x: 79, y: 10 },

  // Backend Cluster (Center-Left / Mid)
  nodejs: { x: 46, y: 42 },
  express: { x: 35, y: 31 },
  restapi: { x: 49, y: 24 },

  // Database Cluster (Bottom-Right)
  postgresql: { x: 66, y: 68 },
  mongodb: { x: 54, y: 78 },
  redis: { x: 77, y: 58 },

  // DevOps Cluster (Left & Bottom-Left)
  docker: { x: 28, y: 60 },
  aws: { x: 14, y: 44 },
  linux: { x: 16, y: 72 },
  nginx: { x: 34, y: 80 },
  pm2: { x: 24, y: 40 },
  git: { x: 12, y: 22 },
  github: { x: 24, y: 16 },
};

export function TechnologyUniverseSection() {
  const [activeGroup, setActiveGroup] = useState<'all' | TechUniverseGroup>('all');
  const [selectedTech, setSelectedTech] = useState<TechnologyItem>(TECHNOLOGIES[0]);

  const connectedSet = useMemo(() => {
    const set = new Set<string>([selectedTech.id, ...selectedTech.connections]);
    TECHNOLOGIES.forEach((t) => {
      if (t.connections.includes(selectedTech.id)) {
        set.add(t.id);
      }
    });
    return set;
  }, [selectedTech]);

  // Unique undirected edges for SVG network lines
  const edges = useMemo(() => {
    const list: { from: string; to: string; key: string }[] = [];
    const seen = new Set<string>();
    TECHNOLOGIES.forEach((tech) => {
      tech.connections.forEach((targetId) => {
        const pair = [tech.id, targetId].sort().join('--');
        if (!seen.has(pair) && NODE_POSITIONS[tech.id] && NODE_POSITIONS[targetId]) {
          seen.add(pair);
          list.push({ from: tech.id, to: targetId, key: pair });
        }
      });
    });
    return list;
  }, []);

  const filteredTechnologies = useMemo(
    () =>
      activeGroup === 'all'
        ? TECHNOLOGIES
        : TECHNOLOGIES.filter((t) => t.universeGroup === activeGroup),
    [activeGroup]
  );

  return (
    <section
      id="universe"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050508] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8B5CF6]/10 blur-[160px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-[#00C8FF]">03 // TECHNOLOGY UNIVERSE</span>
              <span className="h-px w-10 bg-gradient-to-l from-[#00C8FF] to-transparent" />
              <span className="text-xs text-[#9999AD]">شبكة العقد التفاعلية</span>
            </div>
            <SplitText
              as="h2"
              mode="words"
              text="مَجَرَّةُ التِّقْنِيَّاتِ المُتَرَابِطَة"
              className="font-display text-3xl sm:text-5xl font-black leading-[1.38] py-1 text-[#F7F7FF]"
            />
          </div>

          {/* Interactive Cluster Filters */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveGroup('all')}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                activeGroup === 'all'
                  ? 'border-[#00C8FF] bg-[#2563FF]/25 text-[#F7F7FF] shadow-[0_0_20px_rgba(0,200,255,0.3)]'
                  : 'border-white/10 bg-[#0B0B14] text-[#9999AD] hover:text-[#F7F7FF]'
              }`}
            >
              جميع الطبقات (21)
            </button>
            {UNIVERSE_GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setActiveGroup(g.id)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                  activeGroup === g.id
                    ? 'border-[#00C8FF] bg-[#2563FF]/25 text-[#F7F7FF]'
                    : 'border-white/10 bg-[#0B0B14] text-[#9999AD] hover:text-[#F7F7FF]'
                }`}
              >
                {g.titleAr}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Interactive Spatial Node Constellation */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="relative hidden lg:block lg:col-span-8 h-[560px] overflow-hidden rounded-3xl border border-white/10 bg-[#0B0B14]/90 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
            <div className="cyber-grid-fine pointer-events-none absolute inset-0 opacity-70" />

            {/* Quadrant Subtle Labels */}
            <div className="pointer-events-none absolute top-4 right-5 font-mono text-[10px] tracking-[0.2em] text-[#00C8FF]/60">
              FRONTEND MATRIX
            </div>
            <div className="pointer-events-none absolute top-4 left-5 font-mono text-[10px] tracking-[0.2em] text-[#8B5CF6]/65">
              DEVOPS &amp; INFRA
            </div>
            <div className="pointer-events-none absolute bottom-4 right-5 font-mono text-[10px] tracking-[0.2em] text-[#2563FF]/70">
              DATA &amp; CACHE CORE
            </div>

            {/* SVG Network Edges */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {edges.map(({ from, to, key }) => {
                const p1 = NODE_POSITIONS[from];
                const p2 = NODE_POSITIONS[to];
                const touchesSelected = from === selectedTech.id || to === selectedTech.id;
                const bothVisible =
                  activeGroup === 'all' ||
                  TECHNOLOGIES.find((t) => t.id === from)?.universeGroup === activeGroup ||
                  TECHNOLOGIES.find((t) => t.id === to)?.universeGroup === activeGroup;

                return (
                  <line
                    key={key}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={touchesSelected ? '#00C8FF' : '#2563FF'}
                    strokeWidth={touchesSelected ? 0.38 : 0.16}
                    strokeOpacity={!bothVisible ? 0.04 : touchesSelected ? 0.85 : 0.22}
                    strokeDasharray={touchesSelected ? undefined : '1 1.2'}
                  />
                );
              })}
            </svg>

            {/* Interactive Tech Nodes */}
            {TECHNOLOGIES.map((tech) => {
              const pos = NODE_POSITIONS[tech.id];
              if (!pos) return null;
              const isSelected = selectedTech.id === tech.id;
              const isConnected = connectedSet.has(tech.id);
              const matchesFilter = activeGroup === 'all' || tech.universeGroup === activeGroup;

              const dimmed =
                !matchesFilter || (!isSelected && !isConnected && activeGroup === 'all');

              return (
                <motion.button
                  key={tech.id}
                  type="button"
                  onClick={() => setSelectedTech(tech)}
                  onMouseEnter={() => setSelectedTech(tech)}
                  animate={{
                    scale: isSelected ? 1.24 : isConnected && matchesFilter ? 1.05 : 0.92,
                    opacity: !matchesFilter ? 0.16 : dimmed ? 0.48 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                  data-cursor="tech"
                >
                  <div
                    className="relative flex h-12 w-12 items-center justify-center rounded-2xl border bg-[#050508]/95 transition-colors"
                    style={{
                      borderColor: isSelected
                        ? '#00C8FF'
                        : isConnected
                          ? tech.glowColor
                          : 'rgba(255,255,255,0.14)',
                      boxShadow: isSelected
                        ? `0 0 28px ${tech.glowColor}88`
                        : isConnected
                          ? `0 0 14px ${tech.glowColor}33`
                          : 'none',
                    }}
                  >
                    <TechBrandIcon techId={tech.id} className="h-6 w-6" />
                  </div>
                  <span
                    className={`mt-1 block whitespace-nowrap rounded-md px-1.5 py-0.5 font-mono text-[10px] transition-colors ${
                      isSelected
                        ? 'bg-[#2563FF]/30 text-[#F7F7FF] font-bold'
                        : 'text-[#9999AD] group-hover:text-[#F7F7FF]'
                    }`}
                    dir="ltr"
                  >
                    {tech.name}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Mobile/Tablet Interactive Grid View */}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 lg:hidden">
            {filteredTechnologies.map((tech) => {
              const isSelected = selectedTech.id === tech.id;
              return (
                <button
                  key={tech.id}
                  type="button"
                  onClick={() => setSelectedTech(tech)}
                  className={`flex flex-col items-center justify-center gap-2 rounded-2xl border p-3.5 transition-all ${
                    isSelected
                      ? 'border-[#00C8FF] bg-[#2563FF]/20 shadow-[0_0_20px_rgba(0,200,255,0.25)]'
                      : 'border-white/10 bg-[#0B0B14]/85'
                  }`}
                >
                  <TechBrandIcon techId={tech.id} className="h-6 w-6" />
                  <span className="font-mono text-[10px] text-[#F7F7FF]" dir="ltr">
                    {tech.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right/Inspector Architecture HUD */}
          <div className="lg:col-span-4 flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0B0B14]/90 p-6 sm:p-7">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2 text-[#00C8FF]">
                  <Network className="h-4 w-4" />
                  <span className="font-mono text-xs" dir="ltr">
                    NODE INSPECTOR
                  </span>
                </div>
                <span className="rounded-full border border-white/10 bg-[#050508] px-3 py-1 font-mono text-[10px] text-[#9999AD]">
                  {selectedTech.heroCategory}
                </span>
              </div>

              {/* Selected Node Hero */}
              <div className="flex items-center gap-4">
                <div
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border bg-[#050508]"
                  style={{
                    borderColor: selectedTech.glowColor,
                    boxShadow: `0 0 28px ${selectedTech.glowColor}44`,
                  }}
                >
                  <TechBrandIcon techId={selectedTech.id} className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="font-latin text-2xl font-black leading-[1.3] text-[#F7F7FF]" dir="ltr">
                    {selectedTech.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[#00C8FF]">
                    {selectedTech.roleAr}
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#9999AD]">
                {selectedTech.descriptionAr}
              </p>

              {/* Connected Nodes */}
              <div className="space-y-3 border-t border-white/[0.08] pt-5">
                <span className="block text-xs font-semibold text-[#F7F7FF]">
                  العُقد والتقنيات المتصلة بهذه التقنية:
                </span>
                <div className="flex flex-wrap gap-2">
                  {Array.from(connectedSet)
                    .filter((id) => id !== selectedTech.id)
                    .map((connId) => {
                      const conn = TECHNOLOGIES.find((t) => t.id === connId);
                      if (!conn) return null;
                      return (
                        <button
                          key={conn.id}
                          type="button"
                          onClick={() => setSelectedTech(conn)}
                          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#050508] px-3 py-1.5 text-xs text-[#F7F7FF] transition-colors hover:border-[#00C8FF]"
                        >
                          <TechBrandIcon techId={conn.id} className="h-3.5 w-3.5" />
                          <span className="font-mono text-[11px]" dir="ltr">
                            {conn.name}
                          </span>
                        </button>
                      );
                    })}
                </div>
              </div>
            </div>

            {/* 4 Layers Summary Pills */}
            <div className="mt-8 grid grid-cols-2 gap-2.5 border-t border-white/[0.08] pt-5">
              {UNIVERSE_GROUPS.map((grp) => (
                <button
                  key={grp.id}
                  type="button"
                  onClick={() => setActiveGroup(grp.id === activeGroup ? 'all' : grp.id)}
                  className={`rounded-2xl border p-3 text-right transition-all ${
                    activeGroup === grp.id
                      ? 'border-[#00C8FF]/60 bg-[#2563FF]/15'
                      : 'border-white/[0.07] bg-[#050508]/75 hover:border-white/20'
                  }`}
                >
                  <div className="font-display text-xs font-bold text-[#F7F7FF]">
                    {grp.titleAr}
                  </div>
                  <div className="mt-0.5 font-mono text-[9px] text-[#9999AD]" dir="ltr">
                    {grp.titleEn}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
