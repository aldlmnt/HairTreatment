import React from 'react';
import { ArrowUpRight, ChevronDown, CheckCircle2, Sparkles } from 'lucide-react';
import { useConfig } from '../context/ConfigContext';

export const Hero: React.FC = () => {
  const { redirectLinktree, setIsQuizOpen } = useConfig();

  const scrollToContent = () => {
    const el = document.getElementById('technology');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-20 sm:pt-24 pb-10 md:pb-14 overflow-hidden bg-[#FCFAF8]">
      {/* Decorative luxury gradient ambient glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#B89373]/10 rounded-full blur-3xl -z-10 pointer-events-none transform translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#ECE2DA]/60 rounded-full blur-2xl -z-10 pointer-events-none transform -translate-x-1/4"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Editorial Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECE2DA]/50 border border-[#ECE2DA] text-[#4A3228] text-xs font-medium tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-[#B89373]" />
              <span>Patented Bond Building Technology®</span>
            </div>

            {/* Main Headline as specified */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#4A3228] leading-[1.15]">
              Rambut Kering,<br />
              Rusak &amp; Rontok?<br />
              <span className="text-[#B89373] font-normal italic">Saatnya Pulih dari Dalam.</span>
            </h1>

            {/* Short Description */}
            <p className="text-base sm:text-lg text-[#7A665C] max-w-xl font-normal leading-relaxed">
              Satu-satunya yang dapat memperbaiki ikatan terdalam rambut, memperbaiki rambut kering, patah, rusak, dan rontok dalam 1x pemakaian.
            </p>

            {/* Trust Badges List */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs font-medium text-[#4A3228]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#B89373]" />
                <span>Format Molukuler Asli</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#B89373]" />
                <span>Rekomendasi Hair Stylist</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#B89373]" />
                <span>Bebas Sulfat &amp; Paraben</span>
              </div>
            </div>

            {/* Call to Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={redirectLinktree}
                id="hero-belanja-button"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#4A3228] hover:bg-[#7A665C] text-white text-sm font-semibold tracking-wide rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Belanja Sekarang</span>
                <ArrowUpRight className="w-4 h-4 text-[#B89373]" />
              </button>

              <button
                onClick={scrollToContent}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white hover:bg-[#ECE2DA]/40 text-[#4A3228] border border-[#ECE2DA] text-sm font-medium rounded-full transition-all duration-200"
              >
                <span>Pelajari Lebih Lanjut</span>
                <ChevronDown className="w-4 h-4 text-[#7A665C]" />
              </button>
            </div>

            {/* Extra Trust Banner */}
            <div className="pt-6 flex items-center gap-4 text-xs text-[#7A665C] border-t border-[#ECE2DA]/60 max-w-md">
              <div className="flex -space-x-2 overflow-hidden">
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" alt="User Avatar" referrerPolicy="no-referrer" />
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=100&auto=format&fit=crop" alt="User Avatar" referrerPolicy="no-referrer" />
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=100&auto=format&fit=crop" alt="User Avatar" referrerPolicy="no-referrer" />
              </div>
              <div>
                <p className="font-semibold text-[#4A3228]">98% Klien Salon Puas</p>
                <p>Rambut terasa lebih halus, kuat &amp; berkilau</p>
              </div>
            </div>

          </div>

          {/* Right Product Image Visual Container */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Product Background Card with rounded corners & soft shadow */}
              <div className="relative rounded-3xl overflow-hidden border border-[#ECE2DA] luxury-shadow group">
                
                {/* Main Hero Image */}
                <div className="relative aspect-[4/5] overflow-hidden bg-[#FCFAF8]">
                  <img
                    src="/src/assets/images/regenerated_image_1784789032801.png"
                    alt="OLAPLEX Treatment Hair Care"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
