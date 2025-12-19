import React, { useEffect, useState } from 'react';

interface SplashScreenProps {
  onAnimationComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onAnimationComplete }) => {
  const [stage, setStage] = useState<'initial' | 'move' | 'done'>('initial');

  useEffect(() => {
    // Stage 1: Hold center briefly
    const timer1 = setTimeout(() => {
      setStage('move');
      // Trigger App unblur during move
      setTimeout(onAnimationComplete, 100); 
    }, 800); 

    // Stage 2: Cleanup
    const timer2 = setTimeout(() => {
      setStage('done');
    }, 1600); 

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onAnimationComplete]);

  if (stage === 'done') return null;

  // Logo URL
  const logoUrl = "https://i.postimg.cc/RCsdZ0FY/ss-removebg-preview-(1).png";

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center transition-all duration-700 ease-out ${stage === 'move' ? 'bg-transparent backdrop-blur-none pointer-events-none' : 'bg-white backdrop-blur-xl'}`}>
      <div 
        className="relative transition-all duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)]"
        style={{
          position: 'fixed',
          // New Coordinate Calculation based on Header h-20 (80px):
          // Center Y = 40px.
          top: stage === 'move' ? '40px' : '50%',
          
          // Header Pad Left: px-6 (24px mobile) / lg:px-12 (48px desktop).
          // We anchor to the left. 
          // Setting transform-x to 0 ensures the left property marks the left edge.
          left: stage === 'move' ? '48px' : '50%', 
          
          // When moving, we remove the X centering transform so 'left' acts as the start point
          transform: stage === 'move' ? 'translate(0, -50%)' : 'translate(-50%, -50%)',
          
          width: stage === 'move' ? '120px' : '280px',
          opacity: stage === 'move' ? 0 : 1, 
        }}
      >
        <img 
          src={logoUrl} 
          alt="SequelString AI" 
          className="w-full h-auto object-contain drop-shadow-2xl"
        />
      </div>
    </div>
  );
};