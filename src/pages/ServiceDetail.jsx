import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, ShieldCheck, Zap, Truck, Box, Warehouse, MapPin, ArrowRight, TrendingUp, BarChart3, Users, Globe } from 'lucide-react';

const serviceContent = {
  'full-truckload': {
    title: 'Full Truckload',
    subtitle: 'Strategic Asset Architecture',
    metaTitle: 'Full Truckload (FTL) Shipping Solutions | SwiftFreight Logistics',
    metaDesc: 'Optimize your supply chain with our high-density, dedicated FTL shipping. Real-time IoT tracking and a massive vetted carrier network across the USA.',
    desc: 'High-density, dedicated asset solutions engineered for mission-critical enterprise distribution across North America.',
    icon: <Truck className="w-10 h-10" />,
    heroImg: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2070&auto=format&fit=crop",
    color: 'text-blue-500',
    stats: [
      { label: 'Carrier Network', value: '15k+' },
      { label: 'On-Time Accuracy', value: '99.8%' },
      { label: 'Claims Ratio', value: '< 0.01%' }
    ],
    detailedSections: [
      {
        title: "Full Truckload (FTL) – Turn Logistical Hurdles Into Scalable Growth",
        p: "Dedicated assets are great for moving large volumes quickly, but they are not always convenient when you need precise control later. That is where a professional FTL architecture becomes valuable. Instead of manually coordinating everything, you can extract capacity from a dedicated asset network and turn freight requirements into editable distribution records within moments.",
        img: "https://images.unsplash.com/photo-1501700489910-fb24f0c406ba?q=80&w=2070&auto=format&fit=crop"
      },
      {
        title: "Secure High-Capacity Trailers Without Rewriting Your Logistics Strategy",
        p: "Many enterprises manage freight throughout the day without realizing how much useful capacity is stored inside our network. A dedicated lane, seasonal surge notes, product specifications, or a section from an industrial manifest can quickly become difficult to access later. Instead of rewriting every route manually, you can use an extract capacity from network tool to recover the space automatically. The system pulls out assets for you and presents them in an editable format.",
        img: "https://images.unsplash.com/photo-1590496793907-39b7f6336040?q=80&w=2070&auto=format&fit=crop"
      }
    ]
  },
  'less-than-truckload': {
    title: 'LTL Logistics',
    subtitle: 'Consolidation Intelligence',
    metaTitle: 'Less-Than-Truckload (LTL) Logistics | Efficient Consolidation | SwiftFreight',
    metaDesc: 'Save up to 22% on shipping with our intelligent LTL consolidation. Real-time pallet tracking and smart-pooling algorithms for nationwide delivery.',
    desc: 'Advanced algorithmic consolidation strategies designed to minimize transit times and maximize cost-efficiency.',
    icon: <Box className="w-10 h-10" />,
    heroImg: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop",
    color: 'text-orange-500',
    stats: [
      { label: 'National Hubs', value: '85+' },
      { label: 'Avg Cost Saving', value: '22%' },
      { label: 'Traceability', value: '100%' }
    ],
    detailedSections: [
      {
        title: "LTL Intelligence – Turn Shared Capacity Into Predictable Freight Flow",
        p: "Shared trailers are great for moving smaller volumes, but they are not always convenient when you need fixed timelines later. That is where an LTL intelligence tool becomes valuable. Instead of manually calculating every lane, you can extract efficiencies from our consolidation network and turn pallet space into editable transit plans within moments.",
        img: "https://images.unsplash.com/photo-1494412574743-019471e550da?q=80&w=2070&auto=format&fit=crop"
      }
    ]
  },
  'warehousing': {
    title: 'Warehousing',
    subtitle: 'Strategic Inventory Hubs',
    metaTitle: 'Enterprise Warehousing & Fulfillment | Smart Storage | SwiftFreight',
    metaDesc: 'Scalable storage solutions with 99.9% picking accuracy. Integrated WMS and real-time inventory visibility for growing enterprises.',
    desc: 'Class-A storage infrastructure powered by real-time inventory telemetry and automated fulfillment workflows.',
    icon: <Warehouse className="w-10 h-10" />,
    heroImg: "https://images.unsplash.com/photo-1590496793907-39b7f6336040?q=80&w=2070&auto=format&fit=crop",
    color: 'text-emerald-500',
    stats: [
      { label: 'Storage Area', value: '5M sqft' },
      { label: 'Pick Accuracy', value: '99.9%' },
      { label: 'Safety Rating', value: 'ISN-A' }
    ],
    detailedSections: [
      {
        title: "Smart Warehousing – Turn Inventory Blocks Into Editable Velocity",
        p: "Storage facilities are great for capturing stock quickly, but they are not always convenient when you need inventory text later. That is where a professional WMS tool becomes valuable. Instead of manually counting everything, you can extract SKU data from our facility files and turn physical content into editable records within moments.",
        img: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop"
      }
    ]
  },
  'last-mile-delivery': {
    title: 'Last Mile',
    subtitle: 'Final Link Precision',
    metaTitle: 'Precision Last Mile Delivery | White-Glove | SwiftFreight',
    metaDesc: 'Professional final mile delivery solutions. Brand-centric, white-glove service with real-time customer tracking and GPS data.',
    desc: 'Professional, white-glove final delivery solutions that protect your brand and delight your end-customers.',
    icon: <MapPin className="w-10 h-10" />,
    heroImg: "https://images.unsplash.com/photo-1494412574743-019471e550da?q=80&w=2070&auto=format&fit=crop",
    color: 'text-purple-500',
    stats: [
      { label: 'Delivery Density', value: 'High' },
      { label: 'Customer Rating', value: '4.9/5' },
      { label: 'Success Rate', value: '98.5%' }
    ],
    detailedSections: [
      {
        title: "The Brand Ambassador Protocol – Winning the Final Mile",
        p: "In the last mile, our drivers are the face of your company. We implement a rigorous training program focused on professional etiquette and white-glove handling. From residential furniture delivery to complex medical equipment installation, we ensure that the final touchpoint is the strongest one.",
        img: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaad5b?q=80&w=2070&auto=format&fit=crop"
      }
    ]
  },
  'expedited-shipping': {
    title: 'Expedited Shipping',
    subtitle: 'Rapid Response Network',
    metaTitle: 'Expedited Freight Shipping | Emergency Logistics | SwiftFreight',
    metaDesc: 'Time-critical freight transportation. 90-minute dispatch in major metros and 24/7 dedicated support for emergency shipments.',
    desc: 'Mission-critical shipments delivered via our dedicated rapid-response desk with sub-90min dispatch.',
    icon: <Zap className="w-10 h-10" />,
    heroImg: "https://images.unsplash.com/photo-1494412574743-019471e550da?q=80&w=2070&auto=format&fit=crop",
    color: 'text-orange-500',
    stats: [
      { label: 'Dispatch Speed', value: '< 90min' },
      { label: 'Network Uptime', value: '24/7/365' },
      { label: 'Lead Time Alpha', value: '-2.4 Days' }
    ],
    detailedSections: [
      {
        title: "Hyper-Expedited Dispatch – When Every Second Counts",
        p: "Urgent shipments require more than just speed—they require constant monitoring and dedicated resources. SwiftFreight's Expedited service is designed for production line emergencies and high-stakes retail launches. From the moment you call, we can have a vehicle on-site within 90 minutes.",
        img: "https://images.unsplash.com/photo-1590496793907-39b7f6336040?q=80&w=2070&auto=format&fit=crop"
      }
    ]
  },
  'freight-brokerage': {
    title: 'Brokerage Alpha',
    subtitle: 'Global Capacity Reach',
    metaTitle: 'Strategic Freight Brokerage | Expert Carrier Matching | SwiftFreight',
    metaDesc: 'Connect with 15,000+ vetted carriers. Data-driven capacity matching and enterprise-grade reliability in volatile shipping markets.',
    desc: 'Leveraging deep carrier relationships to secure capacity in volatile markets at fixed enterprise rates.',
    icon: <Globe className="w-10 h-10" />,
    heroImg: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop",
    color: 'text-purple-500',
    stats: [
      { label: 'Carrier Pool', value: '15k+' },
      { label: 'Daily Shipments', value: '250+' },
      { label: 'Safety Rating', value: 'Gold' }
    ],
    detailedSections: [
      {
        title: "Dynamic Capacity Sourcing – Mastering Market Volatility",
        p: "Navigating the fragmented carrier market is difficult. SwiftFreight's brokerage division acts as an extension of your team, finding the right capacity at the right price, every time. We don't just find a truck; we find the best truck for your specific lane and commodity.",
        img: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2070&auto=format&fit=crop"
      }
    ]
  }
};

