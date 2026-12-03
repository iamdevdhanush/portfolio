import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Calendar, Award, Camera, Maximize2, ArrowUpRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import EditorialVideoPlayer from './EditorialVideoPlayer';
import MediaLightbox from './MediaLightbox';
import type { AchievementPhoto } from '../types';

interface HackathonEntry {
  id: string;
  event: string;
  organization: string;
  role: string;
  result: string;
  year: string;
  highlight?: boolean;
}

const NASA_PHOTOS: AchievementPhoto[] = [
  {
    url: '/hackathons/nasa-1.jpeg',
    caption: 'Local Nominee & Best Creative Solution Award — NASA Space Apps Shivamogga (JNNCE)',
    objectPosition: '50% 25%',
  },
  {
    url: '/hackathons/nasa-2.jpeg',
    caption: 'NASA Space Apps Challenge 2026 Cohort & Mentors — JNNCE Auditorium, Shivamogga',
    objectPosition: '50% 45%',
  },
];

const SAGARA_PHOTOS: AchievementPhoto[] = [
  {
    url: '/hackathons/sagara-1.jpeg',
    caption: '1st Place Trophy & Certificate of Achievement — CodeNeura, LBS College Sagara',
    objectPosition: '50% 44%',
  },
  {
    url: '/hackathons/sagara-2.jpeg',
    caption: 'Winning Team outside LBS College of Arts, Science & Commerce, Sagara',
    objectPosition: '50% 48%',
  },
  {
    url: '/hackathons/sagara-4.jpeg',
    caption: 'Team with 1st Place Trophy & Certificates — CodeNeura Tech-a-Thon',
    objectPosition: '50% 52%',
  },
  {
    url: '/hackathons/sagara-3.jpeg',
    caption: 'Dhanush D Prabhu — 1st Place Winner, CodeNeura Inter-College Tech-a-Thon',
    objectPosition: '50% 44%',
  },
];

const GMIT_PHOTOS: AchievementPhoto[] = [
  {
    url: '/hackathons/gmit-3.jpeg',
    caption: 'Runner-Up Trophy — State Level Hackathon at GMIT Davangere',
    objectPosition: '50% 62%',
  },
  {
    url: '/hackathons/gmit-2.jpeg',
    caption: '24-Hour Engineering Sprint — Building Little Heartbeat at GMIT Davangere',
    objectPosition: '50% 52%',
  },
  {
    url: '/hackathons/gmit-1.jpeg',
    caption: 'Award Ceremony & Competition Highlights — Archival Collage',
    objectPosition: '50% 50%',
  },
];

