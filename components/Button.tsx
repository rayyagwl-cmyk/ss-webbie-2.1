import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-200 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    // Updated Primary to use Teal background with Deep text for high contrast and requested dominance
    primary: "bg-ss-teal text-ss-deep hover:bg-white hover:text-ss-deep focus:ring-ss-teal shadow-lg hover:shadow-xl hover:scale-[1.02]",
    // Secondary uses Deep purple
    secondary: "bg-ss-deep text-white hover:bg-ss-mid focus:ring-ss-deep",
    // Outline remains similar but adaptable
    outline: "border-2 border-ss-deep text-ss-deep hover:bg-ss-deep hover:text-white focus:ring-ss-deep",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};