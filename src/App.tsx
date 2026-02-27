import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ConnectedSystems from './components/ConnectedSystems';
import Services from './components/Services';
import About from './components/About';
import Audience from './components/Audience';
import CTA from './components/CTA';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-primary selection:bg-accent-warm/30 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <ConnectedSystems />
        <Services />
        <About />
        <Audience />
        <CTA />
      </main>
      
      {/* Simple Footer */}
      <footer className="w-full bg-background py-8 border-t border-primary/10">
        <div className="max-w-7xl mx-auto px-7 md:px-12 lg:px-20 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-1">
            <span className="font-semibold text-lg tracking-tight">Electric</span>
            <span className="text-accent-warm text-xl leading-none">.</span>
          </div>
          <p className="text-sm text-primary/50">
            &copy; {new Date().getFullYear()} Electric Inc. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
