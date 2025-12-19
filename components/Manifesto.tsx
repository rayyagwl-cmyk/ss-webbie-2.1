import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

interface ManifestoProps {
  onBack: () => void;
}

export const Manifesto: React.FC<ManifestoProps> = ({ onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen pt-32 px-8 lg:px-32 bg-slate-50 relative animate-in fade-in duration-700">
      <div className="max-w-[1200px] mx-auto pb-32">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-ss-deep mb-12 transition-colors uppercase tracking-widest text-xs font-bold"
        >
          <ArrowLeft size={16} /> Back to Home
        </button>

        {/* Intro */}
        <div className="max-w-4xl mb-24">
            <h1 className="text-5xl lg:text-8xl font-light text-slate-900 mb-12 leading-[1]">
                Human Intelligence is <span className="text-ss-deep font-medium">Too Precious to Waste.</span>
            </h1>
            <p className="text-xl lg:text-2xl text-slate-600 font-light leading-relaxed">
                In a world running on information, millions of brilliant minds are stuck moving data from Paper A to System B. We call this "operational friction." We see it as a waste of human potential.
            </p>
            <p className="text-xl lg:text-2xl text-slate-600 font-light leading-relaxed mt-6">
                We are not just building software. We are building the engine for the <span className="font-semibold text-ss-deep">India Stack generation</span>. From the metro rails that move 4.6 million commuters daily to the energy grids lighting up millions of homes, our code runs the systems that run the nation.
            </p>
        </div>

        {/* Core Beliefs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-20 mb-32 border-t border-slate-200 pt-20">
            <div className="lg:col-span-2">
                <h2 className="text-ss-teal text-4xl font-bold tracking-[0.2em] uppercase mb-12">Our Core Beliefs</h2>
            </div>

            <div className="space-y-6">
                <h3 className="text-2xl font-bold text-slate-900">1. Automate the Mundane to Liberate the Strategic</h3>
                <p className="text-slate-600 leading-relaxed text-lg font-light">
                    We don't automate to replace people. We automate to elevate them. When we reduce manual work by 95%, we aren't just saving time; we are giving teams the freedom to think, create, and govern smarter.
                </p>
            </div>

            <div className="space-y-6">
                <h3 className="text-2xl font-bold text-slate-900">2. Zero-Friction Compliance</h3>
                <p className="text-slate-600 leading-relaxed text-lg font-light">
                    Compliance shouldn't be a panic button hit once a year. It should be invisible and continuous. We believe in a world where "audit-ready" is the default state, not a frantic deadline.
                </p>
            </div>

            <div className="space-y-6">
                <h3 className="text-2xl font-bold text-slate-900">3. Sustainability is a Code Problem</h3>
                <p className="text-slate-600 leading-relaxed text-lg font-light">
                    Paper is a bug in the system. By digitizing documents and automating workflows, we don't just clear desks; we reduce carbon footprints by 70%. We optimize for People, Planet, and Performance—in that order.
                </p>
            </div>

            <div className="space-y-6">
                <h3 className="text-2xl font-bold text-slate-900">4. Build for the Backbone, Not Just the Surface</h3>
                <p className="text-slate-600 leading-relaxed text-lg font-light">
                    We don't just build apps. We build the infrastructure for national utilities, global conglomerates, and Digital Public Infrastructure (DPI). If it moves the nation, we ensure it moves smoothly.
                </p>
            </div>
        </div>

        {/* Promise */}
        <div className="bg-ss-deep text-white p-12 lg:p-20 rounded-sm relative overflow-hidden">
            <div className="relative z-10 text-center max-w-3xl mx-auto space-y-8">
                <h2 className="text-ss-teal text-sm font-bold tracking-[0.3em] uppercase mb-4">Our Promise</h2>
                <h3 className="text-3xl lg:text-5xl font-light leading-tight">
                    To the 100+ enterprises and the millions of lives they touch daily:
                </h3>
                <p className="text-2xl font-light italic opacity-90">
                    "We will handle the complexity. You handle the future."
                </p>
                <div className="h-1 w-20 bg-ss-teal mx-auto my-8"></div>
                <p className="text-xl font-bold tracking-widest uppercase text-white/90">
                    Govern Smarter. Operate Leaner. Impact Greener.
                </p>
            </div>
            
            {/* Decoration */}
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-ss-teal opacity-20 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
};