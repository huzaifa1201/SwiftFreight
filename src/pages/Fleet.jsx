import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Truck, ShieldCheck, Zap, Globe, Gauge, Database } from 'lucide-react';

const Fleet = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="pt-40 pb-20 bg-[#0F172A] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] -mr-96 -mt-96"></div>
        <div className="container mx-auto px-6 relative z-10">
          <h1 className="text-5xl md:text-8xl font-black mb-8 leading-tight">The <span className="text-primary italic font-serif">Iron</span> Network.</h1>
          <p className="text-xl md:text-2xl text-slate-400 max-w-3xl leading-relaxed mb-12">
            A state-of-the-art fleet of over 500+ heavy-duty vehicles,
            monitored by AI and maintained to the highest safety standards in North America.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Active Trucks', value: '500+' },
              { label: 'Smart Trailers', value: '1,200+' },
              { label: 'Average Age', value: '1.5 Yrs' },
              { label: 'GPS Uptime', value: '99.9%' }
            ].map((stat, i) => (
              <div key={i} className="border-l border-white/10 pl-6">
                <div className="text-3xl md:text-4xl font-black text-white mb-2">{stat.value}</div>
                <div className="text-xs uppercase tracking-widest text-primary font-bold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Content Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-20">
            <div className="lg:col-span-8 prose prose-slate prose-xl max-w-none prose-headings:font-black">
              <h2>A Legacy of Reliability and Innovation</h2>
              <p>At the heart of SwiftFreight Logistics is our diverse and powerful fleet. We don't just own trucks; we own a sophisticated logistics ecosystem that spans across the continental United States. Our fleet is the result of years of strategic investment in the best automotive technology and engineering.</p>

              <h3>Next-Generation Smart Trailers</h3>
              <p>Our trailers are more than just hollow shells. Each unit in our "Smart Fleet" is equipped with IoT sensors that monitor everything from internal humidity and temperature to door-open status and shock vibrations. This level of granular data ensures that sensitive cargo—be it electronics or high-end retail—is protected against environmental factors and theft.</p>

              <ul>
                <li><strong>Refrigerated Units (Reefers):</strong> Multi-temp capabilities for complex pharmaceutical and food shipments.</li>
                <li><strong>Dry Vans:</strong> 53-foot air-ride trailers for maximum cargo protection and volume.</li>
                <li><strong>Flatbeds & Step-Decks:</strong> For specialized industrial equipment and oversized loads.</li>
                <li><strong>Eco-Friendly Sprinters:</strong> Optimized for urban last-mile deliveries with lower carbon footprints.</li>
              </ul>

              <h3>AI-Driven Preventative Maintenance</h3>
              <p>Downtime is a word we don't use. Our fleet management software uses machine learning to predict mechanical issues before they happen. By analyzing data from engine sensors in real-time, we can schedule maintenance during off-peak hours, ensuring that our 99.9% reliability rate remains untouched. This commitment to maintenance also ensures the safety of our drivers and the public on every highway we traverse.</p>

              <p>We take environmental responsibility seriously. Our fleet is one of the youngest in the industry, which means our engines meet the latest EPA standards for fuel efficiency and emissions. By reducing drag through aerodynamic fairings and using low-rolling-resistance tires, we minimize the environmental impact of every mile we drive.</p>
            </div>

            <div className="lg:col-span-4">
               <div className="space-y-8 sticky top-32">
                  <div className="p-8 rounded-[40px] bg-[#F8FAFC] border border-border">
                    <h4 className="text-xl font-black mb-6">Equipment Specs</h4>
                    <div className="space-y-4 text-sm font-bold text-muted">
                      <div className="flex justify-between border-b pb-2"><span>Max Capacity</span><span>45,000 lbs</span></div>
                      <div className="flex justify-between border-b pb-2"><span>Trailer Height</span><span>13' 6"</span></div>
                      <div className="flex justify-between border-b pb-2"><span>Tracking Type</span><span>Satellite/LTE</span></div>
                      <div className="flex justify-between"><span>Security</span><span>Bio-Metric Seals</span></div>
                    </div>
                  </div>
                  <img src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2070&auto=format&fit=crop" className="rounded-[40px] shadow-premium grayscale" />
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Fleet;
