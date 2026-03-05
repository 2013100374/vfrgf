import React from 'react';
import { Users, Activity, Trophy } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Audience() {
  const { t } = useLanguage();

  return (
    <section className="w-full bg-background py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-7 md:px-12 lg:px-20">
        {/* Label */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-6 bg-primary/40" />
          <span className="text-sm font-medium tracking-widest uppercase text-primary/60">{t('audience.badge')}</span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] tracking-tight mb-16 max-w-4xl">
          {t('audience.title1')} <br />
          <span className="text-primary/50">{t('audience.title2')}</span>
        </h2>

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {/* First Card: Circular Image */}
          <div className="aspect-square rounded-full border border-primary/10 overflow-hidden relative group">
            <img 
              src="https://storage.googleapis.com/aistudio-datasets-user-content/0ce281b3-4089-49ba-a477-88941011e4f4/20250227_142650_image_3.jpeg" 
              alt="Audience"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
          </div>

          {/* Other Cards */}
          {[
            { Icon: Users, label: t('audience.card1') },
            { Icon: Activity, label: t('audience.card2') },
            { Icon: Trophy, label: t('audience.card3') }
          ].map((item, i) => (
            <div key={i} className="aspect-square rounded-3xl border border-primary/10 bg-primary/5 p-8 flex flex-col justify-between hover:bg-primary/10 transition-colors duration-300">
              <item.Icon className="w-12 h-12 text-primary/50" />
              <p className="text-xl font-medium text-primary/90 leading-snug">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Info Bar */}
        <div className="w-full rounded-2xl bg-primary/5 border border-primary/10 p-8 md:p-10 flex items-center">
          <p className="text-lg text-primary/70 leading-relaxed max-w-3xl">
            {t('audience.footer')}
          </p>
        </div>
      </div>
    </section>
  );
}
