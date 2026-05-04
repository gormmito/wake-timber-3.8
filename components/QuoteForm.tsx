
import React, { useState } from 'react';

export const QuoteForm: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('sending');

    const formData = new FormData(e.currentTarget);

    try {
     const response = await fetch('/api/quote', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setFormStatus('sent');
        e.currentTarget.reset();
      } else {
        setFormStatus('idle');
        alert('Something went wrong. Please try again.');
      }
    } catch (err) {
      setFormStatus('idle');
      alert('Network error. Please try again.');
    }
  };

  return (
    <section id="quote" className="py-24 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-6 leading-tight">
              Start Your{' '}
              <span className="serif italic text-[#85562E]">Custom Order</span>
            </h2>

            <p className="text-stone-600 text-lg mb-12">
              Because our pricing varies by wood type, quantity, and dimensions,
              we provide personalized quotes within 24 hours. No order is too
              large or too uniquely shaped.
            </p>

            <div className="p-8 rounded-3xl border border-stone-200 bg-white/50 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#85562E]/10 flex items-center justify-center text-[#85562E] font-bold">
                  1
                </div>
                <div>
                  <h4 className="font-bold text-stone-900">
                    Tell us your dimensions
                  </h4>
                  <p className="text-stone-500 text-sm">
                    We specialize in true-to-size cuts that match your blueprints
                    exactly.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#85562E]/10 flex items-center justify-center text-[#85562E] font-bold">
                  2
                </div>
                <div>
                  <h4 className="font-bold text-stone-900">
                    Choose your species
                  </h4>
                  <p className="text-stone-500 text-sm">
                    Locally sourced White Oak, Walnut, Cedar, and Pine available.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#85562E]/10 flex items-center justify-center text-[#85562E] font-bold">
                  3
                </div>
                <div>
                  <h4 className="font-bold text-stone-900">Get it delivered</h4>
                  <p className="text-stone-500 text-sm">
                    Inquire about delivery options or schedule an appointment to hand-select your timber.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* FORM CARD */}
          <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl shadow-stone-200/50 border border-stone-100">
            {formStatus === 'sent' ? (
              <div className="text-center py-20 animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-[#85562E]/10 text-[#85562E] rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg
                    className="w-10 h-10"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>

                <h3 className="text-4xl font-extrabold text-stone-900 mb-2">
                  Request Received
                </h3>
                <p className="text-stone-500 font-medium">
                  We’ll review your details and get back to you within 24 hours.
                </p>

                <button
                  onClick={() => setFormStatus('idle')}
                  className="mt-10 inline-flex items-center gap-2 text-[#85562E] font-bold hover:underline"
                >
                  <span className="text-xl">←</span> Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700 uppercase tracking-wider">
                      Your Name
                    </label>
                    <input
                      required
                      name="name"
                      type="text"
                      placeholder="John Doe"
                      className="w-full px-5 py-4 rounded-2xl bg-stone-50 border border-stone-200 focus:border-[#85562E] outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700 uppercase tracking-wider">
                      Email Address
                    </label>
                    <input
                      required
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      className="w-full px-5 py-4 rounded-2xl bg-stone-50 border border-stone-200 focus:border-[#85562E] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700 uppercase tracking-wider">
                      Who are you?
                    </label>
                    <div className="relative">
                      <select
                        name="customer_type"
                        className="w-full px-5 py-4 rounded-2xl bg-stone-50 border border-stone-200 focus:border-[#85562E] outline-none appearance-none"
                      >
                        <option>General Contractor</option>
                        <option>Hobby Woodworker</option>
                        <option>Homeowner / DIY</option>
                        <option>Other</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-700 uppercase tracking-wider">
                      Phone
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      placeholder="(919) 000-0000"
                      className="w-full px-5 py-4 rounded-2xl bg-stone-50 border border-stone-200 focus:border-[#85562E] outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 uppercase tracking-wider">
                    Project Details & Sizes
                  </label>
                  <textarea
                    required
                    name="project_details"
                    placeholder="Tell us about the wood types, quantities, and specific dimensions you need..."
                    className="w-full px-5 py-4 rounded-2xl bg-stone-50 border border-stone-200 focus:border-[#85562E] outline-none min-h-[150px]"
                  />
                </div>

                <div className="flex items-center gap-3 py-2">
                  <input
                    type="checkbox"
                    id="bulk"
                    name="high_volume_order"
                    className="w-5 h-5 accent-[#85562E] cursor-pointer"
                  />
                  <label
                    htmlFor="bulk"
                    className="text-stone-700 font-medium cursor-pointer"
                  >
                    This is a large scale project
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  className="w-full py-5 bg-[#85562E] text-white rounded-2xl text-xl font-bold hover:bg-[#6b4525] transition-all shadow-xl shadow-[#85562E]/20 active:scale-[0.98]"
                >
                  {formStatus === 'sending'
                    ? 'Sending Request...'
                    : 'Send Quote Request'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
