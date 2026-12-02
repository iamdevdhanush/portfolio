import React, { useState } from 'react';
import { ArrowUpRight, Calendar } from 'lucide-react';
import { achievementsData } from '../data/achievements';
import AchievementModal from './AchievementModal';
import AchievementPlaque from './AchievementPlaque';
import ScrollReveal from './ScrollReveal';
import { JaggedSeal } from './EditorialAccents';
import type { AchievementDetail } from '../types';

const AchievementStrip: React.FC = () => {
  const [selectedAchievement, setSelectedAchievement] = useState<AchievementDetail | null>(null);

  const conciseDescriptions: Record<string, string> = {
    'nasa-space-apps-2026': 'Won the Best Creative Solution Award and selected as a Local Nominee at the 48-hour NASA Space Apps Challenge 2026 for ORBITAL.',
    'codeneura': 'Awarded 1st place for optimal algorithmic problem-solving and computational complexity under timed constraints.',
    'national-ai-hackathon': 'Selected in the top 5 finalists out of 100+ state engineering teams for Avana V2 spatial intelligence.',
    'state-hackathon-gmit': 'Delivered an end-to-end community emergency support platform under strict 24-hour sprint constraints.',
    'green-it': 'Awarded 1st place for architectural modeling of machine state tracking and compute energy reduction.',
    'green-it-competition': 'Awarded 1st place for architectural modeling of machine state tracking and compute energy reduction.',
  };

  return (
    <section id="achievements" className="w-full px-4 sm:px-8 pt-12 sm:pt-16 md:pt-20 pb-14 sm:pb-20 md:pb-24 bg-[#050505] text-[#F4F3EE] scroll-mt-20 relative">
      <div className="max-w-6xl mx-auto">

        {/* Section Header with Jagged Mint Seal & Tilted Yellow Pill */}
        <ScrollReveal direction="up" distance={18} duration={550}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-14 pb-6 border-b border-[#1E1E22]">
            <div className="relative">
              <div className="flex items-center gap-2 mb-2 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-[#F7D917]">
                <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                <span>Verified Honors // 2024–2026</span>
              </div>
              <h2 className="font-['Anton',sans-serif] text-4xl sm:text-6xl md:text-7xl text-[#F4F3EE] tracking-tight uppercase leading-[0.95]">
                Visual Award Archive
              </h2>
              <div className="flex flex-wrap items-center gap-3 mt-2.5">
                <span className="inline-block -rotate-2 px-3 py-0.5 rounded-full bg-[#F7D917] text-[#050505] font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                  ✦ 05 Citations ✦
                </span>
                <p className="font-serif italic text-sm sm:text-base md:text-lg text-[#8E8E93]">
                  Documented competition records from collegiate, state, and national hackathons.
                </p>
              </div>
            </div>

            <div className="hidden md:flex items-center">
              <JaggedSeal label="verified" bgColor="#10B981" textColor="#050505" className="rotate-6" />
            </div>
          </div>
        </ScrollReveal>

        {/* Visual Award Archive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {achievementsData.map((item, idx) => {
            const shortDesc = conciseDescriptions[item.id] || item.subtitle;
            const leadPhoto = item.eventPhotos?.[0];

            return (
              <ScrollReveal key={item.id} delay={idx * 50} direction="up" distance={18} duration={550}>
                <div
                  onClick={() => setSelectedAchievement(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedAchievement(item);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Open verified case study for ${item.eventName}`}
                  className="group h-full bg-[#0C0C0E] border border-[#1E1E22] hover:border-[#F7D917] rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#F7D917] hover:-translate-y-1"
                >
                  <div>
                    {/* Consistent Aspect Ratio Visual Banner (Real Event Photo or Archival Plaque) */}
                    <div className="mb-3.5 sm:mb-4">
                      {leadPhoto && leadPhoto.url ? (
                        <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden border border-[#27272A] bg-[#050505]">
                          <img
                            src={leadPhoto.url}
                            alt={leadPhoto.caption}
                            width="480"
                            height="300"
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            style={{ objectPosition: leadPhoto.objectPosition || '50% 30%' }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent pointer-events-none" />
                          <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between font-mono text-[10px] text-[#F4F3EE]">
                            <span className="truncate max-w-[65%]">{item.organization}</span>
                            <span className="px-2 py-0.5 rounded-full bg-[#050505]/80 border border-[#27272A] text-[#F7D917] font-bold">
                              0{item.eventPhotos.length} {item.eventVideo ? '+ VIDEO' : 'PHOTOS'}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <AchievementPlaque achievement={item} variant="card" />
                      )}
                    </div>

                    {/* Meta: Award & Year */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-block px-2.5 py-0.5 rounded-full font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-[#FF3B1D] text-[#050505]">
                        {item.award}
                      </span>
                      <div className="flex items-center gap-1 font-mono text-[11px] sm:text-xs text-[#8E8E93]">
                        <Calendar className="w-3 h-3" />
                        <span>{item.date}</span>
                      </div>
                    </div>

                    {/* Competition Name */}
                    <h3 className="font-serif text-lg sm:text-xl text-[#F4F3EE] group-hover:text-[#F7D917] transition-colors leading-snug mb-1">
                      {item.eventName}
                    </h3>

                    {/* Organization */}
                    <p className="font-mono text-[11px] sm:text-xs text-[#8E8E93] mb-2">
                      {item.organization}
                    </p>

                    {/* Concise Description */}
                    <p className="font-sans text-xs text-[#8E8E93] leading-relaxed">
                      {shortDesc}
                    </p>
                  </div>

                  {/* Bottom Action Link */}
                  <div className="pt-3 mt-4 border-t border-[#1E1E22] flex items-center justify-between font-mono text-xs text-[#8E8E93] group-hover:text-[#F7D917] transition-colors min-h-[36px]">
                    <span>Inspect Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>

                </div>
              </ScrollReveal>
            );
          })}
        </div>

      </div>

      {/* Case Study Modal */}
      <AchievementModal
        achievement={selectedAchievement}
        onClose={() => setSelectedAchievement(null)}
      />
    </section>
  );
};

export default AchievementStrip;
