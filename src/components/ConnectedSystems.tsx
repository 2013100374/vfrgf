import React from 'react';
import { 
  Gauge, Zap, Shield, Cog, Fuel, Navigation, 
  Bluetooth, Wifi, Radio, Car, Wrench, Settings,
  ChevronRight
} from 'lucide-react';

const icons = [
  { Icon: Gauge, label: 'Performance' },
  { Icon: Zap, label: 'Charging' },
  { Icon: Shield, label: 'Safety' },
  { Icon: Cog, label: 'Drivetrain' },
  { Icon: Fuel, label: 'Efficiency' },
  { Icon: Navigation, label: 'Routing' },
  { Icon: Bluetooth, label: 'Connectivity' },
  { Icon: Wifi, label: 'Updates' },
  { Icon: Radio, label: 'Media' },
  { Icon: Car, label: 'Chassis' },
  { Icon: Wrench, label: 'Service' },
  { Icon: Settings, label: 'Config' },
];

const bigLinks = [
  "Find a dealer",
  "Fleet & lease",
  "Book a test drive"
];

export default function ConnectedSystems() {
  return (
    <section className="w-full bg-background flex flex-col">
      {/* Top Half */}
      <div className="relative w-full py-16 lg:py-24 overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 w-full h-full z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            poster="https://picsum.photos/seed/evsystems/1920/1080"
          >
            <source src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-7 md:px-12 lg:px-20">
          <div className="flex flex-col lg:flex-row gap-16 items-start justify-between">
            {/* Left Content */}
            <div className="max-w-xl">
              <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-primary/30 text-xs font-semibold uppercase tracking-widest text-primary mb-8">
                Connected Systems
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] tracking-tight mb-6">
                Seamlessly Integrate <br />
                <span className="text-primary/60">Every System</span>
              </h2>
              <p className="text-primary/70 text-lg leading-relaxed mb-10">
                Our proprietary architecture connects every sensor, motor, and interface into a single, unified nervous system. Experience unprecedented responsiveness and control.
              </p>
              <button className="px-8 py-4 rounded-full border border-primary/30 hover:bg-primary hover:text-primary-foreground transition-all duration-300 font-medium">
                Explore All
              </button>
            </div>

            {/* Right Grid */}
            <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-4 xl:grid-cols-4 gap-4 w-full lg:w-auto">
              {icons.map(({ Icon, label }, i) => (
                <div 
                  key={i} 
                  className="w-16 h-16 md:w-20 md:h-20 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-center group hover:bg-white/10 transition-colors"
                  title={label}
                >
                  <Icon className="w-8 h-8 text-accent-warm drop-shadow-[0_0_8px_hsl(25,100%,50%)] group-hover:scale-110 transition-transform duration-300" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Half: Big Links */}
      <div className="w-full max-w-7xl mx-auto px-7 md:px-12 lg:px-20 py-16">
        <div className="flex flex-col">
          {bigLinks.map((link, i) => (
            <a 
              key={i}
              href="#"
              className="group flex items-center justify-between py-8 md:py-12 border-b border-primary/10 hover:opacity-70 transition-opacity duration-300"
            >
              <h3 className="text-5xl md:text-7xl lg:text-[110px] font-medium tracking-tight leading-none">
                {link}
              </h3>
              <ChevronRight className="w-12 h-12 md:w-20 md:h-20 text-primary/30 group-hover:text-primary transition-colors duration-300" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
