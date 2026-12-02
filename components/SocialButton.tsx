import React from 'react';

interface SocialButtonProps {
  icon: React.ReactNode;
  href?: string;
  label?: string;
}

const SocialButton: React.FC<SocialButtonProps> = ({ icon, href = '#', label }) => {
  const fallbackLabel = href
    .replace(/^https?:\/\//, '')
    .replace(/^mailto:/, '')
    .split(/[/?#]/)[0]
    .trim() || 'social link';

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="w-11 h-11 rounded-full bg-[#0C0C0E] border border-[#27272A] flex items-center justify-center text-[#F4F3EE] hover:text-[#050505] hover:bg-[#F7D917] hover:border-[#F7D917] hover:-translate-y-0.5 active:scale-95 transition-all duration-300 ease-out cursor-pointer"
      aria-label={label || fallbackLabel}
    >
      {icon}
    </a>
  );
};

export default SocialButton;
