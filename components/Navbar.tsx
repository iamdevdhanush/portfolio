import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../utils/gsapMotion';

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Work' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'about', label: 'About' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDrawerMounted, setIsDrawerMounted] = useState(false);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  // Lock body scroll strictly based on open state
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Sync mount state and GSAP close transition
  useEffect(() => {
    if (isMobileMenuOpen) {
      setIsDrawerMounted(true);
    } else if (isDrawerMounted) {
      const drawer = drawerRef.current;
      if (!drawer || prefersReducedMotion()) {
        setIsDrawerMounted(false);
        return;
      }
      const ctx = gsap.context(() => {
        gsap.to('.mobile-nav-item', {
          opacity: 0,
          y: -10,
          duration: 0.16,
          stagger: 0.02,
          ease: 'power2.in',
        });
        gsap.to(drawer, {
          opacity: 0,
          y: -16,
          duration: 0.24,
          delay: 0.08,
          ease: 'power2.in',
          onComplete: () => setIsDrawerMounted(false),
        });
      }, drawerRef);
      return () => ctx.revert();
    }
  }, [isMobileMenuOpen, isDrawerMounted]);

  // Animate drawer in when mounted
  useEffect(() => {
    if (!isDrawerMounted || !isMobileMenuOpen) return;
    const drawer = drawerRef.current;
    if (!drawer || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        drawer,
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.32, ease: 'power3.out' }
      );
      gsap.fromTo(
        '.mobile-nav-item',
        { opacity: 0, x: -18 },
        { opacity: 1, x: 0, duration: 0.36, stagger: 0.04, delay: 0.08, ease: 'power3.out' }
      );
    }, drawerRef);

    return () => ctx.revert();
  }, [isDrawerMounted, isMobileMenuOpen]);

  // Escape key closes mobile drawer
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    onNavigate(id);
  };

  const handleResumeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const link = document.createElement('a');
    link.href = '/Dhanush_D_Prabhu_Resume.pdf';
    link.download = 'Dhanush_D_Prabhu_Resume.pdf';
    link.click();
  };

  return (
    <>
      {/* Obsidian Studio Navigation Flush at Top */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/92 backdrop-blur-md border-b border-[#1E1E22] px-4 sm:px-8 lg:px-10 py-3 sm:py-3.5 transition-all duration-300">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          
          {/* Brand Mark */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex items-center gap-2 py-1 cursor-pointer select-none group min-h-[44px]"
            aria-label="Dhanush D Prabhu Home"
          >
            <span className="font-serif font-black text-2xl tracking-tighter text-[#F4F3EE]">
              DP<span className="text-[#F7D917]">.</span>
            </span>
            <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-widest text-[#8E8E93] border-l border-[#27272A] pl-2">
              STUDIO
            </span>
          </a>

          {/* Desktop Navigation Aligned to Upper Right */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center gap-6 lg:gap-7"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative text-xs font-mono uppercase tracking-wider py-1 cursor-pointer transition-colors duration-200 ${
                    isActive
                      ? 'text-[#F7D917] font-bold'
                      : 'text-[#8E8E93] hover:text-[#F4F3EE]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute -bottom-1 left-0 right-0 h-[2px] bg-[#F7D917] origin-left transition-transform duration-300 ease-out ${
                      isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                    }`}
                  />
                </a>
              );
            })}

            {/* Pill Resume Button */}
            <a
              href="/Dhanush_D_Prabhu_Resume.pdf"
              onClick={handleResumeClick}
              className="ml-2 px-4 py-1.5 rounded-full border border-[#27272A] bg-[#0C0C0E] text-[#F4F3EE] hover:bg-[#F7D917] hover:text-[#050505] hover:border-[#F7D917] text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer"
            >
              Resume
            </a>
          </nav>

          {/* Mobile Menu Toggle Button (Min 44x44px Touch Target) */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-11 h-11 flex items-center justify-center text-[#F4F3EE] hover:text-[#F7D917] transition-colors rounded-lg focus:outline-none focus:ring-1 focus:ring-[#F7D917]"
              aria-label={isMobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={isMobileMenuOpen}
            >
              <div className="relative w-5 h-5 flex items-center justify-center">
                <span
                  className={`absolute w-5 h-0.5 bg-current transition-all duration-300 ease-out ${
                    isMobileMenuOpen ? 'rotate-45 text-[#F7D917]' : '-translate-y-1.5 text-[#F4F3EE]'
                  }`}
                />
                <span
                  className={`absolute w-5 h-0.5 bg-current transition-opacity duration-200 ${
                    isMobileMenuOpen ? 'opacity-0' : 'opacity-100 text-[#F4F3EE]'
                  }`}
                />
                <span
                  className={`absolute w-5 h-0.5 bg-current transition-all duration-300 ease-out ${
                    isMobileMenuOpen ? '-rotate-45 text-[#F7D917]' : 'translate-y-1.5 text-[#F4F3EE]'
                  }`}
                />
              </div>
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Obsidian Editorial Navigation Drawer */}
      {isDrawerMounted && (
        <div
          ref={drawerRef}
          className="fixed inset-0 z-40 bg-[#050505] pt-20 px-6 sm:px-8 md:hidden flex flex-col justify-between pb-8 overflow-y-auto"
        >
          <div className="flex flex-col gap-1.5 sm:gap-2.5">
            <span className="mobile-nav-item font-mono text-[11px] uppercase tracking-widest text-[#8E8E93] pb-2 border-b border-[#1E1E22]">
              Table of Contents
            </span>

            {navItems.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`mobile-nav-item flex items-center justify-between text-2xl sm:text-3xl font-serif py-2.5 transition-colors duration-200 border-b border-[#1E1E22] cursor-pointer min-h-[44px] ${
                    isActive
                      ? 'text-[#F7D917] font-bold'
                      : 'text-[#F4F3EE] hover:text-[#F7D917]'
                  }`}
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-[11px] text-[#8E8E93]">0{idx + 1}</span>
                    <span>{item.label}</span>
                  </span>
                  {isActive ? (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F7D917]" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4 text-[#8E8E93]" />
                  )}
                </a>
              );
            })}

            <a
              href="/Dhanush_D_Prabhu_Resume.pdf"
              onClick={handleResumeClick}
              className="mobile-nav-item mt-4 px-5 py-3 rounded-full bg-[#F7D917] text-[#050505] hover:bg-[#FF3B1D] hover:text-[#F4F3EE] font-mono text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2 cursor-pointer shadow-sm min-h-[44px] transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>

          <div className="mobile-nav-item pt-4 border-t border-[#1E1E22] text-xs font-mono text-[#8E8E93] flex justify-between items-center">
            <span>DHANUSH D PRABHU</span>
            <span className="text-[#F7D917]">SHIMOGA, INDIA</span>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
