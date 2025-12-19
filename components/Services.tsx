import React from 'react';
import { SERVICES } from '../constants';
import { TrustedBy } from './TrustedBy';

interface ServicesProps {
    onNavigate?: (view: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  return (
    <section id="services" className="relative py-32 lg:py-40 overflow-hidden bg-slate-50 dark:bg-slate-900 transition-colors duration-500">
      
      <div className="container mx-auto px-8 lg:px-32 max-w-[2000px] mb-20">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-0">
          <div className="max-w-3xl">
            <h2 className="text-ss-deep dark:text-ss-teal text-sm font-bold tracking-[0.3em] uppercase mb-6">Core Competencies</h2>
            <p className="text-5xl lg:text-7xl font-light text-slate-900 dark:text-white leading-[1.1]">
              Architecting the <span className="font-semibold">autonomous future</span>.
            </p>
          </div>
        </div>

      </div>

      <div className="container mx-auto px-8 lg:px-32 max-w-[2000px] mb-32">
        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {SERVICES.map((service, index) => (
            <div 
              key={index}
              onClick={() => onNavigate && onNavigate(service.id)}
              className="group relative flex flex-col h-full rounded-2xl overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer"
            >
              
              {/* Image Section (Top 50%) */}
              <div className="relative w-full h-64 overflow-hidden bg-slate-100 dark:bg-slate-900">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  {/* Overlay Gradient for text readability/vibe */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                  
                  {/* Floating Icon */}
                  <div className="absolute bottom-6 left-8 h-12 w-12 bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white rounded-xl shadow-lg group-hover:bg-ss-teal group-hover:text-ss-deep transition-colors duration-300">
                      <service.icon size={24} strokeWidth={1.5} />
                  </div>
              </div>

              {/* Content Section */}
              <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 leading-tight group-hover:text-ss-deep dark:group-hover:text-ss-teal transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-slate-500 dark:text-slate-400 font-light leading-relaxed mb-8 flex-grow">
                    {service.description}
                  </p>
                  
                  <div className="flex items-center gap-3 text-ss-deep dark:text-ss-teal text-sm font-bold uppercase tracking-wider group/btn">
                      <span>Learn More</span>
                      <div className="w-6 h-[1px] bg-current transition-all duration-300 group-hover/btn:w-12"></div>
                  </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Carousel Moved to Bottom of Section */}
      <TrustedBy />

    </section>
  );
};