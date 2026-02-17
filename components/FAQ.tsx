
import React from 'react';
import { FAQS } from '../constants';

const FAQ: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-extrabold text-center mb-12">Common <span className="text-orange-600">Questions</span></h2>
        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <details key={i} className="group bg-slate-50 rounded-2xl p-6 [&_summary::-webkit-details-marker]:hidden cursor-pointer border border-transparent hover:border-orange-200 transition-all">
              <summary className="flex items-center justify-between gap-4">
                <h3 className="font-bold text-slate-900">{faq.question}</h3>
                <span className="shrink-0 transition-transform group-open:-rotate-180">
                  <i className="fas fa-chevron-down"></i>
                </span>
              </summary>
              <p className="mt-4 text-slate-600 leading-relaxed text-sm">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
