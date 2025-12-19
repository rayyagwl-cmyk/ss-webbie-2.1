import React, { useEffect } from 'react';
import { ArrowLeft, ShoppingBag, Network, Zap, CheckCircle, Smartphone, Truck, CreditCard, Activity, Globe } from 'lucide-react';
import { Button } from './Button';

interface ONDCPageProps {
  onBack: () => void;
}

export const ONDCPage: React.FC<ONDCPageProps> = ({ onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen pt-32 bg-slate-50 dark:bg-slate-950 relative animate-in fade-in duration-700 overflow-x-hidden">
      
      {/* Background Ambience */}
      <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-ss-teal/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-0 left-0 w-[600px] h-[600px] bg-ss-deep/10 rounded-full blur-[120px] pointer-events-none"></div>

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
                    <span className="bg-ss-teal text-ss-deep px-4 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase shadow-lg shadow-ss-teal/20">
                        Official Technology Service Provider
                    </span>
                </div>
                <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 dark:text-white mb-8 leading-[1.1]">
                    Democratizing <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-ss-deep to-ss-teal">Digital Commerce</span>
                </h1>
                <p className="text-xl text-slate-600 dark:text-slate-400 font-light leading-relaxed mb-10 max-w-xl border-l-4 border-ss-teal pl-6">
                    SequelString AI enables seamless integration for buyers, sellers, and logistics providers into India's open network revolution. Be part of the UPI moment for e-commerce.
                </p>
                <div className="flex gap-4">
                    <Button size="lg" className="rounded-full shadow-2xl hover:scale-105 transition-transform">Start Integration</Button>
                    <button className="px-8 py-3 rounded-full border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wider hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                        Documentation
                    </button>
                </div>
            </div>
            <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-ss-deep/20 to-ss-teal/20 rounded-full blur-[80px] opacity-60 animate-pulse"></div>
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] border border-white/10 dark:border-slate-700 bg-slate-900/50 backdrop-blur-sm p-4">
                    <img 
                        src="https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=2070&auto=format&fit=crop" 
                        alt="Digital Commerce Network" 
                        className="w-full h-auto rounded-lg opacity-90 hover:scale-105 transition-transform duration-700"
                    />
                    
                    {/* Floating Stats */}
                    <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-6 rounded-lg shadow-xl border-l-4 border-ss-teal flex items-center gap-4 animate-in slide-in-from-bottom-8 duration-1000 delay-300">
                        <Activity className="text-ss-teal" size={32} />
                        <div>
                            <p className="text-sm text-slate-400 font-bold uppercase tracking-wider">Network Uptime</p>
                            <p className="text-2xl font-bold text-slate-900 dark:text-white">99.99%</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* The Problem / Solution Strip */}
        <div className="bg-slate-900 text-white rounded-3xl p-12 lg:p-20 mb-32 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="col-span-1 lg:col-span-1">
                    <h2 className="text-3xl font-bold mb-4">Why ONDC?</h2>
                    <p className="text-slate-400 leading-relaxed">
                        Currently, e-commerce is platform-centric. ONDC shifts it to a network-centric model. Just as UPI allowed money to move freely between banks, ONDC allows products to move freely between any buyer app and any seller app.
                    </p>
                </div>
                <div className="col-span-1 lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex gap-4">
                        <Globe className="text-ss-teal shrink-0" size={32} />
                        <div>
                            <h3 className="text-xl font-bold mb-2">Universal Discoverability</h3>
                            <p className="text-sm text-slate-400">Your products are visible to millions of customers across multiple buyer apps (Paytm, PhonePe, etc) instantly.</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <CreditCard className="text-ss-teal shrink-0" size={32} />
                        <div>
                            <h3 className="text-xl font-bold mb-2">Cost Efficiency</h3>
                            <p className="text-sm text-slate-400">Drastically lower customer acquisition costs and commission rates compared to traditional marketplaces.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Offerings Grid */}
        <div className="mb-32">
            <div className="text-center mb-16">
                <h2 className="text-ss-deep dark:text-ss-teal font-bold tracking-[0.2em] uppercase text-sm mb-4">Our Stack</h2>
                <h3 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white">Complete ONDC Enablement</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Card 1 */}
                <div className="bg-white dark:bg-slate-800 p-10 shadow-lg border-t-4 border-ss-deep rounded-sm hover:-translate-y-2 transition-transform duration-300 group">
                    <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-ss-deep dark:text-white mb-8 rounded-2xl group-hover:bg-ss-deep group-hover:text-white transition-colors">
                        <ShoppingBag size={32} />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Seller Apps</h3>
                    <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                        For Brands, Retailers, and D2C. We provide the connector node that broadcasts your inventory to the entire network.
                    </p>
                    <ul className="space-y-3">
                        <li className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                            <CheckCircle size={16} className="text-ss-teal" /> Catalog Digitization
                        </li>
                        <li className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                            <CheckCircle size={16} className="text-ss-teal" /> Real-time Inventory Sync
                        </li>
                        <li className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                            <CheckCircle size={16} className="text-ss-teal" /> Order Management
                        </li>
                    </ul>
                </div>

                {/* Card 2 */}
                <div className="bg-white dark:bg-slate-800 p-10 shadow-lg border-t-4 border-ss-teal rounded-sm hover:-translate-y-2 transition-transform duration-300 group relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-ss-teal text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest">Most Popular</div>
                    <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-ss-deep dark:text-white mb-8 rounded-2xl group-hover:bg-ss-teal group-hover:text-white transition-colors">
                        <Smartphone size={32} />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Buyer Apps</h3>
                    <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                        For Startups and Enterprises. Build your own Super App. Enable your users to shop for anything, from grocery to mobility.
                    </p>
                    <ul className="space-y-3">
                        <li className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                            <CheckCircle size={16} className="text-ss-teal" /> Unified Search API
                        </li>
                        <li className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                            <CheckCircle size={16} className="text-ss-teal" /> Dynamic UI Rendering
                        </li>
                        <li className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                            <CheckCircle size={16} className="text-ss-teal" /> Hyperlocal Discovery
                        </li>
                    </ul>
                </div>

                {/* Card 3 */}
                <div className="bg-white dark:bg-slate-800 p-10 shadow-lg border-t-4 border-slate-400 rounded-sm hover:-translate-y-2 transition-transform duration-300 group">
                    <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-ss-deep dark:text-white mb-8 rounded-2xl group-hover:bg-slate-600 group-hover:text-white transition-colors">
                        <Truck size={32} />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Logistics & IGM</h3>
                    <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                        Infrastructure for the physical movement of goods and grievance redressal mechanisms.
                    </p>
                    <ul className="space-y-3">
                        <li className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                            <CheckCircle size={16} className="text-ss-teal" /> Last Mile Optimization
                        </li>
                        <li className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                            <CheckCircle size={16} className="text-ss-teal" /> Automated Issue Reporting
                        </li>
                        <li className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                            <CheckCircle size={16} className="text-ss-teal" /> Real-time Tracking
                        </li>
                    </ul>
                </div>
            </div>
        </div>

        {/* Integration Steps */}
        <div className="border-t border-slate-200 dark:border-slate-800 pt-20">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                 <div>
                     <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">How we integrate you</h2>
                     <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-8">
                         Our middleware sits between your ERP/Systems and the ONDC Gateway. We handle the complex Beckn Protocol signaling so you can focus on your business logic.
                     </p>
                     <Button variant="outline">View Architecture</Button>
                 </div>
                 <div className="space-y-8">
                     <div className="flex gap-6">
                         <div className="w-12 h-12 rounded-full bg-ss-deep text-white flex items-center justify-center font-bold text-xl shrink-0">1</div>
                         <div>
                             <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Protocol Mapping</h4>
                             <p className="text-slate-500 dark:text-slate-400 text-sm">We map your internal APIs (inventory, price, serviceability) to ONDC's Beckn protocol schema.</p>
                         </div>
                     </div>
                     <div className="flex gap-6">
                         <div className="w-12 h-12 rounded-full bg-ss-deep text-white flex items-center justify-center font-bold text-xl shrink-0">2</div>
                         <div>
                             <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Testing & Compliance</h4>
                             <p className="text-slate-500 dark:text-slate-400 text-sm">Rigorous testing on the ONDC Staging environment to ensure 100% compliance with network policies.</p>
                         </div>
                     </div>
                     <div className="flex gap-6">
                         <div className="w-12 h-12 rounded-full bg-ss-teal text-white flex items-center justify-center font-bold text-xl shrink-0">3</div>
                         <div>
                             <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Go Live</h4>
                             <p className="text-slate-500 dark:text-slate-400 text-sm">Deploy to production. Your catalog becomes instantly searchable by millions of network users.</p>
                         </div>
                     </div>
                 </div>
             </div>
        </div>
      </div>
    </div>
  );
};