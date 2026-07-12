import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import ServiceDetail from './pages/ServiceDetail';
import IndustryDetail from './pages/IndustryDetail';
import Fleet from './pages/Fleet';
import Company from './pages/Company';
import BookingModal from './components/BookingModal';
import { Phone, Mail, MapPin, ShieldCheck, Zap, Globe, ArrowRight, MessageSquare, Ship, ExternalLink } from 'lucide-react';

const Facebook = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
const Twitter = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);
const Linkedin = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
);
const Instagram = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
);

const HomePage = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <>
      <Hero />

      {/* High-End Trusted By Section */}
      <section className="py-20 bg-white border-b border-border">
        <div className="container mx-auto px-6">
           <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
              <div className="md:w-1/4 text-center md:text-left">
                 <h3 className="text-xl font-black text-text mb-2 uppercase tracking-tighter">Enterprise Partners</h3>
                 <p className="text-sm font-bold text-muted">Trusted by 2,000+ organizations across the global supply chain.</p>
              </div>
              <div className="md:w-3/4 flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-12 opacity-40 grayscale hover:opacity-100 transition-all duration-700 cursor-default">
                  <span className="text-2xl md:text-3xl font-black italic tracking-tighter">GLOBAL<span className="text-primary">CORP</span></span>
                  <span className="text-2xl md:text-3xl font-black italic tracking-tighter">TRANSWORLD</span>
                  <span className="text-2xl md:text-3xl font-black italic tracking-tighter">METRO<span className="text-primary">SHIP</span></span>
                  <span className="text-2xl md:text-3xl font-black italic tracking-tighter">OCEANIC</span>
                  <span className="text-2xl md:text-3xl font-black italic tracking-tighter">LOGIX.</span>
              </div>
           </div>
        </div>
      </section>

      <Services />

      {/* Performance Highlight Section */}
      <section className="relative py-24 md:py-40 text-white overflow-hidden bg-navy">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop"
            alt="Performance Background"
            className="w-full h-full object-cover opacity-30 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/40 md:to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-navy/50 via-transparent to-navy/80"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-16 md:gap-24 items-center">
            <div className="lg:col-span-7">
              <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] md:text-sm mb-6 md:mb-8 block">Performance Engineering</span>
              <h2 className="text-4xl sm:text-6xl md:text-8xl font-black mb-8 md:mb-12 leading-[1.1] tracking-tighter uppercase">
                Unmatched <br />
                <span className="text-gradient">Operational Alpha.</span>
              </h2>

              <div className="space-y-8 md:space-y-12">
                {[
                  { icon: <ShieldCheck className="w-6 h-6 md:w-8 md:h-8" />, title: 'Risk Abatement Protocol', desc: 'Predictive threat detection and end-to-end cargo insurance as a standard.' },
                  { icon: <Zap className="w-6 h-6 md:w-8 md:h-8" />, title: 'Latency Optimization', desc: 'Cutting-edge routing algorithms that reduce dwell time by an average of 18.5%.' },
                  { icon: <Globe className="w-6 h-6 md:w-8 md:h-8" />, title: 'Multimodal Integration', desc: 'Unified API for rail, road, and ocean—providing a single source of truth.' }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col sm:flex-row gap-4 md:gap-8 group">
                    <div className="w-14 h-14 md:w-20 md:h-20 shrink-0 bg-white/5 rounded-2xl md:rounded-[30px] flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 border border-white/10">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-xl md:text-2xl font-black mb-2 md:mb-3">{item.title}</h4>
                      <p className="text-slate-400 text-base md:text-xl leading-relaxed max-w-xl">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 relative mt-12 lg:mt-0">
               <div className="glass-effect !bg-white/5 border-white/10 p-8 md:p-10 rounded-[40px] backdrop-blur-3xl shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                  <div className="flex justify-between items-center mb-8">
                     <div className="px-4 py-1.5 bg-primary/20 text-primary text-[10px] font-black uppercase tracking-widest rounded-full border border-primary/20">Live Telemetry</div>
                     <div className="flex gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                        <div className="w-2 h-2 rounded-full bg-emerald-400/40"></div>
                     </div>
                  </div>

                  <div className="space-y-10">
                    <div>
                       <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Global Network Capacity</div>
                       <div className="flex items-end gap-3">
                          <span className="text-5xl md:text-7xl font-black tracking-tighter">98.4<span className="text-primary text-2xl font-serif italic">%</span></span>
                          <span className="text-emerald-400 font-bold mb-3 text-sm flex items-center gap-1">
                             <ArrowRight size={14} className="-rotate-45" /> +2.1%
                          </span>
                       </div>
                    </div>

                    <div className="pt-8 border-t border-white/10 flex justify-between items-center">
                       <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Current State</div>
                          <div className="text-xl font-black uppercase tracking-wider text-emerald-400">Optimal Flow</div>
                       </div>
                       <div className="text-right">
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Latency</div>
                          <div className="text-xl font-black uppercase tracking-wider">0.12ms</div>
                       </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
      <FAQ />

      {/* Redesigned Elegant Contact CTA Section */}
      <section id="contact" className="py-24 bg-[#F8FAFC]">
         <div className="container mx-auto px-6">
            <div className="bg-white rounded-[50px] border border-border shadow-premium p-10 md:p-20 relative overflow-hidden">
               <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
                  <div>
                     <div className="inline-flex items-center gap-3 bg-primary/10 text-primary px-5 py-2 rounded-full mb-8">
                        <MessageSquare size={18} />
                        <span className="text-sm font-black uppercase tracking-widest">Contact Engineering</span>
                     </div>
                     <h2 className="text-4xl md:text-7xl font-black text-text mb-8 leading-[1] tracking-tighter">
                        Ready to <span className="text-primary italic font-serif">Scale</span> <br /> Your Operations?
                     </h2>
                     <p className="text-lg md:text-xl text-muted leading-relaxed max-w-lg mb-12">
                        Connect with our logistics architects to design a bespoke distribution strategy tailored to your corporate requirements.
                     </p>

                     <div className="flex flex-col sm:flex-row gap-6">
                        <button
                          onClick={() => setIsBookingOpen(true)}
                          className="bg-primary text-white px-10 py-5 rounded-2xl text-lg font-black shadow-xl shadow-primary/20 hover:scale-[1.03] transition-all flex items-center justify-center gap-3 group"
                        >
                           Get Started <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                        </button>
                        <button className="bg-white border-2 border-border text-text px-10 py-5 rounded-2xl text-lg font-black hover:bg-slate-50 transition-all flex items-center justify-center gap-3">
                           Speak with Sales
                        </button>
                     </div>
                  </div>

                  <div className="hidden lg:block relative">
                     <div className="absolute -inset-10 bg-primary/5 rounded-full blur-3xl"></div>
                     <div className="bg-[#0F172A] rounded-[40px] p-12 text-white shadow-2xl relative border border-white/5">
                        <div className="flex items-center gap-4 mb-10">
                           <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center"><Ship size={24} /></div>
                           <div>
                              <div className="font-black text-xl uppercase tracking-tighter">Live Support</div>
                              <div className="text-xs text-primary font-bold uppercase tracking-widest">Global Desk Active</div>
                           </div>
                        </div>

                        <div className="space-y-8">
                           <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/10">
                              <span className="font-bold text-slate-400">Response Time</span>
                              <span className="font-black text-emerald-400">&lt; 3 Minutes</span>
                           </div>
                           <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/10">
                              <span className="font-bold text-slate-400">System Uptime</span>
                              <span className="font-black">99.99%</span>
                           </div>
                           <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/10">
                              <span className="font-bold text-slate-400">Secure Ingress</span>
                              <span className="font-black text-primary">AES-256</span>
                           </div>
                        </div>

                        <div className="mt-12 flex items-center gap-4">
                           <div className="flex -space-x-3">
                              {[1,2,3].map(i => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0F172A] bg-slate-700 flex items-center justify-center font-bold text-xs">A{i}</div>
                              ))}
                           </div>
                           <span className="text-xs font-bold text-slate-400">Specialists standby</span>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Background Subtle Shapes */}
               <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
               <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
            </div>
         </div>
         <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      </section>
    </>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen selection:bg-primary/20 selection:text-primary overflow-x-hidden">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services/:id" element={<ServiceDetail />} />
            <Route path="/industries/:id" element={<IndustryDetail />} />
            <Route path="/fleet" element={<Fleet />} />
            <Route path="/company" element={<Company />} />
          </Routes>
        </main>

        {/* Redesigned Premium Footer */}
        <footer className="bg-navy pt-24 pb-12 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-[120px]"></div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-8 mb-20">
              <div className="lg:col-span-5 pr-0 lg:pr-20">
                <Link to="/" className="flex items-center gap-3 mb-10 group">
                  <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl transition-transform group-hover:rotate-12">
                    <span className="text-2xl font-black italic">S</span>
                  </div>
                  <span className="text-3xl font-black tracking-tighter uppercase">SwiftFreight</span>
                </Link>
                <p className="text-slate-400 text-xl leading-relaxed mb-10 max-w-md font-medium">
                  The premier technology-first logistics infrastructure for modern enterprises across North America. Delivering reliability since 2009.
                </p>
                <div className="flex items-center gap-4">
                  {[
                    { icon: <Facebook />, label: 'Facebook' },
                    { icon: <Twitter />, label: 'Twitter' },
                    { icon: <Linkedin />, label: 'LinkedIn' },
                    { icon: <Instagram />, label: 'Instagram' }
                  ].map((social, i) => (
                    <a
                      key={i}
                      href="#"
                      className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-primary transition-all duration-300 border border-white/5 hover:border-primary group"
                      aria-label={social.label}
                    >
                      <span className="text-slate-400 group-hover:text-white transition-colors">{social.icon}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-2">
                <h5 className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-10">Capabilities</h5>
                <ul className="space-y-5">
                  {[
                    { name: 'FTL Strategy', path: '/services/full-truckload' },
                    { name: 'LTL Intelligence', path: '/services/less-than-truckload' },
                    { name: 'Smart Storage', path: '/services/warehousing' },
                    { name: 'Final Mile', path: '/services/last-mile-delivery' }
                  ].map((item, i) => (
                    <li key={i}>
                      <Link to={item.path} className="text-slate-400 hover:text-white font-bold transition-colors flex items-center gap-2 group">
                        <span className="w-1 h-1 bg-primary rounded-full scale-0 group-hover:scale-100 transition-transform"></span>
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-2">
                <h5 className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-10">Ecosystem</h5>
                <ul className="space-y-5">
                  {[
                    { name: 'The Fleet', path: '/fleet' },
                    { name: 'Global Impact', path: '/company' },
                    { name: 'Retail Hub', path: '/industries/retail' },
                    { name: 'Medical Grade', path: '/industries/healthcare' }
                  ].map((item, i) => (
                    <li key={i}>
                      <Link to={item.path} className="text-slate-400 hover:text-white font-bold transition-colors flex items-center gap-2 group">
                        <span className="w-1 h-1 bg-primary rounded-full scale-0 group-hover:scale-100 transition-transform"></span>
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-3">
                <h5 className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-10">HQ Operations</h5>
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <MapPin className="text-primary shrink-0" size={24} />
                    <p className="text-slate-400 font-bold leading-relaxed text-sm">
                      123 Logistics Plaza, Suite 900<br />
                      Central Operations, Chicago, IL 60601
                    </p>
                  </div>
                  <div className="space-y-4">
                    <a href="tel:+1800SWIFTFR" className="flex items-center gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-all">
                        <Phone size={18} className="text-primary group-hover:text-white" />
                      </div>
                      <span className="text-xl font-black tracking-tighter group-hover:text-primary transition-colors">+1 (800) SWIFT-FR</span>
                    </a>
                    <a href="mailto:hq@swiftfreight.com" className="flex items-center gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-all">
                        <Mail size={18} className="text-primary group-hover:text-white" />
                      </div>
                      <span className="text-xl font-black tracking-tighter group-hover:text-primary transition-colors">hq@swiftfreight.com</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <p className="text-slate-500 font-bold text-xs uppercase tracking-widest">&copy; {new Date().getFullYear()} SwiftFreight Global</p>
                <div className="hidden md:flex gap-4 items-center px-4 py-1.5 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">All Systems Operational</span>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-8 text-slate-500 font-bold text-xs uppercase tracking-widest">
                <a href="#" className="hover:text-white transition-colors flex items-center gap-1.5">Compliance <ExternalLink size={12} /></a>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-1.5">Privacy Infrastructure <ExternalLink size={12} /></a>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-1.5">Security Manifest <ExternalLink size={12} /></a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
