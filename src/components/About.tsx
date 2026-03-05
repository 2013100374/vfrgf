import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="w-full bg-background py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-7 md:px-12 lg:px-20">
        {/* Label */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-6 bg-primary/40" />
          <span className="text-sm font-medium tracking-widest uppercase text-primary/60">{t('about.badge')}</span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] tracking-tight mb-20 max-w-4xl">
          {t('about.title1')} <br />
          <span className="text-primary/50">{t('about.title2')}</span>
        </h2>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Abstract Shapes / Gym Imagery */}
          <div className="flex gap-4 overflow-x-auto pb-4 lg:pb-0 snap-x">
            {[
              "https://storage.googleapis.com/aistudio-datasets-user-content/0ce281b3-4089-49ba-a477-88941011e4f4/20250227_142650_image.jpeg",
              "https://storage.googleapis.com/aistudio-datasets-user-content/0ce281b3-4089-49ba-a477-88941011e4f4/20250227_142650_image_1.jpeg",
              "https://storage.googleapis.com/aistudio-datasets-user-content/0ce281b3-4089-49ba-a477-88941011e4f4/20250227_142650_image_2.jpeg"
            ].map((src, num) => (
              <div key={num} className="min-w-[200px] flex-1 h-64 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center p-2 snap-center overflow-hidden">
                <img 
                  src={src} 
                  alt={`Gym environment ${num}`}
                  className="w-full h-full object-cover opacity-90 rounded-xl"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>

          {/* Right: Text */}
          <div className="flex flex-col gap-8 text-lg text-primary/70 leading-relaxed">
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
