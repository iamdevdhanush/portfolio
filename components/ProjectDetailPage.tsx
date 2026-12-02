import React, { useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Github, ExternalLink, ArrowLeft, ArrowRight, CheckCircle2, Layers, Cpu, ShieldCheck, Trophy, GitCommit } from 'lucide-react';
import SocialButton from './SocialButton';
import { gsap, prefersReducedMotion } from '../utils/gsapMotion';
import type { Project } from '../types';

interface ProjectDetailPageProps {
  project: Project;
  allProjects: Project[];
}

const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ project, allProjects }) => {
  const pageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = pageRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.case-study-reveal',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, [project.slug]);

  const relatedProjects = useMemo(() => {
    if (!allProjects) return [];
    return allProjects
      .filter((p) => p.slug !== project.slug)
      .map((p) => ({ ...p, overlap: p.tags.filter((tag) => project.tags.includes(tag)).length }))
      .filter((p) => p.overlap > 0)
      .sort((a, b) => b.overlap - a.overlap)
      .slice(0, 2);
  }, [project, allProjects]);

  return (
    <div ref={pageRef} className="max-w-5xl mx-auto px-4 sm:px-8 pt-20 sm:pt-28 md:pt-36 pb-16 sm:pb-24 relative z-10 text-[#F4F3EE]">

      {/* Back button */}
      <Link
        to="/#projects"
        className="group mb-6 sm:mb-8 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#8E8E93] hover:text-[#F7D917] transition-colors cursor-pointer min-h-[44px]"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-[#F7D917]" />
        <span>Return to Selected Works</span>
      </Link>

      {/* Clean Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] sm:text-xs font-mono text-[#8E8E93] mb-6 sm:mb-8">
        <Link to="/" className="hover:text-[#F4F3EE] transition-colors">Home</Link>
        <span>/</span>
        <Link to="/#projects" className="hover:text-[#F4F3EE] transition-colors">Selected Works</Link>
        <span>/</span>
        <span className="text-[#F7D917] font-semibold">{project.title}</span>
      </nav>

      {/* Hero Header Spread */}
      <div className="case-study-reveal border-b border-[#1E1E22] pb-6 sm:pb-10 mb-8 sm:mb-12">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 sm:gap-6 mb-5 sm:mb-6">
          <div className="space-y-2">
            {project.badge && (
              <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-mono font-bold uppercase bg-[#FF3B1D] text-[#050505] px-3 py-0.5 sm:px-3.5 sm:py-1 rounded-full mb-1 sm:mb-2">
                <Trophy className="w-3.5 h-3.5" />
                <span>{project.badge}</span>
              </span>
            )}
            <h1 className="font-['Anton',sans-serif] text-4xl sm:text-6xl md:text-7xl text-[#F4F3EE] tracking-tight uppercase leading-[0.95]">
              {project.title}
            </h1>
            <p className="font-serif italic text-base sm:text-xl text-[#8E8E93] max-w-2xl">
              {project.subtitle}
            </p>
          </div>

          {/* Repository & Demo Links */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0 pt-2 md:pt-0">
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#F7D917] text-[#050505] hover:bg-[#FF3B1D] hover:text-[#F4F3EE] font-mono text-xs font-bold uppercase tracking-wider transition-colors min-h-[44px]"
              >
                <Github className="w-4 h-4" />
                <span>Source Code</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#FF3B1D] text-[#050505] hover:bg-[#F7D917] font-mono text-xs font-bold uppercase tracking-wider transition-colors min-h-[44px]"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live System</span>
              </a>
            )}
            {project.demoLink && (
              <a
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#27272A] bg-[#0C0C0E] text-[#F4F3EE] hover:border-[#F7D917] hover:text-[#F7D917] font-mono text-xs font-bold uppercase tracking-wider transition-colors min-h-[44px]"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Project Demo</span>
              </a>
            )}
          </div>
        </div>

        {/* Stack Tags */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono bg-[#0C0C0E] text-[#F4F3EE] text-[11px] sm:text-xs px-3 py-1 rounded-full border border-[#27272A]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Event Recognition & Quote Banner (when present, e.g. ORBITAL) */}
      {(project.eventMeta || project.quote) && (
        <div className="case-study-reveal mb-8 sm:mb-10 bg-[#0C0C0E] border border-[#F7D917]/40 rounded-2xl p-5 sm:p-7 space-y-4">
          {project.eventMeta && (
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1E1E22] font-mono text-xs">
              <div className="space-y-1">
                <span className="text-[#F7D917] font-bold uppercase tracking-wider block">
                  {project.eventMeta.event}
                </span>
                <span className="text-[#8E8E93] block">
                  {project.eventMeta.dates} · {project.eventMeta.venue}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.eventMeta.recognition.map((rec) => (
                  <span
                    key={rec}
                    className="px-3 py-1 rounded-full bg-[#050505] border border-[#27272A] text-[#F4F3EE] font-bold text-[11px] uppercase"
                  >
                    {rec}
                  </span>
                ))}
              </div>
            </div>
          )}

          {project.quote && (
            <blockquote className="font-serif italic text-lg sm:text-2xl text-[#F4F3EE] leading-snug">
              “{project.quote}”
            </blockquote>
          )}
        </div>
      )}

      {/* Authentic Visual Screenshots Gallery (when available) */}
      {project.images && project.images.length > 0 && (
        <div className="case-study-reveal mb-8 sm:mb-12 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {project.images.map((src, idx) => (
            <div key={src} className="bg-[#0C0C0E] border border-[#1E1E22] rounded-2xl p-2.5 sm:p-3 space-y-2">
              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-[#1E1E22] bg-[#050505]">
                <img
                  src={src}
                  alt={`${project.title} live application screenshot ${idx + 1}`}
                  width="720"
                  height="450"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="px-1 flex items-center justify-between font-mono text-[10px] text-[#8E8E93]">
                <span>FIG 0{idx + 1} // LIVE DEPLOYMENT CAPTURE</span>
                <span className="text-[#F7D917]">ACTUAL BUILD</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 6-Part Editorial Case Study */}
      <div className="space-y-6 sm:space-y-10 md:space-y-12">

        {/* 01 — Project Overview */}
        <section className="case-study-reveal bg-[#0C0C0E] border border-[#1E1E22] rounded-2xl p-5 sm:p-8 md:p-10 space-y-3 sm:space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#1E1E22]">
            <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#F7D917]">
              01 // Project Overview
            </span>
            <span className="font-mono text-[10px] sm:text-xs text-[#8E8E93]">
              SYSTEM PROFILE
            </span>
          </div>
          <p className="font-serif text-base sm:text-lg md:text-xl text-[#F4F3EE] leading-relaxed font-normal">
            {project.longDescription}
          </p>
        </section>

        {/* 02 — Problem & Context */}
        {project.problemStatement && (
          <section className="bg-[#0C0C0E] border border-[#1E1E22] rounded-2xl p-5 sm:p-8 md:p-10 space-y-3 sm:space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#1E1E22]">
              <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#FF3B1D]">
                02 // Problem & Context
              </span>
              <span className="font-mono text-[10px] sm:text-xs text-[#8E8E93]">
                THE CHALLENGE
              </span>
            </div>
            <p className="font-sans text-xs sm:text-sm md:text-base text-[#F4F3EE]/85 leading-relaxed">
              {project.problemStatement}
            </p>
            {project.challenges && project.challenges.length > 0 && (
              <div className="pt-2 grid grid-cols-1 md:grid-cols-2 gap-3">
                {project.challenges.map((c, i) => (
                  <div key={i} className="p-3.5 bg-[#050505] border border-[#1E1E22] rounded-xl text-xs font-sans text-[#8E8E93] flex items-start gap-2">
                    <span className="text-[#F7D917] font-mono font-bold shrink-0">{i + 1}.</span>
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* 03 — System Architecture */}
        {project.architectureFlow && project.architectureFlow.length > 0 && (
          <section className="bg-[#0C0C0E] border border-[#1E1E22] rounded-2xl p-5 sm:p-8 md:p-10 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#1E1E22]">
              <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#F7D917] flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#F7D917]" />
                <span>03 // System Architecture & Pipeline</span>
              </span>
              <span className="font-mono text-[10px] sm:text-xs text-[#8E8E93]">
                DATA FLOW
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {project.architectureFlow.map((flow) => (
                <div key={flow.step} className="p-4 bg-[#050505] border border-[#1E1E22] rounded-xl flex flex-col justify-between space-y-2.5">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs pb-2 border-b border-[#1E1E22]">
                      <span className="font-bold text-[#F7D917]">{flow.step}</span>
                      <span className="text-[9px] sm:text-[10px] text-[#8E8E93] uppercase tracking-wider">{flow.tech}</span>
                    </div>
                    <h3 className="font-serif font-bold text-sm sm:text-base text-[#F4F3EE] mt-2 mb-1">
                      {flow.label}
                    </h3>
                    <p className="font-sans text-xs text-[#8E8E93] leading-relaxed">
                      {flow.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 04 — Engineering Decisions */}
        {project.engineeringDecisions && project.engineeringDecisions.length > 0 && (
          <section className="bg-[#0C0C0E] border border-[#1E1E22] rounded-2xl p-5 sm:p-8 md:p-10 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#1E1E22]">
              <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#10B981] flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#10B981]" />
                <span>04 // Engineering Decisions & Trade-Offs</span>
              </span>
              <span className="font-mono text-[10px] sm:text-xs text-[#8E8E93]">
                ARCHITECTURAL RIGOR
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.engineeringDecisions.map((item, idx) => (
                <div key={idx} className="p-4 sm:p-5 bg-[#050505] border border-[#1E1E22] rounded-xl space-y-2.5">
                  <div className="flex items-start gap-2">
                    <GitCommit className="w-4 h-4 text-[#F7D917] shrink-0 mt-0.5" />
                    <h3 className="font-serif font-bold text-sm sm:text-base text-[#F4F3EE]">
                      {item.decision}
                    </h3>
                  </div>
                  <div className="space-y-1.5 text-xs font-sans">
                    <p className="text-[#F4F3EE]/85">
                      <strong className="text-[#F7D917] font-semibold">Rationale: </strong>
                      {item.rationale}
                    </p>
                    <p className="text-[#8E8E93]">
                      <strong className="text-[#F4F3EE] font-semibold">Trade-Off: </strong>
                      {item.tradeOff}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 05 — Implementation Highlights */}
        <section className="bg-[#0C0C0E] border border-[#1E1E22] rounded-2xl p-5 sm:p-8 md:p-10 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#1E1E22]">
            <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#F7D917]">
              05 // Implementation Highlights
            </span>
            <span className="font-mono text-[10px] sm:text-xs text-[#8E8E93]">
              VERIFIED MILESTONES
            </span>
          </div>

          <div className="space-y-2.5">
            {project.technicalAchievements.map((item, index) => (
              <div key={index} className="flex items-start gap-3 bg-[#050505] border border-[#1E1E22] rounded-xl p-3.5 sm:p-4">
                <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                <span className="font-sans text-xs sm:text-sm text-[#F4F3EE]/90 leading-relaxed">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 06 — Outcome & Learnings */}
        {project.outcomeAndLearnings && project.outcomeAndLearnings.length > 0 && (
          <section className="bg-[#0C0C0E] border border-[#1E1E22] rounded-2xl p-5 sm:p-8 md:p-10 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#1E1E22]">
              <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#FF3B1D] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#FF3B1D]" />
                <span>06 // Outcome & Learnings</span>
              </span>
              <span className="font-mono text-[10px] sm:text-xs text-[#8E8E93]">
                CRUCIBLE TAKEAWAYS
              </span>
            </div>

            <div className="space-y-2.5">
              {project.outcomeAndLearnings.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3.5 sm:p-4 bg-[#050505] border border-[#1E1E22] rounded-xl text-xs sm:text-sm font-sans text-[#F4F3EE]/90">
                  <span className="text-[#F7D917] font-mono font-bold shrink-0">•</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 07 — Scientific & Archival Resources (when present) */}
        {project.resources && project.resources.length > 0 && (
          <section className="bg-[#0C0C0E] border border-[#1E1E22] rounded-2xl p-5 sm:p-8 md:p-10 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#1E1E22]">
              <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#3B3BFF]">
                07 // Incorporated NASA Scientific Resources
              </span>
              <span className="font-mono text-[10px] sm:text-xs text-[#8E8E93]">
                PRIMARY ARCHIVES
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.resources.map((res) => (
                <a
                  key={res.url}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 sm:p-4 bg-[#050505] border border-[#1E1E22] hover:border-[#F7D917] rounded-xl flex items-center justify-between gap-2 transition-colors group"
                >
                  <span className="font-mono text-xs text-[#F4F3EE] group-hover:text-[#F7D917] font-semibold">
                    {res.label}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#8E8E93] group-hover:text-[#F7D917] shrink-0" />
                </a>
              ))}
            </div>
          </section>
        )}

      </div>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <div className="mt-12 sm:mt-16 pt-8 sm:pt-12 border-t border-[#1E1E22]">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[#8E8E93] mb-5">
            Related Architectural Studies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {relatedProjects.map((p) => (
              <Link
                key={p.slug}
                to={'/project/' + p.slug}
                className="flex flex-col p-5 sm:p-6 rounded-2xl border border-[#1E1E22] bg-[#0C0C0E] hover:border-[#F7D917] transition-all group cursor-pointer"
              >
                <div className="flex items-center justify-between w-full mb-3">
                  <div className="p-2.5 rounded-lg bg-[#050505] border border-[#27272A] text-[#F7D917]">
                    {p.icon}
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#8E8E93] group-hover:text-[#F7D917] group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-serif font-bold text-lg text-[#F4F3EE] group-hover:text-[#F7D917] transition-colors mb-1">
                  {p.title}
                </h3>
                <p className="font-sans text-xs text-[#8E8E93] line-clamp-2">{p.subtitle}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Social Connectors */}
      <div className="mt-12 sm:mt-20 pt-8 border-t border-[#1E1E22] flex justify-center items-center gap-4">
        <SocialButton icon={<Github className="w-4 h-4" />} href="https://github.com/iamdevdhanush" label="GitHub" />
        <SocialButton icon={<ExternalLink className="w-4 h-4" />} href="https://www.linkedin.com/in/dhanushdprabhu/" label="LinkedIn" />
      </div>
    </div>
  );
};

export default ProjectDetailPage;
