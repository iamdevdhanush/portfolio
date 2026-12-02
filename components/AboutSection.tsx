import React, { useEffect, useRef } from 'react';
import { GraduationCap, MapPin, Award } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { CircularTextRing } from './EditorialAccents';
import { gsap, prefersReducedMotion } from '../utils/gsapMotion';

const AboutSection: React.FC = () => {
  const archRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = archRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: 'inset(14% 0% 0% 0%)', opacity: 0 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, archRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="py-12 sm:py-16 md:py-22 scroll-mt-24 relative">
      <div className="max-w-6xl mx-auto">

        {/* Editorial Headline */}
        <ScrollReveal direction="up" distance={18} duration={550}>
          <div className="flex items-center gap-2 mb-2 sm:mb-3 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-[#F7D917]">
            <span className="w-2 h-2 rounded-full bg-[#FF3B1D]" />
            <span>Profile // Architectural Conviction</span>
          </div>
          <h2 className="font-['Anton',sans-serif] text-4xl sm:text-6xl md:text-7xl text-[#F4F3EE] tracking-tight uppercase leading-[0.95] mb-8 sm:mb-12">
            Architecture <span className="font-serif italic lowercase font-normal text-[#F7D917]">over</span> abstraction.
          </h2>
        </ScrollReveal>

        {/* Asymmetrical Studio Layout: Arched Portrait Feature + Manifesto + Academic Plate */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

          {/* Left: Arched Capsule Frame with Vermilion Backdrop & Rotating Circular Ring (Reference Composition) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <ScrollReveal direction="up" distance={20} duration={650}>
              <div className="relative w-[240px] sm:w-[280px] h-[310px] sm:h-[360px]">
                {/* Rotating Circular Text Seal Overlapping Top-Left */}
                <div className="absolute -top-6 -left-6 sm:-top-8 sm:-left-8 z-20">
                  <CircularTextRing
                    text="DHANUSH D PRABHU • BACKEND & AI • STUDIO • "
                    size={104}
                  />
                </div>

                {/* Arched / Capsule Vermilion Frame */}
                <div ref={archRef} className="w-full h-full rounded-t-full rounded-b-[48px] bg-[#FF3B1D] overflow-hidden border border-[#27272A] relative group">
                  <img
                    src="/profile.jpg"
                    alt="Dhanush D Prabhu — Engineering Profile"
                    width="280"
                    height="360"
                    loading="lazy"
                    className="w-full h-full object-cover grayscale contrast-125 mix-blend-multiply opacity-90 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-5 right-5 text-left">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#F7D917] block">
                      BCA // 2024–2027
                    </span>
                    <span className="font-serif italic text-lg text-[#F4F3EE]">
                      Dhanush D Prabhu
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Manifesto & Academic Credential Plate */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <ScrollReveal direction="up" distance={18} duration={600} delay={60}>
              <div className="space-y-4 text-sm sm:text-base md:text-lg text-[#F4F3EE]/90 font-serif leading-relaxed border-l-2 sm:border-l-4 border-[#F7D917] pl-4 sm:pl-8 py-1">
                <p>
                  I design resilient backend services, distributed telemetry pipelines, and AI systems. My work focuses on deterministic data models, containerized microservices, and geospatial intelligence platforms using Python, FastAPI, PostgreSQL, and Docker.
                </p>
                <p className="font-sans text-xs sm:text-sm md:text-base text-[#8E8E93]">
                  Approaching engineering through competitive hackathon crucible constraints, I prioritize explicit schema contracts and verifiable deployments over speculative abstraction—building software engineered to survive contact with reality.
                </p>
              </div>
            </ScrollReveal>

            {/* Academic Foundation & Credential Plate */}
            <ScrollReveal direction="up" distance={18} duration={600} delay={120}>
              <div className="bg-[#0C0C0E] border border-[#1E1E22] hover:border-[#F7D917]/50 rounded-2xl p-5 sm:p-6 transition-colors space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#1E1E22]">
                  <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs text-[#F7D917] font-bold uppercase tracking-wider">
                    <GraduationCap className="w-4 h-4" />
                    <span>Academic Foundation</span>
                  </div>
                  <span className="font-mono text-[10px] text-[#8E8E93] uppercase tracking-wider">
                    UNIVERSITY
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-lg sm:text-xl text-[#F4F3EE]">
                    PES Institute of Advanced Management Studies
                  </h3>
                  <p className="font-mono text-xs text-[#8E8E93]">
                    Bachelor of Computer Applications (BCA) · 2024–2027
                  </p>
                </div>

                <div className="pt-3 border-t border-[#1E1E22] flex flex-wrap items-center justify-between gap-2.5 text-xs font-mono">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#050505] text-[#F7D917] border border-[#27272A] font-bold text-[11px] sm:text-xs">
                    <Award className="w-3.5 h-3.5 text-[#FF3B1D]" />
                    <span>CGPA: 8.53 / 10</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs text-[#8E8E93]">
                    <MapPin className="w-3.5 h-3.5 text-[#FF3B1D]" />
                    <span>Shimoga, Karnataka</span>
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
