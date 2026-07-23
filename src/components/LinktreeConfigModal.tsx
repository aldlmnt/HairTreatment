import React, { useState } from 'react';
import { X, ExternalLink, Check, Settings, Sparkles } from 'lucide-react';
import { useConfig } from '../context/ConfigContext';

export const LinktreeConfigModal: React.FC = () => {
  const { isConfigOpen, setIsConfigOpen, linktreeUrl, setLinktreeUrl, redirectLinktree } = useConfig();
  const [inputUrl, setInputUrl] = useState(linktreeUrl);
  const [copied, setCopied] = useState(false);

  if (!isConfigOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputUrl.trim()) {
      setLinktreeUrl(inputUrl.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl border border-[#ECE2DA] max-w-md w-full p-6 sm:p-8 luxury-shadow relative space-y-6 animate-in zoom-in-95 duration-200">
        
        <button
          onClick={() => setIsConfigOpen(false)}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#FCFAF8] hover:bg-[#ECE2DA] text-[#4A3228] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B89373]/15 text-[#B89373] text-xs font-semibold">
            <Settings className="w-3.5 h-3.5" />
            <span>Target Redirect Config</span>
          </div>
          <h3 className="text-xl font-bold text-[#4A3228]">
            Atur Link Redirect Linktree
          </h3>
          <p className="text-xs text-[#7A665C]">
            Masukkan URL Linktree / Official Store milikmu. Semua tombol "Belanja Sekarang" di landing page ini akan mengarahkan pengunjung ke URL ini.
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-[#7A665C]">
              URL Target Linktree:
            </label>
            <input
              type="url"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              placeholder="https://linktr.ee/olaplex"
              required
              className="w-full px-4 py-3 rounded-2xl bg-[#FCFAF8] border border-[#ECE2DA] text-xs sm:text-sm font-medium text-[#4A3228] focus:outline-none focus:border-[#B89373]"
            />
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 py-3 bg-[#4A3228] text-white text-xs font-semibold rounded-2xl hover:bg-[#7A665C] transition-colors flex items-center justify-center gap-2"
            >
              {copied ? <Check className="w-4 h-4 text-[#B89373]" /> : null}
              <span>{copied ? 'Tersimpan!' : 'Simpan Link'}</span>
            </button>

            <button
              type="button"
              onClick={redirectLinktree}
              className="px-4 py-3 bg-[#ECE2DA]/60 hover:bg-[#ECE2DA] text-[#4A3228] text-xs font-semibold rounded-2xl transition-colors flex items-center gap-1.5"
            >
              <span>Uji Link</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#B89373]" />
            </button>
          </div>
        </form>

        <div className="pt-2 border-t border-[#ECE2DA] text-[11px] text-[#7A665C]">
          * Link akan disimpan secara lokal di browser kamu sehingga kamu bisa mengujinya kapan saja.
        </div>

      </div>
    </div>
  );
};
