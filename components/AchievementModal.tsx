import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowLeft, ExternalLink } from 'lucide-react';
import { achievementsData } from '../data/achievements';
import HackathonDetailContent from './HackathonDetailContent';
import type { AchievementDetail } from '../types';

interface AchievementModalProps {
  achievement: AchievementDetail | null;
  onClose: () => void;
}

const AchievementModal: React.FC<AchievementModalProps> = ({ achievement, onClose }) => {
  useEffect(() => {
    if (!achievement) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [achievement, onClose]);

  if (!achievement) return null;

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
            <Link
              to={`/hackathon/${achievement.id}`}
              onClick={onClose}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#27272A] hover:border-[#F7D917] font-mono text-[10px] text-[#8E8E93] hover:text-[#F7D917] uppercase tracking-wider transition-colors"
            >
              <span>Full Page</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
            <span className="hidden md:inline font-mono text-[10px] text-[#8E8E93] uppercase tracking-widest">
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

        {/* Redesigned Editorial Content */}
        <div className="p-4 sm:p-8 md:p-10">
          <HackathonDetailContent
            achievement={achievement}
            onNavigateProject={onClose}
          />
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
    </div>
  );
};

export default AchievementModal;
