
import React, { useEffect, useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { PricingSection } from './components/PricingSection';
import { Gallery } from './components/Gallery';
import { QuoteForm } from './components/QuoteForm';
import { Footer } from './components/Footer';

function App() {
  const [isQuoteVisible, setIsQuoteVisible] = useState(false);

  // Smooth scroll behavior
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (!href) return;
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth'
          });
        }
      });
    });
  }, []);

  // Detect when Quote section is in view to hide floating button
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsQuoteVisible(entry.isIntersecting);
      },
      { 
        // Start fading out slightly before the section fully enters the viewport
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.05 
      }
    );

    const quoteSection = document.getElementById('quote');
    if (quoteSection) {
      observer.observe(quoteSection);
    }

    return () => {
      if (quoteSection) {
        observer.unobserve(quoteSection);
      }
    };
  }, []);

  return (
    <div className="min-h-screen selection:bg-[#85562E]/20 selection:text-[#85562E]">
      <Navigation />
      
      <main>
        <Hero />
        
        {/* Value Proposition Divider */}
        <div className="py-14 bg-stone-50 border-y border-stone-100 overflow-hidden whitespace-nowrap">
          <div className="flex animate-marquee-fast">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <span key={i} className="text-stone-300 font-bold text-2xl mx-12 uppercase tracking-[0.3em] flex items-center gap-6">
                <span className="text-[#85562E] opacity-40">♦</span> Kiln Dried <span className="text-[#85562E] opacity-40">♦</span> Fresh Cut <span className="text-[#85562E] opacity-40">♦</span> Custom Builds <span className="text-[#85562E] opacity-40">♦</span> Browse By Appointment
              </span>
            ))}
          </div>
        </div>

        <Services />
        <PricingSection />
        <Gallery />
        
        {/* Featured Quote Section - Now as "About" */}
        <section id="about" className="py-24 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative p-12 md:p-24 rounded-3xl bg-[#FDFBF7] border border-stone-100 text-center shadow-sm overflow-hidden group">
              {/* Background Collage Image - Colored up and more visible */}
              <div 
                className="absolute inset-0 z-0 bg-cover bg-center opacity-30 saturate-150 transition-all duration-1000 group-hover:opacity-40"
                style={{ 
                  backgroundImage: 'url(https://res.cloudinary.com/dt6ehbxw4/image/upload/woodworking_collage_final_svo0jp)',
                }}
              ></div>
              
              {/* Content Overlay */}
              <div className="relative z-10">
                <h3 className="text-3xl md:text-6xl font-extrabold text-stone-900 mb-10 max-w-4xl mx-auto leading-tight tracking-tight">
                  “We mill <span className="text-[#85562E] italic">uniquely sized</span> and custom pieces that are crafted to your <span className="text-[#85562E] italic">exact specifications</span>.”
                </h3>
                <div className="w-16 h-1 bg-[#85562E] mx-auto mb-6"></div>
                <p className="text-stone-500 uppercase tracking-[0.4em] font-black text-xs">The Wake Timber Promise</p>
              </div>

              {/* Decorative Blur Element */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#85562E]/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none"></div>
            </div>
          </div>
        </section>

        <QuoteForm />
      </main>

      <Footer />

      {/* Floating CTA for Quote - Mobile only */}
      <div 
        className={`md:hidden fixed bottom-6 left-6 right-6 z-40 transition-all duration-500 transform ${
          isQuoteVisible ? 'opacity-0 translate-y-10 pointer-events-none' : 'opacity-100 translate-y-0'
        }`}
      >
        <a 
          href="#quote" 
          className="w-full flex justify-center items-center gap-2 bg-[#85562E] text-white p-5 rounded-xl font-bold shadow-2xl active:scale-95 transition-transform"
        >
          Request Quote
        </a>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-fast {
          animation: marquee 40s linear infinite;
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(-5%); }
          50% { transform: translateY(0); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default App;
