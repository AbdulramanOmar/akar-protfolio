import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
  text: string;
  mode?: 'words' | 'chars';
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  delay?: number;
  stagger?: number;
  triggerOnScroll?: boolean;
  blurReveal?: boolean;
  dir?: 'rtl' | 'ltr';
}

/**
 * Splits text safely: use `words` for Arabic to preserve connected ligatures,
 * and `chars` for Latin technical titles or numerals.
 */
export function SplitText({
  text,
  mode = 'words',
  className = '',
  as: Tag = 'div',
  delay = 0,
  stagger = 0.045,
  triggerOnScroll = true,
  blurReveal = true,
  dir,
}: SplitTextProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  const tokens =
    mode === 'chars'
      ? Array.from(text)
      : text.split(/\s+/).filter(Boolean);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll('.split-unit');
      if (!items.length) return;

      const fromVars: gsap.TweenVars = {
        yPercent: 115,
        opacity: 0,
        scale: blurReveal ? 1.06 : 1,
        filter: blurReveal ? 'blur(10px)' : 'none',
      };

      const masks = el.querySelectorAll<HTMLElement>('.split-mask');

      const toVars: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        duration: 0.9,
        stagger,
        delay,
        ease: 'power4.out',
        clearProps: 'filter,transform',
        onComplete: () => {
          masks.forEach((m) => {
            m.style.overflow = 'visible';
          });
        },
      };

      if (triggerOnScroll) {
        toVars.scrollTrigger = {
          trigger: el,
          start: 'top 86%',
          once: true,
        };
      }

      gsap.fromTo(items, fromVars, toVars);
    }, el);

    return () => ctx.revert();
  }, [delay, stagger, triggerOnScroll, blurReveal, reducedMotion, text]);

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        rootRef.current = node;
      }}
      dir={dir}
      className={className}
    >
      {tokens.map((token, idx) => (
        <span key={`${token}-${idx}`} className="split-mask">
          <span className="split-unit split-word">
            {token === ' ' ? '\u00A0' : token}
            {mode === 'words' && idx < tokens.length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
    </Tag>
  );
}
