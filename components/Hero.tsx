import React from 'react';
import { Calculator } from 'lucide-react';
import { Button } from './Button';
import { ThreeBackground } from './ThreeBackground';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen min-h-[900px] w-full text-slate-900 overflow-hidden bg-slate-50 pt-24"> 
      {/* pt-24 provides good spacing below the fixed header */}
      
      {/* 1. Background Layer - Three.js Animation */}
      <ThreeBackground />
      
      {/* Gradient to ensure text readability at bottom if needed */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-transparent pointer-events-none" />

      {/* 2. Content Layer */}
      <div className="relative z-10 h-full w-full px-8 lg:px-32 max-w-[2000px] mx-auto flex items-center pointer-events-none">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-32 w-full items-center">
          
          {/* Left: Typography */}
          <div className="lg:col-span-7 pt-20 lg:pt-0 pointer-events-auto">
            <div className="flex items-center gap-4 mb-8 animate-in fade-in slide-in-from-left-8 duration-1000">
              <span className="flex h-3 w-3 rounded-full bg-ss-teal animate-pulse"></span>
              <span className="text-ss-deep tracking-[0.3em] text-sm font-bold uppercase">
                System Operational
              </span>
            </div>

            <h1 className="text-5xl sm:text-7xl lg:text-9xl font-light tracking-tighter leading-[0.85] mb-12">
              <span className="block text-slate-900 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">Intelligent</span>
              <span className="block text-slate-500 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                Architecture.
              </span>
            </h1>

            <p className="max-w-2xl text-xl lg:text-2xl text-slate-600 font-light leading-relaxed mb-16 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 border-l-2 border-ss-teal pl-8">
              SequelString AI transforms raw enterprise data into autonomous success. We engineer the invisible fabric of the future.
            </p>

            <div className="flex flex-wrap items-center gap-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
              <Button 
                size="lg" 
                className="bg-[#2DD4BF] text-slate-900 hover:bg-ss-deep hover:text-white border-none rounded-full px-12 py-5 text-lg transition-all duration-300 shadow-xl font-bold"
              >
                Start Transformation
              </Button>
              <button 
                className="group flex items-center gap-4 px-6 py-4 text-slate-900 hover:text-ss-deep transition-colors"
                onClick={() => window.open('https://www.sequelstring.com/calculator', '_blank')}
              >
                <div className="p-4 rounded-full border border-slate-300 group-hover:border-ss-deep group-hover:bg-ss-deep/5 transition-colors">
                  <Calculator size={16} className="text-ss-deep" />
                </div>
                <span className="uppercase tracking-widest text-sm font-bold">Calculate ROI</span>
              </button>
            </div>
          </div>

          {/* Right: Abstract Tech Image */}
          <div className="lg:col-span-5 hidden lg:block animate-in fade-in slide-in-from-right-8 duration-1000 delay-700 relative pointer-events-auto">
             <div className="relative aspect-[4/5] w-full max-w-lg mx-auto transform translate-y-12">
                <div className="absolute -inset-8 bg-ss-teal/10 rounded-full blur-3xl"></div>
                
                <div className="relative h-full w-full overflow-hidden rounded-sm bg-white border border-slate-200 shadow-2xl">
                   <img 
                     src="https://images.unsplash.com/photo-1485627658391-1365e4e0dbfe?q=80&w=2070&auto=format&fit=crop" 
                     alt="Abstract Architectural Data" 
                     className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-[3s] ease-out mix-blend-multiply opacity-90"
                   />
                   
                   {/* Technical Overlay */}
                   <div className="absolute top-8 right-8 z-20 flex flex-col items-end gap-2">
                      <div className="h-[1px] w-16 bg-slate-900/50"></div>
                      <span className="text-xs text-slate-900 font-mono tracking-widest">NODE_04 ACTIVE</span>
                   </div>

                   <div className="absolute bottom-0 left-0 w-full p-10 bg-white/90 backdrop-blur-sm z-20">
                      <p className="text-slate-900 text-3xl font-light mb-3">Neural Net v2</p>
                      <div className="flex gap-2 h-1.5 w-full max-w-[120px]">
                        <div className="flex-1 bg-ss-teal"></div>
                        <div className="flex-1 bg-slate-200"></div>
                        <div className="flex-1 bg-slate-200"></div>
                      </div>
                   </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};