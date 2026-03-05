import React, { useState } from 'react';
import { Zap, ChevronDown } from 'lucide-react';
import { useLanguage, TranslationKey } from '../i18n/LanguageContext';
import { motion, AnimatePresence } from 'motion/react';

export default function Services() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const points: { titleKey: TranslationKey; descKey: TranslationKey }[] = [
    { titleKey: 'services.bullet1', descKey: 'services.bullet1.desc' },
    { titleKey: 'services.bullet2', descKey: 'services.bullet2.desc' },
    { titleKey: 'services.bullet3', descKey: 'services.bullet3.desc' }
  ];

  return (
    <section className="relative w-full py-24 lg:py-32 overflow-hidden flex flex-col items-center justify-center min-h-screen bg-background transition-colors duration-300">
      {/* Video Background with subtle looping animation overlay */}
      <div className="absolute inset-0 w-full h-full z-0">
        <div className="absolute inset-0 bg-background/70 z-10 transition-colors duration-300" />
        {/* Abstract energy pattern overlay */}
        <div className="absolute inset-0 z-[15] mix-blend-screen pointer-events-none animate-slow-pulse" 
             style={{ 
               backgroundImage: 'radial-gradient(circle at 50% 50%, hsl(25, 100%, 50%) 0%, transparent 50%)'
             }} 
        />
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-60"
          poster="https://picsum.photos/seed/fitnessservices/1920/1080"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-man-running-on-a-treadmill-in-a-gym-4340-large.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-7 md:px-12 lg:px-20 flex flex-col items-center text-center">
        <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-primary/30 text-xs font-semibold uppercase tracking-widest text-primary mb-8">
          {t('services.badge')}
        </div>
        
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-medium leading-[1.1] tracking-tight mb-16">
          {t('services.title1')} <br />
          <span className="text-primary/60">{t('services.title2')}</span>
        </h2>

        {/* Glassmorphism Card */}
        <div className="w-full max-w-2xl bg-primary/5 backdrop-blur-xl border border-primary/10 rounded-2xl p-8 md:p-12 text-left">
          <h3 className="text-2xl md:text-3xl font-medium mb-4">
            {t('services.cardTitle1')} <br />
            <span className="text-primary/60">{t('services.cardTitle2')}</span>
          </h3>
          <p className="text-primary/70 mb-8 leading-relaxed">
            {t('services.cardDesc')}
          </p>
          
          {/* Interactive Progress Tracker */}
          <div className="space-y-4">
            {points.map((item, i) => {
              const isActive = activeIndex === i;
              return (
                <div 
                  key={i} 
                  className={`border rounded-xl transition-all duration-300 cursor-pointer overflow-hidden ${isActive ? 'border-accent-warm/50 bg-accent-warm/5' : 'border-primary/10 hover:border-primary/30'}`}
                  onClick={() => setActiveIndex(i)}
                >
                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isActive ? 'bg-accent-warm text-background' : 'bg-primary/10 text-primary'}`}>
                        {isActive ? <Zap className="w-4 h-4" /> : <span className="text-sm font-medium">{i + 1}</span>}
                      </div>
                      <span className={`text-lg font-medium transition-colors ${isActive ? 'text-primary' : 'text-primary/70'}`}>
                        {t(item.titleKey)}
                      </span>
                    </div>
                    <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'rotate-180 text-accent-warm' : 'text-primary/30'}`} />
                  </div>
                  
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-4 pb-4 pt-0 text-primary/70 pl-16">
                          {t(item.descKey)}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
