import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SCHOOL_DATA } from '../../data/content';
import { Send, PhoneCall, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';

const steps = [
  { title: "Fill Form", desc: "Complete our online inquiry form or visit the school office.", icon: "01" },
  { title: "Visit School", desc: "Schedule a campus tour and meet our expert educators.", icon: "02" },
  { title: "Confirm", desc: "Submit documentation and secure your child's seat.", icon: "03" }
];

const AdmissionSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you! Our admission counselor will contact you shortly.');
    setFormData({ name: '', phone: '', message: '' });
  };

  return (
    <section id="admissions" className="section-padding bg-slate-900 text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-[80px]"></div>

      <div className="container-custom relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 text-primary border border-primary/30 rounded-full text-sm font-bold mb-6">
              <Sparkles size={16} />
              Limited Seats Available for 2026-27
            </div>
            
            <h2 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">
              Start Your Child's <span className="text-primary">Journey</span> with Us
            </h2>
            
            <p className="text-xl text-slate-400 mb-12 leading-relaxed">
              We make the admission process seamless and supportive. Join a community dedicated to academic excellence and moral growth.
            </p>

            <div className="space-y-8 mb-12">
              {steps.map((step, idx) => (
                <div key={idx} className="flex gap-6 group">
                  <div className="w-14 h-14 shrink-0 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-primary font-black text-xl group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {step.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">{step.title}</h4>
                    <p className="text-slate-400 text-lg leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
               <a 
                href={`https://wa.me/${SCHOOL_DATA.whatsapp}`}
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-primary hover:bg-emerald-600 text-white font-extrabold py-5 px-10 rounded-2xl transition-all shadow-xl shadow-primary/20 text-lg"
              >
                Apply via WhatsApp <ArrowRight size={22} />
              </a>
              <div className="flex items-center gap-4 px-6 py-4 bg-white/5 border border-white/10 rounded-2xl">
                <PhoneCall className="text-primary" />
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Call Office</p>
                  <p className="text-white font-bold">+91 {SCHOOL_DATA.phone}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:w-1/2 w-full"
          >
            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative">
              <h3 className="text-3xl font-black text-slate-900 mb-2 text-center">Inquire Now</h3>
              <p className="text-slate-500 text-center mb-10">We usually respond within 2 hours</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 px-1">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-primary focus:bg-white transition-all outline-none text-slate-900 text-lg"
                    placeholder="Enter student or parent name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 px-1">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-primary focus:bg-white transition-all outline-none text-slate-900 text-lg"
                    placeholder="Enter your mobile number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 px-1">Standard/Grade Interest</label>
                  <select className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-primary focus:bg-white transition-all outline-none text-slate-900 text-lg">
                    <option>Select Class</option>
                    <option>KG Section</option>
                    <option>Primary (1st-5th)</option>
                    <option>Secondary (6th-10th)</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black py-5 px-8 rounded-2xl transition-all shadow-xl flex items-center justify-center gap-3 text-lg mt-4 group"
                >
                  <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  Send Inquiry
                </button>
              </form>

              <div className="mt-8 flex items-center justify-center gap-2 text-slate-400 text-sm font-medium">
                <CheckCircle size={16} className="text-primary" />
                No registration fee for initial inquiry
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AdmissionSection;
