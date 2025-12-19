import React from 'react';

export const HyperautomationDiagram: React.FC = () => {
  return (
    <div className="relative w-full max-w-5xl mx-auto py-12 px-4 flex flex-col items-center justify-center">
       {/* Replaced complex SVG with the requested image */}
       <div className="relative w-full max-w-4xl shadow-2xl rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <img 
            src="https://i.postimg.cc/HW8pHS3v/Generated-Image-December-16-2025-6-27PM.png" 
            alt="Hyperautomation Components: Thinking, Vision, Language, Execution"
            className="w-full h-auto object-contain"
          />
       </div>
    </div>
  );
};