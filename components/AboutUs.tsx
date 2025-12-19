import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

interface AboutUsProps {
  onBack: () => void;
}

export const AboutUs: React.FC<AboutUsProps> = ({ onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen pt-32 px-8 lg:px-32 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 relative animate-in fade-in duration-700">
      <div className="max-w-[1200px] mx-auto pb-32">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-ss-deep mb-12 transition-colors uppercase tracking-widest text-xs font-bold"
        >
          <ArrowLeft size={16} /> Back to Home
        </button>

        <h1 className="text-5xl lg:text-8xl font-light text-slate-900 dark:text-white mb-12 leading-[1]">
            About <span className="font-semibold text-ss-deep dark:text-ss-teal">SequelString AI</span>
        </h1>

        <div className="space-y-12">
            <div className="max-w-4xl">
                 <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-400 font-light leading-relaxed mb-6">
                    In June 2018, SequelString AI was founded by Ravish Sahay, promoted and supported by alumnus of Harvard, IIT and IIM. SequelString AI is an automation start-up based in Mumbai, India.
                </p>
                <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-400 font-light leading-relaxed mb-6">
                    As on date have customers across the industry, using their solution. To name few like Mahindra Home Finance, Cosmo Films, Piramal, E&Y, Luminous, Indus Towers, Times Of India, Mahindra Integrated Business Solutions, Shahi Exports, Oberoi Group, Hero MotoCorp, DB Corp, Aknamed, Brookfield and many more.
                </p>
                <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                    SequelString AI is currently building solutions on RPA and Block chain, which is based on Python and extensively using machine learning.
                </p>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 pt-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
                
                <div className="lg:col-span-1">
                    <h2 className="text-ss-teal text-lg font-bold tracking-[0.2em] uppercase mb-4">Why Us?</h2>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                        SequelString AI is having clear vision and Roadmap to create Value under H1- Horizon One ( Exploit) and H2 – Horizon Two (Explore) framework.
                    </p>
                </div>

                <div className="lg:col-span-2 space-y-12">
                     <div>
                        <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Mission</h3>
                        <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                            In partnership with our customers, we strive for excellence by delivering automation through our Scalable Platform, ensuring Compliance, Speed, and Accuracy. Our commitment to innovation and collaboration fosters strong relationships built on trust and mutual success.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Vision</h3>
                        <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                            Our vision is to be the first choice in leveraging automation to deliver value to both our customers and their customers. Our goal is to automate processes for companies of all sizes and industries in any geographic location.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Value</h3>
                        <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                            Our commitment is to foster a culture of continuous improvement through innovation, backed by integrity, excellence and a primary focus on customer and employee satisfaction.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Goal</h3>
                        <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                            Our goal is to foster seamless collaboration and integration, leveraging our common strengths to drive success and deliver impactful results. By aligning your efforts around a common vision and purpose, you maximize efficiency.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Platform</h3>
                        <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                            Our platform provides AI-driven, SaaS-based, zero-code data extraction, allowing business users to easily configure processes without IT knowledge. An integrated automation framework efficiently optimizes processes.
                        </p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};