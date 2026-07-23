import React from 'react';
import { Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FCFAF8] border-t border-[#ECE2DA] pt-16 pb-12 text-[#4A3228]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-12 border-b border-[#ECE2DA]">
          
          {/* Brand Info */}
          <div className="space-y-4 max-w-xl">
            <a href="#" className="inline-block">
              <span className="font-bold text-2xl tracking-widest text-[#4A3228]">
                OLAPLEX<sup className="text-xs font-normal ml-0.5">®</sup>
              </span>
              <span className="block text-[10px] font-semibold tracking-wider text-[#7A665C] uppercase mt-0.5">
                Indonesia Official Education Landing Page
              </span>
            </a>
            <p className="text-xs sm:text-sm text-[#7A665C] leading-relaxed">
              Inovasi Bond Building Technology® terpatenkan yang merekonstruksi ikatan disulfida rambut yang rusak dari dalam secara permanen.
            </p>
          </div>

        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7A665C]">
          <p>© {new Date().getFullYear()} OLAPLEX® Indonesia Educational Landing Page. All rights reserved.</p>
          <div className="flex items-center gap-1 text-[11px]">
            <span>Perawatan Rambut Mewah &amp; Bebas Kerusakan</span>
            <Heart className="w-3 h-3 text-[#B89373] fill-[#B89373]" />
          </div>
        </div>

      </div>
    </footer>
  );
};
