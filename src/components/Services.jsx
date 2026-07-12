import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Truck, ShieldCheck, Zap, Globe, Clock, Box, ArrowRight } from 'lucide-react';

const services = [
  {
    id: 'full-truckload',
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2070&auto=format&fit=crop",
    icon: <Truck className="w-6 h-6" />,
    title: 'Full Truckload',
    subtitle: 'Dedicated Asset Network',
    desc: 'Precision routing for high-volume enterprise distribution.',
  },
  {
    id: 'expedited-shipping',
    image: "https://images.unsplash.com/photo-1494412574743-019471e550da?q=80&w=2070&auto=format&fit=crop",
    icon: <Zap className="w-6 h-6" />,
    title: 'Hyper-Expedited',
    subtitle: '90-Min Rapid Dispatch',
    desc: 'Critical transit for time-sensitive industrial freight.',
  },
  {
    id: 'warehousing',
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop",
    icon: <ShieldCheck className="w-6 h-6" />,
    title: 'Smart Warehousing',
    subtitle: 'IoT-Enabled Storage',
    desc: 'Class-A facilities with real-time inventory telemetry.',
  },
  {
    id: 'freight-brokerage',
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop",
    icon: <Globe className="w-6 h-6" />,
    title: 'Brokerage Alpha',
    subtitle: 'Global Capacity Reach',
    desc: 'Expert carrier matching for complex market conditions.',
  },
  {
    id: 'less-than-truckload',
    image: "https://images.unsplash.com/photo-1590496793907-39b7f6336040?q=80&w=2070&auto=format&fit=crop",
    icon: <Clock className="w-6 h-6" />,
    title: 'LTL Intelligence',
    subtitle: 'Optimized Consolidation',
    desc: 'Strategic groupage to reduce costs and transit time.',
  },
  {
    id: 'last-mile-delivery',
    image: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaad5b?q=80&w=2070&auto=format&fit=crop",
    icon: <Box className="w-6 h-6" />,
    title: 'Final Mile',
    subtitle: 'White-Glove Precision',
    desc: 'Brand-centric delivery for the ultimate end-user experience.',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 md:py-40 bg-[#F8FAFC]">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-20 md:mb-32">
          <span className="text-primary font-black uppercase tracking-[0.4em] text-xs mb-6 block">Our Capabilities</span>
          <h2 className="text-5xl md:text-8xl font-black text-text leading-[1] tracking-tighter uppercase">
            Logistics <br />
            <span className="text-gradient italic font-serif normal-case">Redefined.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative h-[500px] md:h-[600px] rounded-[40px] overflow-hidden shadow-premium bg-slate-200"
            >
              {/* Background Image with Fallback handling */}
              <img
                src={service.image}
                alt={service.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2075&auto=format&fit=crop";
                }}
              />

              {/* Premium Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500"></div>
              <div className="absolute inset-0 border-[12px] border-white/0 group-hover:border-white/10 transition-all duration-500 rounded-[40px]"></div>

              {/* Content */}
              <div className="absolute inset-0 p-10 flex flex-col justify-end text-white">
                <div className="mb-6">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center mb-6 border border-white/20 group-hover:bg-primary group-hover:border-primary transition-all duration-500">
                    {service.icon}
                  </div>
                  <h3 className="text-3xl font-black tracking-tighter mb-1 uppercase">{service.title}</h3>
                  <div className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-4">{service.subtitle}</div>
                  <p className="text-slate-300 font-medium leading-relaxed mb-8 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    {service.desc}
                  </p>
                </div>

                <Link
                  to={`/services/${service.id}`}
                  className="inline-flex items-center gap-3 text-white font-black uppercase tracking-widest text-xs group-hover:gap-5 transition-all"
                >
                  Technical Brief <ArrowRight size={18} className="text-primary" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
