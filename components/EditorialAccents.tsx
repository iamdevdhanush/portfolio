import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../utils/gsapMotion';

interface StarburstProps {
  color?: string;
  className?: string;
  size?: number;
}

export const EditorialStarburst: React.FC<StarburstProps> = ({
  color = '#3B3BFF',
  className = '',
  size = 120,
}) => {
  const ref = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        rotation: 65,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  const points: string[] = [];
  const cx = 50;
  const cy = 50;
  const outerR = 48;
  const innerR = 16;
  const spikes = 14;
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI * i) / spikes;
    points.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
  }

  return (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <polygon points={points.join(' ')} fill={color} />
    </svg>
  );
};

interface JaggedSealProps {
  label: string;
  bgColor?: string;
  textColor?: string;
  className?: string;
}

export const JaggedSeal: React.FC<JaggedSealProps> = ({
  label,
  bgColor = '#10B981',
  textColor = '#050505',
  className = '',
}) => {
  const points: string[] = [];
  const cx = 60;
  const cy = 40;
  const spikes = 22;
  for (let i = 0; i < spikes * 2; i++) {
    const rx = i % 2 === 0 ? 56 : 48;
    const ry = i % 2 === 0 ? 36 : 30;
    const angle = (Math.PI * i) / spikes;
    points.push(`${(cx + rx * Math.cos(angle)).toFixed(1)},${(cy + ry * Math.sin(angle)).toFixed(1)}`);
  }

  return (
    <div className={`relative inline-flex items-center justify-center pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg width="120" height="80" viewBox="0 0 120 80">
        <polygon points={points.join(' ')} fill={bgColor} />
      </svg>
      <span
        className="absolute font-hand text-xl sm:text-2xl font-bold -rotate-6"
        style={{ color: textColor }}
      >
        {label}
      </span>
    </div>
  );
};

interface CircularTextRingProps {
  text?: string;
  size?: number;
  className?: string;
}

export const CircularTextRing: React.FC<CircularTextRingProps> = ({
  text = 'DHANUSH D PRABHU • AI SYSTEMS • BACKEND • ',
  size = 108,
  className = '',
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const el = svgRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        rotation: 90,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.9,
        },
      });
    }, svgRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      className={`relative inline-flex items-center justify-center pointer-events-none select-none ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg ref={svgRef} viewBox="0 0 120 120" className="w-full h-full">
        <defs>
          <path
            id="circleTextPath"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text className="fill-[#F4F3EE]/85 font-mono text-[8.5px] uppercase tracking-[0.18em]">
          <textPath href="#circleTextPath">{text}</textPath>
        </text>
      </svg>
      <span className="absolute text-[#F7D917] text-lg">✦</span>
    </div>
  );
};
