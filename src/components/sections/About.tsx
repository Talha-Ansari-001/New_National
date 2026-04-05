import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import { SCHOOL_DATA } from '../../data/content';
import { Award, Shield, Users, Heart } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    { icon: <Award size={32} />, title: "Academic Excellence", desc: "Our rigorous curriculum is designed to challenge and inspire students towards mastery." },
    { icon: <Shield size={32} />, title: "Focus on Discipline", desc: "We cultivate a respectful and disciplined atmosphere for focused learning." },
    { icon: <Heart size={32} />, title: "Moral Values", desc: "Integrating character building and ethics into every aspect of our education." },
    { icon: <Users size={32} />, title: "Safe Environment", desc: "A supportive, secure campus where every child feels valued and protected." }
  ];

  return (
    <>
      {/* About Section */}
      <section id="about" className="section-padding bg-white overflow-hidden">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1523050853063-bd80e295ce7f?auto=format&fit=crop&q=80&w=1200" 
                  alt="School Campus" 
                  className="w-full h-auto object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl z-0"></div>
              <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-secondary/10 rounded-full blur-3xl z-0"></div>
              <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 20 }}
                viewport={{ once: true }}
                className="absolute -bottom-8 -left-8 bg-white p-8 rounded-[2.5rem] shadow-2xl z-20 border border-slate-100 flex flex-col items-center justify-center min-w-[180px] group hover:scale-105 transition-transform duration-300"
              >
                <p className="text-6xl font-black text-primary leading-none mb-2">20+</p>
                <div className="h-1 w-12 bg-secondary/30 mb-3 rounded-full"></div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] text-center leading-tight">
                  Years of<br/>Excellence
                </p>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <SectionTitle 
                title="Building a Legacy of Excellence in Bhiwandi" 
                subtitle={`For years, ${SCHOOL_DATA.name} has been a cornerstone of quality education in Santinagar. We are committed to nurturing the potential of every student through holistic development.`}
                centered={false}
              />
              
              <div className="space-y-6 mt-10">
                <p className="text-lg text-slate-600 leading-relaxed">
                  Our mission is to provide an environment that fosters curiosity, discipline, and academic success. We believe that every child deserves a safe place to learn and grow into a responsible citizen of tomorrow.
                </p>
                <div className="flex gap-4 pt-4">
                  <div className="flex -space-x-4">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="w-12 h-12 rounded-full border-4 border-white overflow-hidden bg-slate-200">
                        <img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" />
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-sm font-bold text-slate-900">Trusted by 500+ Parents</p>
                    <p className="text-xs text-slate-500">Across Bhiwandi & Surroundings</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding bg-slate-50 relative overflow-hidden">
        <div className="container-custom">
          <SectionTitle 
            title="Why Choose Our School?" 
            subtitle="We provide a unique learning experience that combines modern pedagogy with traditional values."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl border border-slate-100 shadow-lg hover:shadow-2xl transition-all group"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h4>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
