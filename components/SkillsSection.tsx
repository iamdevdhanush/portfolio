import React from 'react';
import { skillCategories } from '../data/skills';
import ScrollReveal from './ScrollReveal';

const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-12 sm:py-16 md:py-20 scroll-mt-24">
      {/* Section Header */}
      <ScrollReveal direction="up" distance={16} duration={500}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-8 sm:mb-12 pb-4 sm:pb-6 border-b border-[#1E1E22]">
          <div>
            <div className="flex items-center gap-2 mb-1.5 sm:mb-2 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-[#F7D917]">
              <span className="w-2 h-2 rounded-full bg-[#3B3BFF]" />
              <span>Technical Repertoire // 06 Disciplines</span>
            </div>
            <h2 className="font-['Anton',sans-serif] text-4xl sm:text-5xl md:text-6xl text-[#F4F3EE] tracking-tight uppercase">
              Technical Repertoire
            </h2>
          </div>
          <span className="font-mono text-xs text-[#8E8E93]">
            [ 06 PRODUCTION DISCIPLINES ]
          </span>
        </div>
      </ScrollReveal>

      {/* Experimental Typographic Matrix (No Generic Rounded Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 sm:gap-y-10">
        {skillCategories.map((cat, idx) => (
          <ScrollReveal key={cat.category} delay={idx * 40} direction="up" distance={14} duration={450}>
            <div className="border-t-2 border-[#1E1E22] hover:border-[#F7D917] pt-4 transition-colors duration-300 group">
              <div className="flex items-baseline justify-between mb-3">
                <span className="font-['Anton',sans-serif] text-3xl sm:text-4xl text-[#27272A] group-hover:text-[#F7D917] transition-colors">
                  0{idx + 1}
                </span>
                <span className="font-mono text-[10px] text-[#8E8E93] uppercase tracking-widest">
                  DISCIPLINE
                </span>
              </div>

              <h3 className="font-serif italic text-xl sm:text-2xl font-bold text-[#F4F3EE] group-hover:text-[#F7D917] transition-colors mb-3">
                {cat.category}
              </h3>

              <div className="flex flex-wrap gap-1.5">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-[11px] sm:text-xs text-[#F4F3EE]/90 bg-[#0C0C0E] border border-[#1E1E22] hover:border-[#F7D917] hover:text-[#F7D917] px-2.5 py-1 rounded-full transition-colors select-none"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
