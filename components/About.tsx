import React from 'react';
import { ArrowRight } from 'lucide-react';

interface AboutProps {
  onNavigate?: (view: 'home' | 'demo' | 'manifesto') => void;
}

export const About: React.FC<AboutProps> = ({ onNavigate }) => {
  return (
    <section id="about" className="relative py-40 lg:py-52 text-white overflow-hidden bg-slate-900">
      
      <div className="container mx-auto px-8 lg:px-32 max-w-[2000px] relative z-20">
        <div className="flex flex-col lg:flex-row gap-24 lg:gap-40 items-center">
          
          <div className="w-full lg:w-1/2 relative">
             {/* Abstract Composition */}
             <div className="relative z-10 aspect-[4/5] overflow-hidden bg-slate-800 rounded-sm shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" 
                  alt="Future Technology" 
                  className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-[2s] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
             </div>
             {/* Decorative Border */}
             <div className="absolute -top-6 -left-6 w-32 h-32 border-t border-l border-ss-teal/30" />
             <div className="absolute -bottom-6 -right-6 w-32 h-32 border-b border-r border-ss-teal/30" />
          </div>

          <div className="w-full lg:w-1/2 space-y-16">
            <div>
              <h2 className="text-ss-teal text-sm font-bold tracking-[0.3em] uppercase mb-8">Our Vision</h2>
              <h3 className="text-5xl lg:text-7xl font-light leading-[1.1] mb-10">
                Weaving data into <br/>
                <span className="font-semibold text-white">Digital Success.</span>
              </h3>
              <p className="text-slate-400 text-xl font-light leading-relaxed max-w-2xl">
                At SequelString AI, we view automation not as a tool, but as an art form. We untangle the chaotic entropy of enterprise data and weave it into a streamlined, autonomous fabric that propels humanity forward.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-12 pt-12 border-t border-white/10">
              <div>
                <p className="text-4xl lg:text-5xl font-light text-white mb-2">90<span className="text-ss-teal text-2xl lg:text-3xl">%+</span></p>
                <p className="text-slate-500 text-xs tracking-widest uppercase">Process Automation</p>
              </div>
              <div>
                <p className="text-4xl lg:text-5xl font-light text-white mb-2">80<span className="text-ss-teal text-2xl lg:text-3xl">%</span></p>
                <p className="text-slate-500 text-xs tracking-widest uppercase">Operational Savings</p>
              </div>
              <div>
                <p className="text-4xl lg:text-5xl font-light text-white mb-2">99.5<span className="text-ss-teal text-2xl lg:text-3xl">%</span></p>
                <p className="text-slate-500 text-xs tracking-widest uppercase">Data Processing</p>
              </div>
              <div>
                <p className="text-4xl lg:text-5xl font-light text-white mb-2">4-8<span className="text-ss-teal text-xl lg:text-2xl font-light ml-2">wks</span></p>
                <p className="text-slate-500 text-xs tracking-widest uppercase">Deployment Time</p>
              </div>
            </div>

            <button 
                className="group flex items-center gap-4 text-white hover:text-ss-teal transition-colors"
                onClick={() => onNavigate?.('manifesto')}
            >
              <span className="text-lg font-light tracking-wide">Read our manifesto</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};