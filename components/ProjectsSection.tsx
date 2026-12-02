import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, ExternalLink, Activity, Layers, Radio, Clock, ShieldCheck, Trophy, Play, Orbit, Calendar, MapPin } from 'lucide-react';
import { projects } from '../data/projects';
import ScrollReveal from './ScrollReveal';
import { EditorialStarburst } from './EditorialAccents';

interface ProjectsSectionProps {
  onNavigate: (id: string) => void;
}

const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onNavigate: _onNavigate }) => {
  const orbital = projects.find(p => p.slug === 'orbital');
  const avana = projects.find(p => p.slug === 'avana-v2');
  const greenops = projects.find(p => p.slug === 'greenops');
  const littleHeartbeat = projects.find(p => p.slug === 'little-heartbeat');
  const [orbitalSlide, setOrbitalSlide] = useState<0 | 1>(0);

  return (
    <section id="projects" className="w-full px-4 sm:px-8 pt-12 sm:pt-16 md:pt-20 pb-14 sm:pb-20 md:pb-24 bg-[#050505] text-[#F4F3EE] scroll-mt-20 relative">
      <div className="max-w-6xl mx-auto">

        {/* Editorial Section Header with Overlapping Cobalt Starburst & Tilted Pill */}
        <ScrollReveal direction="up" distance={18} duration={550}>
          <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-14 pb-6 border-b border-[#1E1E22]">
            <div className="relative">
              {/* Handwritten Script Above */}
              <span className="font-hand text-2xl sm:text-3xl text-[#F7D917] block -mb-2 ml-8 sm:ml-14 -rotate-3 select-none" aria-hidden="true">
                production systems
              </span>

              <div className="relative inline-flex items-center">
                {/* Electric Cobalt Starburst Behind First Letter */}
                <EditorialStarburst
                  color="#3B3BFF"
                  size={96}
                  className="-left-6 -top-4 absolute z-0 opacity-90 hidden sm:block"
                />
                <h2 className="relative z-10 font-['Anton',sans-serif] text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#F4F3EE] tracking-tight uppercase leading-[0.95]">
                  Selected Works
                </h2>
              </div>

              {/* Tilted Vermilion Pill Sticker Overlapping Baseline */}
              <div className="flex flex-wrap items-center gap-3 mt-2">
                <span className="inline-block -rotate-2 px-3 py-0.5 rounded-full bg-[#FF3B1D] text-[#050505] font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                  ✦ 04 Case Studies ✦
                </span>
                <p className="font-serif italic text-sm sm:text-base md:text-lg text-[#8E8E93]">
                  Production architectures, spatial analytics, and distributed telemetry.
                </p>
              </div>
            </div>

            <div className="text-right hidden md:block font-mono text-xs text-[#8E8E93]">
              <span>[ 2024 — 2026 ]</span>
            </div>
          </div>
        </ScrollReveal>

        <div className="space-y-8 sm:space-y-12 md:space-y-16">

          {/* ============================================================ */}
          {/* 00. ORBITAL — NASA SPACE APPS CHALLENGE 2026 SHOWCASE         */}
          {/* ============================================================ */}
          {orbital && (
            <ScrollReveal direction="up" distance={22} duration={650}>
              <article className="relative border border-[#F7D917]/40 hover:border-[#F7D917] rounded-2xl p-5 sm:p-8 lg:p-10 bg-gradient-to-br from-[#0C0C0E] via-[#09090B] to-[#050505] transition-colors duration-300 overflow-hidden">
                {/* Top Recognition & Event Strip */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-6 pb-5 border-b border-[#1E1E22]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#F7D917]">00 //</span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full font-mono text-[10px] sm:text-xs font-bold uppercase bg-[#F7D917] text-[#050505]">
                      <Trophy className="w-3 h-3 shrink-0" />
                      <span>Best Creative Solution Award</span>
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full font-mono text-[10px] sm:text-xs font-bold uppercase bg-[#3B3BFF] text-[#F4F3EE]">
                      Local Nominee
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] sm:text-xs text-[#8E8E93]">
                    <span className="inline-flex items-center gap-1.5 text-[#F4F3EE]">
                      <Orbit className="w-3.5 h-3.5 text-[#F7D917]" />
                      <span>NASA Space Apps Challenge 2026</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#FF3B1D]" />
                      <span>Nov 14–15, 2026</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#FF3B1D]" />
                      <span>JNNCE, Shivamogga</span>
                    </span>
                  </div>
                </div>

                {/* Title, Tagline & Action Row */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                  <div>
                    <h3 className="font-['Anton',sans-serif] text-5xl sm:text-6xl lg:text-7xl text-[#F4F3EE] tracking-tight uppercase leading-[0.9]">
                      {orbital.title}
                    </h3>
                    <p className="font-serif italic text-lg sm:text-2xl text-[#F7D917] mt-1.5">
                      {orbital.subtitle}
                    </p>
                  </div>

                  {/* Primary Action Pills */}
                  <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 w-full md:w-auto">
                    <Link
                      to={`/project/${orbital.slug}`}
                      className="flex-1 sm:flex-initial px-4 sm:px-5 py-2.5 bg-[#F7D917] text-[#050505] hover:bg-[#FF3B1D] hover:text-[#F4F3EE] font-mono text-xs font-bold uppercase tracking-wider rounded-full transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 min-h-[44px]"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                    {orbital.liveLink && (
                      <a
                        href={orbital.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-full border border-[#27272A] hover:border-[#F7D917] text-[#F4F3EE] hover:text-[#F7D917] font-mono text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 min-h-[44px]"
                      >
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        <span>Live</span>
                      </a>
                    )}
                    {orbital.demoLink && (
                      <a
                        href={orbital.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-full border border-[#27272A] hover:border-[#FF3B1D] text-[#F4F3EE] hover:text-[#FF3B1D] font-mono text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 min-h-[44px]"
                      >
                        <Play className="w-3.5 h-3.5 shrink-0" />
                        <span>Demo</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Asymmetrical Showcase Grid: Story & Stack (Left) + Real Visual Archive Preview (Right) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                  <div className="lg:col-span-5 space-y-4">
                    {orbital.quote && (
                      <blockquote className="border-l-2 border-[#F7D917] pl-3.5 py-0.5 font-serif italic text-sm sm:text-base text-[#F4F3EE]/90">
                        “{orbital.quote}”
                      </blockquote>
                    )}

                    <p className="font-sans text-xs sm:text-sm text-[#F4F3EE]/80 leading-relaxed">
                      {orbital.description} Visitors explore historic landers, rovers, and scientific instruments across the Moon and Mars with interactive 3D models and virtual curator <strong className="text-[#F4F3EE]">Dr. Mae Vance</strong>.
                    </p>

                    <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                      <div className="p-2.5 rounded-lg bg-[#050505] border border-[#1E1E22]">
                        <span className="text-[#F7D917] block font-bold">01. DESTINATIONS</span>
                        <span className="text-[#8E8E93]">Moon & Mars Sites</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[#050505] border border-[#1E1E22]">
                        <span className="text-[#FF3B1D] block font-bold">02. CURATOR</span>
                        <span className="text-[#8E8E93]">Dr. Mae Vance</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[#050505] border border-[#1E1E22]">
                        <span className="text-[#10B981] block font-bold">03. 3D ENGINE</span>
                        <span className="text-[#8E8E93]">Three.js + R3F</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[#050505] border border-[#1E1E22]">
                        <span className="text-[#3B3BFF] block font-bold">04. ARCHIVES</span>
                        <span className="text-[#8E8E93]">NASA PDS & 3D</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {['React', 'TypeScript', 'Three.js', 'React Three Fiber', 'Zustand', 'GSAP', 'Framer Motion'].map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[10px] sm:text-xs text-[#F4F3EE] bg-[#050505] px-2.5 py-1 rounded-full border border-[#27272A]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right: Authentic Live Screenshots Switcher */}
                  <div className="lg:col-span-7 bg-[#050505] border border-[#1E1E22] rounded-xl p-3 sm:p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#1E1E22]">
                      <span className="font-mono text-[10px] sm:text-xs uppercase tracking-wider text-[#F4F3EE] font-bold flex items-center gap-1.5">
                        <Orbit className="w-3.5 h-3.5 text-[#F7D917]" />
                        <span>Live Space Archaeology Museum</span>
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setOrbitalSlide(0)}
                          className={`px-2.5 py-1 rounded-full font-mono text-[10px] uppercase transition-colors cursor-pointer ${
                            orbitalSlide === 0
                              ? 'bg-[#F7D917] text-[#050505] font-bold'
                              : 'bg-[#0C0C0E] text-[#8E8E93] hover:text-[#F4F3EE] border border-[#27272A]'
                          }`}
                        >
                          01. Prologue
                        </button>
                        <button
                          type="button"
                          onClick={() => setOrbitalSlide(1)}
                          className={`px-2.5 py-1 rounded-full font-mono text-[10px] uppercase transition-colors cursor-pointer ${
                            orbitalSlide === 1
                              ? 'bg-[#F7D917] text-[#050505] font-bold'
                              : 'bg-[#0C0C0E] text-[#8E8E93] hover:text-[#F4F3EE] border border-[#27272A]'
                          }`}
                        >
                          02. Destinations
                        </button>
                      </div>
                    </div>

                    <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden border border-[#1E1E22] bg-[#09090B] group">
                      <img
                        src={orbitalSlide === 0 ? '/projects/orbital-hero.png' : '/projects/orbital-explore.png'}
                        alt={
                          orbitalSlide === 0
                            ? 'ORBITAL — Interactive Space Artifact Archive Prologue'
                            : 'ORBITAL — Moon and Mars Exhibition Destinations'
                        }
                        width="800"
                        height="500"
                        loading="lazy"
                        className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                      />
                      <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-[10px] font-mono text-[#F4F3EE]/90 bg-[#050505]/80 backdrop-blur-sm px-2.5 py-1 rounded border border-[#27272A]">
                        <span>
                          {orbitalSlide === 0 ? 'CHAPTER 01 // ARRIVAL PROLOGUE' : 'CHAPTER 04 // MOON & MARS ARCHIVES'}
                        </span>
                        <span className="text-[#F7D917] font-bold">48-HR BUILD</span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          )}

          {/* ============================================================ */}
          {/* 1. AVANA V2 — ASYMMETRICAL FLAGSHIP EDITORIAL SPREAD         */}
          {/* ============================================================ */}
          {avana && (
            <ScrollReveal direction="up" distance={22} duration={650}>
              <article className="relative border border-[#1E1E22] hover:border-[#F7D917]/60 rounded-2xl p-5 sm:p-8 lg:p-10 bg-[#0C0C0E] transition-colors duration-300 overflow-hidden">

                {/* Top Editorial Index & Actions Row */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 pb-6 border-b border-[#1E1E22]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="font-mono text-xs font-bold text-[#F7D917]">01 //</span>
                      <span className="px-2.5 py-0.5 rounded-full font-mono text-[10px] sm:text-xs font-bold uppercase bg-[#FF3B1D] text-[#050505]">
                        Flagship System
                      </span>
                      <span className="font-mono text-[10px] sm:text-xs text-[#8E8E93]">
                        Geospatial Intelligence & Multi-Agent Dispatch
                      </span>
                    </div>
                    <h3 className="font-['Anton',sans-serif] text-3xl sm:text-5xl lg:text-6xl text-[#F4F3EE] tracking-tight uppercase">
                      {avana.title}
                    </h3>
                  </div>

                  {/* Pill Action Buttons */}
                  <div className="flex items-center gap-2.5 w-full sm:w-auto">
                    <Link
                      to={`/project/${avana.slug}`}
                      className="flex-1 sm:flex-initial px-5 py-2.5 bg-[#F7D917] text-[#050505] hover:bg-[#FF3B1D] hover:text-[#F4F3EE] font-mono text-xs font-bold uppercase tracking-wider rounded-full transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 min-h-[44px]"
                    >
                      <span>Full Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                    {avana.githubLink && (
                      <a
                        href={avana.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-full border border-[#27272A] hover:border-[#F7D917] text-[#F4F3EE] hover:text-[#F7D917] font-mono text-xs transition-colors flex items-center justify-center gap-1.5 min-h-[44px]"
                        aria-label="View Avana V2 Source on GitHub"
                      >
                        <Github className="w-4 h-4 shrink-0" />
                        <span className="hidden xs:inline">Source</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Narrative & Bento Architecture Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                  <div className="lg:col-span-5 space-y-4">
                    <p className="font-sans text-xs sm:text-sm md:text-base text-[#F4F3EE]/85 leading-relaxed">
                      Multi-agent emergency dispatch engine synthesizing unstructured incident reports into prioritized relief corridors with sub-second geospatial lookups.
                    </p>

                    <div>
                      <span className="font-mono text-[10px] sm:text-xs uppercase tracking-wider text-[#8E8E93] font-bold block mb-2">
                        Core Technologies
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {['Python', 'FastAPI', 'PostGIS', 'Docker', 'Gemini AI'].map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[10px] sm:text-xs text-[#F4F3EE] bg-[#050505] px-2.5 py-1 rounded-full border border-[#27272A]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono text-[#F7D917] pt-1">
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                      <span>Top 5 National AI Hackathon Finalist</span>
                    </div>
                  </div>

                  {/* Right Column: Bento Pipeline Architecture */}
                  <div className="lg:col-span-7 bg-[#050505] border border-[#1E1E22] rounded-xl p-4 sm:p-5 space-y-3">
                    <div className="flex items-center justify-between pb-2.5 border-b border-[#1E1E22]">
                      <span className="font-mono text-[10px] sm:text-xs uppercase tracking-wider text-[#F4F3EE] font-bold flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-[#F7D917]" />
                        <span>System Pipeline Architecture</span>
                      </span>
                      <span className="font-mono text-[10px] sm:text-[11px] text-[#FF3B1D] font-semibold">FastAPI × PostGIS</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      <div className="p-3 rounded-lg bg-[#0C0C0E] border border-[#1E1E22] space-y-1">
                        <div className="flex items-center justify-between text-[#F4F3EE] font-medium">
                          <span className="font-serif text-sm">01. Ingestion</span>
                          <span className="font-mono text-[#F7D917] text-[9px] sm:text-[10px]">REST API</span>
                        </div>
                        <p className="font-sans text-[#8E8E93] text-[10px] sm:text-[11px] leading-snug">
                          Async endpoints ingest unstructured incident reports and alerts.
                        </p>
                      </div>

                      <div className="p-3 rounded-lg bg-[#0C0C0E] border border-[#1E1E22] space-y-1">
                        <div className="flex items-center justify-between text-[#F4F3EE] font-medium">
                          <span className="font-serif text-sm">02. AI Normalization</span>
                          <span className="font-mono text-[#F7D917] text-[9px] sm:text-[10px]">Gemini AI</span>
                        </div>
                        <p className="font-sans text-[#8E8E93] text-[10px] sm:text-[11px] leading-snug">
                          Multi-agent pipeline extracts severity scores and coordinates.
                        </p>
                      </div>

                      <div className="p-3 rounded-lg bg-[#0C0C0E] border border-[#1E1E22] space-y-1">
                        <div className="flex items-center justify-between text-[#F4F3EE] font-medium">
                          <span className="font-serif text-sm">03. Spatial Indexing</span>
                          <span className="font-mono text-[#FF3B1D] text-[9px] sm:text-[10px]">PostGIS R-Tree</span>
                        </div>
                        <p className="font-sans text-[#8E8E93] text-[10px] sm:text-[11px] leading-snug">
                          GIST geometry index executes sub-second radius proximity queries.
                        </p>
                      </div>

                      <div className="p-3 rounded-lg bg-[#0C0C0E] border border-[#1E1E22] space-y-1">
                        <div className="flex items-center justify-between text-[#F4F3EE] font-medium">
                          <span className="font-serif text-sm">04. Dispatch Corridors</span>
                          <span className="font-mono text-[#10B981] text-[9px] sm:text-[10px]">Leaflet / Vectors</span>
                        </div>
                        <p className="font-sans text-[#8E8E93] text-[10px] sm:text-[11px] leading-snug">
                          Renders dynamic safety density heatmaps and safe route guidance.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          )}

          {/* ============================================================ */}
          {/* 2. GREENOPS — INFRASTRUCTURE & TELEMETRY PRESENTATION        */}
          {/* ============================================================ */}
          {greenops && (
            <ScrollReveal direction="up" distance={22} duration={650}>
              <article className="border border-[#1E1E22] hover:border-[#10B981]/60 rounded-2xl p-5 sm:p-8 lg:p-10 bg-[#0C0C0E] transition-colors duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">

                  {/* Left: Visual Lifecycle State Machine Diagram (Alternating Asymmetric Order on Desktop) */}
                  <div className="lg:col-span-7 order-2 lg:order-1 bg-[#050505] border border-[#1E1E22] rounded-xl p-4 sm:p-5 space-y-3">
                    <div className="flex items-center justify-between pb-2.5 border-b border-[#1E1E22]">
                      <span className="font-mono text-[10px] sm:text-xs uppercase tracking-wider text-[#F4F3EE] font-bold flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-[#10B981]" />
                        <span>Machine Lifecycle State Machine</span>
                      </span>
                      <span className="font-mono text-[10px] sm:text-[11px] text-[#8E8E93]">Heartbeat: 30s</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="p-2.5 sm:p-3 rounded-lg bg-[#0C0C0E] border border-[#10B981]/40">
                        <div className="w-2 h-2 rounded-full bg-[#10B981] mx-auto mb-1 animate-pulse" />
                        <span className="font-mono text-[11px] sm:text-xs font-bold text-[#10B981] block">ACTIVE</span>
                        <span className="font-sans text-[9px] sm:text-[10px] text-[#8E8E93]">Full Utilization</span>
                      </div>

                      <div className="p-2.5 sm:p-3 rounded-lg bg-[#0C0C0E] border border-[#F7D917]/40">
                        <div className="w-2 h-2 rounded-full bg-[#F7D917] mx-auto mb-1" />
                        <span className="font-mono text-[11px] sm:text-xs font-bold text-[#F7D917] block">IDLE</span>
                        <span className="font-sans text-[9px] sm:text-[10px] text-[#8E8E93]">Waste Tracking</span>
                      </div>

                      <div className="p-2.5 sm:p-3 rounded-lg bg-[#0C0C0E] border border-[#27272A]">
                        <div className="w-2 h-2 rounded-full bg-[#8E8E93] mx-auto mb-1" />
                        <span className="font-mono text-[11px] sm:text-xs font-bold text-[#8E8E93] block">OFFLINE</span>
                        <span className="font-sans text-[9px] sm:text-[10px] text-[#8E8E93]">De-allocated</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-[#0C0C0E] border border-[#1E1E22] flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs font-mono">
                      <div>
                        <span className="text-[#8E8E93] block text-[9px] sm:text-[10px]">AUTH PROTOCOL</span>
                        <span className="text-[#F4F3EE] font-semibold">JWT Bearer</span>
                      </div>
                      <div>
                        <span className="text-[#8E8E93] block text-[9px] sm:text-[10px]">INGESTION LATENCY</span>
                        <span className="text-[#F4F3EE] font-semibold">&lt; 15ms</span>
                      </div>
                      <div>
                        <span className="text-[#8E8E93] block text-[9px] sm:text-[10px]">ENERGY SAVINGS</span>
                        <span className="text-[#10B981] font-bold">Auto-Scaling</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Narrative & Actions */}
                  <div className="lg:col-span-5 order-1 lg:order-2 space-y-3 sm:space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#10B981]">02 //</span>
                      <span className="px-2.5 py-0.5 rounded-full font-mono text-[10px] sm:text-xs font-bold uppercase bg-[#10B981] text-[#050505]">
                        1st Place Winner
                      </span>
                      <span className="font-mono text-[10px] sm:text-xs text-[#8E8E93]">
                        Telemetry & Energy State Machine
                      </span>
                    </div>

                    <h3 className="font-['Anton',sans-serif] text-3xl sm:text-4xl lg:text-5xl text-[#F4F3EE] tracking-tight uppercase">
                      {greenops.title}
                    </h3>

                    <p className="font-sans text-xs sm:text-sm md:text-base text-[#F4F3EE]/85 leading-relaxed">
                      Telemetry aggregation platform analyzing workload lifecycle states and heartbeats to calculate idle energy waste and automate compute scaling.
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'TimescaleDB'].map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[10px] sm:text-xs text-[#F4F3EE] bg-[#050505] px-2.5 py-1 rounded-full border border-[#27272A]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2.5 w-full sm:w-auto pt-1">
                      <Link
                        to={`/project/${greenops.slug}`}
                        className="flex-1 sm:flex-initial px-5 py-2.5 bg-[#F7D917] text-[#050505] hover:bg-[#10B981] font-mono text-xs font-bold uppercase tracking-wider rounded-full transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 min-h-[44px]"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </Link>

                      {greenops.githubLink && (
                        <a
                          href={greenops.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2.5 rounded-full border border-[#27272A] hover:border-[#F7D917] text-[#F4F3EE] hover:text-[#F7D917] font-mono text-xs transition-colors flex items-center justify-center gap-1.5 min-h-[44px]"
                        >
                          <Github className="w-4 h-4 shrink-0" />
                          <span>Source</span>
                        </a>
                      )}
                    </div>
                  </div>

                </div>
              </article>
            </ScrollReveal>
          )}

          {/* ============================================================ */}
          {/* 3. LITTLE HEARTBEAT — 24-HR SPRINT & REAL-TIME WEBSOCKETS    */}
          {/* ============================================================ */}
          {littleHeartbeat && (
            <ScrollReveal direction="up" distance={22} duration={650}>
              <article className="border border-[#1E1E22] hover:border-[#3B3BFF]/70 rounded-2xl p-5 sm:p-8 lg:p-10 bg-[#0C0C0E] transition-colors duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">

                  <div className="lg:col-span-5 space-y-3 sm:space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#3B3BFF]">03 //</span>
                      <span className="px-2.5 py-0.5 rounded-full font-mono text-[10px] sm:text-xs font-bold uppercase bg-[#3B3BFF] text-[#F4F3EE]">
                        Runner-Up Honors
                      </span>
                      <span className="font-mono text-[10px] sm:text-xs text-[#8E8E93]">
                        24-Hour Hackathon Delivery
                      </span>
                    </div>

                    <h3 className="font-['Anton',sans-serif] text-3xl sm:text-4xl lg:text-5xl text-[#F4F3EE] tracking-tight uppercase">
                      {littleHeartbeat.title}
                    </h3>

                    <p className="font-sans text-xs sm:text-sm md:text-base text-[#F4F3EE]/85 leading-relaxed">
                      Emergency triage coordination platform with real-time websocket messaging and automated incident severity classification built under 24-hour hackathon constraints.
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {['React', 'Express.js', 'Supabase', 'Gemini AI', 'WebSockets'].map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[10px] sm:text-xs text-[#F4F3EE] bg-[#050505] px-2.5 py-1 rounded-full border border-[#27272A]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2.5 w-full sm:w-auto pt-1">
                      <Link
                        to={`/project/${littleHeartbeat.slug}`}
                        className="flex-1 sm:flex-initial px-5 py-2.5 bg-[#F7D917] text-[#050505] hover:bg-[#3B3BFF] hover:text-[#F4F3EE] font-mono text-xs font-bold uppercase tracking-wider rounded-full transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 min-h-[44px]"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </Link>

                      {littleHeartbeat.githubLink && (
                        <a
                          href={littleHeartbeat.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2.5 rounded-full border border-[#27272A] hover:border-[#F7D917] text-[#F4F3EE] hover:text-[#F7D917] font-mono text-xs transition-colors flex items-center justify-center gap-1.5 min-h-[44px]"
                        >
                          <Github className="w-4 h-4 shrink-0" />
                          <span>Source</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Simulated Real-Time Triage Interface Preview */}
                  <div className="lg:col-span-7 bg-[#050505] border border-[#1E1E22] rounded-xl p-4 sm:p-5 space-y-3">
                    <div className="flex items-center justify-between pb-2.5 border-b border-[#1E1E22]">
                      <span className="font-mono text-[10px] sm:text-xs uppercase tracking-wider text-[#F4F3EE] font-bold flex items-center gap-1.5">
                        <Radio className="w-3.5 h-3.5 text-[#FF3B1D]" />
                        <span>Real-Time Triage Channel</span>
                      </span>
                      <span className="font-mono text-[10px] sm:text-[11px] text-[#10B981] flex items-center gap-1 font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                        WebSocket Live
                      </span>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="p-3 rounded-lg bg-[#0C0C0E] border border-[#FF3B1D]/50 flex items-start justify-between gap-2.5">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1.5">
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase bg-[#FF3B1D] text-[#050505]">
                              URGENT
                            </span>
                            <span className="font-serif font-semibold text-[#F4F3EE] text-xs sm:text-sm">Medical Response Unit Needed</span>
                          </div>
                          <p className="font-sans text-[#8E8E93] text-[10px] sm:text-[11px]">
                            AI Triage flagged high-severity keywords and dispatched alert.
                          </p>
                        </div>
                        <span className="font-mono text-[9px] sm:text-[10px] text-[#8E8E93] shrink-0">Now</span>
                      </div>

                      <div className="p-3 rounded-lg bg-[#0C0C0E] border border-[#1E1E22] flex items-start justify-between gap-2.5">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1.5">
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase bg-[#27272A] text-[#F4F3EE]">
                              NORMAL
                            </span>
                            <span className="font-serif font-semibold text-[#F4F3EE] text-xs sm:text-sm">Shelter Logistics</span>
                          </div>
                          <p className="font-sans text-[#8E8E93] text-[10px] sm:text-[11px]">
                            Categorized under community inventory support by Gemini parser.
                          </p>
                        </div>
                        <span className="font-mono text-[9px] sm:text-[10px] text-[#8E8E93] shrink-0">2m</span>
                      </div>
                    </div>

                    <div className="pt-1 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-[#8E8E93]">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#F7D917]" />
                        <span>Sprint: 24 Hours</span>
                      </span>
                      <span>GMIT Davangere Hackathon</span>
                    </div>
                  </div>

                </div>
              </article>
            </ScrollReveal>
          )}

        </div>

        {/* GitHub Colophon Link */}
        <ScrollReveal delay={100} direction="up" distance={14} duration={500}>
          <div className="mt-10 sm:mt-14 pt-5 border-t border-[#1E1E22] flex flex-col sm:flex-row justify-between items-center gap-2 font-mono text-xs text-[#8E8E93]">
            <span>More architectural repositories on GitHub</span>
            <a
              href="https://github.com/iamdevdhanush"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F4F3EE] hover:text-[#F7D917] transition-colors flex items-center gap-1.5 font-bold min-h-[44px]"
            >
              <span>github.com/iamdevdhanush</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#F7D917]" />
            </a>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};

export default ProjectsSection;
