import React, { useState } from 'react';
import { Button } from './Button';
import { Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for contacting SequelString. We will get back to you shortly.');
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="relative py-40 text-white overflow-hidden bg-ss-deep">
      
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-ss-mid opacity-10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-ss-teal opacity-10 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2 pointer-events-none" />

      {/* Content Container - Elite Spacing */}
      <div className="container mx-auto px-8 lg:px-32 max-w-[2000px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">
          
          {/* Contact Info */}
          <div className="flex flex-col justify-center">
            <h2 className="text-ss-teal font-bold tracking-[0.3em] uppercase text-sm mb-6">Get in Touch</h2>
            <h3 className="text-5xl lg:text-7xl font-bold mb-10 leading-tight">Let's Build the Future Together</h3>
            <p className="text-gray-300 text-xl font-light mb-16 max-w-lg leading-relaxed">
              Ready to automate your workflows or migrate to the cloud? Our experts are waiting to hear from you.
            </p>

            <div className="space-y-10">
              <div className="flex items-start gap-6 group">
                <div className="p-4 bg-white/5 rounded-2xl text-ss-teal group-hover:bg-white/10 transition-colors">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="font-semibold text-xl mb-1">Visit Us</h4>
                  <p className="text-gray-400 font-light">{COMPANY_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="p-4 bg-white/5 rounded-2xl text-ss-teal group-hover:bg-white/10 transition-colors">
                  <Mail size={28} />
                </div>
                <div>
                  <h4 className="font-semibold text-xl mb-1">Email Us</h4>
                  <p className="text-gray-400 font-light">{COMPANY_INFO.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="p-4 bg-white/5 rounded-2xl text-ss-teal group-hover:bg-white/10 transition-colors">
                  <Phone size={28} />
                </div>
                <div>
                  <h4 className="font-semibold text-xl mb-1">Call Us</h4>
                  <p className="text-gray-400 font-light">+1 (555) 123-4567</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-3xl p-10 lg:p-16 text-slate-900 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-3 tracking-wide uppercase">Full Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full px-6 py-4 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-ss-mid focus:ring-2 focus:ring-ss-mid/20 outline-none transition-all text-lg"
                  placeholder="John Doe"
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-3 tracking-wide uppercase">Work Email</label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full px-6 py-4 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-ss-mid focus:ring-2 focus:ring-ss-mid/20 outline-none transition-all text-lg"
                  placeholder="john@company.com"
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-slate-700 mb-3 tracking-wide uppercase">How can we help?</label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  className="w-full px-6 py-4 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-ss-mid focus:ring-2 focus:ring-ss-mid/20 outline-none transition-all resize-none text-lg"
                  placeholder="Tell us about your project needs..."
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                ></textarea>
              </div>

              <Button fullWidth type="submit" size="lg" className="mt-4 rounded-xl py-5 text-lg shadow-xl hover:shadow-2xl">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};