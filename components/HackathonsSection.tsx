import React from 'react';
import { Trophy, Calendar, Award } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface HackathonEntry {
  event: string;
  organization: string;
  role: string;
  result: string;
  year: string;
  highlight?: boolean;
}

const HackathonsSection: React.FC = () => {
  const hackathons: HackathonEntry[] = [
    {
      event: 'NASA Space Apps Challenge 2026 (48-Hr Hackathon)',
      organization: 'JNNCE, Shivamogga · Nov 14–15, 2026',
      role: 'ORBITAL — Space Archaeology',
      result: 'Best Creative Solution · Local Nominee',
      year: '2026',
      highlight: true,
    },
    {
      event: 'CodeNeura Inter-College Tech-a-Thon',
      organization: 'LBS College, Sagara',
      role: 'Lead Developer',
      result: '1st Place Winner',
      year: '2025',
      highlight: true,
    },
    {
      event: 'National Level AI Hackathon',
      organization: 'SJBIT Bengaluru',
      role: 'Project Lead (Avana V2)',
      result: 'Top 5 Finalist (100+ Teams)',
      year: '2025',
      highlight: true,
    },
    {
      event: 'State Level Hackathon',
      organization: 'GMIT Davangere',
      role: 'Team Lead (Little Heartbeat)',
      result: 'Runner-Up',
      year: '2025',
    },
    {
      event: 'Green IT System Development',
      organization: 'State Level Competition',
      role: 'Lead Developer (GreenOps)',
      result: '1st Place Winner',
      year: '2025',
      highlight: true,
    },
    {
      event: 'EY Techathon',
      organization: 'Ernst & Young',
      role: 'System Architect',
      result: 'Round 2 Qualifier',
      year: '2025',
    },
  ];

  return (
    <section id="hackathons" className="py-12 sm:py-16 md:py-20 scroll-mt-24">
      {/* Section Header */}
      <ScrollReveal direction="up" distance={16} duration={500}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-10 pb-4 sm:pb-6 border-b border-[#1E1E22]">
          <div>
            <div className="flex items-center gap-2 mb-1.5 sm:mb-2 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-[#FF3B1D]">
              <span className="w-2 h-2 rounded-full bg-[#F7D917]" />
              <span>Sprint Record // 24–48 Hour Crucibles</span>
            </div>
            <h2 className="font-['Anton',sans-serif] text-4xl sm:text-5xl md:text-6xl text-[#F4F3EE] tracking-tight uppercase">
              Hackathon Timeline
            </h2>
          </div>
          <span className="font-mono text-xs text-[#8E8E93]">
            [ 06 COMPETITIVE CYCLES ]
          </span>
        </div>
      </ScrollReveal>

      {/* High-Contrast Editorial Timeline Table */}
      <div className="border border-[#1E1E22] rounded-2xl bg-[#0C0C0E] overflow-hidden divide-y divide-[#1E1E22]">
        {hackathons.map((item, idx) => (
          <ScrollReveal key={item.event} delay={idx * 35} direction="up" distance={12} duration={450}>
            <div className="group p-4 sm:p-5 hover:bg-[#141418] transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-4 relative pl-5 sm:pl-7">

              {/* Active Left Indicator */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-transparent group-hover:bg-[#F7D917] transition-colors" />

              {/* Index + Event & Organization */}
              <div className="md:w-5/12 flex items-start gap-3">
                <span className="font-mono text-xs text-[#F7D917] font-bold pt-1">
                  0{idx + 1}
                </span>
                <div className="space-y-0.5">
                  <h3 className="font-serif font-bold text-base sm:text-lg text-[#F4F3EE] group-hover:text-[#F7D917] transition-colors leading-snug">
                    {item.event}
                  </h3>
                  <p className="font-mono text-[11px] sm:text-xs text-[#8E8E93]">
                    {item.organization}
                  </p>
                </div>
              </div>

              {/* Role */}
              <div className="md:w-3/12 font-mono text-[11px] sm:text-xs text-[#F4F3EE]/80 pl-7 md:pl-0">
                <span className="text-[#8E8E93] md:hidden">Role: </span>
                <span>{item.role}</span>
              </div>

              {/* Result Pill */}
              <div className="md:w-3/12 flex items-center md:justify-end gap-2 pl-7 md:pl-0">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider ${
                  item.highlight
                    ? 'bg-[#F7D917] text-[#050505]'
                    : 'bg-[#1E1E22] text-[#F4F3EE]'
                }`}>
                  {item.result.includes('1st') ? (
                    <Trophy className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  ) : (
                    <Award className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  )}
                  <span>{item.result}</span>
                </span>
              </div>

              {/* Year */}
              <div className="md:w-1/12 flex items-center md:justify-end font-mono text-[11px] sm:text-xs text-[#8E8E93] pl-7 md:pl-0">
                <Calendar className="w-3 h-3 mr-1 md:hidden" />
                <span>{item.year}</span>
              </div>

            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};

export default HackathonsSection;
