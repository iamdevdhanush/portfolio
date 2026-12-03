import React, { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';
import HackathonDetailContent from '../components/HackathonDetailContent';
import Footer from '../components/Footer';
import { achievementsData } from '../data/achievements';

const HackathonPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const achievement = achievementsData.find((a) => a.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!achievement) {
    return <Navigate to="/#hackathons" replace />;
  }

  return (
    <>
      <SEO
        title={`${achievement.eventName} — ${achievement.award} | Dhanush D Prabhu`}
        description={achievement.projectOverview}
        canonical={`/hackathon/${achievement.id}`}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-8 pt-20 sm:pt-28 pb-16 sm:pb-24 relative z-10 text-[#F4F3EE]">
        {/* Top Back Navigation */}
        <div className="mb-6 sm:mb-8 flex items-center justify-between">
          <Link
            to="/#hackathons"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#8E8E93] hover:text-[#F7D917] transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4 text-[#F7D917]" />
            <span>Return to Hackathons</span>
          </Link>

          <span className="font-mono text-[10px] sm:text-xs text-[#8E8E93] uppercase tracking-widest">
            HACKATHON ARCHIVE
          </span>
        </div>

        <HackathonDetailContent achievement={achievement} />
      </div>
      <Footer />
    </>
  );
};

export default HackathonPage;

