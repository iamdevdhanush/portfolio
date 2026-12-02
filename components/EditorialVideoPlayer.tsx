import React, { useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Film } from 'lucide-react';

interface EditorialVideoPlayerProps {
  src: string;
  poster: string;
  caption: string;
  className?: string;
}

const EditorialVideoPlayer: React.FC<EditorialVideoPlayerProps> = ({
  src,
  poster,
  caption,
  className = '',
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <div className={`relative rounded-xl overflow-hidden border border-[#27272A] bg-[#050505] group ${className}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        preload="metadata"
        playsInline
        controls={isPlaying}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        className="w-full h-full object-cover"
      />

      {/* Custom Editorial Play Overlay (Hidden once playing so native controls remain unobstructed) */}
      {!isPlaying && (
        <div
          onClick={togglePlay}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              togglePlay();
            }
          }}
          aria-label={`Play video: ${caption}`}
          className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-[#050505]/30 to-[#050505]/40 flex flex-col justify-between p-3 sm:p-4 cursor-pointer"
        >
          <div className="flex items-center justify-between font-mono text-[10px] text-[#F4F3EE]">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#050505]/80 border border-[#27272A]">
              <Film className="w-3 h-3 text-[#F7D917]" />
              <span>FIELD VIDEO</span>
            </span>
            <span className="px-2 py-0.5 rounded bg-[#FF3B1D] text-[#050505] font-bold uppercase text-[9px]">
              MP4
            </span>
          </div>

          <div className="my-auto flex items-center justify-center">
            <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#F7D917] text-[#050505] group-hover:bg-[#FF3B1D] group-hover:text-[#F4F3EE] group-hover:scale-105 transition-all duration-300 flex items-center justify-center shadow-xl">
              <Play className="w-6 h-6 fill-current ml-0.5" />
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] sm:text-xs text-[#F4F3EE]/90 line-clamp-1">
              {caption}
            </span>
            <button
              type="button"
              onClick={toggleMute}
              className="w-8 h-8 rounded-full bg-[#050505]/80 border border-[#27272A] flex items-center justify-center text-[#F4F3EE] hover:border-[#F7D917] shrink-0"
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      )}

      {/* Minimal Pause/Mute Pill when playing */}
      {isPlaying && (
        <button
          type="button"
          onClick={togglePlay}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#050505]/80 border border-[#27272A] flex items-center justify-center text-[#F7D917] hover:bg-[#F7D917] hover:text-[#050505] transition-colors z-10 cursor-pointer"
          aria-label="Pause video"
        >
          <Pause className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};

export default EditorialVideoPlayer;

