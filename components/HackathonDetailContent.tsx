import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Trophy, Award, MapPin, Calendar, CheckCircle2, ArrowUpRight,
  Maximize2, ExternalLink, Layers, Sparkles
} from 'lucide-react';
import { achievementsData } from '../data/achievements';
import { projects } from '../data/projects';
import { HackathonHeroArt, HandDrawnArrow } from './HackathonAbstractArt';
import AchievementPlaque from './AchievementPlaque';
import EditorialVideoPlayer from './EditorialVideoPlayer';
import MediaLightbox from './MediaLightbox';
import { gsap, prefersReducedMotion } from '../utils/gsapMotion';
import type { AchievementDetail } from '../types';

interface HackathonDetailContentProps {
  achievement: AchievementDetail;
  onNavigateProject?: () => void;
}

const PROJECT_SLUG_BY_ACHIEVEMENT: Record<string, string> = {
  'nasa-space-apps-2026': 'orbital',
  'national-ai-hackathon': 'avana-v2',
  'state-hackathon-gmit': 'little-heartbeat',
  'green-it': 'greenops',
};

const HackathonDetailContent: React.FC<HackathonDetailContentProps> = ({
  achievement,
  onNavigateProject,
}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const archiveIndex = achievementsData.findIndex((a) => a.id === achievement.id);
  const displayNum = archiveIndex >= 0 ? `0${archiveIndex + 1}` : '01';
  const linkedProjectSlug = PROJECT_SLUG_BY_ACHIEVEMENT[achievement.id];
  const linkedProject = linkedProjectSlug
    ? projects.find((p) => p.slug === linkedProjectSlug)
    : undefined;

  const isGmit = achievement.id === 'state-hackathon-gmit';
  const hasMedia =
    (achievement.eventPhotos && achievement.eventPhotos.length > 0) ||
    Boolean(achievement.eventVideo);

  useEffect(() => {
    setLightboxIndex(null);
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hack-hero-stagger',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, ease: 'power3.out' }
      );

      gsap.utils.toArray<HTMLElement>('.floating-paper-card').forEach((card, idx) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            delay: idx * 0.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [achievement.id]);

  return (
    <div ref={containerRef} className="space-y-10 sm:space-y-14 relative overflow-hidden">

      {/* ============================================================ */}
      {/* A. HERO SECTION — EVENT IDENTITY & ABSTRACT ART              */}
      {/* ============================================================ */}
      <section className="relative border-b border-[#1E1E22] pb-8 sm:pb-12 pt-2">
        <HackathonHeroArt hackathonId={achievement.id} />

        {/* Oversized Editorial Watermark Numeral */}
        <span
          className="absolute -top-6 sm:-top-12 right-0 sm:right-4 font-['Anton',sans-serif] italic text-[110px] sm:text-[180px] text-[#F4F3EE]/[0.04] pointer-events-none select-none leading-none z-0"
          aria-hidden="true"
        >
          {displayNum}
        </span>

        <div className="relative z-10 space-y-4 sm:space-y-5">
          {/* Recognition & Distinction Badges */}
          <div className="hack-hero-stagger flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-[#F7D917] text-[#050505]">
              <Trophy className="w-3.5 h-3.5 shrink-0" />
              <span>{achievement.award}</span>
            </span>
            {achievement.rank && achievement.rank !== achievement.award && (
              <span className="px-3 py-1 rounded-full font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-[#3B3BFF] text-[#F4F3EE]">
                {achievement.rank}
              </span>
            )}
            <span className="font-mono text-[10px] sm:text-xs text-[#8E8E93] uppercase tracking-widest">
              RECORD // {displayNum}
            </span>
          </div>

          {/* Large Editorial Event Title */}
          <div className="hack-hero-stagger">
            <h1
              id="achievement-modal-title"
              className="font-['Anton',sans-serif] text-4xl sm:text-6xl lg:text-7xl text-[#F4F3EE] tracking-tight uppercase leading-[0.95] max-w-4xl"
            >
              {achievement.eventName}
            </h1>
            {achievement.subtitle && (
              <p className="font-serif italic text-base sm:text-xl text-[#F7D917] mt-2 max-w-3xl">
                {achievement.subtitle}
              </p>
            )}
          </div>

          {/* Event Date & Venue Bar */}
          <div className="hack-hero-stagger flex flex-wrap items-center gap-y-2 gap-x-5 font-mono text-[11px] sm:text-xs text-[#F4F3EE]/85 pt-3 border-t border-[#1E1E22]">
            {achievement.organization && (
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-[#F7D917] shrink-0" />
                <span className="font-semibold">{achievement.organization}</span>
              </span>
            )}
            {achievement.location && (
              <span className="inline-flex items-center gap-1.5 text-[#8E8E93]">
                <MapPin className="w-3.5 h-3.5 text-[#FF3B1D] shrink-0" />
                <span>{achievement.location}</span>
              </span>
            )}
            {achievement.date && (
              <span className="inline-flex items-center gap-1.5 text-[#8E8E93]">
                <Calendar className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                <span>{achievement.date}</span>
              </span>
            )}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* B. EVENT OVERVIEW — FLOATING TEXTURED PAPER CARDS            */}
      {/* ============================================================ */}
      <section className="relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-start">

          {/* Floating Paper Card 1: Editorial Overview */}
          <div className="floating-paper-card md:col-span-7 bg-[#FAF7F0] text-[#050505] border border-[#E2DAC8] rounded-xl p-5 sm:p-7 shadow-[0_18px_40px_rgba(0,0,0,0.45)] md:-rotate-[1.2deg] relative overflow-hidden">
            <div
              className="absolute inset-0 pointer-events-none opacity-45"
              style={{
                backgroundImage: 'radial-gradient(rgba(5, 5, 5, 0.08) 1px, transparent 0)',
                backgroundSize: '18px 18px',
              }}
              aria-hidden="true"
            />
            <div className="relative z-10 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#E2DAC8] font-mono text-[10px] uppercase tracking-widest text-[#FF3B1D] font-bold">
                <span>01 // Event Overview</span>
                <span className="text-[#050505]/60">{achievement.date}</span>
              </div>
              <p className="font-serif text-base sm:text-xl leading-relaxed text-[#050505]">
                {achievement.projectOverview}
              </p>
            </div>
          </div>

          {/* Floating Paper Card 2: Asymmetric Overlapping Recognition Plate */}
          <div className="floating-paper-card md:col-span-5 md:-mt-3 bg-[#F4F3EE] text-[#050505] border border-[#E2DAC8] rounded-xl p-5 sm:p-6 shadow-[0_18px_40px_rgba(0,0,0,0.45)] md:rotate-[1.5deg] relative overflow-hidden">
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#E2DAC8] font-mono text-[10px] uppercase tracking-widest text-[#050505]/65">
                <span>Registry Spec</span>
                <span className="text-[#FF3B1D] font-bold">{displayNum}</span>
              </div>

              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#050505]/60 block">
                  Category
                </span>
                <span className="font-serif font-bold text-base sm:text-lg text-[#050505]">
                  {achievement.category || 'Engineering Crucible'}
                </span>
              </div>

              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#050505]/60 block">
                  Recognition
                </span>
                <span className="font-['Anton',sans-serif] text-2xl sm:text-3xl uppercase text-[#FF3B1D] tracking-tight">
                  {achievement.award}
                </span>
              </div>

              {linkedProject && (
                <div className="pt-2 border-t border-[#E2DAC8] flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-[#050505]">
                    Project: {linkedProject.title}
                  </span>
                  <Link
                    to={`/project/${linkedProject.slug}`}
                    onClick={onNavigateProject}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#050505] text-[#F7D917] hover:bg-[#FF3B1D] hover:text-[#F4F3EE] font-mono text-[10px] font-bold uppercase transition-colors"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* ============================================================ */}
      {/* C. THE CHALLENGE & D. WHAT WE BUILT (CONNECTED BY ARROW)     */}
      {/* ============================================================ */}
      <section className="relative space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">

          {/* C. The Challenge (Floating Paper Card) */}
          <div className="floating-paper-card lg:col-span-5 bg-[#FAF7F0] text-[#050505] border border-[#E2DAC8] rounded-xl p-5 sm:p-6 shadow-[0_14px_32px_rgba(0,0,0,0.4)] lg:-rotate-[0.8deg] flex flex-col justify-between space-y-4">
            <div className="space-y-2.5">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF3B1D] font-bold block">
                02 // The Challenge
              </span>
              <h2 className="font-serif font-bold text-xl sm:text-2xl text-[#050505]">
                Constraints & Problem Space
              </h2>
              <p className="font-sans text-xs sm:text-sm text-[#050505]/85 leading-relaxed">
                {achievement.problemStatement}
              </p>
            </div>

            {achievement.technicalChallenges && achievement.technicalChallenges.length > 0 && (
              <div className="pt-3 border-t border-[#E2DAC8] space-y-1.5">
                {achievement.technicalChallenges.map((ch, i) => (
                  <p key={i} className="font-sans text-xs text-[#050505]/75 flex items-start gap-2">
                    <span className="text-[#FF3B1D] font-mono font-bold shrink-0">0{i + 1}</span>
                    <span>{ch}</span>
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* Hand-Drawn Curved Connector Arrow */}
          <div className="hidden lg:flex lg:col-span-1 items-center justify-center">
            <HandDrawnArrow color="#F7D917" className="w-20 h-14" />
          </div>

          {/* D. What We Built (Dark Studio Showcase Card) */}
          <div className="lg:col-span-6 bg-[#050505] border border-[#27272A] rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#F7D917] font-bold">
                  03 // What We Built
                </span>
                {linkedProject && (
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#10B981]">
                    <Layers className="w-3 h-3" />
                    <span>{linkedProject.title}</span>
                  </span>
                )}
              </div>

              <h2 className="font-serif font-bold text-xl sm:text-2xl text-[#F4F3EE]">
                {linkedProject ? linkedProject.title : 'System Architecture & Execution'}
              </h2>

              <p className="font-sans text-xs sm:text-sm text-[#F4F3EE]/85 leading-relaxed">
                {achievement.whatIBuilt}
              </p>

              {/* Embedded Project Preview Image if linked project has screenshots */}
              {linkedProject?.images && linkedProject.images.length > 0 && (
                <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden border border-[#1E1E22] bg-[#0C0C0E]">
                  <img
                    src={linkedProject.images[0]}
                    alt={`${linkedProject.title} preview`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              )}

              {achievement.solutions && achievement.solutions.length > 0 && (
                <div className="pt-2.5 border-t border-[#1E1E22] space-y-1.5">
                  {achievement.solutions.map((sol, i) => (
                    <p key={i} className="font-sans text-xs text-[#8E8E93] flex items-start gap-2">
                      <span className="text-[#10B981] font-bold shrink-0">✓</span>
                      <span>{sol}</span>
                    </p>
                  ))}
                </div>
              )}
            </div>

            {linkedProject && (
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <Link
                  to={`/project/${linkedProject.slug}`}
                  onClick={onNavigateProject}
                  className="px-4 py-2 rounded-full bg-[#F7D917] text-[#050505] hover:bg-[#FF3B1D] hover:text-[#F4F3EE] font-mono text-[11px] font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Explore Full Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                {linkedProject.liveLink && (
                  <a
                    href={linkedProject.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full border border-[#27272A] hover:border-[#F7D917] text-[#F4F3EE] hover:text-[#F7D917] font-mono text-[11px] font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Live Project</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}
          </div>

        </div>
      </section>

      {/* ============================================================ */}
      {/* E. MY CONTRIBUTION & F. TECHNOLOGIES                         */}
      {/* ============================================================ */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

        {/* E. Contributions */}
        <div className="lg:col-span-7 space-y-3">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#10B981] font-bold block">
            04 // Contributions & Execution
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {achievement.individualContributions.map((item, idx) => (
              <div
                key={idx}
                className={`floating-paper-card bg-[#FAF7F0] text-[#050505] border border-[#E2DAC8] rounded-xl p-4 shadow-md ${
                  idx % 2 === 0 ? 'sm:-rotate-[0.6deg]' : 'sm:rotate-[0.6deg]'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF3B1D] shrink-0 mt-0.5" />
                  <span className="font-sans text-xs sm:text-sm leading-relaxed text-[#050505]/90">
                    {item}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* F. Technologies — Editorial Numbered Index (Not Generic Pills) */}
        <div className="lg:col-span-5 bg-[#050505] border border-[#1E1E22] rounded-2xl p-5 sm:p-6 space-y-3">
          <div className="flex items-center justify-between pb-2.5 border-b border-[#1E1E22]">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#F7D917] font-bold">
              05 // Technical Stack
            </span>
            <span className="font-mono text-[10px] text-[#8E8E93]">
              0{achievement.technologies.length} TOOLS
            </span>
          </div>

          <div className="divide-y divide-[#1E1E22]">
            {achievement.technologies.map((tech, idx) => (
              <div key={tech} className="py-2 flex items-center justify-between font-mono text-xs">
                <span className="text-[#8E8E93]">0{idx + 1}</span>
                <span className="text-[#F4F3EE] font-semibold">{tech}</span>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* ============================================================ */}
      {/* G. RESULTS AND ACHIEVEMENTS — OVERSIZED EDITORIAL VERDICT    */}
      {/* ============================================================ */}
      <section className="relative bg-[#050505] border border-[#1E1E22] rounded-2xl p-5 sm:p-8 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#F7D917] font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#FF3B1D]" />
              <span>06 // Verified Results & Recognition</span>
            </span>

            <h2 className="font-['Anton',sans-serif] text-3xl sm:text-5xl text-[#F4F3EE] uppercase tracking-tight leading-none">
              {achievement.award}
            </h2>

            <div className="space-y-2 pt-2">
              {achievement.finalResults.map((res, i) => (
                <p key={i} className="font-serif italic text-base sm:text-lg text-[#F4F3EE]/90">
                  “{res}”
                </p>
              ))}
            </div>

            {achievement.keyTakeaways.length > 0 && (
              <p className="font-mono text-xs text-[#8E8E93] pt-2 border-t border-[#1E1E22]">
                Key Takeaway: {achievement.keyTakeaways[0]}
              </p>
            )}
          </div>

          <div className="lg:col-span-5">
            <AchievementPlaque achievement={achievement} variant="card" />
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* H. EVENT GALLERY & MUTED GMIT VIDEO                          */}
      {/* ============================================================ */}
      {hasMedia && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1E1E22]">
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-[#F7D917] font-bold">
              07 // Event Photography & Field Archive
            </span>
            <span className="font-mono text-[10px] text-[#8E8E93]">
              CLICK ANY IMAGE TO EXPAND
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-4">
            {/* GMIT Muted Video (Silent, No Audio Playback) */}
            {achievement.eventVideo && (
              <EditorialVideoPlayer
                src={achievement.eventVideo.url}
                poster={achievement.eventVideo.poster}
                caption={achievement.eventVideo.caption}
                forceMuted={isGmit}
                autoPlayMuted={isGmit}
                className="md:col-span-6 aspect-[16/10]"
              />
            )}

            {/* Event Photographs */}
            {achievement.eventPhotos.map((photo, idx) => (
              <button
                key={photo.url}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`${
                  achievement.eventVideo
                    ? idx === 0
                      ? 'md:col-span-6'
                      : 'md:col-span-6'
                    : idx === 0 && achievement.eventPhotos.length % 2 === 1
                    ? 'md:col-span-12'
                    : 'md:col-span-6'
                } relative aspect-[16/10] rounded-xl overflow-hidden border border-[#27272A] bg-[#050505] group text-left cursor-pointer`}
              >
                <img
                  src={photo.url}
                  alt={photo.caption}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  style={{ objectPosition: photo.objectPosition || '50% 35%' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent pointer-events-none" />
                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#050505]/80 border border-[#27272A] flex items-center justify-center text-[#F7D917] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 font-mono text-[10px] text-[#F4F3EE]">
                  <span className="truncate">{photo.caption}</span>
                  <span className="text-[#F7D917] font-bold shrink-0">0{idx + 1}</span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Fullscreen Media Lightbox */}
      <MediaLightbox
        photos={achievement.eventPhotos || []}
        currentIndex={lightboxIndex}
        title={achievement.eventName}
        subtitle={achievement.date}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
};

export default HackathonDetailContent;

