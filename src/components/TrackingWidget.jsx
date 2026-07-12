import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Package, MapPin, CheckCircle2, Clock, X } from 'lucide-react';

const TrackingWidget = () => {
  const [trackingId, setTrackingId] = useState('');
  const [isTracking, setIsTracking] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const handleTrack = (e) => {
    e.preventDefault();
    if (!trackingId) return;
    setIsTracking(true);
    setTimeout(() => {
      setIsTracking(false);
      setShowResult(true);
    }, 1500);
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-12 relative z-30">
      <form onSubmit={handleTrack} className="flex p-2 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl">
        <div className="flex-1 flex items-center px-4 gap-3">
          <Package className="text-primary shrink-0" size={20} />
          <input
            type="text"
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
            placeholder="Enter Manifest ID (e.g. SW-90210)"
            className="w-full bg-transparent border-none outline-none text-white font-bold placeholder:text-slate-400"
          />
        </div>
        <button
          type="submit"
          disabled={isTracking}
          className="bg-primary text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs flex items-center gap-2 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
        >
          {isTracking ? 'Analyzing...' : <>Track <Search size={16} /></>}
        </button>
      </form>

      <AnimatePresence>
        {showResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute top-full left-0 w-full mt-4 bg-white rounded-3xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] p-8 text-text overflow-hidden"
          >
             <button onClick={() => setShowResult(false)} className="absolute top-4 right-4 text-muted hover:text-text"><X size={20}/></button>
             <div className="flex justify-between items-start mb-8">
                <div>
                   <div className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">Active Shipment</div>
                   <h4 className="text-2xl font-black tracking-tighter uppercase">{trackingId}</h4>
                </div>
                <div className="px-3 py-1 bg-emerald-100 text-emerald-600 rounded-full text-[10px] font-black uppercase">In Transit</div>
             </div>

             <div className="space-y-6 relative">
                {/* Vertical Line */}
                <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-slate-100"></div>

                <div className="flex gap-6 relative z-10">
                   <div className="w-6 h-6 rounded-full bg-emerald-500 border-4 border-white shadow-sm shrink-0"></div>
                   <div>
                      <div className="font-black text-sm uppercase">Origin: Chicago Hub</div>
                      <div className="text-xs text-muted font-bold">Departure Verified: 10:45 AM</div>
                   </div>
                </div>
                <div className="flex gap-6 relative z-10">
                   <div className="w-6 h-6 rounded-full bg-primary border-4 border-white shadow-sm shrink-0 animate-pulse"></div>
                   <div>
                      <div className="font-black text-sm uppercase">Current: St. Louis Terminal</div>
                      <div className="text-xs text-primary font-bold">Scanning & Sorting Intelligence</div>
                   </div>
                </div>
                <div className="flex gap-6 relative z-10 opacity-30">
                   <div className="w-6 h-6 rounded-full bg-slate-300 border-4 border-white shadow-sm shrink-0"></div>
                   <div>
                      <div className="font-black text-sm uppercase">Dest: Los Angeles</div>
                      <div className="text-xs text-muted font-bold">ETA: Oct 24, 04:00 PM</div>
                   </div>
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TrackingWidget;
