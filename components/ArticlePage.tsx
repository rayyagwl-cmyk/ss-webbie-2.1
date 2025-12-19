import React, { useEffect, useMemo } from 'react';
import { ArrowLeft, Calendar, Share2, Clock, CheckCircle } from 'lucide-react';
import { NEWS_ARTICLES } from '../constants';
import { GeminiImage } from './GeminiImage';

interface ArticlePageProps {
  onBack: () => void;
  articleId?: string; 
}

export const ArticlePage: React.FC<ArticlePageProps> = ({ onBack, articleId }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const article = useMemo(() => {
    return NEWS_ARTICLES.find(a => a.id === articleId) || NEWS_ARTICLES[0];
  }, [articleId]);

  return (
    <div className="min-h-screen pt-32 bg-slate-50 dark:bg-slate-950 relative animate-in fade-in duration-700">
      
      {/* Hero Image Area with Gemini Generation */}
      <div className="absolute top-0 left-0 w-full h-[60vh] z-0 bg-slate-900">
         <GeminiImage 
            prompt={article.heroPrompt || article.imagePrompt}
            alt={article.title}
            className="w-full h-full opacity-60 mask-image-b"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-slate-50 dark:from-slate-950 to-transparent"></div>
      </div>

      <div className="max-w-[1000px] mx-auto px-8 relative z-10 pb-32">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-white/90 hover:text-white mb-12 transition-colors uppercase tracking-widest text-xs font-bold bg-black/20 backdrop-blur-md py-2 px-4 rounded-full inline-flex"
        >
          <ArrowLeft size={16} /> Back to Case Studies
        </button>

        <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 lg:p-20 shadow-2xl border border-slate-100 dark:border-slate-800">
            {/* Header */}
            <div className="mb-12 border-b border-slate-200 dark:border-slate-800 pb-12">
                <div className="flex items-center gap-6 text-sm text-slate-500 mb-6">
                    <span className="flex items-center gap-2"><Calendar size={16}/> {article.date}</span>
                    <span className="bg-ss-teal/10 text-ss-deep dark:text-ss-teal px-3 py-1 rounded-full font-bold uppercase tracking-wider text-xs">Success Story</span>
                </div>
                <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-8 leading-tight">
                    {article.title}
                </h1>
                <p className="text-xl text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                    {article.description}
                </p>
            </div>

            {/* Content */}
            <div className="prose prose-lg dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 font-light">
                <p className="lead">
                   This case study highlights how SequelString AI partnered with {article.title.split(':')[0]} to drive digital transformation. By leveraging our proprietary automation stack, we addressed critical operational bottlenecks.
                </p>

                <h3 className="text-2xl font-bold mt-12 mb-6 text-slate-900 dark:text-white">The Challenge</h3>
                <p>
                    The client was facing significant challenges with manual data processing, resulting in slower turnaround times and increased operational costs. Legacy systems were unable to communicate effectively with modern digital demands, creating data silos.
                </p>

                <div className="my-12 p-8 bg-slate-50 dark:bg-slate-800 rounded-2xl border-l-4 border-ss-teal">
                    <h4 className="font-bold text-lg mb-4 text-slate-900 dark:text-white">Key Objectives</h4>
                    <ul className="space-y-2">
                        <li className="flex items-center gap-2"><CheckCircle size={16} className="text-ss-teal"/> Reduce processing time by 50%</li>
                        <li className="flex items-center gap-2"><CheckCircle size={16} className="text-ss-teal"/> Achieve 99.9% data accuracy</li>
                        <li className="flex items-center gap-2"><CheckCircle size={16} className="text-ss-teal"/> Seamless integration with existing ERP</li>
                    </ul>
                </div>

                <h3 className="text-2xl font-bold mt-12 mb-6 text-slate-900 dark:text-white">The Solution</h3>
                <p>
                    SequelString deployed a custom Hyperautomation solution involving Intelligent Document Processing (IDP) and Robotic Process Automation (RPA). We engineered a 'human-in-the-loop' architecture that handles 90% of the workload autonomously, routing only complex exceptions to human experts.
                </p>

                <h3 className="text-2xl font-bold mt-12 mb-6 text-slate-900 dark:text-white">The Impact</h3>
                <p>
                    Post-deployment, the results were transformative. The system now processes thousands of transactions daily with near-zero error rates.
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                    <li><strong>Efficiency:</strong> Turnaround time reduced from days to minutes.</li>
                    <li><strong>Scalability:</strong> System auto-scales during peak loads (e.g., month-end).</li>
                    <li><strong>Compliance:</strong> 100% audit trail visibility.</li>
                </ul>

                <h3 className="text-2xl font-bold mt-12 mb-6 text-slate-900 dark:text-white">Conclusion</h3>
                <p>
                    The partnership with {article.title.split(':')[0]} demonstrates the power of intelligent automation in solving real-world business problems. SequelString continues to support their digital journey.
                </p>
            </div>
            
            {/* Footer of Article */}
            <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center">
                <div className="flex gap-4">
                     <span className="font-bold uppercase text-xs tracking-widest text-slate-400">Share this success story</span>
                     <Share2 size={16} className="text-slate-400 cursor-pointer hover:text-ss-deep" />
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};