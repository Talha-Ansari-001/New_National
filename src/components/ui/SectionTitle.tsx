import React from 'react';
import { motion } from 'framer-motion';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  badge?: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, centered = true, badge }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className={`mb-16 ${centered ? 'text-center' : 'text-left'}`}
    >
      {badge && (
        <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-black uppercase tracking-widest mb-6">
          {badge}
        </span>
      )}
      <h2 className={`text-4xl md:text-6xl font-black text-slate-900 mb-8 leading-[1.15] tracking-tight ${centered ? 'mx-auto' : ''}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg md:text-xl text-slate-500 font-medium leading-relaxed max-w-2xl ${centered ? 'mx-auto' : 'mx-0'}`}>
          {subtitle}
        </p>
      )}
      <div className={`h-1.5 w-24 bg-primary mt-10 rounded-full ${centered ? 'mx-auto' : ''}`}></div>
    </motion.div>
  );
};

export default SectionTitle;
