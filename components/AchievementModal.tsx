import React, { useEffect, useState } from 'react';
import { X, Trophy, Award, MapPin, Calendar, CheckCircle2, ArrowLeft, ShieldCheck, FileCheck, Maximize2 } from 'lucide-react';
import { achievementsData } from '../data/achievements';
import AchievementPlaque from './AchievementPlaque';
import EditorialVideoPlayer from './EditorialVideoPlayer';
import MediaLightbox from './MediaLightbox';
import type { AchievementDetail } from '../types';

interface AchievementModalProps {
  achievement: AchievementDetail | null;
  onClose: () => void;
}

const AchievementModal: React.FC<AchievementModalProps> = ({ achievement, onClose }) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!achievement) return;
    setLightboxIndex(null);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxIndex === null) onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [achievement, onClose, lightboxIndex]);

  if (!achievement) return null;

  // Find index in archive for oversized numeral (e.g. 01, 02...)
  const archiveIndex = achievementsData.findIndex((a) => a.id === achievement.id);
  const displayNum = archiveIndex >= 0 ? `0${archiveIndex + 1}` : '01';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="achievement-modal-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#050505]/95 backdrop-blur-xl flex justify-center items-start p-0 sm:p-4 md:p-8 animate-modal-backdrop"
    >
      {/* Click backdrop to dismiss */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Main Obsidian Archive Container */}
      <div className="relative w-full max-w-5xl bg-[#0C0C0E] text-[#F4F3EE] border-x sm:border border-[#27272A] sm:rounded-2xl shadow-2xl overflow-hidden z-10 my-0 sm:my-4 md:my-6 animate-modal-enter min-h-screen sm:min-h-0">
        
        {/* Sticky Architectural Navigation Bar */}
        <div className="sticky top-0 z-30 bg-[#050505]/95 backdrop-blur-md border-b border-[#1E1E22] px-4 sm:px-8 py-3 sm:py-3.5 flex items-center justify-between">
          <button
            onClick={onClose}
            className="flex items-center gap-2 font-mono text-xs text-[#8E8E93] hover:text-[#F7D917] transition-colors cursor-pointer min-h-[44px]"
            aria-label="Back to Achievements"
          >
            <ArrowLeft className="w-4 h-4 text-[#F7D917] shrink-0" />
            <span className="font-bold tracking-wider uppercase hidden sm:inline">RETURN TO WINNER'S ARCHIVE</span>
            <span className="font-bold tracking-wider uppercase sm:hidden">ARCHIVE</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline font-mono text-[10px] text-[#8E8E93] uppercase tracking-widest">
              RECORD // {displayNum}
            </span>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-[#0C0C0E] border border-[#27272A] flex items-center justify-center text-[#8E8E93] hover:text-[#050505] hover:bg-[#F7D917] hover:border-[#F7D917] transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Scroll Content */}
        <div className="p-4 sm:p-8 md:p-12 space-y-6 sm:space-y-10 relative overflow-hidden">
          
          {/* ============================================================ */}
          {/* 1. HERO PRESENTATION — THE WINNER'S ARCHIVE                   */}
          {/* ============================================================ */}
          <div className="relative border-b border-[#1E1E22] pb-6 sm:pb-10">
            
            {/* Oversized Editorial Numeral Watermark in Background */}
            <span
              className="absolute -top-8 sm:-top-16 -right-2 sm:-right-4 font-display italic text-[100px] sm:text-[200px] text-[#F4F3EE]/[0.04] pointer-events-none select-none leading-none z-0"
              aria-hidden="true"
            >
              {displayNum}
            </span>

            {/* Archival Identification Stamp & Status Badge */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 mb-3 sm:mb-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-[#FF3B1D] text-[#050505] flex items-center gap-1.5">
                  <Trophy className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                  <span>{achievement.award}</span>
                </span>
                <span className="font-mono text-[10px] sm:text-xs text-[#8E8E93] hidden sm:inline">
                  OFFICIAL ARCHIVAL RECORD
                </span>
              </div>

              <div className="font-mono text-[10px] sm:text-[11px] text-[#8E8E93] uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#10B981] shrink-0" />
                <span>HONOR // {achievement.date}</span>
              </div>
            </div>

            {/* Sophisticated Editorial Serif Title */}
            <div className="relative z-10 mb-4 sm:mb-5">
              <h1
                id="achievement-modal-title"
                className="font-serif italic text-2xl sm:text-4xl lg:text-5xl text-[#F4F3EE] tracking-tight leading-[1.1] max-w-4xl"
              >
                {achievement.eventName}
              </h1>
              {achievement.subtitle && (
                <p className="font-serif text-sm sm:text-lg text-[#8E8E93] mt-1.5 italic font-normal">
                  {achievement.subtitle}
                </p>
              )}
            </div>

            {/* Compact Metadata Row */}
            <div className="relative z-10 flex flex-wrap items-center gap-y-1.5 gap-x-4 sm:gap-x-6 font-mono text-[11px] sm:text-xs text-[#F4F3EE]/80 pt-2.5 sm:pt-3 border-t border-[#1E1E22]">
              {achievement.organization && (
                <div className="flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-[#F7D917] shrink-0" />
                  <span className="font-semibold text-[#F4F3EE]">{achievement.organization}</span>
                </div>
              )}
              {achievement.location && (
                <>
                  <span className="text-[#27272A] hidden sm:inline">•</span>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#FF3B1D] shrink-0" />
                    <span>{achievement.location}</span>
                  </div>
                </>
              )}
              {achievement.date && (
                <>
                  <span className="text-[#27272A] hidden sm:inline">•</span>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#F7D917] shrink-0" />
                    <span>{achievement.date}</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* ============================================================ */}
          {/* 2. EDITORIAL PHOTOGRAPHY / VIDEO OR ARCHIVAL CITATION PLATE  */}
          {/* ============================================================ */}
          {achievement.eventPhotos && achievement.eventPhotos.length > 0 ? (
            <div className="relative space-y-3">
              {/* Asymmetric Editorial Media Grid */}
              <div className={`grid grid-cols-1 ${achievement.eventPhotos.length > 1 || achievement.eventVideo ? 'md:grid-cols-12' : ''} gap-3 sm:gap-4`}>
                {/* Lead Photograph */}
                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  className={`${
                    achievement.eventPhotos.length > 1 || achievement.eventVideo ? 'md:col-span-7' : 'w-full'
                  } relative aspect-[16/10] rounded-xl overflow-hidden border border-[#27272A] bg-[#050505] group text-left cursor-pointer`}
                >
                  <img
                    src={achievement.eventPhotos[0].url}
                    alt={achievement.eventPhotos[0].caption}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    style={{ objectPosition: achievement.eventPhotos[0].objectPosition || '50% 30%' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#050505]/80 border border-[#27272A] flex items-center justify-center text-[#F7D917] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 font-mono text-[10px] text-[#F4F3EE]">
                    <span className="line-clamp-1">{achievement.eventPhotos[0].caption}</span>
                    <span className="text-[#F7D917] font-bold shrink-0">FIG 01</span>
                  </div>
                </button>

                {/* Secondary Column: Video (if GMIT) + Remaining Photos */}
                {(achievement.eventPhotos.length > 1 || achievement.eventVideo) && (
                  <div className="md:col-span-5 grid grid-cols-2 md:grid-cols-1 gap-3">
                    {achievement.eventVideo && (
                      <EditorialVideoPlayer
                        src={achievement.eventVideo.url}
                        poster={achievement.eventVideo.poster}
                        caption={achievement.eventVideo.caption}
                        className="col-span-2 md:col-span-1 aspect-[16/10]"
                      />
                    )}
                    {achievement.eventPhotos.slice(1).map((photo, idx) => (
                      <button
                        key={photo.url}
                        type="button"
                        onClick={() => setLightboxIndex(idx + 1)}
                        className={`${
                          achievement.eventPhotos.length === 2 && !achievement.eventVideo ? 'col-span-2 md:col-span-1' : ''
                        } relative aspect-[16/10] rounded-xl overflow-hidden border border-[#27272A] bg-[#050505] group text-left cursor-pointer`}
                      >
                        <img
                          src={photo.url}
                          alt={photo.caption}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          style={{ objectPosition: photo.objectPosition || '50% 30%' }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent pointer-events-none" />
                        <span className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between font-mono text-[9px] sm:text-[10px] text-[#F4F3EE]">
                          <span className="truncate max-w-[75%]">{photo.caption}</span>
                          <span className="text-[#F7D917] font-bold">0{idx + 2}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-1.5 px-1 font-mono text-[10px] sm:text-[11px] text-[#8E8E93]">
                <span>OFFICIAL EVENT PHOTOGRAPHY // CLICK ANY FRAME TO EXPAND</span>
                <span className="text-[#F7D917] font-semibold">
                  ✦ {achievement.eventPhotos.length} VERIFIED ARTIFACT{achievement.eventPhotos.length > 1 ? 'S' : ''}
                </span>
              </div>
            </div>
          ) : (
            <div className="relative space-y-2">
              <div className="p-1.5 sm:p-2 bg-[#050505] border border-[#1E1E22] rounded-xl">
                <AchievementPlaque achievement={achievement} variant="modal" />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-1.5 px-1 font-mono text-[10px] sm:text-[11px] text-[#8E8E93]">
                <span>FIG 1.0 // OFFICIAL CITATION DOCKET & RECORD</span>
                <span className="text-[#F7D917] font-semibold">
                  ✦ PHYSICAL CREDENTIAL ARCHIVED AT SHIMOGA
                </span>
              </div>
            </div>
          )}

          {/* ============================================================ */}
          {/* 3. VERIFIED AWARD RECORD (MUSEUM SPECIFICATION PANEL)         */}
          {/* ============================================================ */}
          <div className="bg-[#050505] border border-[#1E1E22] rounded-xl p-4 sm:p-7 space-y-4 sm:space-y-6">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#1E1E22]">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <FileCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F7D917] shrink-0" />
                <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#F4F3EE]">
                  Verified Award Record & Specs
                </span>
              </div>
              <span className="font-mono text-[10px] sm:text-xs text-[#F7D917] font-bold">
                REGISTRY // 2024–2026
              </span>
            </div>

            {/* Museum Registry Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
              
              <div className="space-y-0.5">
                <span className="font-mono text-[10px] sm:text-[11px] text-[#8E8E93] uppercase tracking-widest block">
                  Host Institution
                </span>
                <span className="font-serif text-base sm:text-lg font-bold text-[#F4F3EE] block">
                  {achievement.organization}
                </span>
              </div>

              <div className="space-y-0.5">
                <span className="font-mono text-[10px] sm:text-[11px] text-[#8E8E93] uppercase tracking-widest block">
                  Award Granted
                </span>
                <span className="font-serif text-base sm:text-lg font-bold text-[#FF3B1D] block">
                  {achievement.award}
                </span>
              </div>

              <div className="space-y-0.5">
                <span className="font-mono text-[10px] sm:text-[11px] text-[#8E8E93] uppercase tracking-widest block">
                  Competition Category
                </span>
                <span className="font-serif text-base sm:text-lg font-bold text-[#F4F3EE] block">
                  {achievement.category || 'Engineering Crucible'}
                </span>
              </div>

              <div className="space-y-0.5">
                <span className="font-mono text-[10px] sm:text-[11px] text-[#8E8E93] uppercase tracking-widest block">
                  Year Conferred
                </span>
                <span className="font-mono text-xs sm:text-sm font-semibold text-[#F4F3EE] block">
                  {achievement.date}
                </span>
              </div>

              <div className="space-y-0.5">
                <span className="font-mono text-[10px] sm:text-[11px] text-[#8E8E93] uppercase tracking-widest block">
                  Jurisdiction & Venue
                </span>
                <span className="font-mono text-xs sm:text-sm font-semibold text-[#F4F3EE] block">
                  {achievement.location}
                </span>
              </div>

              <div className="space-y-0.5">
                <span className="font-mono text-[10px] sm:text-[11px] text-[#8E8E93] uppercase tracking-widest block">
                  Associated Project
                </span>
                <span className="font-mono text-xs sm:text-sm font-semibold text-[#F7D917] block">
                  {achievement.projectTitle || achievement.title.split('—')[0]}
                </span>
              </div>

            </div>

            {/* Technology Stack Badges */}
            <div className="pt-3 border-t border-[#1E1E22] flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-[10px] sm:text-xs text-[#8E8E93] uppercase tracking-wider mr-1">
                Disciplines:
              </span>
              {achievement.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[10px] sm:text-xs text-[#F4F3EE] bg-[#0C0C0E] border border-[#27272A] px-2.5 py-0.5 rounded-full select-none"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* ============================================================ */}
          {/* 4. TECHNICAL STORY — EDITORIAL CASE STUDY (4 SECTIONS)        */}
          {/* ============================================================ */}
          <div className="space-y-5 sm:space-y-8">
            
            <div className="flex items-center justify-between pb-2.5 border-b border-[#1E1E22]">
              <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#F7D917]">
                Technical Case Study & Jury Review
              </span>
              <span className="font-mono text-[10px] sm:text-xs text-[#8E8E93]">
                CRUCIBLE EVALUATION
              </span>
            </div>

            {/* Asymmetrical 4-Section Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-start">
              
              {/* Section 01: The Challenge */}
              <div className="md:col-span-6 bg-[#050505] border border-[#1E1E22] rounded-xl p-4 sm:p-6 space-y-2">
                <span className="font-mono text-[10px] sm:text-xs uppercase tracking-wider text-[#FF3B1D] font-bold block">
                  01 // The Challenge
                </span>
                <h3 className="font-serif font-bold text-lg sm:text-xl text-[#F4F3EE]">
                  Algorithmic Constraints & Rigor
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#F4F3EE]/85 leading-relaxed">
                  {achievement.problemStatement}
                </p>
                {achievement.technicalChallenges && achievement.technicalChallenges.length > 0 && (
                  <div className="pt-2.5 border-t border-[#1E1E22] space-y-1">
                    {achievement.technicalChallenges.map((ch, i) => (
                      <p key={i} className="font-sans text-[11px] sm:text-xs text-[#8E8E93] flex items-start gap-1.5">
                        <span className="text-[#F7D917] font-bold shrink-0">•</span>
                        <span>{ch}</span>
                      </p>
                    ))}
                  </div>
                )}
              </div>

              {/* Section 02: What Was Built */}
              <div className="md:col-span-6 bg-[#050505] border border-[#1E1E22] rounded-xl p-4 sm:p-6 space-y-2">
                <span className="font-mono text-[10px] sm:text-xs uppercase tracking-wider text-[#F7D917] font-bold block">
                  02 // What Was Built
                </span>
                <h3 className="font-serif font-bold text-lg sm:text-xl text-[#F4F3EE]">
                  Optimized Execution Under Pressure
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#F4F3EE]/85 leading-relaxed">
                  {achievement.whatIBuilt}
                </p>
                {achievement.solutions && achievement.solutions.length > 0 && (
                  <div className="pt-2.5 border-t border-[#1E1E22] space-y-1">
                    {achievement.solutions.map((sol, i) => (
                      <p key={i} className="font-sans text-[11px] sm:text-xs text-[#F4F3EE]/80 flex items-start gap-1.5">
                        <span className="text-[#10B981] font-bold shrink-0">✓</span>
                        <span>{sol}</span>
                      </p>
                    ))}
                  </div>
                )}
              </div>

              {/* Section 03: Technical Contribution */}
              <div className="md:col-span-7 bg-[#050505] border border-[#1E1E22] rounded-xl p-4 sm:p-6 space-y-2.5">
                <span className="font-mono text-[10px] sm:text-xs uppercase tracking-wider text-[#10B981] font-bold block">
                  03 // Technical Contribution
                </span>
                <h3 className="font-serif font-bold text-lg sm:text-xl text-[#F4F3EE]">
                  Architecture & Implementation
                </h3>
                <div className="space-y-1.5 pt-1">
                  {achievement.individualContributions.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-2.5 bg-[#0C0C0E] border border-[#1E1E22] rounded-lg">
                      <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F7D917] shrink-0 mt-0.5" />
                      <span className="font-sans text-xs sm:text-sm text-[#F4F3EE]/90 leading-relaxed">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 04: Outcome */}
              <div className="md:col-span-5 bg-[#050505] border border-[#1E1E22] rounded-xl p-4 sm:p-6 space-y-2.5">
                <span className="font-mono text-[10px] sm:text-xs uppercase tracking-wider text-[#FF3B1D] font-bold block">
                  04 // Outcome
                </span>
                <h3 className="font-serif font-bold text-lg sm:text-xl text-[#F4F3EE]">
                  Jury Verdict & Validated Findings
                </h3>
                <div className="space-y-2 pt-1">
                  {achievement.finalResults.map((result, idx) => (
                    <div key={idx} className="p-2.5 bg-[#0C0C0E] border border-[#1E1E22] rounded-lg text-xs font-sans text-[#F4F3EE]">
                      <strong className="text-[#F7D917] block mb-0.5">Verdict:</strong>
                      <span>{result}</span>
                    </div>
                  ))}
                  {achievement.keyTakeaways.length > 0 && (
                    <div className="pt-1.5 text-xs font-sans text-[#8E8E93]">
                      <span className="font-mono text-[9px] uppercase font-bold text-[#8E8E93] block mb-0.5">
                        Key Takeaway:
                      </span>
                      <span>{achievement.keyTakeaways[0]}</span>
                    </div>
                  )}
                </div>
              </div>

            </div>

          </div>

          {/* Archival Sign-off Colophon */}
          <div className="pt-4 sm:pt-6 border-t border-[#1E1E22] flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] sm:text-xs text-[#8E8E93]">
            <span className="font-hand text-lg sm:text-xl text-[#F4F3EE]">
              ✦ Certified Competition Entry — Dhanush D Prabhu
            </span>
            <span className="text-[#F7D917]">SHIMOGA ARCHIVE // VERIFIED</span>
          </div>

        </div>

        {/* Modal Bottom Bar */}
        <div className="bg-[#050505] border-t border-[#1E1E22] px-4 sm:px-6 py-3 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-2.5">
          <span className="font-mono text-[11px] text-[#8E8E93] hidden sm:inline">
            PRESS <kbd className="px-1.5 py-0.5 rounded bg-[#0C0C0E] border border-[#27272A] text-[#F4F3EE]">ESC</kbd> OR CLICK OUTSIDE TO CLOSE
          </span>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 bg-[#F7D917] text-[#050505] hover:bg-[#FF3B1D] hover:text-[#F4F3EE] font-mono text-xs font-bold uppercase rounded-full transition-colors cursor-pointer active:scale-95 min-h-[44px]"
          >
            Close Archive
          </button>
        </div>

      </div>

      {/* Fullscreen Photo Lightbox */}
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

export default AchievementModal;