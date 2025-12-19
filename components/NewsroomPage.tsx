import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import { NEWS_ARTICLES } from '../constants';
import { GeminiImage } from './GeminiImage';

interface NewsroomPageProps {
  onBack: () => void;
  onOpenArticle: (id: string) => void;
}

export const NewsroomPage: React.FC<NewsroomPageProps> = ({ onBack, onOpenArticle }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen pt-32 px-8 lg:px-32 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 relative animate-in fade-in duration-700">
      <div className="max-w-[1400px] mx-auto pb-32">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-ss-deep mb-12 transition-colors uppercase tracking-widest text-xs font-bold"
        >
          <ArrowLeft size={16} /> Back to Home
        </button>

        <h1 className="text-5xl lg:text-8xl font-light text-slate-900 dark:text-white mb-16 leading-[1]">
            SequelString <span className="font-semibold text-ss-deep dark:text-ss-teal">Case Studies</span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {NEWS_ARTICLES.map((article, index) => (
                <div 
                    key={article.id}
                    className={`group cursor-pointer flex flex-col gap-6 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 ${index === 0 ? 'md:col-span-2 lg:col-span-2' : ''}`}
                    onClick={() => onOpenArticle(article.id)}
                >
                    <div className="w-full aspect-video overflow-hidden rounded-xl relative bg-slate-100 dark:bg-slate-800">
                        {/* Dynamic Gemini Image Generation */}
                        <GeminiImage 
                            prompt={article.imagePrompt} 
                            alt={article.title}
                            className="w-full h-full"
                        />
                        
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 pointer-events-none">
                             <span className="text-white text-sm font-bold uppercase tracking-wider flex items-center gap-2">
                                Read Case Study <ArrowRight size={16} />
                             </span>
                        </div>
                    </div>
                    
                    <div className="flex-1 flex flex-col">
                        <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mb-3 uppercase tracking-wider font-medium">
                            <span className="flex items-center gap-1"><Calendar size={12}/> {article.date}</span>
                            <span className="bg-ss-teal/20 text-ss-deep dark:text-ss-teal px-2 py-0.5 rounded-full">{article.readTime}</span>
                        </div>
                        <h3 className={`font-bold text-slate-900 dark:text-white mb-3 group-hover:text-ss-deep dark:group-hover:text-ss-teal transition-colors ${index === 0 ? 'text-3xl' : 'text-xl'}`}>
                            {article.title}
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400 font-light leading-relaxed line-clamp-3">
                            {article.description}
                        </p>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};