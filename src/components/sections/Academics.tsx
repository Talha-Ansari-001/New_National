import React from 'react';
import { motion } from 'framer-motion';
import { SCHOOL_DATA } from '../../data/content';
import SectionTitle from '../ui/SectionTitle';
import { CheckCircle2, Baby, BookOpen, GraduationCap } from 'lucide-react';

const iconMap = {
  Baby: Baby,
  BookOpen: BookOpen,
  GraduationCap: GraduationCap
};

const Academics: React.FC = () => {
  return (
    <section id="academics" className="section-padding bg-white relative overflow-hidden">
      <div className="container-custom">
        <SectionTitle 
          title="Our Academic Programs" 
          subtitle="Comprehensive education tailored for every growth stage, from early childhood to secondary graduation." 
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          {SCHOOL_DATA.academics.map((item, idx) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="flex flex-col h-full group"
              >
                <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-lg hover:shadow-2xl hover:border-primary/30 transition-all duration-500 flex flex-col h-full relative overflow-hidden">
                  {/* Background Decoration */}
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full group-hover:bg-primary/10 transition-colors duration-500"></div>
                  
                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform duration-500">
                      <Icon size={32} />
                    </div>
                    
                    <span className="inline-block px-4 py-1.5 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-widest mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      Standard Section
                    </span>
                    
                    <h3 className="text-3xl font-extrabold text-slate-900 mb-6 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    
                    <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                      {item.description}
                    </p>
                    
                    <ul className="space-y-4 mb-10">
                      {item.highlights.map((highlight, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-3 text-slate-700">
                          <CheckCircle2 className="text-primary mt-1 shrink-0" size={20} />
                          <span className="font-semibold leading-tight">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="mt-auto pt-6 border-t border-slate-100">
                    <a 
                      href="#contact" 
                      className="inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all"
                    >
                      Inquire for {item.title} <CheckCircle2 size={18} />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      
      {/* Decorative background shapes */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[30rem] h-[30rem] bg-primary/5 rounded-full blur-[100px] -z-10"></div>
    </section>
  );
};

export default Academics;
