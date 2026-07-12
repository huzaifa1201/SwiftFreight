import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, CheckCircle2 } from 'lucide-react';
import TrackingWidget from './TrackingWidget';

const heroImages = [
  "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2075&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1501700489910-fb24f0c406ba?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1590496793907-39b7f6336040?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1566576721346-d4a3b4eaad5b?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1494412574743-019471e550da?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop"
];

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[110svh] flex items-center justify-center overflow-hidden bg-black pt-20 pb-32">
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImage}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.6, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <img
              src={heroImages[currentImage]}
              className="w-full h-full object-cover"
              alt="Logistics Background"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/30 to-black/90 z-10"></div>
      </div>

      <div className="container mx-auto px-6 relative z-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <div className="inline-flex items-center gap-3 bg-primary/20 backdrop-blur-md border border-primary/30 px-4 md:px-6 py-1.5 md:py-2 rounded-full mb-8">
            <span className="flex h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-secondary animate-ping"></span>
            <span className="text-[10px] md:text-sm font-black text-white uppercase tracking-[0.2em] md:tracking-[0.3em]">
              Elite Global Logistics Infrastructure
            </span>
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white leading-[0.9] mb-8 tracking-tighter uppercase">
            REDEFINING <br />
            <span className="text-gradient">POSSIBILITY.</span>
          </h1>

          <p className="text-lg md:text-2xl text-slate-300 leading-relaxed max-w-3xl mx-auto mb-12 font-medium px-4 md:px-0">
            SwiftFreight delivers high-performance supply chain intelligence
            and world-class asset management across North America.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 px-4 md:px-0 mb-16">
            <button className="group relative bg-primary text-white px-10 md:px-12 py-4 md:py-6 rounded-xl md:rounded-2xl text-lg md:text-xl font-black shadow-[0_20px_50px_rgba(15,76,129,0.4)] hover:scale-105 active:scale-95 transition-all w-full sm:w-auto overflow-hidden">
               <span className="relative z-10 flex items-center justify-center gap-3 uppercase tracking-tighter">
                  Initiate Booking
                  <ArrowRight className="group-hover:translate-x-2 transition-transform" size={20} />
               </span>
               <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>

            <button className="flex items-center gap-4 text-white font-bold hover:text-primary transition-all group px-8 py-4 md:py-5 rounded-xl md:rounded-2xl border border-white/20 backdrop-blur-sm hover:bg-white/5 w-full sm:w-auto justify-center uppercase tracking-tighter text-sm">
              <span className="w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center bg-white text-primary shadow-xl group-hover:bg-primary group-hover:text-white transition-all">
                <Play className="fill-current ml-1" size={16} md={18} />
              </span>
              View Platform
            </button>
          </div>

          {/* New Tracking Integration */}
          <div className="max-w-xl mx-auto">
             <div className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-4">Enterprise Telemetry</div>
             <TrackingWidget />
          </div>

          {/* Trust Matrix */}
          <div className="mt-20 md:mt-24 pt-8 md:pt-12 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { label: 'Reliability', value: '99.9%' },
              { label: 'Active Fleet', value: '500+' },
              { label: 'Global Nodes', value: '25+' },
              { label: 'Uptime', value: '24/7' }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-xl md:text-4xl font-black text-white mb-1 md:mb-2">{stat.value}</div>
                <div className="text-[9px] md:text-[10px] uppercase tracking-widest text-slate-500 font-black">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Animated Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2 md:gap-3 z-30">
        {heroImages.map((_, i) => (
          <div
            key={i}
            className={`h-0.5 md:h-1 rounded-full transition-all duration-500 ${currentImage === i ? 'w-8 md:w-12 bg-primary' : 'w-2 md:w-4 bg-white/20'}`}
          ></div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
