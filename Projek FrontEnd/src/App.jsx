import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './App.css';

// Import hooks
import useScrollSpy from './hooks/useScrollSpy';

// Import components
import HomeSection from './components/sections/HomeSection';
import AboutSection from './components/sections/AboutSection';
import ResumeSection from './components/sections/ResumeSection';
import CertificatesSection from './components/sections/CertificatesSection';
import ServicesSection from './components/sections/ServicesSection';
import PortfolioSection from './components/sections/PortfolioSection';
import ContactSection from './components/sections/ContactSection';
import TestimonialSection from './components/sections/TestimonialSection';
import AchievementStatsSection from './components/sections/AchievementStatsSection';
import FAQSection from './components/sections/FAQSection';
import SocialMediaIntegration from './components/sections/SocialMediaIntegration';
import BackToTopButton from './components/ui/BackToTopButton';
import Navigation from './components/ui/Navigation';
import ThemeCustomizer from './components/ui/ThemeCustomizer';
import PortfolioAssistant from './components/ui/PortfolioAssistant';

const LoadingScreen = () => {
  return (
    <div className="loading-screen" id="loading-screen">
      <div className="loading-spinner"></div>
      <div className="loading-text">Memuat Portfolio...</div>
    </div>
  );
};

function App() {
  const [theme, setTheme] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading completion
    const timer = setTimeout(() => {
      setLoading(false);
      const loadingScreen = document.getElementById('loading-screen');
      if (loadingScreen) {
        loadingScreen.classList.add('hidden');
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Sections for scroll spy
  const sectionIds = [
    'home',
    'about',
    'resume',
    'certificates',
    'services',
    'portfolio',
    'testimonials',
    'achievements',
    'faq',
    'contact'
  ];

  // Use scroll spy hook
  const activeSection = useScrollSpy(sectionIds, 100);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--color-main-bg-start)] via-[var(--color-main-bg-via)] to-[var(--color-main-bg-end)] text-white relative overflow-x-hidden">
      <Navigation activeSection={activeSection} />
      <ThemeCustomizer setTheme={setTheme} />
      <PortfolioAssistant />

      <HomeSection />
      <AboutSection />
      <ResumeSection />
      <CertificatesSection />
      <ServicesSection />
      <PortfolioSection />
      <TestimonialSection />
      <AchievementStatsSection />
      <FAQSection />
      <ContactSection />
      <SocialMediaIntegration />
      <BackToTopButton />

      <footer className="py-8 md:py-12 bg-gradient-to-b from-gray-900 to-gray-800">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center">
            <p className="text-lg md:text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-400 mb-2 md:mb-4">
              Imanuel Walintukan
            </p>
            <p className="text-white/80 text-sm md:text-base mb-2">FILKOM Unklab Student</p>
            <p className="text-white/60 text-xs md:text-sm">© 2025 My Portfolio. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;