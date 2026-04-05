import React from 'react';
import { motion } from 'framer-motion';
import { SCHOOL_DATA } from '../../data/content';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-900">
      {/* Background Overlay with Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-transparent z-10"></div>
      
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 scale-105 animate-slow-zoom opacity-60"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1577891726595-7246ec762d2d?auto=format&fit=crop&q=80&w=2000")' }}
      ></div>

      <div className="container-custom relative z-20 px-6">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block px-4 py-2 bg-primary/20 text-primary border border-primary/30 rounded-full text-sm font-bold mb-6 tracking-wide backdrop-blur-sm"
            >
              {SCHOOL_DATA.admissionsTagline}
            </motion.span>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white mb-6 leading-[1.05]">
              {SCHOOL_DATA.tagline}
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-200 mb-8 leading-relaxed max-w-2xl font-medium">
              Empowering students from KG to 10th Standard with academic excellence and moral values in Bhiwandi.
            </p>

            <div className="flex flex-wrap items-center gap-6 mb-12 py-4 px-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md w-fit">
              <span className="text-primary font-bold hidden md:block">Trust Highlights:</span>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {SCHOOL_DATA.trustLine.split('|').map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-white font-semibold">
                    <CheckCircle2 size={20} className="text-primary" />
                    <span>{item.trim().replace('✔ ', '')}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-5">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#admissions" 
                className="bg-primary hover:bg-emerald-600 text-white font-bold py-4 px-10 rounded-xl flex items-center gap-2 transition-all shadow-xl shadow-primary/25 text-lg"
              >
                Apply Now <ArrowRight size={22} />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact" 
                className="bg-white/10 hover:bg-white/20 text-white font-bold py-4 px-10 rounded-xl border border-white/20 backdrop-blur-sm transition-all text-lg"
              >
                Contact Us
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }} 
        transition={{ delay: 1.5, repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:block"
      >
        <div className="w-7 h-12 border-2 border-white/20 rounded-full flex justify-center p-2 backdrop-blur-sm">
          <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
