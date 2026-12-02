import React from 'react';

const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Deep Obsidian Studio Canvas */}
      <div className="absolute inset-0 bg-[#050505]" />

      {/* Subtle Editorial Starfield / Dot-Matrix Grain */}
      <div className="absolute inset-0 ink-grain opacity-75" />

      {/* Restrained Ambient Cobalt & Vermilion Light Diffusion */}
      <div className="absolute -top-36 right-1/4 w-[580px] max-w-full h-[580px] bg-[radial-gradient(circle,_rgba(59,59,255,0.08)_0%,_transparent_70%)] blur-3xl opacity-70" />
      <div className="absolute top-1/2 -left-32 w-[500px] max-w-full h-[500px] bg-[radial-gradient(circle,_rgba(255,59,29,0.06)_0%,_transparent_70%)] blur-3xl opacity-60" />
      <div className="absolute -bottom-32 right-10 w-[440px] max-w-full h-[440px] bg-[radial-gradient(circle,_rgba(247,217,23,0.04)_0%,_transparent_70%)] blur-3xl opacity-50" />
    </div>
  );
};

export default Background;
