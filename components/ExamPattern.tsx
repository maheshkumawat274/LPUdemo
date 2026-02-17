
import React from 'react';

const ExamPattern: React.FC = () => {
  return (
    <section id="pattern" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight">LPUNEST Exam Pattern <br /><span className="text-orange-600">Overview</span></h2>
            <p className="text-slate-600 mb-10 leading-relaxed">
              LPUNEST is a student-friendly online examination designed to assess aptitude and subject knowledge. The pattern varies depending on the program selected (Undergraduate vs Postgraduate).
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: 'fa-check-double', title: 'Format', desc: 'Multiple Choice Questions (MCQs)' },
                { icon: 'fa-globe', title: 'Mode', desc: 'Conducted in Online Mode' },
                { icon: 'fa-clock', title: 'Timing', desc: 'Time-based Examination' },
                { icon: 'fa-award', title: 'Benefit', desc: 'Score-based Scholarship' }
              ].map((item, i) => (
                <div key={i} className="p-5 bg-white rounded-2xl border border-slate-100 shadow-sm">
                  <i className={`fas ${item.icon} text-orange-600 mb-3`}></i>
                  <h4 className="font-bold text-slate-900 text-sm mb-1">{item.title}</h4>
                  <p className="text-xs text-slate-500">{item.desc}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-sm text-slate-500 italic">
              *Exam pattern may vary depending on the program applied for.
            </p>
          </div>
          <div className="md:w-1/2 relative">
            <div className="absolute -inset-4 bg-orange-600/5 blur-2xl rounded-full"></div>
            <img 
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800" 
              alt="Online Test Interface" 
              className="rounded-3xl shadow-2xl relative z-10" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExamPattern;
