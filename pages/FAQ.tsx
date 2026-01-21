
import React, { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { FAQS } from '../constants';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="max-w-4xl mx-auto px-4 py-24">
      <div className="text-center mb-16">
        <div className="bg-blue-600/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue-600">
          <HelpCircle className="w-8 h-8" />
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Have Questions?</h1>
        <p className="text-slate-500 text-lg">Everything you need to know about shopping with Marvorel Store.</p>
      </div>

      <div className="space-y-4">
        {FAQS.map((faq, idx) => (
          <div 
            key={idx} 
            className={`border rounded-2xl transition-all overflow-hidden ${
              openIndex === idx ? 'border-blue-200 bg-blue-50/30 shadow-md' : 'border-slate-200 bg-white hover:border-slate-300 shadow-sm'
            }`}
          >
            <button
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full px-8 py-6 flex items-center justify-between text-left group"
            >
              <span className={`text-lg font-bold transition-colors ${
                openIndex === idx ? 'text-blue-600' : 'text-slate-900 group-hover:text-blue-600'
              }`}>
                {faq.question}
              </span>
              <div className={`flex-shrink-0 ml-4 transition-transform ${openIndex === idx ? 'rotate-180' : ''}`}>
                {openIndex === idx ? (
                  <Minus className="w-5 h-5 text-blue-600" />
                ) : (
                  <Plus className="w-5 h-5 text-slate-400" />
                )}
              </div>
            </button>
            {openIndex === idx && (
              <div className="px-8 pb-8">
                <div className="h-px bg-blue-100 mb-6" />
                <p className="text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-20 p-10 bg-slate-900 rounded-3xl text-center text-white relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-2xl font-bold mb-4">Still need help?</h3>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">
            Can't find the answer you're looking for? Reach out to our customer support team directly.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://wa.me/2348123456789" className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-xl font-bold transition-colors">
              Chat on WhatsApp
            </a>
            <a href="mailto:support@marvorelstore.com" className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-xl font-bold transition-colors">
              Email Support
            </a>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      </div>
    </div>
  );
};

export default FAQ;
