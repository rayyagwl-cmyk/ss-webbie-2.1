import React, { useState, useEffect } from 'react';
import { Menu as MenuIcon, X, ChevronDown, Moon, Sun, ArrowRight, UserCircle, Calculator } from 'lucide-react';
import { SERVICES, PRODUCTS, COMPANY_LINKS } from '../constants';
import { Button } from './Button';
import { useTheme } from '../ThemeContext';

interface HeaderProps {
  showLogo?: boolean;
  onNavigate?: (view: 'home' | 'demo' | 'manifesto' | 'ondc' | 'oneticket' | 'about-us' | 'terms' | 'privacy' | 'newsroom') => void;
}

export const Header: React.FC<HeaderProps> = ({ showLogo = true, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeMenuSection, setActiveMenuSection] = useState<string | null>(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    let requestBy: number;
    const handleScroll = () => {
      requestBy = requestAnimationFrame(() => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
        window.removeEventListener('scroll', handleScroll);
        cancelAnimationFrame(requestBy);
    };
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const handleLogoClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onNavigate) onNavigate('home');
    setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 10);
    setIsMenuOpen(false);
  };

  const handleDemoClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onNavigate) onNavigate('demo');
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setActiveMenuSection(null); 
  };

  const toggleSection = (section: string) => {
    setActiveMenuSection(activeMenuSection === section ? null : section);
  };

  const handleLinkClick = (action?: () => void) => {
    if (action) action();
    setIsMenuOpen(false);
  };
  
  const handleCompanyLink = (linkName: string) => {
    if (onNavigate) {
        if (linkName === 'About Us') onNavigate('about-us');
        else if (linkName === 'Terms of Service') onNavigate('terms');
        else if (linkName === 'Privacy Policy') onNavigate('privacy');
        else onNavigate('home'); // Fallback
    }
    setIsMenuOpen(false);
  };

  const logoUrl = "https://i.postimg.cc/RCsdZ0FY/ss-removebg-preview-(1).png";

  return (
    <>
      <header 
        className="fixed top-0 left-0 right-0 z-50 h-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 transition-all duration-300 shadow-sm"
      >
        <div className="h-full w-full max-w-[2000px] mx-auto flex relative">
          
          {/* BOX 1: Logo */}
          <div 
            className="flex-shrink-0 min-w-[120px] md:min-w-[200px] h-full flex items-center justify-center border-r border-slate-100 dark:border-slate-800 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors px-6"
            onClick={handleLogoClick}
          >
             <img 
                src={logoUrl} 
                alt="SequelString AI" 
                className={`h-12 w-auto object-contain transition-opacity duration-500 ${showLogo ? 'opacity-100' : 'opacity-0'}`} 
              />
          </div>

          {/* BOX 2: Menu Trigger */}
          <div 
            className="flex-grow h-full flex items-center justify-center cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group relative"
            onClick={toggleMenu}
            title={isMenuOpen ? "Close Menu" : "Open Menu"}
          >
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-900 dark:text-white group-hover:text-ss-deep dark:group-hover:text-ss-teal transition-colors">
                {isMenuOpen ? 'Close' : 'Menu'}
              </span>
              {/* Reliable Icon Rendering without external animate-in plugins */}
              <div className="relative w-6 h-6 flex items-center justify-center text-slate-900 dark:text-white">
                  <div className={`absolute inset-0 transition-all duration-300 transform ${isMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}`}>
                      <X size={24} />
                  </div>
                  <div className={`absolute inset-0 transition-all duration-300 transform ${!isMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-50'}`}>
                      <MenuIcon size={24} />
                  </div>
              </div>
            </div>
          </div>

          {/* BOX 3: Request Demo */}
          <div 
            className="flex-shrink-0 min-w-[140px] md:min-w-[200px] h-full flex items-center justify-center border-l border-slate-100 dark:border-slate-800 cursor-pointer hover:bg-ss-deep hover:text-white transition-all duration-300 px-6"
            onClick={handleDemoClick}
          >
            <span className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white hover:text-white">
              Request a Demo
            </span>
          </div>

          {/* SCROLL INDICATOR LINE */}
          <div 
            className="absolute bottom-0 left-0 h-[3px] bg-ss-teal z-50 transition-[width] duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1.0)]"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* MENU OVERLAY */}
      <div 
        className={`fixed inset-0 z-40 transition-transform duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] ${
          isMenuOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="h-full w-full bg-[#0B1120] flex flex-col lg:flex-row relative">
          
          {/* LEFT COLUMN: IMAGE */}
          <div className="hidden lg:block lg:w-[45%] relative overflow-hidden h-full border-r border-white/5">
             <img 
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop" 
                alt="Warehouse Automation" 
                className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000"
             />
             <div className="absolute inset-0 bg-gradient-to-r from-[#0B1120] via-transparent to-transparent"></div>
             
             <div className="absolute bottom-24 left-12">
                 <h1 className="text-8xl font-bold text-white opacity-10">05</h1>
             </div>
          </div>

          {/* RIGHT COLUMN: Navigation */}
          <div className="w-full lg:w-[55%] bg-[#0B1120] text-white flex flex-col h-full relative">
             
             {/* Main Navigation List */}
             <div className="flex-grow overflow-y-auto custom-scrollbar px-8 lg:px-24 pt-32 pb-8 flex flex-col">
                <nav className="flex flex-col space-y-6">
                    
                    {/* COMPANY */}
                    <div className="group">
                        <button 
                            onClick={() => toggleSection('company')}
                            className="w-full flex items-center justify-between text-2xl lg:text-3xl font-bold uppercase tracking-wider hover:text-ss-teal transition-colors text-left"
                        >
                            Company
                            <div className="p-2 border border-white/20 rounded-full group-hover:border-ss-teal group-hover:text-ss-teal transition-colors">
                                <ChevronDown size={16} className={`transition-transform duration-300 ${activeMenuSection === 'company' ? 'rotate-180' : ''}`} />
                            </div>
                        </button>
                        
                        <div className={`overflow-hidden transition-all duration-500 ease-in-out ${activeMenuSection === 'company' ? 'max-h-[300px] opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                            <div className="grid grid-cols-1 gap-2 ml-1">
                                {COMPANY_LINKS.map((link) => (
                                    <button 
                                        key={link}
                                        className="text-left text-slate-400 hover:text-white text-sm uppercase tracking-widest py-2 flex items-center gap-2 group/link"
                                        onClick={() => handleCompanyLink(link)}
                                    >
                                        <div className="w-0 group-hover/link:w-4 h-[1px] bg-ss-teal transition-all duration-300"></div>
                                        {link}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* PRODUCTS */}
                    <div className="group">
                        <button 
                            onClick={() => toggleSection('products')}
                            className="w-full flex items-center justify-between text-2xl lg:text-3xl font-bold uppercase tracking-wider hover:text-ss-teal transition-colors text-left"
                        >
                            Our Solutions
                            <div className="p-2 border border-white/20 rounded-full group-hover:border-ss-teal group-hover:text-ss-teal transition-colors">
                                <ChevronDown size={16} className={`transition-transform duration-300 ${activeMenuSection === 'products' ? 'rotate-180' : ''}`} />
                            </div>
                        </button>

                        <div className={`overflow-hidden transition-all duration-500 ease-in-out ${activeMenuSection === 'products' ? 'max-h-[500px] overflow-y-auto opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                            {/* Updated to display 12 products in a grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 ml-1 pb-4">
                                {PRODUCTS.map((product) => (
                                    <button 
                                        key={product.title}
                                        className="text-left group/item flex items-start gap-3 py-2"
                                        onClick={() => handleLinkClick()}
                                    >
                                        <div className="mt-0.5 text-ss-teal opacity-50 group-hover/item:opacity-100 group-hover/item:scale-110 transition-all">
                                            <product.icon size={16} />
                                        </div>
                                        <div>
                                            <span className="block text-slate-300 group-hover/item:text-white text-sm uppercase tracking-wider font-bold transition-colors">
                                                {product.title}
                                            </span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* ONDC */}
                    <button 
                        onClick={() => handleLinkClick(() => onNavigate?.('ondc'))}
                        className="w-full flex items-center justify-between text-2xl lg:text-3xl font-bold uppercase tracking-wider hover:text-ss-teal transition-colors text-left group"
                    >
                        ONDC Network
                        <div className="p-2 border border-white/20 rounded-full group-hover:border-ss-teal group-hover:text-ss-teal transition-colors opacity-0 group-hover:opacity-100">
                             <ArrowRight size={16} />
                        </div>
                    </button>

                    {/* Mobility - OneTicket (Updated: External Link) */}
                    <button 
                        onClick={() => {
                             window.open('https://oneticket.co.in', '_blank');
                             setIsMenuOpen(false);
                        }}
                        className="w-full flex items-center justify-between text-2xl lg:text-3xl font-bold uppercase tracking-wider hover:text-ss-teal transition-colors text-left group"
                    >
                        Mobility - OneTicket
                        <div className="p-2 border border-white/20 rounded-full group-hover:border-ss-teal group-hover:text-ss-teal transition-colors opacity-0 group-hover:opacity-100">
                             <ArrowRight size={16} />
                        </div>
                    </button>

                    {/* Newsroom (Updated: Direct Page) */}
                    <button 
                        onClick={() => handleLinkClick(() => onNavigate?.('newsroom'))}
                        className="w-full flex items-center justify-between text-2xl lg:text-3xl font-bold uppercase tracking-wider hover:text-ss-teal transition-colors text-left group"
                    >
                        Newsroom
                        <div className="p-2 border border-white/20 rounded-full group-hover:border-ss-teal group-hover:text-ss-teal transition-colors opacity-0 group-hover:opacity-100">
                             <ArrowRight size={16} />
                        </div>
                    </button>

                    {/* Careers */}
                    <button 
                        onClick={() => handleLinkClick()}
                        className="w-full flex items-center justify-between text-2xl lg:text-3xl font-bold uppercase tracking-wider hover:text-ss-teal transition-colors text-left group"
                    >
                        Careers
                        <div className="p-2 border border-white/20 rounded-full group-hover:border-ss-teal group-hover:text-ss-teal transition-colors opacity-0 group-hover:opacity-100">
                             <ArrowRight size={16} />
                        </div>
                    </button>

                </nav>

                {/* Added Buttons Section within the scrollable area or pinned */}
                <div className="mt-12 mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button 
                      onClick={() => handleLinkClick()}
                      className="flex items-center justify-center gap-3 w-full py-4 rounded-sm border border-white/20 hover:border-ss-teal text-white hover:text-ss-teal transition-all group bg-white/5"
                    >
                       <UserCircle size={20} className="text-slate-400 group-hover:text-current transition-colors"/>
                       <span className="uppercase tracking-[0.2em] text-xs font-bold">Client Login</span>
                    </button>

                    <Button 
                        fullWidth 
                        size="md" 
                        className="shadow-xl"
                        onClick={(e) => {
                            handleDemoClick(e);
                            setIsMenuOpen(false);
                        }}
                    >
                        Request a Demo
                    </Button>
                </div>
             </div>

             {/* BOTTOM BAR: Switch Mode */}
             <div 
                className="w-full py-5 px-8 lg:px-24 bg-white text-slate-900 flex items-center justify-between cursor-pointer hover:bg-slate-200 transition-colors border-t border-slate-200"
                onClick={toggleTheme}
             >
                 <span className="text-sm font-bold uppercase tracking-widest">Switch Mode</span>
                 {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
             </div>

          </div>
        </div>
      </div>
    </>
  );
};