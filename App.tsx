import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect, useCallback } from 'react';
import Background from './components/Background';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import HomePage from './pages/HomePage';
import ProjectPage from './pages/ProjectPage';
import HackathonPage from './pages/HackathonPage';

import { scrollToSection } from './utils/smoothScroll';

export default function App() {
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [showBlobs, setShowBlobs] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const navigate = useNavigate();
  const location = useLocation();
  const isSubPage = location.pathname.startsWith('/project/') || location.pathname.startsWith('/hackathon/');

  useEffect(() => {
    if (isSubPage) setActiveSection('');
  }, [isSubPage]);

  const performSafeNavigation = useCallback((id: string) => {
    setIsCmdOpen(false);
    if (id.startsWith('/project/')) {
      navigate(id);
      return;
    }
    if (location.pathname !== '/') {
      navigate('/#' + id);
      return;
    }
    scrollToSection(id, 88);
  }, [navigate, location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCmdOpen(prev => !prev);
        return;
      }
      if (e.key === 'Escape') {
        setIsCmdOpen(false);
        return;
      }
      if (isCmdOpen) return;
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName || '')) return;
      const key = e.key.toLowerCase();
      const shortcutMap: Record<string, string> = {
        'h': 'home', 'a': 'achievements', 'b': 'about',
        'p': 'projects', 'k': 'hackathons', 's': 'skills', 'c': 'contact',
      };
      if (shortcutMap[key]) {
        e.preventDefault();
        performSafeNavigation(shortcutMap[key]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCmdOpen, performSafeNavigation]);

  return (
    <div className="min-h-screen bg-[#050505] text-[#F4F3EE] relative font-sans overflow-x-hidden selection:bg-[#F7D917] selection:text-[#050505]">
      {showBlobs && <Background />}

      <Navbar
        activeSection={activeSection}
        onNavigate={performSafeNavigation}
      />

      <CommandPalette
        isOpen={isCmdOpen}
        onClose={() => setIsCmdOpen(false)}
        onNavigate={performSafeNavigation}
        showBlobs={showBlobs}
        onToggleBlobs={() => setShowBlobs(prev => !prev)}
      />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onNavigate={performSafeNavigation}
                onSectionChange={setActiveSection}
              />
            }
          />
          <Route path="/project/:slug" element={<ProjectPage />} />
          <Route path="/hackathon/:id" element={<HackathonPage />} />
          <Route path="*" element={<NavigateToHome />} />
        </Routes>
      </main>
    </div>
  );
}

function NavigateToHome() {
  return (
    <div className="max-w-4xl mx-auto px-6 pt-36 pb-20 relative z-10 text-center text-[#8E8E93]">
      <h1 className="font-serif text-3xl font-bold text-[#F4F3EE] mb-3">Page Not Found</h1>
      <p className="font-sans text-sm mb-6">The requested resource could not be resolved.</p>
      <a href="/" className="px-6 py-3 bg-[#F7D917] text-[#050505] hover:bg-[#FF3B1D] hover:text-[#F4F3EE] font-mono text-xs font-bold uppercase rounded-full transition-colors inline-block">
        Return to Home
      </a>
    </div>
  );
}
