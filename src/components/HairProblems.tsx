import React, { useState } from 'react';
import { HAIR_PROBLEMS } from '../data/content';
import { HairProblem } from '../types';
import { 
  Droplets, 
  Flame, 
  Feather, 
  Scissors, 
  Layers, 
  ZapOff, 
  Palette, 
  AlertTriangle,
  Sparkles
} from 'lucide-react';

export const HairProblems: React.FC = () => {
  const [selectedProblem, setSelectedProblem] = useState<HairProblem>(HAIR_PROBLEMS[7]); // Default Bleaching

  const renderIcon = (name: string) => {
    switch (name) {
      case 'Droplets':
        return <Droplets className="w-6 h-6 text-[#B89373]" />;
      case 'Flame':
        return <Flame className="w-6 h-6 text-[#B89373]" />;
      case 'Feather':
        return <Feather className="w-6 h-6 text-[#B89373]" />;
      case 'Scissors':
        return <Scissors className="w-6 h-6 text-[#B89373]" />;
      case 'Split':
        return <Layers className="w-6 h-6 text-[#B89373]" />;
      case 'ZapOff':
        return <ZapOff className="w-6 h-6 text-[#B89373]" />;
      case 'Palette':
        return <Palette className="w-6 h-6 text-[#B89373]" />;
      case 'AlertTriangle':
        return <AlertTriangle className="w-6 h-6 text-[#B89373]" />;
      default:
        return <Droplets className="w-6 h-6 text-[#B89373]" />;
    }
  };

  return (
    <section id="hair-problems" className="py-10 md:py-14 bg-[#FCFAF8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 space-y-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B89373]">
            Analisis Perawatan Personal
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#4A3228]">
            Apakah Kamu Mengalami Masalah Ini?
          </h2>
          <p className="text-sm sm:text-base text-[#7A665C]">
            Pilih kondisi rambutmu di bawah ini untuk melihat racikan regimen OLAPLEX yang paling tepat untuk memulihkannya.
          </p>
        </div>

        {/* 8 Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6">
          {HAIR_PROBLEMS.map((problem) => {
            const isSelected = selectedProblem.id === problem.id;
            return (
              <button
                key={problem.id}
                onClick={() => setSelectedProblem(problem)}
                className={`text-left p-5 sm:p-6 rounded-3xl border transition-all duration-300 relative group overflow-hidden ${
                  isSelected
                    ? 'bg-[#4A3228] text-white border-[#4A3228] shadow-lg scale-[1.02]'
                    : 'bg-white text-[#4A3228] border-[#ECE2DA] hover:border-[#B89373] luxury-shadow hover:-translate-y-1'
                }`}
              >
                {/* Icon Wrapper */}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-colors ${
                  isSelected ? 'bg-white/10 text-white' : 'bg-[#FCFAF8] border border-[#ECE2DA]'
                }`}>
                  {renderIcon(problem.iconName)}
                </div>

                <h3 className={`text-base sm:text-lg font-bold mb-1 ${
                  isSelected ? 'text-white' : 'text-[#4A3228] group-hover:text-[#B89373]'
                }`}>
                  {problem.name}
                </h3>

                <p className={`text-xs line-clamp-2 leading-relaxed ${
                  isSelected ? 'text-white/80' : 'text-[#7A665C]'
                }`}>
                  {problem.description}
                </p>

                {/* Selection Indicator Dot */}
                {isSelected && (
                  <div className="absolute top-4 right-4 w-2.5 h-2.5 rounded-full bg-[#B89373] animate-pulse"></div>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Problem Solution Display Box */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#ECE2DA] luxury-shadow max-w-4xl mx-auto">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B89373] uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Rekomendasi Regimen Khusus</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-bold text-[#4A3228]">
              Solusi OLAPLEX untuk Rambut {selectedProblem.name}
            </h4>
            <p className="text-xs sm:text-sm text-[#7A665C]">
              {selectedProblem.description}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
