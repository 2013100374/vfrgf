import React from 'react';
import { Zap } from 'lucide-react';

export default function Services() {
  return (
    <section className="relative w-full py-24 lg:py-32 overflow-hidden flex flex-col items-center justify-center min-h-screen">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full z-0">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          poster="https://picsum.photos/seed/evservices/1920/1080"
        >
          <source src="https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-7 md:px-12 lg:px-20 flex flex-col items-center text-center">
        <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-primary/30 text-xs font-semibold uppercase tracking-widest text-primary mb-8">
          Next-Gen Driving
        </div>
        
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-medium leading-[1.1] tracking-tight mb-16">
          Design, build and perfect <br />
          <span className="text-primary/60">every single detail</span>
        </h2>

        {/* Glassmorphism Card */}
        <div className="w-full max-w-2xl bg-primary/5 backdrop-blur-xl border border-primary/10 rounded-2xl p-8 md:p-12 text-left">
          <h3 className="text-2xl md:text-3xl font-medium mb-4">
            Effortless, All-Electric <br />
            <span className="text-primary/60">Performance</span>
          </h3>
          <p className="text-primary/70 mb-8 leading-relaxed">
            Our adaptive technology continuously monitors road conditions, adjusting power delivery and suspension dynamics in milliseconds to ensure a flawless driving experience.
          </p>
          
          <ul className="space-y-6">
            {[
              "Full-spectrum torque & drivetrain control",
              "Personalised driving & comfort profiles",
              "Track range & plan routes easily"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-4">
                <div className="mt-1">
                  <Zap className="w-5 h-5 text-accent-warm drop-shadow-[0_0_8px_hsl(25,100%,50%)]" />
                </div>
                <span className="text-lg font-medium text-primary/90">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