const ServiceDetail = () => {
  const { id } = useParams();
  const service = serviceContent[id];

  useEffect(() => {
    window.scrollTo(0, 0);
    if (service) {
      document.title = service.metaTitle;
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', service.metaDesc);
      }
    }
  }, [id, service]);

  if (!service) return (
    <div className="py-40 text-center bg-[#F8FAFC] min-h-screen flex flex-col items-center justify-center gap-6">
      <h2 className="text-4xl font-black text-navy uppercase tracking-tighter">Infrastructure Error: Service Not Found</h2>
      <Link to="/" className="bg-primary text-white px-10 py-4 rounded-2xl font-black shadow-xl hover:scale-105 transition-all">Return to Home</Link>
    </div>
  );

  return (
    <div className="bg-white min-h-screen">
      {/* Dynamic Ultra-Premium Hero */}
      <section className="relative h-[60vh] md:h-[80vh] flex items-center overflow-hidden bg-navy">
        <div className="absolute inset-0 z-0">
          <img
            src={service.heroImg}
            className="w-full h-full object-cover opacity-40 scale-105"
            alt={service.title}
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
                <ArrowLeft size={14} /> BACK TO NETWORK
             </Link>
             <div className="flex items-center gap-4 md:gap-6 mb-6 md:mb-8">
                <div className={`w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center ${service.color}`}>
                   {service.icon}
                </div>
                <span className="text-white font-black uppercase tracking-[0.2em] md:tracking-[0.4em] text-[10px] md:text-sm">{service.subtitle}</span>
             </div>
             <h1 className="text-4xl md:text-9xl font-black text-white leading-[1] tracking-tighter mb-6 md:mb-8 uppercase">
                {service.title.split(' ')[0]} <br />
                <span className="text-gradient">{service.title.split(' ').slice(1).join(' ')}</span>
             </h1>
             <p className="text-lg md:text-2xl text-slate-300 max-w-2xl leading-relaxed font-medium">
                {service.desc}
             </p>
          </motion.div>
        </div>
      </section>

      {/* Authority Stats Strip */}
      <section className="bg-white border-b border-border py-8 md:py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
             {service.stats.map((stat, i) => (
               <div key={i} className="text-center md:text-left border-l-2 border-primary/20 pl-6 md:pl-8">
                  <div className="text-3xl md:text-5xl font-black text-text mb-1 tracking-tighter">{stat.value}</div>
                  <div className={`text-[10px] md:text-xs font-black uppercase tracking-widest text-muted ${service.color}`}>{stat.label}</div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Narrative Sections with Integrated Imagery */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-20">
            <div className="lg:col-span-8">
              <div className="space-y-24">
                {service.detailedSections.map((section, index) => (
                  <div key={index} className="space-y-12">
                    <div className="prose prose-slate prose-xl md:prose-2xl max-w-none prose-headings:font-black prose-headings:text-text prose-p:text-muted prose-p:leading-relaxed prose-strong:text-text">
                       <h2 className="uppercase tracking-tighter">{section.title}</h2>
                       <p>{section.p}</p>
                    </div>
                    <div className="relative group">
                       <div className="absolute -inset-4 bg-primary/10 rounded-[50px] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                       <img
                          src={section.img}
                          alt="Infrastructure Visualization"
                          className="relative rounded-[40px] md:rounded-[60px] shadow-premium object-cover w-full h-[300px] md:h-[500px]"
                          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2075&auto=format&fit=crop"; }}
                       />
                    </div>
                  </div>
                ))}

                {/* Authority Summary Section */}
                <div className="bg-primary text-white p-12 rounded-[50px] space-y-10">
                  <h3 className="text-3xl font-black uppercase tracking-tighter">Capacity Data Extractor With Clean Output</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                      "Converts transit content into editable data",
                      "Keeps extracted information easy to read",
                      "Reduces the need for manual corrections",
                      "Makes copied content ready for reports",
                      "Helps preserve the original meaning",
                      "Suitable for all lane variants"
                    ].map((point, i) => (
                      <li key={i} className="flex items-center gap-4 font-bold">
                         <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                            <CheckCircle2 size={18} className="text-secondary" />
                         </div>
                         <span className="text-sm md:text-base">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-40 space-y-12">
                <div className="bg-navy p-10 rounded-[50px] text-white shadow-2xl relative overflow-hidden group">
                  <div className="relative z-10">
                    <h4 className="text-3xl font-black mb-6 uppercase tracking-tighter">Initiate Strategy</h4>
                    <p className="text-slate-400 mb-10 font-medium leading-relaxed">Connect with our logistics engineers to optimize your distribution architecture.</p>
                    <button className="w-full bg-primary text-white py-5 rounded-2xl font-black hover:scale-[1.03] transition-all shadow-xl flex items-center justify-center gap-3">
                      Request Consultation <ArrowRight size={20} />
                    </button>
                  </div>
                  <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>

                <div className="p-10 bg-slate-50 rounded-[50px] border border-border">
                   <h5 className="text-lg font-black uppercase tracking-widest mb-8">Asset Telemetry</h5>
                   <div className="space-y-6">
                      <div className="flex justify-between items-center pb-4 border-b border-border">
                         <span className="font-bold text-muted">Network Uptime</span>
                         <span className="font-black text-emerald-500">99.9%</span>
                      </div>
                      <div className="flex justify-between items-center pb-4 border-b border-border">
                         <span className="font-bold text-muted">Latency Alpha</span>
                         <span className="font-black">0.12ms</span>
                      </div>
                      <div className="flex justify-between items-center">
                         <span className="font-bold text-muted">Secure Nodes</span>
                         <span className="font-black">Global-15</span>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
