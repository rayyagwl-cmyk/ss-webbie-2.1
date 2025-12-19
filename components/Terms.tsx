import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

interface TermsProps {
  onBack: () => void;
}

export const Terms: React.FC<TermsProps> = ({ onBack }) => {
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
            Terms of <span className="font-semibold text-ss-deep dark:text-ss-teal">Service</span>
        </h1>

        <div className="max-w-4xl space-y-16">
            
            <section>
                <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Role of SequelString AI</h2>
                <div className="text-xl text-slate-600 dark:text-slate-400 font-light leading-relaxed space-y-6">
                    <p>
                        SequelString AI provides a technology platform that facilitates the purchase of metro tickets. We do not operate the metro services nor do we have control over their operations. Our role is limited to offering an online platform for ticket booking and related services.
                    </p>
                    <p>
                        The metro ticket booking confirmation provided by SequelString AI is based on information updated by the metro authorities regarding seat availability, schedules, fares, and other travel details.
                    </p>
                    <p>
                        SequelString AI does not have any influence or control over metro authorities’ policies, operational decisions, or service conditions. All service-related aspects, including metro schedules, station facilities, and passenger regulations, are managed by the respective metro authority.
                    </p>
                </div>
            </section>

            <section className="border-t border-slate-200 dark:border-slate-800 pt-10">
                <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Limitation of Liability</h2>
                <div className="text-xl text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                    <p className="mb-6">In its role as a technology platform enabling metro ticket transactions, SequelString AI is not responsible for:</p>
                    <ul className="list-disc pl-5 space-y-3 marker:text-ss-teal">
                        <li>Delays, cancellations, or rescheduling of metro services.</li>
                        <li>The operational conditions of metro services, including station amenities and train facilities.</li>
                        <li>Any loss, theft, or damage of passengers' belongings.</li>
                        <li>Any issues related to ticket validation or scanning at metro stations.</li>
                        <li>Failure of metro authorities to fulfill their obligations or meet service expectations.</li>
                        <li>Changes in routes, fares, or schedules decided by the metro authority without prior notice.</li>
                    </ul>
                    <p className="mt-6">
                        SequelString AI shall not be liable for any direct, indirect, incidental, or consequential damages arising from the use of metro services. The final responsibility for service delivery and passenger safety lies with the metro authorities.
                    </p>
                </div>
            </section>

            <section className="border-t border-slate-200 dark:border-slate-800 pt-10">
                <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Responsibilities of Users</h2>
                <div className="text-xl text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                    <p className="mb-6">Users of SequelString AI’s metro ticket services must adhere to the following responsibilities:</p>
                    <ul className="list-disc pl-5 space-y-3 marker:text-ss-teal">
                        <li>Ensure accuracy of travel details before confirming ticket bookings.</li>
                        <li>Carry a valid government-issued identity proof when required by metro authorities.</li>
                        <li>Follow the metro authority's rules, guidelines, and safety protocols.</li>
                        <li>Reach the metro station on time, as per the scheduled departure.</li>
                        <li>Validate and use tickets within the specified validity period.</li>
                        <li>Contact metro authorities for any operational concerns or service-related inquiries.</li>
                    </ul>
                </div>
            </section>

            <section className="border-t border-slate-200 dark:border-slate-800 pt-10">
                <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Cancellation & Refunds</h2>
                <div className="text-xl text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                    <p className="mb-4">Ticket cancellations and refunds are subject to the policies of the respective metro authority.</p>
                    <p>SequelString AI follows the refund process determined by the metro authority and does not have the discretion to alter or override their decisions.</p>
                </div>
            </section>

            <section className="border-t border-slate-200 dark:border-slate-800 pt-10">
                <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Payments</h2>
                <div className="text-xl text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                    <ul className="list-disc pl-5 space-y-3 marker:text-ss-teal">
                        <li>Ticket prices are set by the metro authority and may include applicable taxes and service fees.</li>
                        <li>Payment for metro tickets must be completed through the accepted payment methods on SequelString AI’s platform.</li>
                        <li>In case of failed transactions where the amount is deducted but the ticket is not issued, refunds will be processed as per our standard policy.</li>
                    </ul>
                </div>
            </section>

            <section className="border-t border-slate-200 dark:border-slate-800 pt-10">
                <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Data Privacy</h2>
                <div className="text-xl text-slate-600 dark:text-slate-400 font-light leading-relaxed space-y-4">
                    <p>User data collected for ticket bookings will be securely stored and processed in compliance with applicable data protection laws.</p>
                    <p>SequelString AI does not share user data with unauthorized third parties without user consent, except as required by law.</p>
                    <p>Users are responsible for maintaining the confidentiality of their account credentials and payment information.</p>
                </div>
            </section>

        </div>
      </div>
    </div>
  );
};