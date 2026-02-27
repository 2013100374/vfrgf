import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="w-full bg-background py-24 lg:py-32 px-4 md:px-8">
      <div className="max-w-7xl mx-auto relative rounded-3xl overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 w-full h-full z-0">
          <div className="absolute inset-0 bg-black/50 z-10" />
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            poster="https://picsum.photos/seed/evcta/1920/1080"
          >
            <source src="https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Content */}
        <div className="relative z-20 px-8 py-20 md:px-16 md:py-32 flex flex-col items-start">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.1] tracking-tight mb-6">
            Experience the future <br />
            <span className="text-primary/70">of driving today.</span>
          </h2>
          
          <p className="text-xl text-primary/80 mb-12 max-w-2xl leading-relaxed">
            Book your test drive — one click, instant access. <br className="hidden md:block" />
            No commitment, pure electric.
          </p>

          <button className="group flex items-center gap-4 pl-8 pr-3 py-3 rounded-full bg-primary text-primary-foreground font-medium text-lg hover:bg-primary/90 transition-colors">
            Book a Test Drive
            <div className="w-12 h-12 rounded-full bg-foreground flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
              <ArrowUpRight className="w-6 h-6" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
