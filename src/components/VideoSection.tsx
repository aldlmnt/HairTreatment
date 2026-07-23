import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, ChevronLeft, ChevronRight } from 'lucide-react';

const VIDEO_SLIDES = [
  {
    id: 'video-1',
    src: 'https://res.cloudinary.com/oxgyflg7/video/upload/v1784791509/SaveInta.com_AQMBtieII3pyJKpnp1swe6mDr5qU2kalA-K_pKZeaRa3Ni4AKmfhiLcQ9hwGnuDx5xnBK9qZET6KP_J5fZbaYksu5l327tz4pcEt3sw_wappam.mp4'
  },
  {
    id: 'video-2',
    src: 'https://res.cloudinary.com/oxgyflg7/video/upload/v1784791515/SaveInta.com_AQNfVAw0j1DZHQ1rqi5wkKSSlnUUZssm0gi2I79yy3se-Qh7Ugm2_qDiBY2fD5YAbWDicxjhifSrDBunJ8vHbItc_ldjz0n.mp4'
  }
];

export const VideoSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
      videoRef.current.play().catch(() => {
        // Handle potential autoplay restrictions
      });
    }
  }, [currentIndex, isMuted]);

  const toggleMute = () => {
    if (videoRef.current) {
      const nextMuted = !isMuted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % VIDEO_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + VIDEO_SLIDES.length) % VIDEO_SLIDES.length);
  };

  return (
    <section className="py-8 md:py-12 bg-[#FCFAF8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Video Container - Centered with dynamic height/width matching video natural ratio */}
        <div className="max-w-sm sm:max-w-md md:max-w-lg mx-auto relative rounded-3xl overflow-hidden bg-black/90 shadow-2xl border border-[#ECE2DA]/80 group">
          
          {/* HTML5 Video Element with dynamic aspect ratio */}
          <video
            key={VIDEO_SLIDES[currentIndex].id}
            ref={videoRef}
            className="w-full h-auto max-h-[80vh] object-contain block mx-auto"
            autoPlay
            loop
            muted={isMuted}
            playsInline
          >
            <source src={VIDEO_SLIDES[currentIndex].src} type="video/mp4" />
            Browser kamu tidak mendukung pemutaran video HTML5.
          </video>

          {/* Floating Mute Button Only */}
          <button
            onClick={toggleMute}
            className="absolute top-4 right-4 z-10 p-3 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-md text-white transition-all shadow-lg active:scale-95"
            aria-label={isMuted ? "Unmute Sound" : "Mute Sound"}
            title={isMuted ? "Aktifkan Suara" : "Matikan Suara"}
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5 text-white/90" />
            ) : (
              <Volume2 className="w-5 h-5 text-[#B89373]" />
            )}
          </button>

          {/* Navigation Arrows for 2 slides */}
          {VIDEO_SLIDES.length > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md text-white transition-all shadow-md active:scale-95"
                aria-label="Slide Sebelumya"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md text-white transition-all shadow-md active:scale-95"
                aria-label="Slide Selanjutnya"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Minimal Slide Indicator Dots */}
          {VIDEO_SLIDES.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md">
              {VIDEO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentIndex
                      ? 'w-6 bg-[#B89373]'
                      : 'w-2 bg-white/50 hover:bg-white/80'
                  }`}
                  aria-label={`Ke slide video ${idx + 1}`}
                />
              ))}
            </div>
          )}

        </div>
      </div>
    </section>
  );
};

