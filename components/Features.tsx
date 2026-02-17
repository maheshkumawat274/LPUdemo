
import React from 'react';

const Features: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Why LPUNEST Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold mb-4">Why LPUNEST is Important for Students?</h2>
            <div className="w-20 h-1 bg-orange-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: 'fa-university', text: 'Opportunity to study at one of India’s leading private universities' },
              { icon: 'fa-coins', text: 'Scholarships based on performance' },
              { icon: 'fa-laptop', text: 'Online exam format (student-friendly)' },
              { icon: 'fa-door-open', text: 'Admission to a wide range of programs' },
              { icon: 'fa-calendar-days', text: 'Multiple exam cycles available' }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-slate-50 rounded-2xl hover:shadow-md transition-all">
                <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center shrink-0">
                  <i className={`fas ${item.icon}`}></i>
                </div>
                <p className="text-slate-700 font-medium">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How We Help Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800" className="rounded-3xl shadow-2xl" alt="Students helping each other" />
            <div className="absolute -bottom-6 -right-6 bg-orange-600 text-white p-8 rounded-3xl shadow-xl hidden md:block">
              <p className="text-3xl font-bold">100%</p>
              <p className="text-sm opacity-80">Guidance Focused</p>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-extrabold mb-6 text-slate-900">How We Help LPUNEST Aspirants</h2>
            <p className="text-slate-600 mb-8">We provide structured and reliable guidance to students appearing for LPUNEST. Our support includes:</p>
            <ul className="space-y-4">
              {[
                'Detailed explanation of LPUNEST exam pattern',
                'Updated syllabus information',
                'Preparation strategies for beginners',
                'Time management tips for online exams',
                'Scholarship criteria guidance',
                'Admission process support',
                'Counselling and query resolution'
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-700">
                  <i className="fas fa-check-circle text-emerald-500 mt-1"></i>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 p-6 bg-orange-50 border-l-4 border-orange-500 rounded-r-2xl">
              <h4 className="font-bold text-orange-900 mb-2">🎯 Our Objective:</h4>
              <p className="text-orange-800">To help students achieve the best possible score in LPUNEST through proper guidance and clarity.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
