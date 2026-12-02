import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../utils/gsapMotion';

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
  duration?: number;
  once?: boolean;
  style?: React.CSSProperties;
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  delay = 0,
  className = '',
  direction = 'up',
  distance = 22,
  duration = 650,
  once = true,
  style = {},
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      gsap.set(el, { opacity: 1, x: 0, y: 0, clearProps: 'transform' });
      return;
    }

    const fromVars: gsap.TweenVars = { opacity: 0 };
    if (direction === 'up') fromVars.y = distance;
    else if (direction === 'down') fromVars.y = -distance;
    else if (direction === 'left') fromVars.x = distance;
    else if (direction === 'right') fromVars.x = -distance;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        fromVars,
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: Math.min(duration, 550) / 1000,
          delay: delay / 1000,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            once,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [delay, direction, distance, duration, once]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
};

export default ScrollReveal;
