import React, { useState, useRef } from 'react';
import { GALLERY_ITEMS } from '../data/content';
import { GalleryItem } from '../types';
import { X, ArrowUpRight } from 'lucide-react';
import { useConfig } from '../context/ConfigContext';

export const Gallery: React.FC = () => {
  const { redirectLinktree } = useConfig();
  const [activeModalItem, setActiveModalItem] = useState<GalleryItem | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="gallery" className="py-6 md:py-10 bg-[#FCFAF8] overflow-hidden">
      {/* Horizontal Carousel */}
      <div
        ref={scrollContainerRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-none px-4 sm:px-6 lg:px-8 pb-8 pt-2"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {/* Duplicate array items for seamless infinite feel */}
        {GALLERY_ITEMS.map((item, idx) => (
          <div
            key={`${item.id}-${idx}`}
            onClick={() => setActiveModalItem(item)}
            className="snap-start shrink-0 w-72 sm:w-80 aspect-[3/4] group cursor-pointer bg-white rounded-3xl border border-[#ECE2DA] luxury-shadow luxury-shadow-hover transition-all duration-300 hover:-translate-y-1.5 overflow-hidden relative"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              referrerPolicy="no-referrer"
            />
          </div>
        ))}
      </div>

      {/* Modal Lightbox Preview */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-[#ECE2DA] max-w-lg w-full overflow-hidden luxury-shadow p-6 relative space-y-5 animate-in zoom-in-95 duration-200">
            
            <button
              onClick={() => setActiveModalItem(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-[#4A3228] border border-[#ECE2DA] transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#FCFAF8]">
              <img
                src={activeModalItem.image}
                alt={activeModalItem.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="space-y-2">
              <div className="inline-block px-3 py-1 rounded-full bg-[#B89373]/15 text-[#B89373] text-xs font-semibold uppercase">
                {activeModalItem.hairType}
              </div>
              <h3 className="text-xl font-bold text-[#4A3228]">
                {activeModalItem.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#7A665C] leading-relaxed">
                {activeModalItem.caption}
              </p>
            </div>

            <div className="pt-3 border-t border-[#ECE2DA] flex items-center justify-between">
              <span className="text-xs font-medium text-[#7A665C]">
                Hasil Perawatan Asli OLAPLEX®
              </span>
              <button
                onClick={() => {
                  setActiveModalItem(null);
                  redirectLinktree();
                }}
                className="px-5 py-2.5 bg-[#4A3228] text-white text-xs font-semibold rounded-full hover:bg-[#7A665C] transition-colors flex items-center gap-1.5"
              >
                <span>Belanja Sekarang</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#B89373]" />
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
