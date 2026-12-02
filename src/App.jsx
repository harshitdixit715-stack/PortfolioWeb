import { useCallback, useEffect, useRef, useState } from 'react';
import About from './components/About';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Education from './components/Education';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import ResumeModal from './components/ResumeModal';
import Skills from './components/Skills';
import Toast from './components/Toast';
import { PERSONAL_INFO } from './data/portfolioData';

export default function App() {
  const [toast, setToast] = useState(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const timerRef = useRef(null);

  const showToast = useCallback((message, type = 'info') => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setToast({ message, type });
    timerRef.current = setTimeout(() => {
      setToast(null);
    }, 4200);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleOpenResume = useCallback(() => {
    if (PERSONAL_INFO.resumeUrl) {
      const link = document.createElement('a');
      link.href = PERSONAL_INFO.resumeUrl;
      link.download = 'Harshit_Dixit_Resume.pdf';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    setIsResumeOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-obsidian text-slate-100 flex flex-col">
      <Navbar onOpenResume={handleOpenResume} />

      <main className="flex-1">
        <Hero onOpenResume={handleOpenResume} onNotify={showToast} />
        <About />
        <Skills />
        <Projects onNotify={showToast} />
        <Achievements />
        <Education />
        <Certifications />
        <Contact onNotify={showToast} />
      </main>

      <Footer onNotify={showToast} />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
