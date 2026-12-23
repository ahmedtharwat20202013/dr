import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AboutDoctor } from './components/AboutDoctor';
import { BeforeAfter } from './components/BeforeAfter';
import { BookingSection } from './components/BookingSection';
import { ChildrenGallery } from './components/ChildrenGallery';
import { ChildrenPage } from './components/ChildrenPage';
import { AboutPage } from './components/AboutPage';
import { Faq } from './components/Faq';
import { FloatingCta } from './components/FloatingCta';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LocationContact } from './components/LocationContact';
import { Navbar } from './components/Navbar';
import { Reviews } from './components/Reviews';
import { Services } from './components/Services';
import { ServicesPage } from './components/ServicesPage';
import { AppProvider, useApp } from './context/AppContext';

function ClinicPage() {
  const { lang, page } = useApp();
  const [siteRevealed, setSiteRevealed] = useState(false);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setSiteRevealed(true);
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className={`min-h-screen bg-surface text-ink ${siteRevealed ? 'site-revealed' : ''}`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-50 focus:rounded-xl focus:bg-brand focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        {lang === 'ar' ? 'تخطي إلى المحتوى الرئيسي' : 'Skip to main content'}
      </a>

      <Navbar />

      <main id="main-content">
        {page === 'services' ? (
          <ServicesPage />
        ) : page === 'children' ? (
          <ChildrenPage />
        ) : page === 'about' ? (
          <AboutPage />
        ) : (
          <>
            <Hero />
            <AboutDoctor />
            <Services />
            <ChildrenGallery />
            <BeforeAfter />
            <Reviews />
            <BookingSection />
            <Faq />
            <LocationContact />
          </>
        )}
      </main>

      <Footer />
      <FloatingCta />
    </div>
  );
}

export function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<ClinicPage />} />
        <Route path="/services" element={<ClinicPage />} />
        <Route path="/children" element={<ClinicPage />} />
        <Route path="/about" element={<ClinicPage />} />
        <Route path="/booking" element={<Navigate to="/#booking" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppProvider>
  );
}

export default App;
