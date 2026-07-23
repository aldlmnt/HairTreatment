import React, { useState } from 'react';
import { ChevronDown, Sparkles, CheckCircle2, ShieldAlert, Scissors, HeartHandshake } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useConfig } from '../context/ConfigContext';

interface ProblemItem {
  id: string;
  question: string;
  icon: React.ReactNode;
  tags: string[];
  answer: string;
  solution: string;
  image?: string;
}

export const Features: React.FC = () => {
  const { setIsQuizOpen, redirectLinktree } = useConfig();
  const [openId, setOpenId] = useState<string | null>('prob-1'); // Open first by default

  const problemList: ProblemItem[] = [
    {
      id: 'prob-1',
      question: 'Kering, Rusak, Rontok, Patah & Bercabang',
      icon: <ShieldAlert className="w-5 h-5 text-[#B89373]" />,
      tags: ['Kering & Kasar', 'Patah / Rontok', 'Ujung Bercabang'],
      answer: 'Rambut Kering,Rusak,Rontok,Patah & Bercabang terjadi karna lapisan rambutnya rusak Jika lapisan rambut kita rusak, maka nutrisi, mineral, dan protein tidak bisa terdistribusi maksimal. Akibatnya rambut jadi kering, kusam, patah dan rontok kak.',
      solution: 'OLAPLEX merekatkan kembali ikatan disulfida yang patah dari dalam. Dalam 1x pemakaian, helai rambut kembali kuat, elastis, lembut, dan tidak gampang rontok atau patah.',
      image: '/src/assets/images/regenerated_image_1784791705108.jpg'
    },
    {
      id: 'prob-2',
      question: 'Bekas Smoothing, Coloring & Bleaching',
      icon: <Scissors className="w-5 h-5 text-[#B89373]" />,
      tags: ['Kimiawi Salon', 'Bleached Hair', 'Smoothing/Pelurusan'],
      answer: 'Proses kimia keras salon memutus rantai protein rambut secara agresif, membuat rambut tampak seperti jerami, molor saat basah, atau sangat kaku.',
      solution: 'OLAPLEX bekerja secara spesifik menetralisir dan meregenerasi kerusakan akibat obat kimia. Mengembalikan kelembutan alami, mengunci pigmen warna cat, dan menutrisi ikatan rambut.',
      image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=800&auto=format&fit=crop'
    }
  ];

  const toggleDropdown = (id: string) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  return (
    <section id="technology" className="py-10 md:py-14 bg-[#FCFAF8] border-y border-[#ECE2DA]/60 font-['Poppins',sans-serif]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F8F3EE] border border-[#ECE2DA] text-[#B89373] text-xs font-semibold uppercase tracking-widest">
            <HeartHandshake className="w-3.5 h-3.5 text-[#B89373]" />
            <span>Diagnosa Masalah Rambut</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#4A3228]">
            Apa Problem Rambutmu?
          </h2>
          <p className="text-xs sm:text-sm text-[#7A665C]">
            Klik pada kondisi rambutmu di bawah ini untuk melihat bagaimana OLAPLEX memberikan solusi pemulihan instan.
          </p>
        </div>

        {/* Dropdown Accordion List */}
        <div className="space-y-3.5">
          {problemList.map((item, index) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border transition-colors duration-300 overflow-hidden ${
                  isOpen
                    ? 'border-[#B89373] luxury-shadow ring-1 ring-[#B89373]/20'
                    : 'border-[#ECE2DA] hover:border-[#B89373]/50'
                }`}
              >
                {/* Header Button */}
                <button
                  onClick={() => toggleDropdown(item.id)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 focus:outline-none group cursor-pointer"
                >
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <div
                      className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isOpen ? 'bg-[#B89373]/15' : 'bg-[#FCFAF8] border border-[#ECE2DA] group-hover:bg-[#F8F3EE]'
                      }`}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[10px] font-bold text-[#B89373] uppercase tracking-wider">
                          Problem 0{index + 1}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-[#4A3228] group-hover:text-[#B89373] transition-colors leading-snug">
                        {item.question}
                      </h3>
                    </div>
                  </div>

                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen ? 'bg-[#B89373] border-[#B89373] text-white' : 'bg-[#FCFAF8] border border-[#ECE2DA] text-[#7A665C]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </button>

                {/* Dropdown Content with Motion Animation */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-5 pt-1 sm:px-6 sm:pb-6 border-t border-[#ECE2DA]/60 bg-[#FCFAF8]/50 space-y-4">
                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {item.tags.map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="px-2.5 py-0.5 rounded-md bg-[#F8F3EE] border border-[#ECE2DA] text-[11px] font-medium text-[#7A665C]"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>

                        {/* Image inside Dropdown */}
                        {item.image && (
                          <div className="rounded-xl overflow-hidden border border-[#ECE2DA] bg-[#FCFAF8] shadow-sm flex justify-center items-center p-2">
                            <img
                              src={item.image}
                              alt={item.question}
                              className="w-full h-auto object-contain max-h-[450px] rounded-lg"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        )}

                        {/* Problem Cause */}
                        <div className="p-3 sm:p-4 rounded-xl bg-white border border-[#ECE2DA]/80 text-xs sm:text-sm text-[#7A665C] leading-relaxed">
                          <span className="font-semibold text-[#4A3228] block mb-1">
                            ⚠️ Penyebab Utama:
                          </span>
                          {item.answer}
                        </div>

                        {/* OLAPLEX Solution Box */}
                        <div className="p-3.5 sm:p-4 rounded-xl bg-gradient-to-r from-[#F8F3EE] to-white border border-[#B89373]/30 text-xs sm:text-sm text-[#4A3228] leading-relaxed flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-[#B89373] shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold text-[#B89373] block mb-1 uppercase tracking-wider text-[11px]">
                              Solusi Instan OLAPLEX:
                            </span>
                            <p className="text-[#4A3228] font-medium">{item.solution}</p>
                          </div>
                        </div>

                        {/* Call to Action Button inside Dropdown */}
                        <div className="pt-1 flex items-center justify-end">
                          <button
                            onClick={redirectLinktree}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#4A3228] text-white text-xs font-semibold hover:bg-[#B89373] transition-colors duration-200 shadow-sm cursor-pointer"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-[#B89373]" />
                            <span>Pesan OLAPLEX Sekarang</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-8 text-center bg-white p-4 sm:p-6 rounded-2xl border border-[#ECE2DA] luxury-shadow flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="text-sm sm:text-base font-bold text-[#4A3228]">
              Bingung memilih varian OLAPLEX yang tepat?
            </h4>
            <p className="text-xs text-[#7A665C] mt-0.5">
              Konsultasikan masalah rambutmu secara gratis lewat hair quiz kami.
            </p>
          </div>
          <button
            onClick={() => setIsQuizOpen(true)}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#B89373] text-white text-xs font-bold hover:bg-[#4A3228] transition-colors whitespace-nowrap shadow-sm cursor-pointer"
          >
            Mulai Konsultasi Gratis
          </button>
        </div>

      </div>
    </section>
  );
};

