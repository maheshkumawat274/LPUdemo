
import React from 'react';

const Scholarship: React.FC = () => {
  return (
    <section id="scholarship" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-slate-900">LPUNEST <span className="text-orange-600">Scholarship Information</span></h2>
          <p className="text-slate-600 max-w-2xl mx-auto">LPU offers significant financial benefits based on merit to ensure quality education is accessible.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="bg-slate-50 p-8 rounded-3xl">
              <h3 className="text-xl font-bold mb-6 text-slate-900 flex items-center gap-2">
                <i className="fas fa-trophy text-orange-500"></i> Basis of Scholarship
              </h3>
              <div className="space-y-4">
                {[
                  { label: 'LPUNEST Score', icon: 'fa-star' },
                  { label: 'Academic Performance', icon: 'fa-graduation-cap' },
                  { label: 'Category-based criteria (as per LPU norms)', icon: 'fa-users' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm">
                    <i className={`fas ${item.icon} text-orange-600 w-5`}></i>
                    <span className="font-medium text-slate-800">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-orange-600 p-8 rounded-3xl text-white">
              <h3 className="text-xl font-bold mb-4">Our Platform Guidance</h3>
              <p className="mb-6 opacity-90">We help students understand the complexities of the scholarship system:</p>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <i className="fas fa-check"></i> Analysis of Scholarship slabs
                </li>
                <li className="flex items-center gap-2">
                  <i className="fas fa-check"></i> Eligibility requirements deep-dive
                </li>
                <li className="flex items-center gap-2">
                  <i className="fas fa-check"></i> How to improve scores for maximum scholarship
                </li>
              </ul>
            </div>
          </div>
          
          <div className="flex items-center">
            <div className="grid grid-cols-2 gap-6 w-full">
              <div className="bg-blue-50 p-8 rounded-3xl text-center">
                <h4 className="text-4xl font-bold text-blue-600 mb-2">UG</h4>
                <p className="text-slate-600 font-semibold">Undergraduate Programs</p>
                <p className="text-xs text-slate-400 mt-2">B.Tech, BBA, BCA, BA, B.Sc</p>
              </div>
              <div className="bg-emerald-50 p-8 rounded-3xl text-center">
                <h4 className="text-4xl font-bold text-emerald-600 mb-2">PG</h4>
                <p className="text-slate-600 font-semibold">Postgraduate Programs</p>
                <p className="text-xs text-slate-400 mt-2">MBA, M.Tech, MCA</p>
              </div>
              <div className="col-span-2 bg-slate-900 p-10 rounded-3xl text-white relative overflow-hidden">
                <div className="relative z-10">
                  <h4 className="text-2xl font-bold mb-2">Direct Admission</h4>
                  <p className="text-slate-400 leading-relaxed">LPUNEST helps students secure direct admission and provides financial benefits in the form of scholarships.</p>
                </div>
                <i className="fas fa-shield-heart absolute -bottom-4 -right-4 text-white/5 text-[120px]"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Scholarship;
