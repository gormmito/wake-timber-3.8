
import React from 'react';
import { ChevronRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[95vh] flex items-center overflow-hidden pt-20">
      {/* Background with wood texture feel */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://res.cloudinary.com/dt6ehbxw4/image/upload/logs_ftqdcu" 
          alt="Sawmill background" 
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FDFBF7] via-transparent to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-4xl">
          <div className="inline-flex items-center px-4 py-2 rounded-md bg-[#85562E]/10 text-[#85562E] text-xs font-black tracking-widest uppercase mb-6 border border-[#85562E]/20 animate-bounce-slow">
            Meeting Wake County's Lumber Needs
          </div>
          
          <h1 className="text-6xl md:text-[6.5rem] lg:text-[8rem] font-extrabold text-stone-900 mb-10 leading-[0.85] tracking-tighter">
            Wake Timber — <br />
            <span className="text-[#85562E] italic serif font-bold">Quality Wood</span>
            <span className="block text-xl md:text-3xl font-medium text-stone-500 tracking-normal mt-8 leading-relaxed max-w-2xl">
              for Projects Big and Small
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-stone-600 mb-12 leading-relaxed max-w-2xl font-medium">
            At Wake Timber, we provide dependable, high-quality lumber for homeowners, DIYers, and small construction projects—without the high prices or limitations of big-box stores.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <a href="#quote" className="group bg-[#85562E] text-white px-10 py-5 rounded-lg text-lg font-bold flex items-center transition-all hover:bg-[#6b4525] hover:translate-y-[-2px] shadow-2xl shadow-[#85562E]/20">
              Request a Custom Quote
              <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#services" className="px-10 py-5 rounded-lg text-lg font-bold text-stone-800 flex items-center hover:bg-white border border-stone-200 transition-all">
              Our Capabilities
            </a>
          </div>

          <div className="mt-20 grid grid-cols-2 md:grid-cols-3 gap-12 border-t border-stone-200 pt-12">
            <div>
              <p className="text-4xl font-black text-[#85562E] mb-1">True Size</p>
              <p className="text-stone-500 uppercase tracking-widest text-[10px] font-black">Dimension Guaranteed</p>
            </div>
            <div>
              <p className="text-4xl font-black text-[#85562E] mb-1">100% Local</p>
              <p className="text-stone-500 uppercase tracking-widest text-[10px] font-black">Wake County Sourced</p>
            </div>
            <div>
              <p className="text-4xl font-black text-[#85562E] mb-1">DIY Ready</p>
              <p className="text-stone-500 uppercase tracking-widest text-[10px] font-black">Homeowner Friendly</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
