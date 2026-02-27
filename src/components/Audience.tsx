import React from 'react';
import { Users, Gauge, Wrench } from 'lucide-react';

export default function Audience() {
  return (
    <section className="w-full bg-background py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-7 md:px-12 lg:px-20">
        {/* Label */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-6 bg-primary/40" />
          <span className="text-sm font-medium tracking-widest uppercase text-primary/60">For Whom?</span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] tracking-tight mb-16 max-w-4xl">
          Who Should Experience <br />
          <span className="text-primary/50">Our Electric Range</span>
        </h2>

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {/* First Card: Circular Image */}
          <div className="aspect-square rounded-full border border-primary/10 overflow-hidden relative group">
            <img 
              src="https://picsum.photos/seed/audience/600/600" 
              alt="Audience"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
          </div>

          {/* Other Cards */}
          {[
            { Icon: Users, label: "Families seeking uncompromising safety and space." },
            { Icon: Gauge, label: "Enthusiasts craving instant torque and precision handling." },
            { Icon: Wrench, label: "Innovators who demand the latest in automotive technology." }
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
            Whether you're commuting through the city, embarking on a cross-country road trip, or simply enjoying a weekend drive, our vehicles are engineered to adapt to your lifestyle, providing an unparalleled experience every time you take the wheel.
          </p>
        </div>
      </div>
    </section>
  );
}
