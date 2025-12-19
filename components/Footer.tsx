import React from 'react';
import { Github, Linkedin, Twitter } from 'lucide-react';
import { NAV_LINKS } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer id="footer" className="text-slate-300 pt-32 pb-0 border-t border-slate-800 relative overflow-hidden bg-slate-950">
      
      {/* Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-ss-teal/5 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Main Content: Addresses & Links */}
      <div className="container mx-auto px-8 lg:px-16 max-w-[2000px] relative z-10 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Mumbai */}
          <div className="space-y-6">
            <h4 className="text-white font-bold tracking-[0.2em] uppercase text-xs border-b border-white/10 pb-4 inline-block">Mumbai</h4>
            <p className="text-slate-400 font-light leading-relaxed text-2xl">
              Unit No. 325, 3rd Floor,<br/>
              Nirmal Corporate Center,<br/>
              Nirmal Lifestyle Mall, LBS Marg,<br/>
              Sonapur Signal, Mulund West,<br/>
              400080
            </p>
          </div>

          {/* Delhi */}
          <div className="space-y-6">
            <h4 className="text-white font-bold tracking-[0.2em] uppercase text-xs border-b border-white/10 pb-4 inline-block">Delhi</h4>
            <p className="text-slate-400 font-light leading-relaxed text-2xl">
              382, Ground Floor,<br/>
              Near Avalon Courtyard Sultanpur,<br/>
              New Delhi 110030
            </p>
          </div>

          {/* USA */}
          <div className="space-y-6">
            <h4 className="text-white font-bold tracking-[0.2em] uppercase text-xs border-b border-white/10 pb-4 inline-block">USA</h4>
            <p className="text-slate-400 font-light leading-relaxed text-2xl">
              12 N Route 17 Suite 201<br/>
              Paramus NJ USA, 07652
            </p>
          </div>

          {/* Global Connect / Links */}
          <div className="space-y-6">
            <h4 className="text-white font-bold tracking-[0.2em] uppercase text-xs border-b border-white/10 pb-4 inline-block">Global Connect</h4>
            <ul className="space-y-3 text-sm">
              {NAV_LINKS.map(link => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-ss-teal transition-colors text-slate-400 hover:text-white font-light flex items-center gap-2">
                    {link.name}
                  </a>
                </li>
              ))}
              <li><a href="#" className="hover:text-ss-teal transition-colors text-slate-400 hover:text-white font-light">Careers</a></li>
              <li><a href="#" className="hover:text-ss-teal transition-colors text-slate-400 hover:text-white font-light">Privacy Policy</a></li>
            </ul>
            <div className="flex gap-4 pt-4">
              <a href="#" className="text-slate-500 hover:text-ss-teal transition-colors"><Linkedin size={18} /></a>
              <a href="#" className="text-slate-500 hover:text-ss-teal transition-colors"><Twitter size={18} /></a>
              <a href="#" className="text-slate-500 hover:text-ss-teal transition-colors"><Github size={18} /></a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Section with Watermark */}
      <div className="relative w-full bg-slate-950 border-t border-white/5 h-64 overflow-hidden flex flex-col justify-end">
          
          {/* Watermark Background */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.05]">
             <span className="text-[14vw] font-bold text-white whitespace-nowrap tracking-tighter leading-none">
                SequelString AI
             </span>
          </div>

          {/* Footer Bottom Text */}
          <div className="container mx-auto px-8 lg:px-16 relative z-10 w-full pb-8">
             <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] md:text-xs font-medium text-slate-600 uppercase tracking-[0.2em]">
                <p>© All Rights Reserved.</p>
                <p>Made In Bharat</p>
             </div>
          </div>
      </div>
    </footer>
  );
};