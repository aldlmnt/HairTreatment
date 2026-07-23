import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useConfig } from '../context/ConfigContext';

export const FinalCTA: React.FC = () => {
  const { redirectLinktree } = useConfig();

  return (
    <section className="py-24 md:py-32 bg-[#4A3228] text-white relative overflow-hidden">
      {/* Decorative luxury radial gradient glows */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#B89373]/20 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        
        {/* Headline as specified */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
          Siap Memulai Perawatan Rambutmu?
        </h2>

        {/* Subtitle as specified */}
        <p className="text-base sm:text-lg text-[#ECE2DA]/90 max-w-2xl mx-auto font-normal leading-relaxed">
          Pelajari lebih lanjut dan dapatkan produk OLAPLEX® melalui official marketplace kami.
        </p>

        {/* Large Premium Button */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={redirectLinktree}
            id="final-cta-belanja-button"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 bg-[#B89373] hover:bg-[#a37f61] text-[#4A3228] font-bold text-base tracking-wide rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 active:translate-y-0"
          >
            <span>Belanja Sekarang</span>
            <ArrowUpRight className="w-5 h-5 text-[#4A3228]" />
          </button>
        </div>

      </div>
    </section>
  );
};
