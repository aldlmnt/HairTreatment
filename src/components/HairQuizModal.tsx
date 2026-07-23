import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, ArrowRight, RotateCcw } from 'lucide-react';
import { useConfig } from '../context/ConfigContext';

export const HairQuizModal: React.FC = () => {
  const { isQuizOpen, setIsQuizOpen, redirectLinktree } = useConfig();
  const [step, setStep] = useState(1);
  const [hairType, setHairType] = useState('');
  const [hairDamage, setHairDamage] = useState('');
  const [primaryGoal, setPrimaryGoal] = useState('');

  if (!isQuizOpen) return null;

  const resetQuiz = () => {
    setStep(1);
    setHairType('');
    setHairDamage('');
    setPrimaryGoal('');
  };

  const handleClose = () => {
    setIsQuizOpen(false);
    resetQuiz();
  };

  const calculateResult = () => {
    let regimen = ['OLAPLEX No.3 Hair Perfector', 'OLAPLEX No.4 Bond Maintenance Shampoo', 'OLAPLEX No.5 Bond Maintenance Conditioner'];
    
    if (hairDamage.includes('bleaching') || hairDamage.includes('sangat_rusak')) {
      regimen = ['OLAPLEX No.0 Intensive Bond Building Treatment', 'OLAPLEX No.3 Hair Perfector', 'OLAPLEX No.8 Bond Intense Moisture Mask', 'OLAPLEX No.7 Bonding Oil'];
    } else if (primaryGoal.includes('kilau') || primaryGoal.includes('halus')) {
      regimen = ['OLAPLEX No.3 Hair Perfector', 'OLAPLEX No.6 Bond Smoother', 'OLAPLEX No.7 Bonding Oil'];
    } else if (hairDamage.includes('panas')) {
      regimen = ['OLAPLEX No.3 Hair Perfector', 'OLAPLEX No.4 & No.5 System', 'OLAPLEX No.9 Bond Protector Serum'];
    }

    return regimen;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl border border-[#ECE2DA] max-w-lg w-full p-6 sm:p-8 luxury-shadow relative space-y-6 animate-in zoom-in-95 duration-200">
        
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#FCFAF8] hover:bg-[#ECE2DA] text-[#4A3228] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {step <= 3 ? (
          <div className="space-y-6">
            
            {/* Header */}
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B89373]/15 text-[#B89373] text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Konsultasi Cepat (Langkah {step}/3)</span>
              </div>
              <h3 className="text-xl font-bold text-[#4A3228]">
                {step === 1 && "Apa Jenis & Tekstur Rambutmu?"}
                {step === 2 && "Apa Kerusakan Utama yang Dialami?"}
                {step === 3 && "Apa Target Hasil Perawatan Utama Kamu?"}
              </h3>
            </div>

            {/* Step 1 Options */}
            {step === 1 && (
              <div className="space-y-2.5">
                {[
                  { label: 'Rambut Lurus / Tipis', val: 'lurus' },
                  { label: 'Rambut Bergelombang / Tebal', val: 'gelombang' },
                  { label: 'Rambut Keriting / Afro', val: 'keriting' },
                  { label: 'Rambut Diwarnai / Bleaching', val: 'diwarnai' }
                ].map((opt) => (
                  <button
                    key={opt.val}
                    onClick={() => {
                      setHairType(opt.val);
                      setStep(2);
                    }}
                    className="w-full text-left p-4 rounded-2xl bg-[#FCFAF8] hover:bg-[#ECE2DA]/60 border border-[#ECE2DA] text-sm font-semibold text-[#4A3228] transition-colors flex items-center justify-between"
                  >
                    <span>{opt.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#B89373]" />
                  </button>
                ))}
              </div>
            )}

            {/* Step 2 Options */}
            {step === 2 && (
              <div className="space-y-2.5">
                {[
                  { label: 'Rusak Akibat Bleaching & Coloring', val: 'bleaching' },
                  { label: 'Kering & Patah Karena Sering Catok/Heat', val: 'panas' },
                  { label: 'Rontok, Bercabang & Mengembang', val: 'sangat_rusak' },
                  { label: 'Kusam & Kasar Tanpa Kilau Alami', val: 'kusam' }
                ].map((opt) => (
                  <button
                    key={opt.val}
                    onClick={() => {
                      setHairDamage(opt.val);
                      setStep(3);
                    }}
                    className="w-full text-left p-4 rounded-2xl bg-[#FCFAF8] hover:bg-[#ECE2DA]/60 border border-[#ECE2DA] text-sm font-semibold text-[#4A3228] transition-colors flex items-center justify-between"
                  >
                    <span>{opt.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#B89373]" />
                  </button>
                ))}
              </div>
            )}

            {/* Step 3 Options */}
            {step === 3 && (
              <div className="space-y-2.5">
                {[
                  { label: 'Memulihkan Struktur Rambut yang Rusak Parah', val: 'pulih' },
                  { label: 'Rambut Halus, Lembut & Mudah Diatur', val: 'halus' },
                  { label: 'Kilau Maksimal & Anti-Frizz Bebas Mengembang', val: 'kilau' },
                  { label: 'Perlindungan Harian dari Panas & Lingkungan', val: 'lindung' }
                ].map((opt) => (
                  <button
                    key={opt.val}
                    onClick={() => {
                      setPrimaryGoal(opt.val);
                      setStep(4);
                    }}
                    className="w-full text-left p-4 rounded-2xl bg-[#FCFAF8] hover:bg-[#ECE2DA]/60 border border-[#ECE2DA] text-sm font-semibold text-[#4A3228] transition-colors flex items-center justify-between"
                  >
                    <span>{opt.label}</span>
                    <CheckCircle2 className="w-4 h-4 text-[#B89373]" />
                  </button>
                ))}
              </div>
            )}

          </div>
        ) : (
          /* Step 4: Result Recommendations */
          <div className="space-y-6 text-left">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B89373]/15 text-[#B89373] text-xs font-semibold uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Rekomendasi Personal Kamu</span>
              </div>
              <h3 className="text-2xl font-bold text-[#4A3228]">
                Regimen OLAPLEX® Paling Cocok
              </h3>
              <p className="text-xs text-[#7A665C]">
                Berdasarkan analisis kondisi rambutmu, berikut kombinasi terbaik untuk pemulihan optimal:
              </p>
            </div>

            <div className="space-y-2.5">
              {calculateResult().map((prod, i) => (
                <div key={i} className="p-4 rounded-2xl bg-[#FCFAF8] border border-[#ECE2DA] flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-[#4A3228] text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-[#4A3228]">{prod}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-col gap-3">
              <button
                onClick={() => {
                  handleClose();
                  redirectLinktree();
                }}
                className="w-full py-4 bg-[#4A3228] text-white font-bold text-sm rounded-2xl hover:bg-[#7A665C] transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Belanja Regimen Ini di Linktree</span>
                <ArrowRight className="w-4 h-4 text-[#B89373]" />
              </button>

              <button
                onClick={resetQuiz}
                className="w-full py-2.5 text-xs text-[#7A665C] hover:text-[#4A3228] transition-colors flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Ulangi Tes Kuis</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
