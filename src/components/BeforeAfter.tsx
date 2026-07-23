import React, { useState } from 'react';
import { BEFORE_AFTER_ITEMS } from '../data/content';
import { SlidersHorizontal } from 'lucide-react';

export const BeforeAfter: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const currentItem = BEFORE_AFTER_ITEMS[0];

  const handleMove = (clientX: number, rect: DOMRect) => {
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 5) percentage = 5;
    if (percentage > 95) percentage = 95;
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    handleMove(e.touches[0].clientX, rect);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging && e.type !== 'click') return;
    const rect = e.currentTarget.getBoundingClientRect();
    handleMove(e.clientX, rect);
  };

  return (
    <section id="before-after" className="py-10 md:py-14 bg-[#FCFAF8] border-t border-[#ECE2DA]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 space-y-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B89373]">
            Bukti Nyata Perawatan
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#4A3228]">
            Hasil Before &amp; After Real
          </h2>
          <p className="text-sm sm:text-base text-[#7A665C]">
            Geser slider interaktif di bawah untuk melihat perbedaan langsung struktur dan kilau rambut setelah perawatan OLAPLEX.
          </p>
        </div>

        {/* Main Interactive Before/After Showcase */}
        <div className="max-w-md sm:max-w-lg mx-auto">
          
          {/* Interactive Drag Slider Box */}
          <div className="relative bg-white p-3 sm:p-4 rounded-3xl border border-[#ECE2DA] luxury-shadow">
            
            <div
              className="relative aspect-[4/5] rounded-2xl overflow-hidden cursor-ew-resize select-none touch-none"
              onMouseDown={() => setIsDragging(true)}
              onMouseUp={() => setIsDragging(false)}
              onMouseLeave={() => setIsDragging(false)}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              onClick={handleMouseMove}
            >
              {/* AFTER Image (Background full) */}
              <img
                src={currentItem.afterImage}
                alt="After Treatment OLAPLEX"
                className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
                referrerPolicy="no-referrer"
              />
              
              {/* AFTER Label */}
              <div className="absolute top-4 right-4 bg-[#4A3228]/85 backdrop-blur-md text-white px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase border border-white/20 shadow-sm z-10">
                SESUDAH (AFTER)
              </div>

              {/* BEFORE Image (Clipped overlay) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <img
                  src={currentItem.beforeImage}
                  alt="Before Treatment OLAPLEX"
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                {/* BEFORE Label */}
                <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md text-white px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase border border-white/20 shadow-sm z-10">
                  SEBELUM (BEFORE)
                </div>
              </div>

              {/* Vertical Divider Handle Line */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl z-20 pointer-events-none transform -translate-x-1/2"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-[#4A3228] shadow-xl border border-[#ECE2DA] flex items-center justify-center">
                  <SlidersHorizontal className="w-5 h-5 text-[#B89373]" />
                </div>
              </div>

            </div>

            {/* Slider Instructional Caption */}
            <div className="mt-3 text-center text-xs text-[#7A665C] font-medium flex items-center justify-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#B89373]" />
              <span>Geser atau klik gambar ke kiri/kanan untuk membandingkan</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
