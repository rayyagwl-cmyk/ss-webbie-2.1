import React, { useEffect, useState } from 'react';
import { Loader2, Image as ImageIcon } from 'lucide-react';
import { generateImage } from '../services/geminiService';

interface GeminiImageProps {
  prompt: string;
  alt: string;
  className?: string;
  fallbackSrc?: string;
}

export const GeminiImage: React.FC<GeminiImageProps> = ({ prompt, alt, className, fallbackSrc }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let mounted = true;

    const fetchImage = async () => {
      // If we already generated this (in a real app, we'd cache this more persistently), don't regen
      // For now, we generate on mount.
      try {
        setLoading(true);
        const generated = await generateImage(prompt);
        if (mounted) {
            if (generated) {
                setImageUrl(generated);
            } else {
                setError(true);
            }
        }
      } catch (err) {
        if (mounted) setError(true);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchImage();

    return () => {
      mounted = false;
    };
  }, [prompt]);

  if (loading) {
    return (
      <div className={`flex items-center justify-center bg-slate-100 dark:bg-slate-800 ${className}`}>
        <div className="flex flex-col items-center gap-2 text-slate-400">
             <Loader2 className="animate-spin" size={24} />
             <span className="text-[10px] uppercase tracking-widest font-bold">Generating AI Visual...</span>
        </div>
      </div>
    );
  }

  if (error || !imageUrl) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <img 
            src={fallbackSrc || "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop"} 
            alt={alt} 
            className="w-full h-full object-cover grayscale opacity-50"
        />
      </div>
    );
  }

  return (
    <div className={`overflow-hidden relative group ${className}`}>
      <img src={imageUrl} alt={alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/50 backdrop-blur-md rounded text-[8px] text-white uppercase tracking-wider font-bold">
        AI Generated
      </div>
    </div>
  );
};