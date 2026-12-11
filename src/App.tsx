import React, { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useLenis, getLenis } from '@/motion/useLenis';
import { ToastProvider } from '@/motion/Toast';
import { PlateTransition, FourPlateLoader } from '@/motion/PlateTransition';
import { Cursor } from '@/motion/Cursor';
import { ScrollProgress, BackToTop } from '@/motion/ScrollProgress';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/sections/Footer';
import { Home } from '@/pages/Home';
import { About } from '@/pages/About';
import { Departments } from '@/pages/Departments';
import { Services } from '@/pages/Services';
import { Events } from '@/pages/Events';
import { Learn } from '@/pages/Learn';
import { LearnArticle } from '@/pages/LearnArticle';
import { Careers } from '@/pages/Careers';
import { Gallery } from '@/pages/Gallery';
import { Contact } from '@/pages/Contact';
import { NotFound } from '@/pages/NotFound';

const AppShell: React.FC = () => {
  useLenis();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const [navVisible, setNavVisible] = useState(!isHome);
  const [initialNonHome] = useState(!isHome);

  useEffect(() => {
    if (!isHome) {
      setNavVisible(true);
    }
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, isHome]);

  const handleNavbarReveal = useCallback(() => {
    setNavVisible(true);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-rx-ink text-rx-cream">
      {initialNonHome && <FourPlateLoader />}
      <ScrollProgress />
      <Cursor />
      <Navbar visible={navVisible} />

      <AnimatePresence mode="wait">
        <PlateTransition key={location.pathname}>
          <Routes location={location}>
            <Route path="/" element={<Home onNavbarReveal={handleNavbarReveal} />} />
            <Route path="/about" element={<About />} />
            <Route path="/departments" element={<Departments />} />
            <Route path="/services" element={<Services />} />
            <Route path="/events" element={<Events />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/learn/:slug" element={<LearnArticle />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </PlateTransition>
      </AnimatePresence>

      <BackToTop />
    </div>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AppShell />
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
