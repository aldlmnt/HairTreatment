import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Settings } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useConfig } from '../context/ConfigContext';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { redirectLinktree, setIsConfigOpen } = useConfig();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Teknologi', href: '#technology' },
    { name: 'Kenapa OLAPLEX', href: '#why-olaplex' },
    { name: 'Before & After', href: '#before-after' },
    { name: 'Masalah Rambut', href: '#hair-problems' },
    { name: 'Galeri', href: '#gallery' },
    { name: 'Testimoni', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'glass-panel py-3 shadow-sm border-b border-[#ECE2DA]' 
        : 'bg-transparent py-5 border-b border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <span className="font-bold text-2xl tracking-widest text-[#4A3228] group-hover:text-[#B89373] transition-colors">
              OLAPLEX<sup className="text-xs font-normal ml-0.5">®</sup>
            </span>
            <span className="hidden sm:inline-block h-3 w-px bg-[#ECE2DA] mx-1"></span>
            <span className="hidden sm:inline-block text-[10px] font-semibold tracking-wider text-[#7A665C] uppercase">
              Indonesia
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#4A3228] hover:text-[#B89373] transition-colors tracking-wide"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            <button
              onClick={redirectLinktree}
              id="nav-belanja-button"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#4A3228] hover:bg-[#7A665C] text-white text-xs sm:text-sm font-medium tracking-wide rounded-full transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98]"
            >
              <span>Belanja Sekarang</span>
              <ArrowUpRight className="w-4 h-4 text-[#B89373]" />
            </button>

            <button
              onClick={() => setIsConfigOpen(true)}
              className="p-2 text-[#7A665C] hover:text-[#4A3228] rounded-full hover:bg-[#ECE2DA]/50 transition-colors"
              title="Pengaturan Link"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={redirectLinktree}
              className="sm:hidden px-3.5 py-1.5 bg-[#4A3228] text-white text-xs font-medium rounded-full flex items-center gap-1"
            >
              <span>Belanja</span>
              <ArrowUpRight className="w-3 h-3 text-[#B89373]" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#4A3228] hover:bg-[#ECE2DA]/60 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu with Motion Slide Animation */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden lg:hidden"
          >
            <div className="glass-panel border-b border-[#ECE2DA] px-4 pt-4 pb-6 mt-3 space-y-3">
              <div className="flex flex-col space-y-3">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm font-medium text-[#4A3228] hover:text-[#B89373] py-2 border-b border-[#ECE2DA]/40 transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    redirectLinktree();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#4A3228] text-white text-sm font-medium rounded-xl shadow-sm cursor-pointer"
                >
                  <span>Belanja Sekarang</span>
                  <ArrowUpRight className="w-4 h-4 text-[#B89373]" />
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsConfigOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-1.5 text-xs text-[#7A665C] py-1 mt-1 cursor-pointer"
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>Ubah URL Linktree ({`Redirect Target`})</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
