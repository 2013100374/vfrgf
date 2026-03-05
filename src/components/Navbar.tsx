import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X, Globe, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import { useTheme } from './ThemeProvider';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { key: 'nav.programs', href: '#programs' },
    { key: 'nav.about', href: '#about' },
    { key: 'nav.trainers', href: '#trainers' },
    { key: 'nav.contact', href: '#contact' }
  ] as const;

  return (
    <>
      <header
        className={`fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-7xl z-50 transition-all duration-300 rounded-full ${
          scrolled
            ? 'bg-background/80 backdrop-blur-xl border border-primary/10 py-3 px-6'
            : 'bg-transparent py-4 px-6'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-1 cursor-pointer">
            <span className="font-bold text-lg md:text-xl tracking-tight transition-colors duration-300 text-primary uppercase">
              International Fitness
            </span>
            <span className="text-accent-warm text-2xl leading-none">.</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="px-4 py-2 rounded-full text-sm font-medium text-primary/80 hover:text-primary hover:bg-primary/10 transition-all duration-300"
              >
                {t(item.key)}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Theme Switcher */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 text-primary/70 hover:text-primary transition-colors rounded-full hover:bg-primary/10"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Language Switcher */}
            <div className="hidden md:flex items-center gap-2 bg-primary/5 px-3 py-1.5 rounded-full border border-primary/10">
              <Globe className="w-3 h-3 text-primary/50" />
              <button 
                onClick={() => setLanguage('en')} 
                className={`text-xs font-bold transition-colors ${language === 'en' ? 'text-accent-warm' : 'text-primary/50 hover:text-primary'}`}
              >
                EN
              </button>
              <span className="text-primary/30 text-xs">|</span>
              <button 
                onClick={() => setLanguage('es')} 
                className={`text-xs font-bold transition-colors ${language === 'es' ? 'text-accent-warm' : 'text-primary/50 hover:text-primary'}`}
              >
                ES
              </button>
            </div>

            <button
              className={`hidden md:flex items-center gap-2 pl-5 pr-2 py-2 rounded-full font-medium text-sm transition-all duration-300 bg-primary text-primary-foreground`}
            >
              {t('nav.cta')}
              <div className="w-8 h-8 rounded-full bg-foreground flex items-center justify-center text-primary">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </button>
            <button
              className="lg:hidden text-primary p-2"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-4 z-[60] bg-background/95 backdrop-blur-3xl border border-primary/10 rounded-3xl p-6 flex flex-col"
          >
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-1">
                <span className="font-bold text-xl tracking-tight text-primary uppercase">
                  Intl Fitness
                </span>
                <span className="text-accent-warm text-2xl leading-none">.</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-primary/70 hover:text-primary"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="flex items-center gap-4 mb-8 bg-primary/5 p-2 rounded-full border border-primary/10 w-max">
              <Globe className="w-4 h-4 text-primary/50 ml-2" />
              <button 
                onClick={() => setLanguage('en')} 
                className={`text-sm font-bold px-2 ${language === 'en' ? 'text-accent-warm' : 'text-primary/50'}`}
              >
                EN
              </button>
              <span className="text-primary/30 text-xs">|</span>
              <button 
                onClick={() => setLanguage('es')} 
                className={`text-sm font-bold px-2 ${language === 'es' ? 'text-accent-warm' : 'text-primary/50'}`}
              >
                ES
              </button>
            </div>

            <nav className="flex flex-col gap-4 mb-8">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-medium text-primary/80 hover:text-primary transition-colors"
                >
                  {t(item.key)}
                </a>
              ))}
            </nav>
            <button className="mt-auto flex items-center justify-between w-full pl-6 pr-2 py-2 rounded-full bg-primary text-primary-foreground font-medium text-lg">
              {t('nav.cta')}
              <div className="w-10 h-10 rounded-full bg-foreground flex items-center justify-center text-primary">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
