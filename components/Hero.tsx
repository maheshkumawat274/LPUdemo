
import React from 'react';

const Hero: React.FC = () => {
  return (
    <header id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full -z-10 bg-gradient-to-br from-orange-50 to-white"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-wider text-orange-700 uppercase bg-orange-100 rounded-full">
            LPUNEST 2026 Admission Guide
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
            Your Complete Gateway to <br />
            <span className="text-orange-600">Lovely Professional University</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-10 leading-relaxed">
            Professional guidance and preparation support for LPUNEST 2026. Secure your future with detailed syllabus breakdowns, scholarship info, and expert strategies.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#pattern" className="px-8 py-4 bg-orange-600 text-white rounded-xl font-bold shadow-xl shadow-orange-200 hover:bg-orange-700 transition-all flex items-center justify-center gap-2">
              Explore Exam Pattern <i className="fas fa-arrow-right"></i>
            </a>
            <a href="#scholarship" className="px-8 py-4 bg-white border-2 border-slate-200 text-slate-800 rounded-xl font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
              Scholarship Details
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
