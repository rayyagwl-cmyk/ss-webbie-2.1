import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

interface PrivacyProps {
  onBack: () => void;
}

export const Privacy: React.FC<PrivacyProps> = ({ onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen pt-32 px-8 lg:px-32 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 relative animate-in fade-in duration-700">
      <div className="max-w-[1200px] mx-auto pb-32">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-ss-deep mb-12 transition-colors uppercase tracking-widest text-xs font-bold"
        >
          <ArrowLeft size={16} /> Back to Home
        </button>

        <h1 className="text-5xl lg:text-8xl font-light text-slate-900 dark:text-white mb-16 leading-[1]">
            Privacy <span className="font-semibold text-ss-deep dark:text-ss-teal">Policy</span>
        </h1>

        <div className="max-w-4xl space-y-16">
            
            <section>
                <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Introduction</h2>
                <p className="text-xl text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                    At SequelString AI, we are committed to maintaining the trust and confidence of our customers and visitors to our website. In this Privacy Policy, we’ve provided detailed information on when and why we collect your personal information, how we use it, the limited conditions under which we may disclose it to others, and how we keep it secure.
                </p>
            </section>

            <section className="border-t border-slate-200 dark:border-slate-800 pt-10">
                <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Information Collection</h2>
                <div className="text-xl text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                    <p className="mb-4">We collect and process the following information:</p>
                    <ul className="list-disc pl-5 space-y-3 marker:text-ss-teal">
                        <li>Personal Identifiers: Your name, email address, and phone number.</li>
                        <li>Demographic Information: Such as your age, gender, and occupation.</li>
                        <li>Location Data: Your geographical location.</li>
                        <li>Usage Data: Information on how you interact with our website or product.</li>
                        <li>Financial Information: Your payment and billing information.</li>
                    </ul>
                </div>
            </section>

            <section className="border-t border-slate-200 dark:border-slate-800 pt-10">
                <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Use of Information</h2>
                <div className="text-xl text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                    <p className="mb-4">Your information is used for the following purposes:</p>
                    <ul className="list-disc pl-5 space-y-3 marker:text-ss-teal">
                        <li>Service Provisioning: To provide and improve our services.</li>
                        <li>Customer Support: To communicate with you about your use of our services.</li>
                        <li>Marketing Activities: Subject to your consent, we may send you promotional emails and newsletters.</li>
                        <li>Research and Analytics: To understand how our services are used and how we can improve them.</li>
                    </ul>
                </div>
            </section>

            <section className="border-t border-slate-200 dark:border-slate-800 pt-10">
                <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Information Sharing</h2>
                <div className="text-xl text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                    <p className="mb-4">We may share your information in the following cases:</p>
                    <ul className="list-disc pl-5 space-y-3 marker:text-ss-teal">
                        <li>With Service Providers: To assist in the delivery of our services.</li>
                        <li>For Legal Reasons: When required by law or to respond to legal processes.</li>
                        <li>During Business Transfers: As part of a merger or acquisition.</li>
                    </ul>
                </div>
            </section>

            <section className="border-t border-slate-200 dark:border-slate-800 pt-10">
                <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">User Rights</h2>
                <div className="text-xl text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                    <p className="mb-4">You have the right to:</p>
                    <ul className="list-disc pl-5 space-y-3 marker:text-ss-teal">
                        <li>Access and Update: View and modify your personal data.</li>
                        <li>Opt-Out: Withdraw your consent for certain types of data processing.</li>
                        <li>Delete: Request the deletion of your account and related data.</li>
                    </ul>
                </div>
            </section>

            <section className="border-t border-slate-200 dark:border-slate-800 pt-10">
                <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Security & Global Transfer</h2>
                <div className="text-xl text-slate-600 dark:text-slate-400 font-light leading-relaxed space-y-4">
                    <p>
                        We take the security of your data seriously and use appropriate technical and organizational measures to protect it against unauthorized or unlawful processing and against accidental loss, destruction, or damage.
                    </p>
                    <p>
                         We operate globally, which means your information may be processed in countries outside of your residence. We ensure that these transfers are legally compliant.
                    </p>
                </div>
            </section>

            <section className="border-t border-slate-200 dark:border-slate-800 pt-10 pb-10">
                <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Contact Us</h2>
                <p className="text-xl text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                    If you have any questions about this privacy policy, please contact us at:<br/>
                    <span className="font-medium text-ss-deep dark:text-ss-teal">+91-7208135479, +91-8069409439</span>
                </p>
            </section>

        </div>
      </div>
    </div>
  );
};