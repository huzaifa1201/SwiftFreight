import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Robert Chen",
    role: "Logistics Manager",
    company: "TechNova Solutions",
    content: "SwiftFreight has transformed our supply chain. Their on-time delivery rate is the best we've experienced in 10 years of business.",
    rating: 5
  },
  {
    name: "Sarah Jenkins",
    role: "Operations Director",
    company: "GreenLeaf Organics",
    content: "The real-time tracking gives us peace of mind. We always know exactly where our perishable goods are during transit.",
    rating: 5
  },
  {
    name: "Michael Ross",
    role: "Founder",
    company: "Ross Manufacturing",
    content: "Responsive customer support and professional drivers. They treat every shipment as if it were their own.",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Client Feedback</h2>
          <h3 className="text-4xl md:text-5xl font-bold">Trusted by Industry Leaders</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div key={index} className="bg-white p-8 rounded-[20px] shadow-sm border border-border relative">
              <Quote className="absolute top-6 right-8 text-primary/10" size={48} />
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-lg text-text mb-8 italic">"{t.content}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center font-bold text-primary">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold">{t.name}</div>
                  <div className="text-sm text-muted">{t.role}, {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
