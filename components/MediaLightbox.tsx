import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { AchievementPhoto } from '../types';

interface MediaLightboxProps {
  photos: AchievementPhoto[];
  currentIndex: number | null;
  title: string;
  subtitle?: string;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

const MediaLightbox: React.FC<MediaLightboxProps> = ({
  photos,
  currentIndex,
  title,
  subtitle,
  onClose,
  onChangeIndex,
}) => {
  const isOpen = currentIndex !== null && photos.length > 0;
  const activePhoto = isOpen && currentIndex !== null ? photos[currentIndex] : null;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onChangeIndex((currentIndex + 1) % photos.length);
      else if (e.key === 'ArrowLeft') onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, photos.length, onClose, onChangeIndex]);

  if (!isOpen || !activePhoto || currentIndex === null) return null;

  const goPrev = () => onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
  const goNext = () => onChangeIndex((currentIndex + 1) % photos.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} — Image Viewer`}
      className="fixed inset-0 z-[60] bg-[#050505]/96 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6 md:p-8"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-[#1E1E22] pb-3 z-10">
        <div className="min-w-0">
          <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-[#F7D917] block">
            {title} {subtitle ? `// ${subtitle}` : ''}
          </span>
          <p className="font-serif italic text-sm sm:text-base text-[#F4F3EE] truncate">
            {activePhoto.caption}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="font-mono text-xs text-[#8E8E93]">
            0{currentIndex + 1} / 0{photos.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-[#0C0C0E] border border-[#27272A] flex items-center justify-center text-[#F4F3EE] hover:bg-[#F7D917] hover:text-[#050505] transition-colors cursor-pointer"
            aria-label="Close image viewer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Image Stage */}
      <div
        className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
        onClick={onClose}
      >
        <img
          src={activePhoto.url}
          alt={activePhoto.caption}
          onClick={(e) => e.stopPropagation()}
          className="max-w-full max-h-[76vh] w-auto h-auto object-contain rounded-lg border border-[#27272A] shadow-2xl"
        />

        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              className="absolute left-1 sm:left-4 w-11 h-11 rounded-full bg-[#050505]/85 border border-[#27272A] flex items-center justify-center text-[#F4F3EE] hover:bg-[#F7D917] hover:text-[#050505] transition-colors cursor-pointer"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              className="absolute right-1 sm:right-4 w-11 h-11 rounded-full bg-[#050505]/85 border border-[#27272A] flex items-center justify-center text-[#F4F3EE] hover:bg-[#F7D917] hover:text-[#050505] transition-colors cursor-pointer"
              aria-label="Next photo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Bottom Thumbnail Strip */}
      {photos.length > 1 && (
        <div className="flex items-center justify-center gap-2 overflow-x-auto pt-2 border-t border-[#1E1E22]">
          {photos.map((p, idx) => (
            <button
              key={p.url}
              type="button"
              onClick={() => onChangeIndex(idx)}
              className={`w-14 h-10 rounded overflow-hidden border transition-all shrink-0 cursor-pointer ${
                idx === currentIndex
                  ? 'border-[#F7D917] ring-1 ring-[#F7D917]'
                  : 'border-[#27272A] opacity-55 hover:opacity-100'
              }`}
              aria-label={`View photo ${idx + 1}`}
            >
              <img
                src={p.url}
                alt={p.caption}
                className="w-full h-full object-cover"
                style={{ objectPosition: p.objectPosition || '50% 30%' }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default MediaLightbox;

