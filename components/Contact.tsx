
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row gap-16">
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-8 leading-tight">Ready to start your <br /> <span className="text-orange-500">LPU Journey?</span></h2>
            <p className="text-slate-400 mb-12 text-lg">Contact our guidance experts for free counselling and pattern explanation. We are here to help you succeed.</p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center text-orange-500 text-xl">
                  <i className="fas fa-envelope"></i>
                </div>
                <div>
                  <h4 className="font-bold text-slate-300 uppercase text-xs tracking-widest mb-1">Email Support</h4>
                  <p className="text-xl">support@yourwebsite.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center text-orange-500 text-xl">
                  <i className="fas fa-phone-volume"></i>
                </div>
                <div>
                  <h4 className="font-bold text-slate-300 uppercase text-xs tracking-widest mb-1">Call Us</h4>
                  <p className="text-xl">+91 9XXXX XXXXX</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="md:w-1/2">
            <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700">
              <h3 className="text-2xl font-bold mb-6">Send us a message</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="First Name" className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors" />
                  <input type="text" placeholder="Last Name" className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors" />
                </div>
                <input type="email" placeholder="Email Address" className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors" />
                <textarea placeholder="How can we help you?" rows={4} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"></textarea>
                <button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-900/20 transition-all uppercase tracking-widest text-sm" onClick={(e) => e.preventDefault()}>
                  Submit Query
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
