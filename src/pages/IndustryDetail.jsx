import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, ShoppingCart, Activity, Factory, Coffee, Car, Laptop, ShieldCheck, Globe, Zap, ArrowRight, TrendingUp, BarChart3, Users, Ship } from 'lucide-react';

const industryContent = {
  'retail': {
    title: 'Retail Commerce',
    subtitle: 'Omnichannel Logistics',
    metaTitle: 'Retail & E-commerce Logistics Solutions | SwiftFreight',
    metaDesc: 'Scalable logistics for retail giants and e-commerce brands. JIT delivery, returns management, and peak season scaling.',
    desc: 'Engineering high-velocity supply chains for the modern retail landscape across North America.',
    icon: <ShoppingCart className="w-10 h-10" />,
    heroImg: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaad5b?q=80&w=2070&auto=format&fit=crop",
    color: 'text-blue-500',
    stats: [
      { label: 'JIT Accuracy', value: '99.7%' },
      { label: 'Returns Efficiency', value: '+18%' },
      { label: 'Global Retailers', value: '450+' }
    ],
    detailedSEO: `
       <div class="space-y-12">
        <section>
          <h2 class="text-4xl font-black mb-6 uppercase tracking-tighter text-text">Retail Logistics – Turn Inventory Blocks Into Editable Velocity</h2>
          <p class="text-xl text-muted leading-relaxed">Retail storefronts are great for capturing sales quickly, but they are not always convenient when you need stock text later. That is where a professional retail logistics tool becomes valuable. Instead of manually counting everything, you can extract SKU data from our facility files and turn physical content into editable records within moments.</p>
        </section>

        <section>
          <h3 class="text-3xl font-black mb-6 uppercase tracking-tighter text-text">Extract SKU Intelligence From a Store Without Rewriting Your Manifest</h3>
          <p class="text-lg text-muted leading-relaxed mb-6">Many managers store products throughout the day without realizing how much useful data is stored inside them. A rack address, expiration notes, product weights, or a section from an inbound article can quickly become difficult to access later.</p>
          <p class="text-lg text-muted leading-relaxed">Instead of rewriting every audit manually, you can use our extract data from logistics tool to recover the stock levels automatically. The system pulls out numbers for you and presents them in an editable dashboard format. This approach eliminates time wasting on manual paperwork and reduces the chance of picking mistakes.</p>
        </section>

        <section class="bg-primary text-white p-12 rounded-[50px]">
          <h3 class="text-2xl font-black mb-8 uppercase tracking-tighter">Retail Extractor With Clean and Editable Output</h3>
          <ul class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <li class="flex items-center gap-3 font-bold"><CheckCircle2 size={20} class="text-secondary" /> Converts shelf content into editable text records</li>
            <li class="flex items-center gap-3 font-bold"><CheckCircle2 size={20} class="text-secondary" /> Keeps extracted stock information easy to read</li>
            <li class="flex items-center gap-3 font-bold"><CheckCircle2 size={20} class="text-secondary" /> Makes copied stock ready for ERP notes</li>
            <li class="flex items-center gap-3 font-bold"><CheckCircle2 size={20} class="text-secondary" /> Suitable for both small parcels and bulk pallets</li>
          </ul>
        </section>
      </div>
    `
  },
  'healthcare': {
    title: 'Life Sciences',
    subtitle: 'Cold-Chain Precision',
    metaTitle: 'Medical & Healthcare Logistics | Cold Chain | SwiftFreight',
    metaDesc: 'Temperature-controlled logistics for pharmaceutical and medical device industries. 100% GDP compliance and real-time monitoring.',
    desc: 'Specialized, validated transportation for mission-critical medical supplies and life-saving biologics.',
    icon: <Activity className="w-10 h-10" />,
    heroImg: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop",
    color: 'text-emerald-500',
    stats: [
      { label: 'Temp Fidelity', value: '100%' },
      { label: 'GDP Certified', value: 'Yes' },
      { label: 'Emergency Desk', value: '24/7' }
    ],
    detailedSEO: `
       <div class="space-y-12">
        <section>
          <h2 class="text-4xl font-black mb-6 uppercase tracking-tighter text-text">Medical Logistics – Turn Critical Samples Into Editable Data</h2>
          <p class="text-xl text-muted leading-relaxed">Medical labs are great for capturing samples quickly, but they are not always convenient when you need telemetry text later. That is where a professional healthcare logistics tool becomes valuable. Instead of manually logging temps, you can extract sensor data from our cold-chain files and turn transit content into editable records within moments.</p>
        </section>

        <section>
          <h3 class="text-3xl font-black mb-6 uppercase tracking-tighter text-text">Extract Telemetry From a Reefer Without Rewriting Your Logbook</h3>
          <p class="text-lg text-muted leading-relaxed mb-6">Many nurses manage supplies throughout the day without realizing how much useful data is stored inside them. A vial address, refrigeration notes, vaccine specifications, or a section from a medical article can quickly become difficult to access later.</p>
          <p class="text-lg text-muted leading-relaxed">Instead of rewriting every log manually, you can use our extract data from medical fleet tool to recover the levels automatically. The system pulls out numbers for you and presents them in an editable dashboard format.</p>
        </section>
      </div>
    `
  }
};

