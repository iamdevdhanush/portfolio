import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../utils/gsapMotion';

interface HackathonArtProps {
  hackathonId: string;
}

/**
 * Hand-drawn curved editorial arrow connecting sections.
 */
export const HandDrawnArrow: React.FC<{
  color?: string;
  className?: string;
  flip?: boolean;
}> = ({ color = '#F7D917', className = '', flip = false }) => {
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const el = pathRef.current;
    if (!el || prefersReducedMotion()) return;
    const length = el.getTotalLength ? el.getTotalLength() : 140;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { strokeDasharray: length, strokeDashoffset: length },
        {
          strokeDashoffset: 0,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <svg
      viewBox="0 0 120 64"
      fill="none"
      className={`pointer-events-none select-none ${flip ? '-scale-x-100' : ''} ${className}`}
      aria-hidden="true"
    >
      <path
        ref={pathRef}
        d="M8 12 C 36 8, 54 46, 108 42 M 96 32 L 110 42 L 97 53"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 * Event-specific abstract background & hero composition so every hackathon has its own visual personality.
 */
export const HackathonHeroArt: React.FC<HackathonArtProps> = ({ hackathonId }) => {
  const artRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = artRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.to('.abstract-drift', {
        y: -12,
        rotation: 4,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, artRef);

    return () => ctx.revert();
  }, [hackathonId]);

  if (hackathonId === 'nasa-space-apps-2026') {
    return (
      <div ref={artRef} className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Orbital Trajectory Arcs */}
        <svg viewBox="0 0 400 220" className="abstract-drift absolute -right-10 -top-6 w-72 sm:w-96 opacity-45" fill="none">
          <ellipse cx="220" cy="110" rx="165" ry="58" transform="rotate(-14 220 110)" stroke="#F7D917" strokeWidth="1.5" strokeDasharray="6 6" />
          <ellipse cx="220" cy="110" rx="115" ry="38" transform="rotate(8 220 110)" stroke="#3B3BFF" strokeWidth="2" />
          <circle cx="348" cy="72" r="8" fill="#F7D917" />
          <circle cx="116" cy="96" r="5" fill="#FF3B1D" />
        </svg>
      </div>
    );
  }

  if (hackathonId === 'codeneura') {
    return (
      <div ref={artRef} className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Algorithmic Complexity Curve & Nodes */}
        <svg viewBox="0 0 380 200" className="abstract-drift absolute -right-6 -top-4 w-64 sm:w-88 opacity-45" fill="none">
          <path d="M20 170 Q 150 160, 220 95 T 350 22" stroke="#F7D917" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M20 140 L 120 120 L 210 75 L 330 55" stroke="#FF3B1D" strokeWidth="1.5" strokeDasharray="4 5" />
          <circle cx="120" cy="120" r="5" fill="#FF3B1D" />
          <circle cx="220" cy="95" r="7" fill="#F7D917" />
          <circle cx="350" cy="22" r="6" fill="#10B981" />
        </svg>
      </div>
    );
  }

  if (hackathonId === 'national-ai-hackathon') {
    return (
      <div ref={artRef} className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Geospatial Topographic Rings */}
        <svg viewBox="0 0 360 220" className="abstract-drift absolute -right-8 -top-6 w-64 sm:w-88 opacity-45" fill="none">
          <path d="M60 110 C 80 40, 220 20, 290 80 C 340 125, 290 195, 190 190 C 100 185, 45 160, 60 110 Z" stroke="#3B3BFF" strokeWidth="2" />
          <path d="M105 110 C 120 65, 210 55, 250 95 C 280 125, 240 165, 180 160 C 125 155, 95 140, 105 110 Z" stroke="#10B981" strokeWidth="1.5" strokeDasharray="5 5" />
          <circle cx="195" cy="110" r="8" fill="#FF3B1D" />
        </svg>
      </div>
    );
  }

  if (hackathonId === 'state-hackathon-gmit') {
    return (
      <div ref={artRef} className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Live Telemetry Pulse & Organic Green Shape */}
        <svg viewBox="0 0 380 220" className="abstract-drift absolute -right-8 -top-6 w-64 sm:w-88 opacity-45" fill="none">
          <path d="M230 24 C 310 10, 360 75, 340 140 C 320 205, 235 205, 195 160 C 155 115, 165 38, 230 24 Z" fill="#10B981" fillOpacity="0.16" />
          <path d="M20 120 L 95 120 L 122 65 L 152 165 L 182 95 L 210 120 L 340 120" stroke="#F7D917" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    );
  }

  // Green IT
  return (
    <div ref={artRef} className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Organic Emerald Energy Blob & Directional Stroke */}
      <svg viewBox="0 0 360 220" className="abstract-drift absolute -right-8 -top-6 w-64 sm:w-88 opacity-50" fill="none">
        <path d="M200 20 C 285 15, 345 78, 330 145 C 315 210, 215 212, 165 165 C 115 118, 125 26, 200 20 Z" fill="#10B981" fillOpacity="0.22" />
        <path d="M80 165 Q 190 95, 315 55" stroke="#F7D917" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="6 6" />
        <circle cx="315" cy="55" r="7" fill="#F7D917" />
      </svg>
    </div>
  );
};

