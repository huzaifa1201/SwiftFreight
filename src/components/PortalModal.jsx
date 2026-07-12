import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, ShieldCheck, ArrowRight, User } from 'lucide-react';

const PortalModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-navy/95 backdrop-blur-xl"
        ></motion.div>

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="relative w-full max-w-md bg-white rounded-[40px] shadow-2xl p-10 md:p-12 text-center"
        >
          <button onClick={onClose} className="absolute top-8 right-8 text-muted hover:text-text">
            <X size={24} />
          </button>

          <div className="w-20 h-20 bg-primary/10 text-primary rounded-3xl flex items-center justify-center mx-auto mb-8">
             <Lock size={32} />
          </div>

          <h3 className="text-3xl font-black mb-4 tracking-tighter uppercase">Client Ecosystem</h3>
          <p className="text-muted font-medium mb-10 leading-relaxed">Access your real-time telemetry, digital manifests, and enterprise billing infrastructure.</p>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Portal login simulated.'); onClose(); }}>
             <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                <input type="text" className="w-full bg-slate-50 border border-border rounded-xl px-12 py-4 focus:border-primary outline-none font-bold" placeholder="Ecosystem ID" />
             </div>
             <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                <input type="password" className="w-full bg-slate-50 border border-border rounded-xl px-12 py-4 focus:border-primary outline-none font-bold" placeholder="Access Key" />
             </div>

             <button type="submit" className="w-full bg-primary text-white py-5 rounded-2xl font-black text-lg shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-3">
                Secure Login <ArrowRight size={20} />
             </button>
          </form>

          <div className="mt-10 flex items-center justify-center gap-2 text-xs font-black uppercase tracking-widest text-emerald-500">
             <ShieldCheck size={16} /> AES-256 Encrypted Tunnel
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default PortalModal;
