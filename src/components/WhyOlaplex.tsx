import React from 'react';
import { Sparkles } from 'lucide-react';

export const WhyOlaplex: React.FC = () => {

  return (
    <section id="why-olaplex" className="py-10 md:py-14 bg-[#FCFAF8] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 space-y-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B89373]">
            Sains &amp; Inovasi Perawatan Rambut
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#4A3228]">
            Kenapa Harus OLAPLEX?
          </h2>
          <p className="text-base text-[#7A665C]">
            Pendekatan ilmiah revolusioner yang menyembuhkan struktur ikatan rambut, bukan sekadar melapisinya secara sementara.
          </p>
        </div>

        {/* Split Layout: Image & Interactive Infographic */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Portrait Story Video */}
          <div className="lg:col-span-6 flex justify-center items-center">
            <div className="w-full max-w-[340px] aspect-[9/16] rounded-3xl overflow-hidden shadow-xl bg-black/5 relative">
              <video
                src="https://res.cloudinary.com/oxgyflg7/video/upload/v1784790474/WhatsApp_Video_2026-07-23_at_12.00.22_cw3r4u.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Educational Copy */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Highlight Box explaining internal bond repair */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#ECE2DA] luxury-shadow space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-[#B89373]/15 flex items-center justify-center text-[#B89373]">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#4A3228]">
                OLAPLEX Satu-Satunya Serum yang Memiliki Fungsi Restorative/Perbaikan Paten, Bukan Hanya Melapisi Permukaan
              </h3>
              <p className="text-sm text-[#7A665C] leading-relaxed">
                Kebanyakan produk perawatan rambut tradisional hanya memberikan lapisan silikon di permukaan rambut (kutikula). Efek halus tersebut akan hilang begitu kamu mencuci rambut.
              </p>
              <p className="text-sm text-[#7A665C] leading-relaxed">
                <strong className="text-[#4A3228] font-semibold">OLAPLEX berbeda.</strong> Molekul terpatenkannya masuk hingga ke lapisan korteks terdalam untuk menyambung kembali jutaan <em className="text-[#B89373] not-italic font-semibold">disulfide bonds</em> yang rusak. Hasilnya adalah kekuatan dan kesehatan rambut permanen yang sebenarnya.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
