import React from 'react';
import { motion } from 'framer-motion';
import { SCHOOL_DATA } from '../../data/content';
import SectionTitle from '../ui/SectionTitle';
import { Monitor, Beaker, Laptop, Book, Trophy, ShieldCheck } from 'lucide-react';

const iconMap = {
  Monitor: Monitor,
  Beaker: Beaker,
  Laptop: Laptop,
  Book: Book,
  Trophy: Trophy,
  ShieldCheck: ShieldCheck
};

const Facilities: React.FC = () => {
  return (
    <section id="facilities" className="section-padding bg-slate-50 relative overflow-hidden">
      <div className="container-custom">
        <SectionTitle 
          title="Campus Facilities" 
          subtitle="Modern infrastructure designed to provide a rich and practical learning experience for every student."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {SCHOOL_DATA.facilities.map((facility, index) => {
            const Icon = iconMap[facility.icon as keyof typeof iconMap];
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ y: -12 }}
                className="group bg-white p-10 rounded-3xl border border-slate-200 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-300 transform group-hover:rotate-6">
                  <Icon size={36} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors">
                  {facility.title}
                </h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {facility.description || "State-of-the-art facilities designed to enhance learning and practical experience."}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
      
      {/* Background Decorative patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10 -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl -z-10 translate-y-1/2 -translate-x-1/2"></div>
    </section>
  );
};

export default Facilities;
