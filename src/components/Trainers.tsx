import React from 'react';
import { useLanguage, TranslationKey } from '../i18n/LanguageContext';

export default function Trainers() {
  const { t } = useLanguage();

  const trainers: { nameKey: TranslationKey; specKey: TranslationKey; bioKey: TranslationKey; imageSrc: string }[] = [
    { nameKey: 'trainers.t1.name', specKey: 'trainers.t1.spec', bioKey: 'trainers.t1.bio', imageSrc: 'https://storage.googleapis.com/aistudio-datasets-user-content/0ce281b3-4089-49ba-a477-88941011e4f4/20250227_142650_image_5.jpeg' },
    { nameKey: 'trainers.t2.name', specKey: 'trainers.t2.spec', bioKey: 'trainers.t2.bio', imageSrc: 'https://storage.googleapis.com/aistudio-datasets-user-content/0ce281b3-4089-49ba-a477-88941011e4f4/20250227_142650_image_4.jpeg' },
    { nameKey: 'trainers.t3.name', specKey: 'trainers.t3.spec', bioKey: 'trainers.t3.bio', imageSrc: 'https://picsum.photos/seed/trainer3/400/500' },
    { nameKey: 'trainers.t4.name', specKey: 'trainers.t4.spec', bioKey: 'trainers.t4.bio', imageSrc: 'https://picsum.photos/seed/trainer4/400/500' },
  ];

  return (
    <section id="trainers" className="w-full bg-background py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-7 md:px-12 lg:px-20">
        {/* Label */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-6 bg-primary/40" />
          <span className="text-sm font-medium tracking-widest uppercase text-primary/60">{t('trainers.badge')}</span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] tracking-tight mb-16 max-w-4xl">
          {t('trainers.title1')} <br />
          <span className="text-primary/50">{t('trainers.title2')}</span>
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((trainer, i) => (
            <div key={i} className="rounded-3xl border border-primary/10 bg-primary/5 overflow-hidden group hover:bg-primary/10 transition-colors duration-300 flex flex-col">
              <div className="aspect-[4/5] w-full overflow-hidden relative">
                <img 
                  src={trainer.imageSrc} 
                  alt={t(trainer.nameKey)}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-medium text-primary mb-1">{t(trainer.nameKey)}</h3>
                <p className="text-accent-warm text-sm font-medium mb-4">{t(trainer.specKey)}</p>
                <p className="text-primary/70 text-sm leading-relaxed mt-auto">
                  {t(trainer.bioKey)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