const IndustryDetail = () => {
  const { id } = useParams();
  const industry = industryContent[id];

  useEffect(() => {
    window.scrollTo(0, 0);
    if (industry) {
      document.title = industry.metaTitle;
    }
  }, [id, industry]);

  if (!industry) return (
    <div className="py-40 text-center bg-[#F8FAFC] min-h-screen flex flex-col items-center justify-center gap-6">
      <h2 className="text-4xl font-black text-navy uppercase tracking-tighter">Industry Infrastructure Error</h2>
      <Link to="/" className="bg-primary text-white px-10 py-4 rounded-2xl font-black shadow-xl hover:scale-105 transition-all">Return to Network</Link>
    </div>
  );

  return (
    <div className="bg-white min-h-screen">
      {/* Dynamic Ultra-Premium Hero */}
      <section className="relative h-[60vh] md:h-[80vh] flex items-center overflow-hidden bg-navy">
        <div className="absolute inset-0 z-0">
          <img
            src={industry.heroImg}
            className="w-full h-full object-cover opacity-40 scale-105"
            alt={industry.title}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/60 to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
             <Link to="/" className="inline-flex items-center gap-2 text-primary font-black mb-8 md:mb-12 tracking-widest text-[10px] md:text-xs border-b border-primary pb-1">
                <ArrowLeft size={14} /> BACK TO SECTORS
             </Link>
             <div className="flex items-center gap-4 md:gap-6 mb-6 md:mb-8">
                <div className={`w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center ${industry.color}`}>
                   {industry.icon}
                </div>
                <span className="text-white font-black uppercase tracking-[0.2em] md:tracking-[0.4em] text-[10px] md:text-sm">{industry.subtitle}</span>
             </div>
             <h1 className="text-4xl md:text-9xl font-black text-white leading-[1] tracking-tighter mb-6 md:mb-8 uppercase">
                {industry.title.split(' ')[0]} <br />
                <span className="text-gradient">{industry.title.split(' ').slice(1).join(' ')}</span>
             </h1>
             <p className="text-lg md:text-2xl text-slate-300 max-w-2xl leading-relaxed font-medium">
                {industry.desc}
             </p>
          </motion.div>
        </div>
      </section>

      {/* Authority Stats Strip */}
      <section className="bg-white border-b border-border py-8 md:py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
             {industry.stats.map((stat, i) => (
               <div key={i} className="text-center md:text-left border-l-2 border-primary/20 pl-6 md:pl-8">
                  <div className="text-3xl md:text-5xl font-black text-text mb-1 tracking-tighter">{stat.value}</div>
                  <div className={`text-[10px] md:text-xs font-black uppercase tracking-widest text-muted ${industry.color}`}>{stat.label}</div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Professional SEO Narrative Column */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-20">
            <div className="lg:col-span-8">
              <div className="prose prose-slate prose-xl md:prose-2xl max-w-none prose-headings:font-black prose-headings:text-text prose-p:text-muted prose-p:leading-relaxed prose-strong:text-text">
                <div dangerouslySetInnerHTML={{ __html: industry.detailedSEO }}></div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-40 space-y-12">
                <div className="bg-primary p-8 md:p-12 rounded-[40px] md:rounded-[50px] text-white shadow-2xl relative overflow-hidden group">
                  <div className="relative z-10">
                    <h4 className="text-2xl md:text-3xl font-black mb-6 md:mb-8 uppercase tracking-tighter">Sector Expert</h4>
                    <p className="text-base md:text-lg opacity-80 mb-10 font-medium">Connect with a senior industry architect to optimize your distribution strategy.</p>
                    <button className="w-full bg-white text-primary py-4 md:py-5 rounded-2xl font-black hover:scale-[1.03] transition-all shadow-xl flex items-center justify-center gap-3">
                      Consult Specialist <ArrowRight size={20} />
                    </button>
                  </div>
                  <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>

                <div className="bg-white p-8 md:p-12 rounded-[40px] md:rounded-[50px] border border-border shadow-sm">
                  <h4 className="text-lg md:text-xl font-black mb-8 md:mb-10 uppercase tracking-widest text-text">Sector Metrics</h4>
                  <ul className="space-y-6 md:space-y-8">
                    {[
                      { icon: <TrendingUp className="text-primary" />, label: 'Efficiency Gain', val: '+12.4%' },
                      { icon: <BarChart3 className="text-primary" />, label: 'Data Fidelity', val: '99.9%' },
                      { icon: <Users className="text-primary" />, label: 'Daily Shipments', val: '2k+' }
                    ].map((kpi, i) => (
                      <li key={i} className="flex justify-between items-center group">
                        <div className="flex items-center gap-4">
                          <span className="p-2 md:p-3 bg-slate-50 rounded-xl group-hover:bg-primary/10 transition-colors">{kpi.icon}</span>
                          <span className="font-bold text-muted text-sm md:text-base">{kpi.label}</span>
                        </div>
                        <span className="font-black text-text text-sm md:text-base">{kpi.val}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default IndustryDetail;
