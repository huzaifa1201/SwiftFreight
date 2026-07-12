import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react';
import BookingModal from './BookingModal';
import PortalModal from './PortalModal';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isPortalOpen, setIsPortalOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navItems = [
    { name: 'Services', href: '/#services' },
    { name: 'Industries', href: '/industries/retail' },
    { name: 'Fleet', href: '/fleet' },
    { name: 'Company', href: '/company' },
  ];

  return (
    <>
      <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
        isScrolled ? 'py-3 md:py-4' : 'py-5 md:py-8'
      }`}>
        <div className="container mx-auto px-4 md:px-6">
          <div className={`glass-effect rounded-2xl md:rounded-[2rem] px-4 md:px-8 py-3 md:py-4 flex items-center justify-between shadow-premium transition-all ${
            isScrolled ? 'bg-white/80' : 'bg-white/10 md:bg-transparent border-white/10 md:border-transparent'
          }`}>
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 md:gap-3 group cursor-pointer shrink-0">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded-lg md:rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20 rotate-0 group-hover:rotate-12 transition-transform">
                <span className="text-lg md:text-xl font-black italic">S</span>
              </div>
              <span className={`text-xl md:text-2xl font-black tracking-tighter transition-colors ${isScrolled ? 'text-text' : 'text-white md:text-text'}`}>
                SwiftFreight
              </span>
            </Link>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-10">
              {navItems.map((item) => (
                item.href.startsWith('/#') ? (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`text-sm font-bold flex items-center gap-1.5 transition-colors group ${
                      isScrolled ? 'text-text/70 hover:text-primary' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {item.name}
                    <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />
                  </a>
                ) : (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`text-sm font-bold flex items-center gap-1.5 transition-colors group ${
                      isScrolled ? 'text-text/70 hover:text-primary' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {item.name}
                    <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />
                  </Link>
                )
              ))}
            </div>

            {/* Action Buttons */}
            <div className="hidden lg:flex items-center gap-6">
              <button
                onClick={() => setIsPortalOpen(true)}
                className={`text-sm font-bold transition-colors ${
                isScrolled ? 'text-text hover:text-primary' : 'text-white hover:text-primary'
              }`}>
                Client Portal
              </button>
              <button
                onClick={() => setIsBookingOpen(true)}
                className="bg-primary text-white px-7 py-3 rounded-2xl text-sm font-black hover:shadow-xl hover:shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
              >
                Book a Shipment
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Mobile Toggle */}
            <button
              className={`lg:hidden w-10 h-10 flex items-center justify-center transition-colors ${
                isScrolled ? 'text-text' : 'text-white md:text-text'
              }`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} md={28} /> : <Menu size={24} md={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full px-4 pt-2 lg:hidden"
            >
              <div className="bg-white rounded-3xl p-6 shadow-2xl border border-border">
                <div className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    item.href.startsWith('/#') ? (
                      <a key={item.name} href={item.href} className="text-lg font-black text-text border-b border-border/50 pb-3">{item.name}</a>
                    ) : (
                      <Link key={item.name} to={item.href} className="text-lg font-black text-text border-b border-border/50 pb-3">{item.name}</Link>
                    )
                  ))}
                  <div className="pt-2 flex flex-col gap-3">
                    <button
                      onClick={() => { setIsPortalOpen(true); setMobileMenuOpen(false); }}
                      className="w-full bg-slate-100 text-text py-4 rounded-2xl font-bold"
                    >
                      Client Portal
                    </button>
                    <button
                      onClick={() => { setIsBookingOpen(true); setMobileMenuOpen(false); }}
                      className="w-full bg-primary text-white py-4 rounded-2xl font-black flex items-center justify-center gap-3"
                    >
                      Book a Shipment <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      <PortalModal isOpen={isPortalOpen} onClose={() => setIsPortalOpen(false)} />
    </>
  );
};

export default Navbar;