const HackathonsSection: React.FC = () => {
  const [lightboxState, setLightboxState] = useState<{
    photos: AchievementPhoto[];
    index: number;
    title: string;
    subtitle: string;
  } | null>(null);

  const hackathons: HackathonEntry[] = [
    {
      id: 'nasa-space-apps-2026',
      event: 'NASA Space Apps Challenge 2026 (48-Hr Hackathon)',
      organization: 'JNNCE, Shivamogga · Nov 14–15, 2026',
      role: 'ORBITAL — Space Archaeology',
      result: 'Best Creative Solution · Local Nominee',
      year: '2026',
      highlight: true,
    },
    {
      id: 'codeneura',
      event: 'CodeNeura Inter-College Tech-a-Thon',
      organization: 'LBS College, Sagara',
      role: 'Lead Developer',
      result: '1st Place Winner',
      year: '2025',
      highlight: true,
    },
    {
      id: 'national-ai-hackathon',
      event: 'National Level AI Hackathon',
      organization: 'SJBIT Bengaluru',
      role: 'Project Lead (Avana V2)',
      result: 'Top 5 Finalist (100+ Teams)',
      year: '2025',
      highlight: true,
    },
    {
      id: 'state-hackathon-gmit',
      event: 'State Level Hackathon',
      organization: 'GMIT Davangere',
      role: 'Team Lead (Little Heartbeat)',
      result: 'Runner-Up',
      year: '2025',
    },
    {
      id: 'green-it',
      event: 'Green IT System Development',
      organization: 'State Level Competition',
      role: 'Lead Developer (GreenOps)',
      result: '1st Place Winner',
      year: '2025',
      highlight: true,
    },
  ];

  const openLightbox = (photos: AchievementPhoto[], index: number, title: string, subtitle: string) => {
    setLightboxState({ photos, index, title, subtitle });
  };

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
            [ 05 COMPETITIVE CYCLES ]
          </span>
        </div>
      </ScrollReveal>

      {/* High-Contrast Editorial Timeline Table */}
      <div className="border border-[#1E1E22] rounded-2xl bg-[#0C0C0E] overflow-hidden divide-y divide-[#1E1E22] mb-12 sm:mb-16">
        {hackathons.map((item, idx) => (
          <ScrollReveal key={item.id} delay={idx * 35} direction="up" distance={12} duration={450}>
            <Link
              to={`/hackathon/${item.id}`}
              className="group p-4 sm:p-5 hover:bg-[#141418] transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-4 relative pl-5 sm:pl-7 cursor-pointer"
            >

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

              {/* Year + Page Arrow */}
              <div className="md:w-1/12 flex items-center justify-between md:justify-end gap-1.5 font-mono text-[11px] sm:text-xs text-[#8E8E93] group-hover:text-[#F7D917] pl-7 md:pl-0 transition-colors">
                <span className="inline-flex items-center">
                  <Calendar className="w-3 h-3 mr-1 md:hidden" />
                  <span>{item.year}</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>

            </Link>
          </ScrollReveal>
        ))}
      </div>

      {/* ============================================================ */}
      {/* EDITORIAL FIELD ARCHIVE — VERIFIED HACKATHON MEDIA           */}
      {/* ============================================================ */}
      <ScrollReveal direction="up" distance={16} duration={500}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8 pb-4 border-b border-[#1E1E22]">
          <div>
            <div className="flex items-center gap-2 mb-1 font-mono text-[11px] uppercase tracking-widest text-[#F7D917]">
              <Camera className="w-3.5 h-3.5 text-[#FF3B1D]" />
              <span>Field Photography & Video Archive</span>
            </div>
            <h3 className="font-serif italic text-2xl sm:text-3xl text-[#F4F3EE]">
              Moments from the floor.
            </h3>
          </div>
          <span className="font-mono text-[11px] text-[#8E8E93]">
            CLICK ANY FRAME TO INSPECT
          </span>
        </div>
      </ScrollReveal>

      <div className="space-y-10 sm:space-y-12">

        {/* 1. NASA SPACE APPS CHALLENGE 2026 (2 Landscape Photographs) */}
        <ScrollReveal direction="up" distance={18} duration={600}>
          <div className="bg-[#0C0C0E] border border-[#1E1E22] rounded-2xl p-4 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1E1E22]">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-[#F7D917]">01 //</span>
                <h4 className="font-serif font-bold text-lg sm:text-xl text-[#F4F3EE]">
                  NASA Space Apps Challenge 2026
                </h4>
              </div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] sm:text-xs text-[#8E8E93]">
                <span className="px-2.5 py-0.5 rounded-full bg-[#3B3BFF] text-[#F4F3EE] font-bold uppercase">Local Nominee</span>
                <span>JNNCE, Shivamogga · Nov 14–15, 2026</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => openLightbox(NASA_PHOTOS, 0, 'NASA Space Apps Challenge 2026', 'JNNCE, Shivamogga')}
                className="md:col-span-7 relative aspect-[16/10] rounded-xl overflow-hidden border border-[#27272A] bg-[#050505] group text-left cursor-pointer"
              >
                <img
                  src={NASA_PHOTOS[0].url}
                  alt={NASA_PHOTOS[0].caption}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  style={{ objectPosition: NASA_PHOTOS[0].objectPosition }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent pointer-events-none" />
                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#050505]/80 border border-[#27272A] flex items-center justify-center text-[#F7D917] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 font-mono text-[10px] text-[#F4F3EE]">
                  <span className="truncate">Best Creative Solution & Local Nominee</span>
                  <span className="text-[#F7D917] font-bold shrink-0">01</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => openLightbox(NASA_PHOTOS, 1, 'NASA Space Apps Challenge 2026', 'JNNCE, Shivamogga')}
                className="md:col-span-5 relative aspect-[16/10] md:aspect-auto md:h-full rounded-xl overflow-hidden border border-[#27272A] bg-[#050505] group text-left cursor-pointer"
              >
                <img
                  src={NASA_PHOTOS[1].url}
                  alt={NASA_PHOTOS[1].caption}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  style={{ objectPosition: NASA_PHOTOS[1].objectPosition }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent pointer-events-none" />
                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#050505]/80 border border-[#27272A] flex items-center justify-center text-[#F7D917] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 font-mono text-[10px] text-[#F4F3EE]">
                  <span className="truncate">Shivamogga Cohort — JNNCE</span>
                  <span className="text-[#F7D917] font-bold shrink-0">02</span>
                </div>
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* 2. CODENEURA SAGARA (4 Photographs — Asymmetric Portrait & Team Composition) */}
        <ScrollReveal direction="up" distance={18} duration={600}>
          <div className="bg-[#0C0C0E] border border-[#1E1E22] rounded-2xl p-4 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1E1E22]">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-[#F7D917]">02 //</span>
                <h4 className="font-serif font-bold text-lg sm:text-xl text-[#F4F3EE]">
                  CodeNeura Inter-College Tech-a-Thon
                </h4>
              </div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] sm:text-xs text-[#8E8E93]">
                <span className="px-2.5 py-0.5 rounded-full bg-[#F7D917] text-[#050505] font-bold uppercase">1st Place Winner</span>
                <span>LBS College, Sagara · Nov 2025</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4">
              {/* Featured Tall Portrait Frame (Sagara 1) */}
              <button
                type="button"
                onClick={() => openLightbox(SAGARA_PHOTOS, 0, 'CodeNeura Tech-a-Thon', 'LBS College, Sagara')}
                className="md:col-span-5 relative aspect-[4/5] md:aspect-auto md:min-h-[380px] rounded-xl overflow-hidden border border-[#27272A] bg-[#050505] group text-left cursor-pointer"
              >
                <img
                  src={SAGARA_PHOTOS[0].url}
                  alt={SAGARA_PHOTOS[0].caption}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  style={{ objectPosition: SAGARA_PHOTOS[0].objectPosition }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent pointer-events-none" />
                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#050505]/80 border border-[#27272A] flex items-center justify-center text-[#F7D917] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 font-mono text-[10px] text-[#F4F3EE]">
                  <span className="truncate">1st Place Trophy & Certificate</span>
                  <span className="text-[#F7D917] font-bold shrink-0">01</span>
                </div>
              </button>

              {/* Right Bento Sub-grid (Sagara 2, 4, 3) */}
              <div className="md:col-span-7 grid grid-cols-2 gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => openLightbox(SAGARA_PHOTOS, 1, 'CodeNeura Tech-a-Thon', 'LBS College, Sagara')}
                  className="col-span-2 relative aspect-[16/9] rounded-xl overflow-hidden border border-[#27272A] bg-[#050505] group text-left cursor-pointer"
                >
                  <img
                    src={SAGARA_PHOTOS[1].url}
                    alt={SAGARA_PHOTOS[1].caption}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    style={{ objectPosition: SAGARA_PHOTOS[1].objectPosition }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 font-mono text-[10px] text-[#F4F3EE]">
                    <span className="truncate">LBS College Campus — Winning Team</span>
                    <span className="text-[#F7D917] font-bold shrink-0">02</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => openLightbox(SAGARA_PHOTOS, 2, 'CodeNeura Tech-a-Thon', 'LBS College, Sagara')}
                  className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#27272A] bg-[#050505] group text-left cursor-pointer"
                >
                  <img
                    src={SAGARA_PHOTOS[2].url}
                    alt={SAGARA_PHOTOS[2].caption}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    style={{ objectPosition: SAGARA_PHOTOS[2].objectPosition }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between font-mono text-[9px] sm:text-[10px] text-[#F4F3EE]">
                    <span className="truncate">Awards & Citations</span>
                    <span className="text-[#F7D917] font-bold">03</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => openLightbox(SAGARA_PHOTOS, 3, 'CodeNeura Tech-a-Thon', 'LBS College, Sagara')}
                  className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#27272A] bg-[#050505] group text-left cursor-pointer"
                >
                  <img
                    src={SAGARA_PHOTOS[3].url}
                    alt={SAGARA_PHOTOS[3].caption}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    style={{ objectPosition: SAGARA_PHOTOS[3].objectPosition }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between font-mono text-[9px] sm:text-[10px] text-[#F4F3EE]">
                    <span className="truncate">CodeNeura 1st Place</span>
                    <span className="text-[#F7D917] font-bold">04</span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* 3. GMIT DAVANGERE (Video + 3 Photographs — Asymmetric Media Composition) */}
        <ScrollReveal direction="up" distance={18} duration={600}>
          <div className="bg-[#0C0C0E] border border-[#1E1E22] rounded-2xl p-4 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1E1E22]">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-[#F7D917]">03 //</span>
                <h4 className="font-serif font-bold text-lg sm:text-xl text-[#F4F3EE]">
                  State Level Hackathon — GMIT Davangere
                </h4>
              </div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] sm:text-xs text-[#8E8E93]">
                <span className="px-2.5 py-0.5 rounded-full bg-[#FF3B1D] text-[#050505] font-bold uppercase">Runner-Up</span>
                <span>24-Hr Sprint · Davangere, 2025</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4">
              {/* Custom Editorial Video Showcase (Muted) */}
              <EditorialVideoPlayer
                src="/hackathons/gmit.mp4"
                poster="/hackathons/gmit-3.jpeg"
                caption="GMIT Davangere — 24-Hour Hackathon Highlight"
                forceMuted
                autoPlayMuted
                className="md:col-span-6 aspect-[16/10] md:aspect-auto md:min-h-[340px]"
              />

              {/* 3 GMIT Photographs */}
              <div className="md:col-span-6 grid grid-cols-2 gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => openLightbox(GMIT_PHOTOS, 0, 'State Level Hackathon', 'GMIT Davangere')}
                  className="col-span-2 relative aspect-[16/9] rounded-xl overflow-hidden border border-[#27272A] bg-[#050505] group text-left cursor-pointer"
                >
                  <img
                    src={GMIT_PHOTOS[0].url}
                    alt={GMIT_PHOTOS[0].caption}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    style={{ objectPosition: GMIT_PHOTOS[0].objectPosition }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#050505]/80 border border-[#27272A] flex items-center justify-center text-[#F7D917] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 font-mono text-[10px] text-[#F4F3EE]">
                    <span className="truncate">Team with Runner-Up Crystal Trophy</span>
                    <span className="text-[#F7D917] font-bold shrink-0">01</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => openLightbox(GMIT_PHOTOS, 1, 'State Level Hackathon', 'GMIT Davangere')}
                  className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#27272A] bg-[#050505] group text-left cursor-pointer"
                >
                  <img
                    src={GMIT_PHOTOS[1].url}
                    alt={GMIT_PHOTOS[1].caption}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    style={{ objectPosition: GMIT_PHOTOS[1].objectPosition }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between font-mono text-[9px] sm:text-[10px] text-[#F4F3EE]">
                    <span className="truncate">24-Hr Sprint Floor</span>
                    <span className="text-[#F7D917] font-bold">02</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => openLightbox(GMIT_PHOTOS, 2, 'State Level Hackathon', 'GMIT Davangere')}
                  className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#27272A] bg-[#050505] group text-left cursor-pointer"
                >
                  <img
                    src={GMIT_PHOTOS[2].url}
                    alt={GMIT_PHOTOS[2].caption}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    style={{ objectPosition: GMIT_PHOTOS[2].objectPosition }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between font-mono text-[9px] sm:text-[10px] text-[#F4F3EE]">
                    <span className="truncate">Ceremony Highlights</span>
                    <span className="text-[#F7D917] font-bold">03</span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>

      </div>

      {/* Fullscreen Media Lightbox */}
      <MediaLightbox
        photos={lightboxState?.photos || []}
        currentIndex={lightboxState ? lightboxState.index : null}
        title={lightboxState?.title || ''}
        subtitle={lightboxState?.subtitle}
        onClose={() => setLightboxState(null)}
        onChangeIndex={(index) =>
          setLightboxState((prev) => (prev ? { ...prev, index } : null))
        }
      />
    </section>
  );
};

export default HackathonsSection;
