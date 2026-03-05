import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function CTA() {
  const { t } = useLanguage();

  return (
    <section className="w-full bg-background py-24 lg:py-32 px-4 md:px-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto relative rounded-3xl overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 w-full h-full z-0">
          <div className="absolute inset-0 bg-background/60 z-10 transition-colors duration-300" />
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            poster="https://picsum.photos/seed/fitnesscta/1920/1080"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-man-running-on-a-treadmill-in-a-gym-4340-large.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Content */}
        <div className="relative z-20 px-8 py-20 md:px-16 md:py-32 flex flex-col items-start">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.1] tracking-tight mb-6">
            {t('cta.title1')} <br />
            <span className="text-primary/70">{t('cta.title2')}</span>
          </h2>
          
          <p className="text-xl text-primary/80 mb-12 max-w-2xl leading-relaxed">
            {t('cta.subtitle1')} <br className="hidden md:block" />
            {t('cta.subtitle2')}
          </p>

          <button className="group flex items-center gap-4 pl-8 pr-3 py-3 rounded-full bg-primary text-primary-foreground font-medium text-lg hover:bg-primary/90 transition-colors">
            {t('cta.button')}
            <div className="relative w-12 h-12 rounded-full bg-foreground flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
              {/* Pulsating glow effect */}
              <div className="absolute inset-0 rounded-full bg-accent-warm/40 animate-ping opacity-75"></div>
              <ArrowUpRight className="w-6 h-6 text-accent-warm relative z-10 drop-shadow-[0_0_8px_hsl(25,100%,50%)]" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
