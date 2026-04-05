import React from 'react';
import { Mail, Phone, MapPin, Globe, Share2, GraduationCap } from 'lucide-react';
import { SCHOOL_DATA } from '../../data/content';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent"></div>
      
      <div className="container-custom relative z-10 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {/* Brand Column */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/20 text-primary rounded-xl">
                <GraduationCap size={32} />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-2xl leading-none tracking-tight">New National</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Urdu High School</span>
              </div>
            </div>
            <p className="text-slate-400 text-lg leading-relaxed font-medium">
              {SCHOOL_DATA.tagline}. Dedicated to providing the best education and moral foundation for every child since 20+ years.
            </p>
            <div className="flex gap-4">
              {[Share2, Globe].map((Icon, idx) => (
                <a key={idx} href="#" className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all duration-300">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-black mb-8 border-l-4 border-primary pl-4">Quick Links</h4>
            <ul className="space-y-4 font-bold">
              {['Home', 'About Us', 'Academics', 'Facilities', 'Admissions', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(' ', '')}`} className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-black mb-8 border-l-4 border-primary pl-4">Contact Info</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                  <MapPin size={20} />
                </div>
                <span className="text-slate-400 font-medium leading-relaxed">{SCHOOL_DATA.location}</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                  <Phone size={20} />
                </div>
                <span className="text-slate-400 font-bold">+91 {SCHOOL_DATA.phone}</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                  <Mail size={20} />
                </div>
                <span className="text-slate-400 font-bold">{SCHOOL_DATA.email}</span>
              </li>
            </ul>
          </div>

          {/* Admissions CTA */}
          <div>
            <h4 className="text-xl font-black mb-8 border-l-4 border-primary pl-4">Admissions</h4>
            <p className="text-slate-400 mb-6 font-medium">
              Enroll your child today to secure their bright and successful future.
            </p>
            <a 
              href="#admissions" 
              className="inline-flex items-center justify-center bg-primary hover:bg-emerald-600 text-white font-black py-4 px-8 rounded-xl transition-all w-full text-center shadow-lg shadow-primary/20 uppercase tracking-widest text-sm"
            >
              Apply Online Now
            </a>
          </div>
        </div>

        <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 font-bold text-sm">
            &copy; {new Date().getFullYear()} {SCHOOL_DATA.name}. All rights reserved.
          </p>
          <div className="flex gap-8 text-slate-500 font-bold text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
