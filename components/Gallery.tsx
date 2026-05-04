
import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

 const images = [
  'https://res.cloudinary.com/dt6ehbxw4/image/upload/q_auto,f_auto,w_1200/timbergallery1_qbqrzh.jpg',
  'https://res.cloudinary.com/dt6ehbxw4/image/upload/q_auto,f_auto,w_1200/timbergallery2_mpixru.jpg',
  'https://res.cloudinary.com/dt6ehbxw4/image/upload/q_auto,f_auto,w_1200/timbergallery3_ws8aov.jpg',
  'https://res.cloudinary.com/dt6ehbxw4/image/upload/q_auto,f_auto,w_1200/timbergallery4_is99n7.jpg',
  'https://res.cloudinary.com/dt6ehbxw4/image/upload/q_auto,f_auto,w_1200/timbergallery5_udadm5.jpg',
  'https://res.cloudinary.com/dt6ehbxw4/image/upload/q_auto,f_auto,w_1200/timbergallery6_qdmuvd.jpg',
  'https://res.cloudinary.com/dt6ehbxw4/image/upload/q_auto,f_auto,w_1200/timbergallery7_c3b5za.jpg',
  'https://res.cloudinary.com/dt6ehbxw4/image/upload/q_auto,f_auto,w_1200/timbergallery8_exzxz9.jpg',
  'https://res.cloudinary.com/dt6ehbxw4/image/upload/q_auto,f_auto,w_1200/timbergallery9_krgi76.jpg',
  'https://res.cloudinary.com/dt6ehbxw4/image/upload/q_auto,f_auto,w_1200/timbergallery10_xyi68d.jpg',
  'https://res.cloudinary.com/dt6ehbxw4/image/upload/q_auto,f_auto,w_1200/timbergallery11_gske9u.jpg',
  'https://res.cloudinary.com/dt6ehbxw4/image/upload/q_auto,f_auto,w_1200/timbergallery12_syoux1.jpg',
  'https://res.cloudinary.com/dt6ehbxw4/image/upload/q_auto,f_auto,w_1200/timbergallery13_atcp3y.jpg',
];
  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
  }, [images.length]);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  };

  useEffect(() => {
    if (isPaused) return;
    // Updated timer to 2.75 seconds
    const interval = setInterval(() => {
      nextSlide();
    }, 2750);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  // Swipe logic for mobile
  const minSwipeDistance = 50;
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };
  const onTouchMove = (e: React.TouchEvent) => setTouchEnd(e.targetTouches[0].clientX);
  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) nextSlide();
    if (isRightSwipe) prevSlide();
  };

  return (
    <section id="gallery" className="py-24 bg-[#FDFBF7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-extrabold mb-6 leading-none tracking-tighter text-stone-900">
            The <span className="text-[#85562E]">Gallery</span>
          </h2>
        </div>

        <div 
          className="relative group max-w-5xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {/* Main Carousel Container */}
          <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-3xl shadow-2xl border border-stone-200 bg-stone-100">
            {images.map((img, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 transition-all duration-1000 ease-in-out transform ${
                  idx === currentIndex 
                    ? 'opacity-100 scale-100' 
                    : 'opacity-0 scale-100 pointer-events-none'
                }`}
              >
                <img
                  src={img}
                  alt={`Wake Timber Project ${idx + 1}`}
                  className="w-full h-full object-cover"
                  loading={idx === 0 ? "eager" : "lazy"}
                  onError={(e) => {
                    // Fallback for demo if local public folder isn't populated
                    (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1581447100595-3a813831483f?q=80&w=1200&auto=format&fit=crop&sig=${idx}`;
                  }}
                />
                {/* Subtle Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                
                {/* Index Indicator */}
                <div className="absolute bottom-8 left-8 text-white/90 font-black text-sm tracking-[0.3em] uppercase">
                  {String(idx + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                </div>
              </div>
            ))}

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-[#85562E] hover:border-[#85562E] transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 z-20"
              aria-label="Previous slide"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-[#85562E] hover:border-[#85562E] transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 z-20"
              aria-label="Next slide"
            >
              <ChevronRight size={24} />
            </button>

            {/* Auto-play Status Indicator (Small) */}
            <div className="absolute top-6 right-6 z-20">
               <button 
                onClick={() => setIsPaused(!isPaused)}
                className="w-8 h-8 rounded-full bg-black/20 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/40 transition-colors"
               >
                {isPaused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
               </button>
            </div>
          </div>

          {/* Thumbnails / Progress Bar */}
          <div className="mt-8 flex justify-center gap-2">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 transition-all duration-500 rounded-full ${
                  idx === currentIndex 
                    ? 'w-12 bg-[#85562E]' 
                    : 'w-4 bg-stone-300 hover:bg-stone-400'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
