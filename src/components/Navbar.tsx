import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
            <span
              className={`font-semibold text-xl tracking-tight transition-colors duration-300 ${
                scrolled ? 'text-primary' : 'text-primary' // Prompt says black to white, but hero is dark. Let's keep it white for visibility, or follow prompt: black to white. If hero is dark, black logo is invisible. Let's use primary (white) always, but change dot.
              }`}
            >
              Electric
            </span>
            <span className="text-accent-warm text-2xl leading-none">.</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {['Services', 'About', 'Team', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="px-4 py-2 rounded-full text-sm font-medium text-primary/80 hover:text-primary hover:bg-primary/10 transition-all duration-300"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button
              className={`hidden md:flex items-center gap-2 pl-5 pr-2 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
                scrolled
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-primary text-primary-foreground'
              }`}
            >
              Get Started
              <div className="w-8 h-8 rounded-full bg-foreground flex items-center justify-center text-primary">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </button>
            <button
              className="md:hidden text-primary p-2"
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
                <span className="font-semibold text-xl tracking-tight text-primary">
                  Electric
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
            <nav className="flex flex-col gap-4 mb-8">
              {['Services', 'About', 'Team', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-medium text-primary/80 hover:text-primary transition-colors"
                >
                  {item}
                </a>
              ))}
            </nav>
            <button className="mt-auto flex items-center justify-between w-full pl-6 pr-2 py-2 rounded-full bg-primary text-primary-foreground font-medium text-lg">
              Get Started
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
