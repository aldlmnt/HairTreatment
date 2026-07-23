import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useConfig } from '../context/ConfigContext';

export const FloatingCTA: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const { redirectLinktree, setIsQuizOpen } = useConfig();

  useEffect(() => {
    const handleScroll = () => {
      // Show floating CTA after scrolling past 300px
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 z-40 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="glass-panel p-2.5 sm:p-3 rounded-full border border-[#ECE2DA] luxury-shadow flex items-center justify-between gap-3 max-w-md mx-auto">
        
        <button
          onClick={() => setIsQuizOpen(true)}
          className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold text-[#4A3228] hover:bg-[#ECE2DA]/50 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#B89373]" />
          <span>Kuis Rambut</span>
        </button>

        <div className="text-left px-2 sm:px-0">
          <p className="text-[11px] font-bold text-[#4A3228] line-clamp-1">OLAPLEX® Bond Building</p>
          <p className="text-[10px] text-[#7A665C] hidden xs:block">Official Linktree Store</p>
        </div>

        <button
          onClick={redirectLinktree}
          id="floating-belanja-button"
          className="px-5 py-2.5 bg-[#4A3228] hover:bg-[#7A665C] text-white text-xs font-bold rounded-full transition-all flex items-center gap-1.5 shadow-md shrink-0"
        >
          <span>Belanja Sekarang</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#B89373]" />
        </button>

      </div>
    </div>
  );
};
