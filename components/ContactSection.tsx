import React, { useState } from 'react';
import { Mail, Github, Linkedin, FileText, Check, Copy, ArrowUpRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { EditorialStarburst } from './EditorialAccents';

const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const email = 'dhanushdprabhu18@gmail.com';

  const handleCopyEmail = () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
      }
    } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleResumeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const link = document.createElement('a');
    link.href = '/Dhanush_D_Prabhu_Resume.pdf';
    link.download = 'Dhanush_D_Prabhu_Resume.pdf';
    link.click();
  };

  return (
    <section id="contact" className="w-full px-4 sm:px-8 pt-14 sm:pt-20 md:pt-24 pb-14 sm:pb-20 bg-[#0C0C0E] border-t border-[#1E1E22] text-[#F4F3EE] scroll-mt-20 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <ScrollReveal direction="up" distance={20} duration={600}>
          <div className="relative">

            <div className="flex items-center gap-2 mb-3 sm:mb-4 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-[#F7D917]">
              <span className="w-2 h-2 rounded-full bg-[#FF3B1D]" />
              <span>Colophon // Direct Communication</span>
            </div>

            <div className="relative inline-block">
              <EditorialStarburst
                color="#FF3B1D"
                size={110}
                className="-right-12 -top-6 absolute z-0 opacity-85 hidden md:block"
              />
              <h2 className="relative z-10 font-['Anton',sans-serif] text-4xl sm:text-6xl md:text-7xl lg:text-9xl text-[#F4F3EE] tracking-tight leading-[0.92] uppercase mb-4">
                Let's Build Something<br />
                <span className="text-[#F7D917] hover:text-[#FF3B1D] transition-colors duration-300">
                  That Matters.
                </span>
              </h2>
            </div>

            <p className="font-serif italic text-base sm:text-xl text-[#8E8E93] max-w-xl font-normal leading-relaxed mb-8">
              Open to backend engineering roles, AI systems architecture, and technical collaborations.
            </p>

            {/* Electric Yellow Primary Email Pill + Copy Action */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-10 w-full sm:w-auto">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#F7D917] text-[#050505] hover:bg-[#FF3B1D] hover:text-[#F4F3EE] font-mono text-xs font-bold uppercase tracking-wider rounded-full transition-colors active:scale-95 min-h-[44px]"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span className="truncate">{email}</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>

              <button
                onClick={handleCopyEmail}
                className="px-5 py-3.5 rounded-full border border-[#27272A] bg-[#050505] hover:border-[#F7D917] font-mono text-xs text-[#F4F3EE] hover:text-[#F7D917] transition-colors flex items-center justify-center gap-2 cursor-pointer active:scale-95 min-h-[44px]"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#10B981]" />
                    <span className="text-[#10B981]">COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#8E8E93]" />
                    <span>COPY EMAIL</span>
                  </>
                )}
              </button>
            </div>

            {/* Direct Channel Connectors */}
            <div className="pt-6 border-t border-[#1E1E22] flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-3 sm:gap-8 font-mono text-xs text-[#8E8E93]">
              <a
                href="https://github.com/iamdevdhanush"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F7D917] transition-colors flex items-center gap-2 font-bold min-h-[44px]"
              >
                <Github className="w-4 h-4 text-[#F7D917] shrink-0" />
                <span>GITHUB</span>
              </a>

              <a
                href="https://www.linkedin.com/in/dhanushdprabhu/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F7D917] transition-colors flex items-center gap-2 font-bold min-h-[44px]"
              >
                <Linkedin className="w-4 h-4 text-[#F7D917] shrink-0" />
                <span>LINKEDIN</span>
              </a>

              <a
                href="/Dhanush_D_Prabhu_Resume.pdf"
                onClick={handleResumeClick}
                className="hover:text-[#F7D917] transition-colors flex items-center gap-2 font-bold min-h-[44px]"
              >
                <FileText className="w-4 h-4 text-[#F7D917] shrink-0" />
                <span>DOWNLOAD RESUME (PDF)</span>
              </a>
            </div>

          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ContactSection;
