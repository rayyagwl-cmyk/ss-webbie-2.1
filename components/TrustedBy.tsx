import React, { useState } from 'react';

// Updated Brand list as requested
const BRANDS = [
  { name: "Delhi Metro", domain: "delhimetrorail.com" },
  { name: "Bangalore Metro", domain: "bmrc.co.in" },
  { name: "Mumbai Metro", domain: "mmrcl.com" },
  { name: "ONDC", domain: "ondc.org" },
  { name: "Tata Power", domain: "tatapower.com" },
  { name: "Reliance Group", domain: "ril.com" },
  { name: "Adani Group", domain: "adani.com" },
  { name: "Mahindra Group", domain: "mahindra.com" },
  { name: "Hero MotoCorp", domain: "heromotocorp.com" },
  { name: "Mankind Pharma", domain: "mankindpharma.com" },
  { name: "PharmEasy", domain: "pharmeasy.in" },
  { name: "KPMG", domain: "kpmg.com" },
  { name: "EY", domain: "ey.com" },
  { name: "Times of India", domain: "timesgroup.com" }, // Using timesgroup for better logo
  { name: "Hindustan Times", domain: "hindustantimes.com" },
  { name: "Oberoi Hotels", domain: "oberoihotels.com" },
  { name: "De Beers Group", domain: "debeersgroup.com" },
  { name: "IFB", domain: "ifbappliances.com" },
  { name: "Luminous", domain: "luminousindia.com" }
];

export const TrustedBy: React.FC = () => {
  // Split brands for visual variety if needed, but we'll run the full list on both lines for density
  const row1 = BRANDS;
  const row2 = [...BRANDS].reverse(); // Reverse order for the second row for variety

  return (
    <div className="w-full overflow-hidden relative z-20 transition-colors duration-500 py-16 border-y border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/50">
      <div className="container mx-auto px-8 mb-12">
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-slate-400 dark:text-slate-500 text-center">
            Trusted By Industry Leaders
        </p>
      </div>
      
      <div className="relative w-full overflow-hidden space-y-12">
        {/* Left/Right Gradient Fade */}
        <div className="absolute top-0 left-0 w-24 lg:w-48 h-full bg-gradient-to-r from-slate-50 dark:from-slate-900 to-transparent z-10 pointer-events-none opacity-0 lg:opacity-100"></div>
        <div className="absolute top-0 right-0 w-24 lg:w-48 h-full bg-gradient-to-l from-slate-50 dark:from-slate-900 to-transparent z-10 pointer-events-none opacity-0 lg:opacity-100"></div>

        {/* Row 1: Moving Left */}
        <div className="flex w-max animate-marquee items-center">
           {[...row1, ...row1].map((brand, i) => (
             <BrandItem key={`row1-${brand.name}-${i}`} brand={brand} />
           ))}
        </div>

        {/* Row 2: Moving Right (Reverse) */}
        <div className="flex w-max animate-marquee-reverse items-center">
           {[...row2, ...row2].map((brand, i) => (
             <BrandItem key={`row2-${brand.name}-${i}`} brand={brand} />
           ))}
        </div>

      </div>
    </div>
  );
};

const BrandItem: React.FC<{ brand: { name: string, domain: string } }> = ({ brand }) => {
    const [imgError, setImgError] = useState(false);

    return (
        <div className="mx-8 lg:mx-12 select-none flex items-center justify-center min-w-[140px] h-16 grayscale hover:grayscale-0 transition-all duration-300 opacity-50 hover:opacity-100 mix-blend-multiply dark:mix-blend-normal">
            {!imgError ? (
                <img 
                    src={`https://logo.clearbit.com/${brand.domain}`}
                    alt={brand.name}
                    className="max-h-12 max-w-[150px] w-auto object-contain"
                    onError={() => setImgError(true)}
                />
            ) : (
                <span className="text-lg font-bold text-slate-400 dark:text-slate-600 uppercase tracking-tight whitespace-nowrap">
                  {brand.name}
                </span>
            )}
        </div>
    );
};