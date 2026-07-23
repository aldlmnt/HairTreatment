import React, { useState } from 'react';
import { FAQ_LIST } from '../data/content';
import { Plus, Minus, HelpCircle, ArrowUpRight, Instagram } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1'); // First question open by default

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-10 md:py-14 bg-[#FCFAF8] border-t border-[#ECE2DA]/60 font-['Poppins',sans-serif]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-2 mb-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B89373]">
            Pertanyaan Umum
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#4A3228]">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-[#7A665C]">
            Jawaban lengkap atas pertanyaan yang paling sering ditanyakan mengenai keamanan dan efektivitas OLAPLEX®.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_LIST.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-3xl border transition-colors duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-white border-[#B89373] luxury-shadow'
                    : 'bg-white border-[#ECE2DA] hover:border-[#B89373]/50'
                }`}
              >
                <button
                  onClick={() => toggle(item.id)}
                  className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-bold text-[#4A3228] pr-2">
                    {item.question}
                  </span>
                  <div className={`p-2 rounded-full shrink-0 transition-colors ${
                    isOpen ? 'bg-[#4A3228] text-white' : 'bg-[#FCFAF8] text-[#7A665C] border border-[#ECE2DA]'
                  }`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-7 sm:px-7 text-sm text-[#7A665C] leading-relaxed border-t border-[#ECE2DA]/40 pt-4">
                        <p>{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Box */}
        <div className="mt-12 p-8 rounded-3xl bg-[#ECE2DA]/30 border border-[#ECE2DA] text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#4A3228] text-white flex items-center justify-center mx-auto">
            <HelpCircle className="w-6 h-6 text-[#B89373]" />
          </div>
          <h3 className="text-lg font-bold text-[#4A3228]">
            Punya Pertanyaan Lain Seputar Rambutmu?
          </h3>
          <p className="text-xs sm:text-sm text-[#7A665C] max-w-md mx-auto">
            Tim edukasi OLAPLEX® siap membantumu memilih rangkaian produk yang tepat melalui DM Instagram official kami.
          </p>
          <button
            onClick={() => window.open('https://instagram.com/olaplex', '_blank', 'noopener,noreferrer')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#4A3228] hover:bg-[#7A665C] text-white text-xs font-semibold rounded-full transition-colors shadow-sm cursor-pointer"
          >
            <Instagram className="w-4 h-4 text-[#B89373]" />
            <span>Konsultasi via DM Instagram</span>
            <ArrowUpRight className="w-4 h-4 text-[#B89373]" />
          </button>
        </div>

      </div>
    </section>
  );
};
