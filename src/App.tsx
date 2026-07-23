import React from 'react';
import { ConfigProvider } from './context/ConfigContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { WhyOlaplex } from './components/WhyOlaplex';
import { BeforeAfter } from './components/BeforeAfter';
import { HairProblems } from './components/HairProblems';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { VideoSection } from './components/VideoSection';
import { PromoOffer } from './components/PromoOffer';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { HairQuizModal } from './components/HairQuizModal';
import { LinktreeConfigModal } from './components/LinktreeConfigModal';

export default function App() {
  return (
    <ConfigProvider>
      <div className="min-h-screen bg-[#FCFAF8] text-[#4A3228] font-['Poppins',sans-serif] selection:bg-[#B89373]/20 selection:text-[#4A3228]">
        {/* Sticky Navbar */}
        <Navbar />

        {/* Main Content Layout - 10 Core Sections */}
        <main>
          {/* Section 1: Hero */}
          <Hero />

          {/* Section 2: 4 Kelebihan OLAPLEX */}
          <Features />

          {/* Section 3: Kenapa Harus OLAPLEX? */}
          <WhyOlaplex />

          {/* Section 4: Before & After */}
          <BeforeAfter />

          {/* Section 5: Masalah Rambut */}
          <HairProblems />

          {/* Section 6: Galeri Hasil */}
          <Gallery />

          {/* Section 7: Testimonial */}
          <Testimonials />

          {/* Section 8: Video */}
          <VideoSection />

          {/* Special Offer Section */}
          <PromoOffer />

          {/* Section 9: FAQ */}
          <FAQ />
        </main>

        {/* Footer */}
        <Footer />

        {/* Modals & Floating Tools */}
        <HairQuizModal />
        <LinktreeConfigModal />
      </div>
    </ConfigProvider>
  );
}
