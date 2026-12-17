import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { TECHNOLOGIES, type TechnologyItem } from '../../data/technologies';
import { TechBrandIcon } from '../icons/TechBrandIcon';

interface PointerRef {
  x: number;
  y: number;
}

interface HeroUniverseCanvasProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

/** Deep multi-depth star & cyber particle field */
function StarField({
  count,
  pointer,
  reducedMotion,
}: {
  count: number;
  pointer: React.MutableRefObject<PointerRef>;
  reducedMotion: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#2563FF'),
      new THREE.Color('#00C8FF'),
      new THREE.Color('#8B5CF6'),
      new THREE.Color('#F7F7FF'),
    ];

    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution for clean hydration
      const r1 = Math.sin(i * 12.9898) * 43758.5453;
      const r2 = Math.sin(i * 78.233) * 43758.5453;
      const r3 = Math.sin(i * 39.425) * 43758.5453;
      const f1 = r1 - Math.floor(r1);
      const f2 = r2 - Math.floor(r2);
      const f3 = r3 - Math.floor(r3);

      pos[i * 3] = (f1 - 0.5) * 28;
      pos[i * 3 + 1] = (f2 - 0.5) * 18;
      pos[i * 3 + 2] = (f3 - 0.5) * 18 - 3;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.018 + pointer.current.x * 0.06;
    pointsRef.current.rotation.x = Math.sin(t * 0.12) * 0.04 - pointer.current.y * 0.04;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.07}
        vertexColors
        transparent
        opacity={0.72}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/**
 * Computes each tech logo's 3D orbital path in WebGL space and projects smooth screen
 * coordinates directly onto DOM refs using delta-accumulated angles (zero teleporting).
 */
