import React, { useState, useEffect } from 'react';
import { Timer, Sparkles, ArrowRight } from 'lucide-react';
import { useConfig } from '../context/ConfigContext';

export const PromoOffer: React.FC = () => {
  const { redirectLinktree } = useConfig();

  // Initial countdown time: 4 hours, 58 minutes, 53 seconds = 17933 seconds
  const INITIAL_SECONDS = 4 * 3600 + 58 * 60 + 53;
  const [timeLeft, setTimeLeft] = useState<number>(INITIAL_SECONDS);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          return 5 * 3600; // Automatically restart from 5 hours
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  return (
    <section className="py-8 md:py-12 bg-[#FCFAF8] relative px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-[28px] p-6 sm:p-8 border border-[#ECE2DA] luxury-shadow transition-all duration-300 hover:shadow-xl font-['Poppins',sans-serif]">
        
        {/* TOP SECTION */}
        <div className="text-center space-y-3 mb-6">
          {/* Small Premium Badge */}
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F8F3EE] border border-[#ECE2DA] text-[#B89373] text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-[#B89373]" />
            <span>SPECIAL OFFER</span>
          </div>

          {/* Countdown Header */}
          <div className="flex items-center justify-center gap-2 text-[#4A3228] text-xs sm:text-sm font-bold uppercase tracking-wider">
            <Timer className="w-4 h-4 text-[#B89373] animate-pulse" />
            <span>PROMO BERAKHIR DALAM</span>
          </div>

          {/* Live Countdown Timer Boxes */}
          <div className="flex items-center justify-center gap-2 sm:gap-4 pt-1">
            {/* Hours */}
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#F8F3EE] border border-[#ECE2DA] rounded-2xl flex items-center justify-center shadow-inner">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#4A3228] tracking-tight">
                  {formatNumber(hours)}
                </span>
              </div>
              <span className="text-[10px] font-semibold text-[#7A665C] mt-1.5 uppercase tracking-wider">Jam</span>
            </div>

            <span className="text-2xl font-bold text-[#B89373] -mt-5">:</span>

            {/* Minutes */}
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#F8F3EE] border border-[#ECE2DA] rounded-2xl flex items-center justify-center shadow-inner">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#4A3228] tracking-tight">
                  {formatNumber(minutes)}
                </span>
              </div>
              <span className="text-[10px] font-semibold text-[#7A665C] mt-1.5 uppercase tracking-wider">Menit</span>
            </div>

            <span className="text-2xl font-bold text-[#B89373] -mt-5">:</span>

            {/* Seconds */}
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#F8F3EE] border border-[#ECE2DA] rounded-2xl flex items-center justify-center shadow-inner">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#4A3228] tracking-tight">
                  {formatNumber(seconds)}
                </span>
              </div>
              <span className="text-[10px] font-semibold text-[#7A665C] mt-1.5 uppercase tracking-wider">Detik</span>
            </div>
          </div>
        </div>

        <hr className="border-[#ECE2DA] my-6" />

        {/* PRODUCT NAME & SUBTITLE */}
        <div className="text-center space-y-2 mb-8">
          <h3 className="text-2xl sm:text-3xl font-bold text-[#4A3228] tracking-tight">
            OLAPLEX No.1 &amp; No.2 Hair Treatment
          </h3>
          <p className="text-xs sm:text-sm text-[#7A665C] max-w-xl mx-auto leading-relaxed">
            Professional Hair Repair dengan Bond Building Technology untuk membantu memperbaiki rambut rusak dari dalam.
          </p>
        </div>

        {/* PRICE CARD */}
        <div className="bg-[#FCFAF8] border border-[#ECE2DA] rounded-2xl p-6 text-center space-y-3 mb-8 luxury-shadow">
          <div className="flex items-center justify-center gap-3">
            <span className="text-sm sm:text-base text-gray-400 line-through font-medium">
              Rp295.000
            </span>
            <span className="px-3 py-1 rounded-full bg-[#F8F3EE] border border-[#ECE2DA] text-[#4A3228] text-xs font-bold tracking-wide">
              HEMAT Rp50.000
            </span>
          </div>

          <div>
            <span className="text-4xl sm:text-5xl font-extrabold tracking-tight block glossy-text">
              Rp245.000
            </span>
          </div>
        </div>

        {/* CTA BUTTON */}
        <button
          onClick={redirectLinktree}
          className="w-full py-4 px-6 bg-[#4A3228] hover:bg-[#7A665C] text-white text-sm sm:text-base font-bold rounded-[18px] transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
        >
          <span>BELANJA SEKARANG</span>
          <ArrowRight className="w-5 h-5 text-[#B89373] group-hover:translate-x-1 transition-transform" />
        </button>

      </div>
    </section>
  );
};
