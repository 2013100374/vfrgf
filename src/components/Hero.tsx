import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center bg-background transition-colors duration-300">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full z-0">
        <div className="absolute inset-0 bg-background/50 z-10 transition-colors duration-300" /> {/* Overlay for text readability */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          poster="https://picsum.photos/seed/fitnesshero/1920/1080"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-doing-push-ups-in-a-gym-4339-large.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-7 md:px-12 lg:px-20 pt-32">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-6xl lg:text-[78px] leading-[1.1] font-medium text-primary tracking-tight mb-12">
            {t('hero.title1')} <br />
            <span className="text-primary/90">{t('hero.title2')}</span>
          </h1>
          
          <button className="group flex items-center gap-3 px-6 py-3 rounded-full border border-primary/30 hover:border-primary/60 transition-colors duration-300 text-primary font-medium">
            {t('hero.cta')}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </section>
  );
}