function OrbitingTechRig({
  items,
  badgeRefs,
  coordsRef,
  tooltipRef,
  hoveredIdRef,
  pointer,
  reducedMotion,
  isMobile,
}: {
  items: TechnologyItem[];
  badgeRefs: React.MutableRefObject<Record<string, HTMLButtonElement | null>>;
  coordsRef: React.MutableRefObject<Record<string, { x: number; y: number }>>;
  tooltipRef: React.RefObject<HTMLDivElement | null>;
  hoveredIdRef: React.MutableRefObject<string | null>;
  pointer: React.MutableRefObject<PointerRef>;
  reducedMotion: boolean;
  isMobile: boolean;
}) {
  const { size } = useThree();
  const vecRef = useRef(new THREE.Vector3());
  const eulerRef = useRef(new THREE.Euler());
  const anglesRef = useRef<number[]>(items.map((tech) => tech.orbit.phase));
  const elapsedRef = useRef(0);

  useEffect(() => {
    anglesRef.current = items.map((tech, idx) => anglesRef.current[idx] ?? tech.orbit.phase);
  }, [items]);

  useFrame((state, rawDelta) => {
    const delta = reducedMotion ? 0 : Math.min(rawDelta, 0.05);
    elapsedRef.current += delta;
    const t = elapsedRef.current;

    const { camera } = state;
    const vec = vecRef.current;
    const euler = eulerRef.current;

    // Subtle camera parallax tracking pointer
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.current.x * 0.65, 0.045);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.current.y * 0.4, 0.045);
    camera.lookAt(0, 0, -1.5);

    const safeX = isMobile ? 0.44 : 0.34;
    const safeY = isMobile ? 0.32 : 0.28;

    items.forEach((tech, idx) => {
      const o = tech.orbit;
      const isHovered = hoveredIdRef.current === tech.id;

      // Incremental delta accumulation prevents any sudden position jump on hover/touch
      const speedFactor = isHovered ? 0.08 : 1;
      anglesRef.current[idx] = (anglesRef.current[idx] ?? o.phase) + delta * o.speed * o.direction * speedFactor;
      const angle = anglesRef.current[idx];

      // Base orbital ellipse in local tilted plane
      const rx = isMobile ? o.radiusX * 0.66 : o.radiusX;
      const ry = isMobile ? o.radiusY * 0.92 : o.radiusY;

      vec.set(
        Math.cos(angle) * rx,
        Math.sin(angle) * ry + Math.sin(t * o.floatSpeed + o.phase) * o.floatAmp,
        Math.sin(angle) * o.radiusZ
      );

      euler.set(o.tiltX, o.tiltY, o.tiltZ);
      vec.applyEuler(euler);

      // Gentle mouse parallax depth reaction
      const parallaxFactor = o.depthLayer === 'near' ? 0.45 : o.depthLayer === 'mid' ? 0.25 : 0.12;
      vec.x += pointer.current.x * parallaxFactor;
      vec.y += pointer.current.y * parallaxFactor * 0.65;

      // Project 3D position to screen space
      const projected = vec.project(camera);
      let px = projected.x;
      let py = projected.y;

      // Continuous smooth radial deflection around the central safe-zone (no abrupt teleporting)
      const distNorm = Math.hypot(px / safeX, py / safeY);
      let safeOpacityBoost = 1;

      if (distNorm < 1.28) {
        const centerProximity = 1 - THREE.MathUtils.smoothstep(distNorm, 0.15, 1.28);
        const frontFactor = THREE.MathUtils.smoothstep(vec.z, -1.4, 1.2);
        const angleOut = Math.atan2(py || 0.01, px || 0.01);
        const pushStrength = centerProximity * frontFactor * 0.28;
        px += Math.cos(angleOut) * pushStrength;
        py += Math.sin(angleOut) * pushStrength;

        // Smoothly dim only when passing behind the central text
        const behindFade = THREE.MathUtils.lerp(0.24, 1, THREE.MathUtils.smoothstep(distNorm, 0.35, 1.15));
        safeOpacityBoost = THREE.MathUtils.lerp(behindFade, 0.88, frontFactor);
      }

      const sx = (px * 0.5 + 0.5) * size.width;
      const sy = (-py * 0.5 + 0.5) * size.height;
      coordsRef.current[tech.id] = {
        x: THREE.MathUtils.clamp(sx, 120, Math.max(120, size.width - 120)),
        y: THREE.MathUtils.clamp(sy - 54, 72, Math.max(72, size.height - 40)),
      };

      const el = badgeRefs.current[tech.id];
      if (el) {
        const depthNorm = THREE.MathUtils.clamp((vec.z + 4.5) / 8.5, 0, 1);
        const baseScale = THREE.MathUtils.lerp(0.72, 1.14, depthNorm);
        const finalScale = isHovered ? Math.max(baseScale * 1.18, 1.2) : baseScale;
        const depthOpacity = THREE.MathUtils.lerp(0.45, 1.0, depthNorm) * safeOpacityBoost;

        const rotY = Math.sin(t * 0.85 + o.phase) * 12 + pointer.current.x * 10;
        const rotX = Math.cos(t * 0.7 + o.phase) * 10 - pointer.current.y * 8;

        el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%) perspective(700px) rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg) scale(${finalScale.toFixed(3)})`;
        el.style.opacity = isHovered ? '1' : depthOpacity.toFixed(2);

        const nextZ = isHovered ? '40' : String(Math.round(depthNorm * 25) + 5);
        if (el.dataset.z !== nextZ) {
          el.dataset.z = nextZ;
          el.style.zIndex = nextZ;
        }

        const nextPointer = !isHovered && safeOpacityBoost < 0.32 ? 'none' : 'auto';
        if (el.dataset.pe !== nextPointer) {
          el.dataset.pe = nextPointer;
          el.style.pointerEvents = nextPointer;
        }
      }

      // Position the single upright tooltip cleanly above the hovered badge
      if (isHovered && tooltipRef.current) {
        const pos = coordsRef.current[tech.id];
        tooltipRef.current.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0) translate(-50%, -100%)`;
      }
    });
  });

  return null;
}

