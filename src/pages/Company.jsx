import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Users, Globe, Award, TrendingUp, History } from 'lucide-react';

const Company = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen">
      {/* Brand Story Hero */}
      <section className="pt-40 pb-24 bg-[#F8FAFC] relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <span className="text-primary font-black uppercase tracking-[0.2em] text-sm mb-6 block">Our Legacy</span>
            <h1 className="text-5xl md:text-8xl font-black text-text leading-[1.05] mb-12">
              Building the <br />
              <span className="text-gradient">Reliability Engine</span> <br />
              for Global Commerce.
            </h1>
            <p className="text-xl md:text-2xl text-muted leading-relaxed">
              Founded in 2009, SwiftFreight Logistics was born from a single truck and
              a vision to make freight transportation as simple as sending an email.
            </p>
          </div>
        </div>
      </section>

      {/* SEO Content Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-20">
            <div className="lg:col-span-8 prose prose-slate prose-xl max-w-none prose-headings:font-black">
              <h2>A Mission to Move the World</h2>
              <p>SwiftFreight Logistics isn't just a trucking company—we are a technology-first logistics infrastructure partner. Over the last 15 years, we have scaled from a regional carrier to a nationwide powerhouse, serving the world's most recognizable brands. Our success is built on a simple philosophy: Deliver with integrity, transparency, and relentless speed.</p>

              <h3>Our Values: The SwiftFreight Way</h3>
              <p>In an industry often characterized by complexity and opacity, we stand for clarity. Our core values aren't just posters on a wall; they are the operational principles that guide every pickup and delivery.</p>

              <ul>
                <li><strong>Transparency First:</strong> Real-time data sharing isn't an option; it's our standard. We believe clients deserve to know exactly where their freight is, always.</li>
                <li><strong>Safety Over Speed:</strong> While we move fast, we never compromise the safety of our drivers, your cargo, or the public. Our safety record is among the best in the DOT database.</li>
                <li><strong>Continuous Innovation:</strong> We reinvest 20% of our annual revenue into R&D, focusing on AI-routing and sustainable energy solutions for our fleet.</li>
              </ul>

              <h3>Engineering the Future of Logistics</h3>
              <p>The logistics landscape is changing. With the rise of autonomous vehicles and green energy, SwiftFreight is at the forefront of the industry's evolution. We are currently piloting electric heavy-duty trucks in our California and Texas lanes, aiming to reduce our carbon footprint by 40% by 2030.</p>

              <p>Our team consists of industry veterans and silicon-valley engineers working side-by-side. This unique blend of "boots on the ground" experience and high-level data science allows us to solve logistics problems that others can't. Whether it's optimizing the supply chain for a Fortune 500 manufacturer or helping a small startup scale their delivery operations, we bring the same level of passion and precision to every project.</p>
            </div>

            <div className="lg:col-span-4">
              <div className="space-y-12 sticky top-32">
                <div className="grid grid-cols-1 gap-6">
                  {[
                    { icon: <History className="text-primary" />, title: '2009', desc: 'Company Founded' },
                    { icon: <Globe className="text-primary" />, title: '48 States', desc: 'Full Coverage' },
                    { icon: <Award className="text-primary" />, title: 'Top 50', desc: 'Rated Carrier' },
                    { icon: <Users className="text-primary" />, title: '2,500+', desc: 'Global Partners' }
                  ].map((milestone, i) => (
                    <div key={i} className="flex items-center gap-6 p-6 bg-[#F8FAFC] rounded-[30px] border border-border">
                       <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                          {milestone.icon}
                       </div>
                       <div>
                          <div className="font-black text-xl">{milestone.title}</div>
                          <div className="text-sm font-bold text-muted">{milestone.desc}</div>
                       </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Company;
