import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ProjectImageSliderProps {
  images: string[];
  alt: string;
  accent: string;
  variant?: 'card' | 'modal';
  imageClassName?: string;
}

export function ProjectImageSlider({
  images,
  alt,
  accent,
  variant = 'card',
  imageClassName = '',
}: ProjectImageSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const swipeStartXRef = useRef<number | null>(null);
  const swipedRef = useRef(false);

  const total = images.length;
  const hasMultiple = total > 1;
  const safeIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0;

  const goPrev = () => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev + 1) % total);
  };

  // Support keyboard arrow navigation inside the modal
  useEffect(() => {
    if (variant !== 'modal' || !hasMultiple) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (total === 0) return null;

  if (!hasMultiple) {
    return (
      <img
        src={images[0]}
        alt={alt}
        loading={variant === 'card' ? 'lazy' : 'eager'}
        className={`h-full w-full object-cover object-top ${imageClassName}`}
      />
    );
  }

  return (
    <div
      dir="ltr"
      className="relative h-full w-full overflow-hidden select-none"
      onPointerDown={(e) => {
        swipeStartXRef.current = e.clientX;
        swipedRef.current = false;
      }}
      onPointerUp={(e) => {
        if (swipeStartXRef.current === null) return;
        const deltaX = e.clientX - swipeStartXRef.current;
        swipeStartXRef.current = null;
        if (Math.abs(deltaX) > 36) {
          swipedRef.current = true;
          if (deltaX > 0) {
            goPrev();
          } else {
            goNext();
          }
        }
      }}
      onClick={(e) => {
        if (swipedRef.current) {
          e.stopPropagation();
          swipedRef.current = false;
        }
      }}
    >
      {/* Slides Track */}
      <div
        className="flex h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: `translate3d(-${safeIndex * 100}%, 0, 0)` }}
      >
        {images.map((src, idx) => (
          <div key={`${src}-${idx}`} className="h-full w-full shrink-0 overflow-hidden">
            <img
              src={src}
              alt={`${alt} (${idx + 1}/${total})`}
              loading={variant === 'card' && idx > 0 ? 'lazy' : 'eager'}
              draggable={false}
              className={`h-full w-full object-cover object-top ${imageClassName}`}
            />
          </div>
        ))}
      </div>

      {/* Left / Right Controls */}
      <button
        type="button"
        aria-label="الصورة السابقة"
        onClick={(e) => {
          e.stopPropagation();
          goPrev();
        }}
        className="absolute left-2.5 sm:left-3 top-1/2 z-20 flex h-8 w-8 sm:h-9 sm:w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#050508]/80 text-[#F7F7FF] backdrop-blur-md transition-all hover:border-[#00C8FF] hover:bg-[#050508]"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      <button
        type="button"
        aria-label="الصورة التالية"
        onClick={(e) => {
          e.stopPropagation();
          goNext();
        }}
        className="absolute right-2.5 sm:right-3 top-1/2 z-20 flex h-8 w-8 sm:h-9 sm:w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#050508]/80 text-[#F7F7FF] backdrop-blur-md transition-all hover:border-[#00C8FF] hover:bg-[#050508]"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      {/* Slide Counter & Interactive Pagination Dots */}
      <div
        className={`absolute z-20 flex items-center gap-2 rounded-full border border-white/15 bg-[#050508]/85 px-2.5 py-1 sm:py-1.5 backdrop-blur-md ${
          variant === 'modal' ? 'bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2' : 'bottom-3 left-3 sm:bottom-4 sm:left-4'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <span className="font-mono text-[10px] text-[#9999AD]">
          {safeIndex + 1}/{total}
        </span>
        <div className="flex items-center gap-1.5">
          {images.map((_, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={idx}
                type="button"
                aria-label={`عرض الصورة ${idx + 1}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(idx);
                }}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: isActive ? '16px' : '6px',
                  backgroundColor: isActive ? accent : 'rgba(247, 247, 255, 0.35)',
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
