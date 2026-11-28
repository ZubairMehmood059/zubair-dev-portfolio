import React, { useState, useEffect, Suspense, lazy } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TechMarquee } from './components/TechMarquee';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { NotFoundModal } from './components/NotFoundModal';
import { ToastContainer } from './components/Toast';

const AdminLoginModal = lazy(() => import('./components/admin/AdminLoginModal').then((m) => ({ default: m.AdminLoginModal })));
const AdminLayout = lazy(() => import('./components/admin/AdminLayout').then((m) => ({ default: m.AdminLayout })));

const PortfolioContent: React.FC = () => {
  const { isAdminLoggedIn } = usePortfolio();
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isAdminViewOpen, setIsAdminViewOpen] = useState(false);
  const [isNotFoundOpen, setIsNotFoundOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.altKey && e.key.toLowerCase() === 'a') || (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a')) {
        e.preventDefault();
        if (isAdminLoggedIn) {
          setIsAdminViewOpen((prev) => !prev);
        } else {
          setIsAdminLoginOpen(true);
        }
      }
    };

    const handleHashCheck = () => {
      if (window.location.hash.toLowerCase() === '#404') {
        setIsNotFoundOpen(true);
      }
    };

    handleHashCheck();
    window.addEventListener('hashchange', handleHashCheck);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('hashchange', handleHashCheck);
    };
  }, [isAdminLoggedIn]);

  const handleOpenAdmin = () => {
    if (isAdminLoggedIn) {
      setIsAdminViewOpen(true);
    } else {
      setIsAdminLoginOpen(true);
    }
  };

  return (
    <div
      className="min-h-screen relative antialiased"
      style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      <motion.div
        className="fixed top-0 left-0 right-0 h-px z-[60] origin-left pointer-events-none"
        style={{ scaleX, backgroundColor: 'var(--accent-primary)', opacity: 0.7 }}
      />

      <Navbar onOpenAdmin={handleOpenAdmin} />

      <main className="relative">
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <FAQ />
        <Contact />
      </main>

      <Footer onOpenAdmin={handleOpenAdmin} onOpenNotFound={() => setIsNotFoundOpen(true)} />

      <ProjectModal />
      <ResumeModal />
      <NotFoundModal
        isOpen={isNotFoundOpen}
        onClose={() => {
          setIsNotFoundOpen(false);
          if (window.location.hash.toLowerCase() === '#404') {
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
          }
        }}
      />

      <Suspense fallback={null}>
        <AdminLoginModal
          isOpen={isAdminLoginOpen}
          onClose={() => {
            setIsAdminLoginOpen(false);
            if (sessionStorage.getItem('zubair_admin_auth') === 'true') {
              setIsAdminViewOpen(true);
            }
          }}
        />
        {isAdminLoggedIn && isAdminViewOpen && <AdminLayout onClose={() => setIsAdminViewOpen(false)} />}
      </Suspense>

      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <PortfolioProvider>
      <PortfolioContent />
    </PortfolioProvider>
  );
}
