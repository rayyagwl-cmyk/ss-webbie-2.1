import React, { useEffect } from 'react';
import { ArrowLeft, Map, QrCode, Smartphone, Train, Bus, CreditCard, Shield } from 'lucide-react';
import { Button } from './Button';

interface OneTicketPageProps {
  onBack: () => void;
}

export const OneTicketPage: React.FC<OneTicketPageProps> = ({ onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen pt-32 bg-slate-50 dark:bg-slate-950 relative animate-in fade-in duration-700 overflow-x-hidden">
      
      {/* Background Ambience */}
      <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-ss-mid/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-0 left-0 w-[600px] h-[600px] bg-ss-teal/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-[2000px] mx-auto px-8 lg:px-32 pb-32 relative z-10">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-ss-deep mb-12 transition-colors uppercase tracking-widest text-xs font-bold"
        >
          <ArrowLeft size={16} /> Back to Home
        </button>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
            <div>
                <div className="flex items-center gap-4 mb-8">
                    <span className="bg-ss-deep text-white px-4 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase shadow-lg">
                        Unified Urban Mobility
                    </span>
                </div>
                <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 dark:text-white mb-8 leading-[1.1]">
                    One Nation. <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-ss-deep to-ss-mid">One Ticket.</span>
                </h1>
                <p className="text-xl text-slate-600 dark:text-slate-400 font-light leading-relaxed mb-10 max-w-xl border-l-4 border-ss-deep pl-6">
                    A revolutionary QR-based ticketing solution integrating Metro, Bus, and Last-Mile connectivity into a single, seamless digital experience.
                </p>
                <div className="flex gap-4">
                    <Button size="lg" className="rounded-full shadow-2xl hover:scale-105 transition-transform">Partner With Us</Button>
                    <button className="px-8 py-3 rounded-full border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wider hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                        Download Brochure
                    </button>
                </div>
            </div>
            <div className="relative">
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-white/10 dark:border-slate-700">
                    <img 
                        src="https://images.unsplash.com/photo-1555620953-f72671212871?q=80&w=2070&auto=format&fit=crop" 
                        alt="Urban Transit Mobility" 
                        className="w-full h-auto rounded-lg opacity-90"
                    />
                </div>
                {/* Decoration Element */}
                <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-ss-teal rounded-full mix-blend-multiply filter blur-2xl opacity-50"></div>
                <div className="absolute -top-12 -left-12 w-48 h-48 bg-ss-deep rounded-full mix-blend-multiply filter blur-2xl opacity-50"></div>
            </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-xl shadow-lg border border-slate-100 dark:border-slate-800">
                <QrCode className="text-ss-deep w-12 h-12 mb-6" />
                <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Universal QR</h3>
                <p className="text-slate-600 dark:text-slate-400 font-light">One QR code for entry and exit across different metro lines and bus networks. No more switching apps.</p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-8 rounded-xl shadow-lg border border-slate-100 dark:border-slate-800">
                <Map className="text-ss-deep w-12 h-12 mb-6" />
                <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Intermodal Planning</h3>
                <p className="text-slate-600 dark:text-slate-400 font-light">Intelligent route planning that combines Metro, Bus, and Cab options for the fastest commute.</p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-8 rounded-xl shadow-lg border border-slate-100 dark:border-slate-800">
                <CreditCard className="text-ss-deep w-12 h-12 mb-6" />
                <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Unified Wallet</h3>
                <p className="text-slate-600 dark:text-slate-400 font-light">Seamless payments via UPI, NCMC cards, and digital wallets. Pay once for the entire journey.</p>
            </div>
        </div>

        {/* Integration Partners Strip */}
        <div className="border-t border-slate-200 dark:border-slate-800 pt-20">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                 <div>
                     <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Powered by SequelString</h2>
                     <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-8 text-lg">
                         We are the technological backbone behind major urban transit networks in India, handling over 2 million transactions daily with 99.99% uptime.
                     </p>
                 </div>
                 <div className="grid grid-cols-2 gap-6">
                     <div className="flex items-center gap-4">
                        <Train className="text-ss-teal" size={24} />
                        <span className="font-bold text-slate-700 dark:text-slate-300">Metro Networks</span>
                     </div>
                     <div className="flex items-center gap-4">
                        <Bus className="text-ss-teal" size={24} />
                        <span className="font-bold text-slate-700 dark:text-slate-300">City Bus Services</span>
                     </div>
                     <div className="flex items-center gap-4">
                        <Smartphone className="text-ss-teal" size={24} />
                        <span className="font-bold text-slate-700 dark:text-slate-300">WhatsApp Ticketing</span>
                     </div>
                     <div className="flex items-center gap-4">
                        <Shield className="text-ss-teal" size={24} />
                        <span className="font-bold text-slate-700 dark:text-slate-300">Secure Gateways</span>
                     </div>
                 </div>
             </div>
        </div>

      </div>
    </div>
  );
};