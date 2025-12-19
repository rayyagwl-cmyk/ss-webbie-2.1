import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface DemoPageProps {
  onBack: () => void;
}

export const DemoPage: React.FC<DemoPageProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen pt-32 px-8 lg:px-32 bg-slate-50 relative animate-in fade-in duration-500">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-ss-deep mb-8 transition-colors uppercase tracking-widest text-xs font-bold"
        >
          <ArrowLeft size={16} /> Back to Home
        </button>
        
        <h1 className="text-4xl lg:text-6xl font-light text-slate-900 mb-8">
          Request a <span className="font-semibold text-ss-deep">Consultation</span>
        </h1>
        
        <div className="bg-white p-12 rounded-2xl shadow-xl border border-slate-100">
            <p className="text-slate-500 text-lg mb-8">
                Tell us a bit about your organization and what you are looking to achieve. Our AI consultants will review your request and get back to you within 24 hours.
            </p>

            <div className="space-y-8">
                {/* Placeholder Prompts */}
                <div className="h-32 bg-slate-50 border border-dashed border-slate-300 rounded-xl flex items-center justify-center text-slate-400">
                    [Prompt: Add Intelligent Form Here]
                </div>
                <div className="h-32 bg-slate-50 border border-dashed border-slate-300 rounded-xl flex items-center justify-center text-slate-400">
                    [Prompt: Add Interactive Calendar]
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};