export function HeroUniverseCanvas({ isMobile, reducedMotion }: HeroUniverseCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointer = useRef<PointerRef>({ x: 0, y: 0 });
  const badgeRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const coordsRef = useRef<Record<string, { x: number; y: number }>>({});
  const hoveredIdRef = useRef<string | null>(null);
  const [hoveredTech, setHoveredTech] = useState<TechnologyItem | null>(null);
  const [inView, setInView] = useState(true);

  const visibleTechnologies = useMemo(
    () => (isMobile ? TECHNOLOGIES.filter((_, i) => i % 2 === 0 || i < 6).slice(0, 12) : TECHNOLOGIES),
    [isMobile]
  );

  // Pause 3D WebGL frameloop when scrolled out of Hero viewport for optimal performance
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.02 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    const onDocPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-tech-badge]')) return;
      if (hoveredIdRef.current) {
        hoveredIdRef.current = null;
        setHoveredTech(null);
      }
    };
    document.addEventListener('pointerdown', onDocPointerDown, { passive: true });
    return () => document.removeEventListener('pointerdown', onDocPointerDown);
  }, []);

  const handleHoverStart = (tech: TechnologyItem) => {
    hoveredIdRef.current = tech.id;
    setHoveredTech(tech);
  };

  useLayoutEffect(() => {
    if (!hoveredTech || !tooltipRef.current) return;
    const pos = coordsRef.current[hoveredTech.id];
    if (pos) {
      tooltipRef.current.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0) translate(-50%, -100%)`;
    }
  }, [hoveredTech]);

  const handleHoverEnd = () => {
    hoveredIdRef.current = null;
    setHoveredTech(null);
  };

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      {/* Three.js WebGL Starfield & Orbital Projection Rig */}
      <Canvas
        camera={{ position: [0, 0, 12], fov: isMobile ? 56 : 46 }}
        dpr={isMobile ? [1, 1.35] : [1, 1.75]}
        frameloop={inView ? 'always' : 'demand'}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        className="pointer-events-none"
      >
        <StarField count={isMobile ? 280 : 760} pointer={pointer} reducedMotion={reducedMotion} />
        <OrbitingTechRig
          items={visibleTechnologies}
          badgeRefs={badgeRefs}
          coordsRef={coordsRef}
          tooltipRef={tooltipRef}
          hoveredIdRef={hoveredIdRef}
          pointer={pointer}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />
      </Canvas>

      {/* 3D Camera-Projected Authentic SVG Floating Tech Logos */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {visibleTechnologies.map((tech) => {
          const isHovered = hoveredTech?.id === tech.id;
          return (
            <button
              key={tech.id}
              type="button"
              data-tech-badge
              ref={(el) => {
                badgeRefs.current[tech.id] = el;
              }}
              onPointerDown={(e) => e.preventDefault()}
              onPointerEnter={(e) => {
                if (e.pointerType !== 'touch') handleHoverStart(tech);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType !== 'touch') handleHoverEnd();
              }}
              onClick={(e) => {
                e.stopPropagation();
                if (hoveredIdRef.current === tech.id) {
                  handleHoverEnd();
                } else {
                  handleHoverStart(tech);
                }
              }}
              onFocus={() => handleHoverStart(tech)}
              onBlur={handleHoverEnd}
              data-cursor="tech"
              aria-label={`${tech.name} - ${tech.roleAr}`}
              className="group absolute top-0 left-0 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl border bg-[#0B0B14]/92 transition-[border-color,box-shadow,background-color] duration-200 focus:outline-none will-change-transform"
              style={{
                borderColor: isHovered ? tech.glowColor : 'rgba(247,247,255,0.14)',
                boxShadow: isHovered
                  ? `0 0 28px ${tech.glowColor}88, inset 0 0 14px ${tech.glowColor}33`
                  : `0 8px 24px rgba(0,0,0,0.55), 0 0 14px ${tech.glowColor}22`,
              }}
            >
              <TechBrandIcon
                techId={tech.id}
                className="h-6 w-6 sm:h-7 sm:w-7 transition-transform duration-200 group-hover:scale-110"
              />
            </button>
          );
        })}

        {/* Single Upright Floating Tooltip Overlay (Never Tilted or Clipped) */}
        {hoveredTech && (
          <div
            ref={tooltipRef}
            role="tooltip"
            className="pointer-events-none absolute top-0 left-0 z-50 w-max max-w-[230px] rounded-xl border border-[#00C8FF]/45 bg-[#050508]/95 px-3.5 py-2 text-center shadow-[0_12px_32px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-center justify-center gap-2">
              <span className="font-latin text-xs font-bold text-[#F7F7FF]" dir="ltr">
                {hoveredTech.name}
              </span>
              <span
                className="rounded-full px-1.5 py-0.5 font-mono text-[9px]"
                style={{
                  backgroundColor: `${hoveredTech.glowColor}25`,
                  color: hoveredTech.brandColor,
                }}
              >
                {hoveredTech.heroCategory}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-[#9999AD]">{hoveredTech.roleAr}</p>
          </div>
        )}
      </div>
    </div>
  );
}
