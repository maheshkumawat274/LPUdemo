
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-12 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-orange-600 text-white p-2 rounded-lg">
                <i className="fas fa-graduation-cap text-lg"></i>
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">
                LPUNEST <span className="text-orange-600">Guidance</span>
              </span>
            </div>
            <p className="text-slate-500 max-w-sm leading-relaxed mb-6">
              Empowering students with clarity and resources for their LPUNEST 2026 examination. Our private platform is dedicated to your academic success.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-slate-50 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-full flex items-center justify-center transition-all">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-slate-50 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-full flex items-center justify-center transition-all">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-slate-50 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-full flex items-center justify-center transition-all">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-slate-900">Important Links</h4>
            <ul className="space-y-4 text-slate-500 text-sm">
              <li><a href="#pattern" className="hover:text-orange-600 transition-colors">Exam Pattern</a></li>
              <li><a href="#scholarship" className="hover:text-orange-600 transition-colors">Scholarship Slabs</a></li>
              <li><a href="#blog" className="hover:text-orange-600 transition-colors">Preparation Blog</a></li>
              <li><a href="https://www.lpu.in" target="_blank" className="hover:text-orange-600 transition-colors">Official LPU Site</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-slate-900">Legal</h4>
            <ul className="space-y-4 text-slate-500 text-sm">
              <li><a href="#" className="hover:text-orange-600 transition-colors">Terms of Use</a></li>
              <li><a href="#" className="hover:text-orange-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-orange-600 transition-colors">Disclaimer</a></li>
              <li><a href="#" className="hover:text-orange-600 transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-slate-100">
          <div className="bg-slate-50 p-6 rounded-2xl mb-8">
            <h5 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
              <i className="fas fa-info-circle text-orange-600"></i> Disclaimer
            </h5>
            <p className="text-xs text-slate-500 leading-relaxed">
              This website is a private educational guidance platform. It is not affiliated with, associated with, or endorsed by Lovely Professional University (LPU) in any way. All trademarks, logos, and names belong to their respective owners. Information provided on this website is for guidance purposes only and should not be considered official. For official LPUNEST information, application forms, and updates, please visit the official Lovely Professional University website.
            </p>
          </div>
          <p className="text-center text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} LPUNEST Guidance Hub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
