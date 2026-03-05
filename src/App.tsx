import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ConnectedSystems from './components/ConnectedSystems';
import Services from './components/Services';
import About from './components/About';
import Trainers from './components/Trainers';
import Audience from './components/Audience';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { ThemeProvider } from './components/ThemeProvider';

function AppContent() {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen bg-background text-primary selection:bg-accent-warm/30 selection:text-primary transition-colors duration-300">
      <Navbar />
      <main>
        <Hero />
        <ConnectedSystems />
        <Services />
        <About />
        <Trainers />
        <Audience />
        <Testimonials />
        <CTA />
      </main>
      
      {/* Simple Footer */}
      <footer className="w-full bg-background py-8 border-t border-primary/10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-7 md:px-12 lg:px-20 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-1">
            <span className="font-bold text-lg tracking-tight uppercase">International Fitness</span>
            <span className="text-accent-warm text-xl leading-none">.</span>
          </div>
          <p className="text-sm text-primary/50">
            &copy; {new Date().getFullYear()} {t('footer.rights')}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark">
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}
