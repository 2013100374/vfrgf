import React from 'react';

export default function About() {
  return (
    <section id="about" className="w-full bg-background py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-7 md:px-12 lg:px-20">
        {/* Label */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-6 bg-primary/40" />
          <span className="text-sm font-medium tracking-widest uppercase text-primary/60">About Us</span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] tracking-tight mb-20 max-w-4xl">
          Why You Absolutely Should <br />
          <span className="text-primary/50">Experience Our Electric Range</span>
        </h2>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Abstract Shapes */}
          <div className="flex gap-4 overflow-x-auto pb-4 lg:pb-0 snap-x">
            {[1, 2, 3].map((num) => (
              <div key={num} className="min-w-[200px] flex-1 h-64 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center p-6 snap-center">
                <img 
                  src={`https://picsum.photos/seed/shape${num}/400/600`} 
                  alt={`Abstract shape ${num}`}
                  className="w-full h-full object-contain opacity-80 mix-blend-screen grayscale"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>

          {/* Right: Text */}
          <div className="flex flex-col gap-8 text-lg text-primary/70 leading-relaxed">
            <p>
              We believe that the transition to electric mobility shouldn't mean compromising on the thrill of driving. Our engineering philosophy centers on creating vehicles that are not just environmentally conscious, but viscerally exciting. Every component is designed to amplify the connection between driver and machine.
            </p>
            <p>
              From the custom-wound motors to the aerospace-grade chassis materials, we've reimagined what a car can be. It's a sanctuary of technology, a marvel of efficiency, and above all, a masterpiece of motion. Join us in redefining the future of the open road.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
