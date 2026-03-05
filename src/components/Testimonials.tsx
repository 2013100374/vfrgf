import React, { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage, TranslationKey } from '../i18n/LanguageContext';
import { motion, AnimatePresence } from 'motion/react';

export default function Testimonials() {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials: { quoteKey: TranslationKey; authorKey: TranslationKey; imageSeed: string }[] = [
    { quoteKey: 'testimonials.t1.quote', authorKey: 'testimonials.t1.author', imageSeed: 'member1' },
    { quoteKey: 'testimonials.t2.quote', authorKey: 'testimonials.t2.author', imageSeed: 'member2' },
    { quoteKey: 'testimonials.t3.quote', authorKey: 'testimonials.t3.author', imageSeed: 'member3' },
  ];

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="w-full bg-background py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-7 md:px-12 lg:px-20">
        {/* Label */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-6 bg-primary/40" />
          <span className="text-sm font-medium tracking-widest uppercase text-primary/60">{t('testimonials.badge')}</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] tracking-tight max-w-4xl">
            {t('testimonials.title1')} <br />
            <span className="text-primary/50">{t('testimonials.title2')}</span>
          </h2>
          
          {/* Controls */}
          <div className="flex items-center gap-4">
            <button onClick={prev} className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center text-primary hover:bg-primary/10 transition-colors">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button onClick={next} className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center text-primary hover:bg-primary/10 transition-colors">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative w-full h-[400px] md:h-[350px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full"
            >
              <div className="rounded-3xl border border-primary/10 bg-primary/5 p-8 md:p-12 flex flex-col justify-between h-full relative overflow-hidden group">
                <Quote className="w-16 h-16 md:w-32 md:h-32 text-primary/5 absolute top-8 right-8 group-hover:text-accent-warm/10 transition-colors duration-500" />
                <p className="text-2xl md:text-3xl lg:text-4xl font-medium text-primary/90 leading-relaxed mb-8 relative z-10 max-w-4xl">
                  {t(testimonials[currentIndex].quoteKey)}
                </p>
                <div className="flex items-center gap-6 relative z-10 mt-auto">
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden border border-primary/20">
                    <img 
                      src={`https://picsum.photos/seed/${testimonials[currentIndex].imageSeed}/150/150`} 
                      alt={t(testimonials[currentIndex].authorKey)}
                      className="w-full h-full object-cover grayscale"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="text-lg md:text-xl text-primary/70 font-medium">{t(testimonials[currentIndex].authorKey)}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
