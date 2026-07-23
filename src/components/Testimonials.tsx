import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../data/content';
import { Star, ShieldCheck, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="py-10 md:py-14 bg-[#FCFAF8] border-t border-[#ECE2DA]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 space-y-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B89373]">
            Cerita Keberhasilan Klien
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#4A3228]">
            Dipercaya Pengguna &amp; Professional
          </h2>
          <p className="text-sm sm:text-base text-[#7A665C]">
            Ulasan jujur dari pengguna di Indonesia yang telah merasakan transformasi nyata kelembutan dan kekuatan rambut dengan OLAPLEX.
          </p>
        </div>

        {/* Testimonial Card Slider Box */}
        <div className="max-w-4xl mx-auto relative">
          <div className="overflow-hidden rounded-3xl p-1">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {TESTIMONIALS.map((item, idx) => (
                <div key={idx} className="w-full flex-shrink-0 px-1">
                  <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#ECE2DA] luxury-shadow relative overflow-hidden h-full flex flex-col justify-between">
                    
                    {/* Quote Watermark Icon */}
                    <Quote className="absolute -top-4 -right-4 w-32 h-32 text-[#ECE2DA]/40 pointer-events-none rotate-180" />

                    <div className="relative z-10 space-y-6">
                      
                      {/* Stars & Verified Badge */}
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 fill-[#B89373] text-[#B89373]" />
                          ))}
                          <span className="ml-2 text-xs font-bold text-[#4A3228]">5.0 / 5.0</span>
                        </div>

                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B89373]/10 text-[#B89373] text-xs font-semibold">
                          <ShieldCheck className="w-4 h-4" />
                          <span>Verified Hair Transformation</span>
                        </div>
                      </div>

                      {/* Review Content */}
                      <blockquote className="text-base sm:text-xl text-[#4A3228] font-medium leading-relaxed italic">
                        "{item.content}"
                      </blockquote>

                      {/* Author Details */}
                      <div className="pt-6 border-t border-[#ECE2DA] flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <img
                            src={item.avatar}
                            alt={item.name}
                            className="w-12 h-12 rounded-full object-cover ring-2 ring-[#B89373]/40"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <h3 className="text-base font-bold text-[#4A3228]">{item.name}</h3>
                            <p className="text-xs text-[#7A665C]">{item.role}</p>
                            <span className="inline-block text-[11px] font-semibold text-[#B89373] mt-0.5">
                              Kondisi: {item.hairCondition}
                            </span>
                          </div>
                        </div>

                        {/* Slider Controls */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={prevSlide}
                            className="p-2.5 rounded-full border border-[#ECE2DA] hover:bg-[#ECE2DA]/50 text-[#4A3228] transition-colors"
                            aria-label="Previous Testimonial"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            onClick={nextSlide}
                            className="p-2.5 rounded-full border border-[#ECE2DA] hover:bg-[#ECE2DA]/50 text-[#4A3228] transition-colors"
                            aria-label="Next Testimonial"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pagination Indicators */}
          <div className="flex justify-center items-center gap-2 mt-6">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === idx ? 'w-8 bg-[#4A3228]' : 'w-2 bg-[#ECE2DA]'
                }`}
                aria-label={`Go to testimonial slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
