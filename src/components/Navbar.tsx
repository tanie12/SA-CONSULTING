import React, { useState, useEffect } from 'react';
import { Menu, X, PhoneCall } from 'lucide-react';
import { Logo } from './Logo';

interface NavbarProps {
  onOpenTrackModal: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenChatbot?: () => void;
  onOpenAdminModal?: () => void;
  activeRoute?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenTrackModal, onNavigateSection, onOpenChatbot, onOpenAdminModal, activeRoute = 'home' }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Beranda', id: 'hero' },
    { label: 'Profil', id: 'tentang' },
    { label: 'Layanan', id: 'layanan' },
    { label: 'Klien', id: 'klien' },
    { label: 'Galeri', id: 'galeri' },
    { label: 'Artikel', id: 'artikel' },
    { label: 'FAQ', id: 'faq' },
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(id);
  };

  const handleConsult = () => {
    const message = encodeURIComponent('Halo S.A. Consulting, saya mau konsultasi perizinan usaha & legalitas.');
    window.open(`https://wa.me/6281290008892?text=${message}`, '_blank');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-slate-200/80'
          : 'bg-white py-4 border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Component */}
          <div
            onClick={() => handleNavClick('hero')}
            className="cursor-pointer group"
          >
            <Logo variant="dark" />
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => {
              const isActive =
                (activeRoute === 'home' && (link.id === 'hero' || link.id === 'home')) ||
                activeRoute === link.id ||
                (activeRoute === 'tentang' && link.id === 'tentang');

              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`text-sm font-bold transition-all cursor-pointer relative py-1 ${
                    isActive
                      ? 'text-[#F95716]'
                      : 'text-slate-700 hover:text-[#F95716]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F95716] rounded-full animate-fadeIn" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Button: Dark Navy Pill Button */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={onOpenTrackModal}
              className="px-4 py-2 text-xs font-bold text-slate-700 hover:text-[#F95716] transition-colors cursor-pointer"
            >
              Lacak Berkas
            </button>
            <button
              onClick={handleConsult}
              className="px-6 py-2.5 text-sm font-bold text-white bg-[#1B254B] hover:bg-[#111836] rounded-full shadow-md transition-all hover:scale-[1.02] cursor-pointer flex items-center gap-2"
            >
              <span>Konsultasi Gratis</span>
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={handleConsult}
              className="px-4 py-2 text-xs font-bold text-white bg-[#1B254B] rounded-full cursor-pointer"
            >
              Konsultasi
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:bg-slate-100 rounded-lg border border-slate-200 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-6 pt-4 pb-6 space-y-3 shadow-xl">
          <div className="flex flex-col space-y-2 pb-4 border-b border-slate-100">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className="text-left py-2 text-sm font-semibold text-slate-800 hover:text-[#F95716] transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="pt-2 space-y-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenTrackModal(); }}
              className="w-full text-center py-2.5 text-xs font-bold text-slate-700 bg-slate-100 rounded-full"
            >
              Lacak Status Berkas Pemohon
            </button>
            <button
              onClick={handleConsult}
              className="w-full text-center py-3 text-sm font-bold text-white bg-[#F95716] rounded-full shadow-md"
            >
              Konsultasi WA Gratis
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
