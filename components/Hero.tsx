import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, GraduationCap, MapPin } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../utils/gsapMotion';

interface HeroProps {
  onNavigate: (id: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [imgSrc, setImgSrc] = useState('/profile.jpg');
  const heroRef = useRef<HTMLDivElement | null>(null);

  const handleImgError = () => {
    if (imgSrc === '/profile.jpg') {
      setImgSrc('https://avatars.githubusercontent.com/u/169132950?v=4');
    }
  };

  useEffect(() => {
    const el = heroRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-stagger-hook',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.55, stagger: 0.08 }
      )
        .fromTo(
          '.hero-title-line',
          { opacity: 0, y: 36 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 },
          '-=0.35'
        )
        .fromTo(
          '.hero-script-tag',
          { opacity: 0, scale: 0.85, rotate: -8 },
          { opacity: 1, scale: 1, rotate: -4, duration: 0.5, ease: 'back.out(1.6)' },
          '-=0.4'
        )
        .fromTo(
          '.hero-bento-frame',
          { opacity: 0, clipPath: 'inset(10% 0% 0% 0%)', scale: 0.98 },
          { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.85, ease: 'power3.out' },
          '-=0.65'
        )
        .fromTo(
          '.hero-portrait-img',
          { scale: 1.08 },
          { scale: 1, duration: 1.0, ease: 'power3.out' },
          '<'
        )
        .fromTo(
          '.hero-meta-bar',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.55'
        );

      // Subtle desktop scroll parallax on portrait frame
      gsap.to('.hero-bento-frame', {
        y: -22,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef} className="relative pt-20 sm:pt-24 md:pt-28 pb-12 sm:pb-16 md:pb-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">

          {/* ========================================================= */}
          {/* LEFT: UPPER HOOK, PILL CTAS & OVERSIZED CONDENSED NAME    */}
          {/* ========================================================= */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-start z-20 w-full min-w-0">

            {/* Upper Stacked Question Hook (Reference Style) */}
            <div className="hero-stagger-hook mb-3 sm:mb-4">
              <p className="font-['Anton',sans-serif] text-xl sm:text-2xl md:text-3xl text-[#8E8E93] tracking-wide uppercase leading-[1.05]">
                READY TO ARCHITECT<br />
                INTELLIGENT<br />
                SYSTEMS?
              </p>
            </div>

            {/* Magenta Downward Arrow + Electric Yellow Pill CTA Row */}
            <div className="hero-stagger-hook flex flex-col items-start gap-2.5 mb-7 sm:mb-10 w-full sm:w-auto">
              <ArrowDown className="w-5 h-5 text-[#EC4899] stroke-[2.5]" aria-hidden="true" />

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3 w-full sm:w-auto">
                <button
                  onClick={() => onNavigate('projects')}
                  className="flex-1 sm:flex-initial px-3.5 sm:px-7 py-2.5 sm:py-3 bg-[#F7D917] text-[#050505] hover:bg-[#FF3B1D] hover:text-[#F4F3EE] font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer active:scale-95 min-h-[44px] whitespace-nowrap"
                >
                  <span>View Selected Work</span>
                  <ArrowDown className="w-3.5 h-3.5 shrink-0" />
                </button>

                <button
                  onClick={() => onNavigate('contact')}
                  className="px-4 sm:px-6 py-2.5 sm:py-3 bg-[#0C0C0E] border border-[#27272A] hover:border-[#F7D917] hover:text-[#F7D917] text-[#F4F3EE] font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-200 cursor-pointer active:scale-95 min-h-[44px] flex items-center justify-center shrink-0 whitespace-nowrap"
                >
                  <span>Get In Touch</span>
                </button>
              </div>
            </div>

            {/* Eyebrow Tag */}
            <div className="hero-stagger-hook flex items-center gap-2 mb-1.5 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-[#F7D917]">
              <span className="w-2 h-2 rounded-full bg-[#FF3B1D]" />
              <span>AI Engineer & Software Architect</span>
            </div>

            {/* Massive Two-Line Condensed Display Name + Kinetic Dots + Script Overlay */}
            <div className="relative w-full mb-5 sm:mb-6">
              <h1 className="font-['Anton',sans-serif] italic text-5xl sm:text-6xl md:text-7xl lg:text-[82px] xl:text-[94px] text-[#F4F3EE] tracking-tight leading-[0.9] uppercase select-none w-full overflow-visible">
                <span className="block w-full overflow-visible">
                  <span className="hero-word-1 hero-title-line inline-flex items-center whitespace-nowrap pr-3 sm:pr-6">
                    <span>DHANUSH D</span>
                    {/* Kinetic Electric Yellow Echo Dots */}
                    <span className="inline-flex items-center ml-2 sm:ml-3 gap-0.5 pointer-events-none" aria-hidden="true">
                      <span className="w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-[#F7D917] inline-block" />
                      <span className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-[#F7D917]/70 -ml-1.5 inline-block" />
                      <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#F7D917]/40 -ml-1 inline-block" />
                    </span>
                  </span>
                </span>
                <span className="block w-full overflow-visible">
                  <span className="hero-word-2 hero-title-line inline-block whitespace-nowrap pr-3 sm:pr-6 text-[#F4F3EE] hover:text-[#F7D917] transition-colors duration-300">
                    PRABHU
                  </span>
                </span>
              </h1>

              {/* Overlapping Magenta Handwritten Script Tag (Reference Signature) */}
              <span
                className="hero-script-tag font-hand text-3xl sm:text-4xl md:text-5xl text-[#EC4899] absolute -bottom-3 sm:-bottom-4 left-28 sm:left-40 pointer-events-none select-none -rotate-4"
                aria-hidden="true"
              >
                ai systems
              </span>
            </div>

            {/* Concise Editorial Statement */}
            <p className="hero-meta-bar font-serif italic text-lg sm:text-2xl text-[#F4F3EE]/90 leading-snug max-w-lg mb-2 mt-2">
              Building intelligent systems that solve real-world problems.
            </p>
            <p className="hero-meta-bar font-sans text-xs sm:text-sm text-[#8E8E93] leading-relaxed max-w-md mb-5">
              Backend engineering, AI systems, and geospatial intelligence.
            </p>

            {/* Location & Academic Metadata Strip */}
            <div className="hero-meta-bar flex flex-wrap items-center gap-2 sm:gap-4 text-[11px] sm:text-xs font-mono text-[#8E8E93] pt-3 border-t border-[#1E1E22] w-full max-w-lg">
              <div className="flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-[#F7D917] shrink-0" />
                <span className="text-[#F4F3EE]">PESIAMS (BCA 2024–2027)</span>
              </div>
              <span className="text-[#27272A]">•</span>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#FF3B1D] shrink-0" />
                <span>Shimoga, Karnataka, India</span>
              </div>
            </div>

          </div>

          {/* ========================================================= */}
          {/* RIGHT: BENTO-SLICED PORTRAIT COLLAGE (REFERENCE LAYOUT)   */}
          {/* ========================================================= */}
          <div className="lg:col-span-6 xl:col-span-6 flex justify-center lg:justify-end z-10 mt-2 lg:mt-0">
            <div className="hero-bento-frame relative w-full max-w-[340px] sm:max-w-[440px] lg:max-w-[520px] aspect-[4/3.8] sm:aspect-[4/4.3] rounded-2xl overflow-hidden bg-[#0C0C0E] border border-[#1E1E22] group">

              {/* Continuous High-Contrast Portrait */}
              <img
                src={imgSrc}
                onError={handleImgError}
                alt="Dhanush D Prabhu — AI Engineer & Software Architect"
                width="520"
                height="560"
                fetchPriority="high"
                decoding="async"
                className="hero-portrait-img w-full h-full object-cover grayscale contrast-115 brightness-95 group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-700"
              />

              {/* Subtle Editorial Duotone Vignette */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#050505]/75 via-transparent to-[#3B3BFF]/15 pointer-events-none" />

              {/* Bento-Cut Obsidian Grid Dividers (Slicing Portrait into Asymmetrical Panes) */}
              <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                {/* Vertical Split Divider (42% from left) */}
                <div className="absolute top-0 bottom-0 left-[42%] w-[6px] sm:w-[8px] bg-[#050505]" />
                {/* Far-right Vertical Slice Divider (88% from left) */}
                <div className="absolute top-0 bottom-0 left-[88%] w-[6px] sm:w-[8px] bg-[#050505]" />
                {/* Horizontal Split on Left Pane (28% from top) */}
                <div className="absolute top-[28%] left-0 w-[42%] h-[6px] sm:h-[8px] bg-[#050505]" />
                {/* Horizontal Split on Center-Right Pane (74% from top) */}
                <div className="absolute top-[74%] left-[42%] w-[46%] h-[6px] sm:h-[8px] bg-[#050505]" />
              </div>

              {/* Pane 1 Overlay: Top-Left Pill Metadata */}
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 pointer-events-none">
                <span className="font-mono text-[10px] sm:text-xs text-[#F4F3EE]/90 tracking-wide bg-[#050505]/65 backdrop-blur-sm px-2.5 py-1 rounded-full border border-[#F4F3EE]/15">
                  Backend • AI • Geospatial
                </span>
              </div>

              {/* Pane 2 Overlay: Top-Right Arrow & Studio Mark */}
              <div className="absolute top-3 right-[14%] sm:top-4 flex flex-col items-end gap-1 pointer-events-none">
                <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 text-[#F7D917]" />
                <div className="text-right font-mono text-[9px] sm:text-[10px] leading-tight text-[#F4F3EE] bg-[#050505]/70 backdrop-blur-sm px-2 py-1 rounded border border-[#27272A]">
                  <span className="font-bold text-[#F7D917] block">DHANUSH</span>
                  <span>STUDIO // 2026</span>
                </div>
              </div>

              {/* Far-Right Thin Slice: Vertical Rotated Label */}
              <div className="absolute bottom-5 right-1 sm:right-2 origin-bottom-right -rotate-90 translate-x-full pointer-events-none hidden sm:block">
                <span className="font-mono text-[9px] tracking-widest uppercase text-[#F4F3EE]/80 whitespace-nowrap">
                  AI SYSTEMS ARCHITECT
                </span>
              </div>

              {/* Bottom-Left Identification Tag */}
              <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 pointer-events-none">
                <span className="font-hand text-lg sm:text-2xl text-[#F4F3EE] drop-shadow">
                  ✦ Dhanush D Prabhu
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
