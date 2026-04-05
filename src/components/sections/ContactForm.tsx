import React from 'react';
import { motion } from 'framer-motion';
import { SCHOOL_DATA } from '../../data/content';
import SectionTitle from '../ui/SectionTitle';
import { Mail, Phone, MapPin, Map, Clock, MessageSquare } from 'lucide-react';

const ContactForm: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Message sent! We will contact you soon.');
  };

  const contactOptions = [
    { icon: <Phone size={24} />, title: "Call Us", value: `+91 ${SCHOOL_DATA.phone}`, link: `tel:${SCHOOL_DATA.phone}` },
    { icon: <Mail size={24} />, title: "Email Us", value: SCHOOL_DATA.email, link: `mailto:${SCHOOL_DATA.email}` },
    { icon: <MapPin size={24} />, title: "Visit Us", value: SCHOOL_DATA.location, link: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SCHOOL_DATA.coordinates)}` }
  ];

  return (
    <section id="contact" className="section-padding bg-white relative overflow-hidden">
      <div className="container-custom">
        <SectionTitle 
          title="Get In Touch" 
          subtitle="Have questions? We're here to help. Reach out to us for admissions or general inquiries."
        />
        
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-5/12 space-y-8"
          >
            <div className="bg-slate-900 text-white p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              
              <h3 className="text-3xl font-black mb-8 relative z-10">Contact Information</h3>
              
              <div className="space-y-10 relative z-10">
                {contactOptions.map((opt, idx) => (
                  <a 
                    key={idx}
                    href={opt.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex gap-6 group hover:translate-x-2 transition-transform"
                  >
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-primary border border-white/10 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      {opt.icon}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">{opt.title}</p>
                      <p className="text-lg font-bold leading-relaxed">{opt.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-12 p-6 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4">
                <Clock className="text-primary" />
                <div>
                  <p className="text-sm font-bold">Office Hours</p>
                  <p className="text-slate-400 text-sm">Mon - Sat: 8:00 AM - 2:00 PM</p>
                </div>
              </div>
            </div>

            {/* Mini Map Embed */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative h-80 rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white group"
            >
              <iframe 
                title="School Location"
                src={`https://maps.google.com/maps?q=${SCHOOL_DATA.coordinates}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale-[20%] contrast-[1.1] brightness-[0.9] group-hover:grayscale-0 transition-all duration-700"
              ></iframe>
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SCHOOL_DATA.coordinates)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-6 right-6 bg-primary text-white p-4 rounded-2xl shadow-xl hover:scale-110 transition-transform z-10"
              >
                <Map size={24} />
              </a>
            </motion.div>
          </motion.div>
          
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-7/12"
          >
            <div className="bg-slate-50 p-8 md:p-12 rounded-[2.5rem] border border-slate-200">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <h4 className="text-2xl font-black text-slate-900 leading-none mb-2">Send Us a Message</h4>
                  <p className="text-slate-500 font-medium">We respond quickly to all inquiries</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 px-1">Your Name</label>
                    <input
                      type="text"
                      required
                      className="w-full px-6 py-4 bg-white border-2 border-slate-100 rounded-2xl focus:border-primary transition-all outline-none"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 px-1">Email Address</label>
                    <input
                      type="email"
                      required
                      className="w-full px-6 py-4 bg-white border-2 border-slate-100 rounded-2xl focus:border-primary transition-all outline-none"
                      placeholder="jane@example.com"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 px-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    className="w-full px-6 py-4 bg-white border-2 border-slate-100 rounded-2xl focus:border-primary transition-all outline-none"
                    placeholder="+91 98908 58318"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 px-1">Your Message</label>
                  <textarea
                    rows={5}
                    required
                    className="w-full px-6 py-4 bg-white border-2 border-slate-100 rounded-2xl focus:border-primary transition-all outline-none resize-none"
                    placeholder="Tell us how we can help you..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-emerald-600 text-white font-black py-5 px-8 rounded-2xl transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-3 text-lg"
                >
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
