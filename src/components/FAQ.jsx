import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, MessageSquare, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: "What is the scope of your nationwide coverage?",
    answer: "SwiftFreight operates a comprehensive logistics network covering all 48 contiguous United States. Our strategic hub placement allows for seamless cross-border operations into Canada and Mexico, ensuring a truly North American distribution infrastructure."
  },
  {
    question: "How is real-time telemetry integrated into my dashboard?",
    answer: "Every shipment is linked to our proprietary IoT-mesh. High-fidelity GPS data, internal trailer temperature, and biometric seal status are fed directly into your client portal via a secure AES-256 encrypted tunnel, updated every 60 seconds."
  },
  {
    question: "What insurance protocols do you follow for high-value cargo?",
    answer: "We provide industry-leading cargo insurance with standard liability coverage up to $250,000 per shipment. For high-value enterprise assets (electronics, industrial machinery), we offer scalable supplemental coverage with zero-deductible options."
  },
  {
    question: "How does the 'Smart-Pooling' LTL consolidation work?",
    answer: "Our Smart-Pooling algorithm analyzes thousands of lanes in real-time to consolidate your freight with other enterprise-grade shipments. This minimizes terminal handling touches and reduces transit variability by up to 25% compared to traditional LTL."
  }
];

const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className={`mb-4 overflow-hidden rounded-[2rem] border transition-all duration-500 ${
      isOpen ? 'bg-white border-primary shadow-premium' : 'bg-slate-50 border-transparent hover:border-border'
    }`}>
      <button
        className="w-full px-8 py-7 flex items-center justify-between text-left group"
        onClick={onClick}
      >
        <span className={`text-lg md:text-xl font-black tracking-tight transition-colors ${
          isOpen ? 'text-primary' : 'text-text group-hover:text-primary'
        }`}>{question}</span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
          isOpen ? 'bg-primary text-white rotate-180' : 'bg-white text-muted group-hover:text-primary'
        }`}>
          {isOpen ? <Minus size={18} /> : <Plus size={18} />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <div className="px-8 pb-8">
               <div className="w-full h-px bg-border mb-6"></div>
               <p className="text-muted text-lg leading-relaxed font-medium">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] -mr-48 -mt-48"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-20">
          {/* Left Column: Narrative */}
          <div className="lg:col-span-5">
            <div className="sticky top-40">
              <span className="text-primary font-black uppercase tracking-[0.3em] text-xs mb-8 block">Inquiry Protocol</span>
              <h2 className="text-5xl md:text-7xl font-black text-text leading-[1] mb-10 tracking-tighter">
                FREQUENTLY <br />
                <span className="text-primary italic font-serif">RESOLVED.</span>
              </h2>
              <p className="text-xl text-muted leading-relaxed mb-12 max-w-sm">
                Access detailed technical insights into our operational standards and logistics infrastructure.
              </p>

              <div className="p-8 bg-[#F8FAFC] rounded-[40px] border border-border flex items-start gap-6 group hover:bg-primary transition-all duration-500 cursor-pointer">
                 <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
                    <MessageSquare size={24} />
                 </div>
                 <div>
                    <h4 className="font-black text-xl mb-1 group-hover:text-white transition-colors">Direct Support?</h4>
                    <p className="text-sm font-bold text-muted group-hover:text-white/70 transition-colors">Our engineering desk is available 24/7 for critical queries.</p>
                 </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive FAQ */}
          <div className="lg:col-span-7">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <FAQItem
                  key={index}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openIndex === index}
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                />
              ))}
            </div>

            <div className="mt-16 flex items-center gap-6 p-8 rounded-[40px] border border-dashed border-border bg-slate-50/50">
               <HelpCircle className="text-primary shrink-0" size={32} />
               <div>
                  <h5 className="font-black text-lg">Still have technical questions?</h5>
                  <p className="text-sm text-muted font-medium">Download our <span className="text-primary font-black cursor-pointer hover:underline uppercase tracking-widest text-[10px]">Full Operational Manifest (PDF)</span> for a deep dive into our fleet specs.</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
