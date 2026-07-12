import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Truck, MapPin, Package, Calendar } from 'lucide-react';

const BookingModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-navy/90 backdrop-blur-md"
        ></motion.div>

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-4xl bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col lg:flex-row"
        >
          {/* Left Side - Info */}
          <div className="lg:w-1/3 bg-primary p-8 md:p-12 text-white relative overflow-hidden">
             <div className="relative z-10">
                <h3 className="text-3xl font-black mb-6 uppercase tracking-tighter">Secure Your <br />Capacity.</h3>
                <p className="text-blue-100 mb-10 font-medium">Fill out the digital manifest to receive an instant technical brief and pricing.</p>

                <div className="space-y-6">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center"><Truck size={20}/></div>
                      <span className="font-bold text-sm">Real-time Dispatch</span>
                   </div>
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center"><Package size={20}/></div>
                      <span className="font-bold text-sm">Smart Consolidation</span>
                   </div>
                </div>
             </div>
             <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
          </div>

          {/* Right Side - Form */}
          <div className="lg:w-2/3 p-8 md:p-12 max-h-[80vh] overflow-y-auto">
             <button onClick={onClose} className="absolute top-8 right-8 text-muted hover:text-text transition-colors">
                <X size={28} />
             </button>

             <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); alert('Booking Request Sent Successfully!'); onClose(); }}>
                <div className="grid md:grid-cols-2 gap-8">
                   <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-primary">Full Name</label>
                      <input type="text" required className="w-full bg-slate-50 border border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-all font-bold" placeholder="John Doe" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-primary">Corporate Email</label>
                      <input type="email" required className="w-full bg-slate-50 border border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-all font-bold" placeholder="john@enterprise.com" />
                   </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                   <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-primary">Origin Zip Code</label>
                      <div className="relative">
                         <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                         <input type="text" required className="w-full bg-slate-50 border border-border rounded-xl px-12 py-3 focus:border-primary outline-none transition-all font-bold" placeholder="60601" />
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-primary">Destination Zip Code</label>
                      <div className="relative">
                         <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                         <input type="text" required className="w-full bg-slate-50 border border-border rounded-xl px-12 py-3 focus:border-primary outline-none transition-all font-bold" placeholder="90210" />
                      </div>
                   </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                   <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-primary">Shipment Type</label>
                      <select className="w-full bg-slate-50 border border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-all font-bold appearance-none">
                         <option>Full Truckload (FTL)</option>
                         <option>Less Than Truckload (LTL)</option>
                         <option>Expedited Critical</option>
                         <option>White-Glove Delivery</option>
                      </select>
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-widest text-primary">Preferred Date</label>
                      <div className="relative">
                         <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                         <input type="date" required className="w-full bg-slate-50 border border-border rounded-xl px-12 py-3 focus:border-primary outline-none transition-all font-bold" />
                      </div>
                   </div>
                </div>

                <button type="submit" className="w-full bg-primary text-white py-5 rounded-2xl font-black text-xl shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-3">
                   Request Capacity <Send size={20} />
                </button>
             </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default BookingModal;
