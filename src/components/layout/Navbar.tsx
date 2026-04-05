import React, { useState, useEffect } from 'react';
import { Menu, X, GraduationCap, Phone } from 'lucide-react';
import { SCHOOL_DATA } from '../../data/content';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Academics', href: '#academics' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Admissions', href: '#admissions' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-500 ${isScrolled ? 'bg-white shadow-xl py-3' : 'bg-transparent py-6 text-white'}`}>
      <div className="container-custom flex justify-between items-center px-6">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className={`p-2 rounded-xl transition-colors ${isScrolled ? 'bg-primary/10 text-primary' : 'bg-white/20 text-white'}`}>
            <GraduationCap size={32} />
          </div>
          <div className="flex flex-col">
            <span className={`font-black text-xl md:text-2xl leading-none transition-colors ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
              New National
            </span>
            <span className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-colors ${isScrolled ? 'text-primary' : 'text-white/70'}`}>
              Urdu High School
            </span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-10">
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className={`font-bold text-sm uppercase tracking-wider transition-all hover:text-primary relative group ${isScrolled ? 'text-slate-600' : 'text-white/90'}`}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>
          
          <div className="h-8 w-px bg-slate-200/20 mx-2"></div>
          
          <div className="flex items-center gap-6">
            <a href={`tel:${SCHOOL_DATA.phone}`} className={`flex items-center gap-2 font-black text-sm ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
              <Phone size={18} className="text-primary" />
              +91 {SCHOOL_DATA.phone}
            </a>
            <a 
              href="#admissions" 
              className="bg-primary hover:bg-emerald-600 text-white px-8 py-3 rounded-xl font-black text-sm uppercase tracking-widest transition-all shadow-lg shadow-primary/20 transform hover:-translate-y-1"
            >
              Apply Now
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`lg:hidden p-2 rounded-lg transition-colors ${isScrolled ? 'text-slate-900 hover:bg-slate-100' : 'text-white hover:bg-white/10'}`} 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-white shadow-2xl lg:hidden overflow-hidden border-t border-slate-100"
          >
            <div className="flex flex-col p-8 gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-slate-600 font-black text-xl hover:text-primary transition-colors py-2 border-b border-slate-50"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="flex flex-col gap-4 pt-4">
                <a href={`tel:${SCHOOL_DATA.phone}`} className="flex items-center justify-center gap-3 font-black text-slate-900 p-4 bg-slate-50 rounded-2xl">
                  <Phone size={20} className="text-primary" />
                  +91 {SCHOOL_DATA.phone}
                </a>
                <a 
                  href="#admissions" 
                  className="bg-primary text-white text-center py-5 rounded-2xl font-black text-lg uppercase tracking-widest"
                  onClick={() => setIsOpen(false)}
                >
                  Apply Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
