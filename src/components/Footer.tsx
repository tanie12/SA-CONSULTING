import React from 'react';
import { MapPin, PhoneCall, MessageSquare, Mail } from 'lucide-react';
import { Logo } from './Logo';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenTrackModal?: () => void;
  onOpenAdminModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection, onOpenAdminModal }) => {
  const handleWa = () => {
    const message = encodeURIComponent('Halo S.A. Consulting, saya mau konsultasi perizinan.');
    window.open(`https://wa.me/6281290008892?text=${message}`, '_blank');
  };

  return (
    <footer className="bg-[#151D36] text-white border-t border-slate-800/80 pt-16 pb-12 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Company Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Logo variant="light" />

            <p className="text-slate-300 leading-relaxed text-xs max-w-sm pt-2">
              Mitra profesional terpercaya untuk penyelesaian perizinan bangunan, legalitas usaha, dan dokumen lingkungan di seluruh Indonesia.
            </p>
          </div>

          {/* Location Column */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-extrabold text-white text-sm flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#F95716]" />
              <span>Lokasi Kantor</span>
            </h4>
            
            <div className="space-y-3 text-slate-300">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#222D50] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-slate-300" />
                </div>
                <div>
                  <p className="text-xs text-slate-300">Jl. Cempaka I no.8 Cileungsi,</p>
                  <p className="text-xs font-bold text-white">Bogor, Jawa Barat</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#222D50] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-slate-300" />
                </div>
                <div>
                  <p className="text-xs text-slate-300">Sentra Timur Residence S.03.03 G</p>
                  <p className="text-xs font-bold text-white">Jakarta Timur</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contacts & WA Button Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-extrabold text-white text-sm flex items-center gap-1.5">
              <PhoneCall className="w-4 h-4 text-[#F95716]" />
              <span>Kontak Cepat</span>
            </h4>

            <div className="space-y-2 text-[#A3AED0] font-mono text-sm font-bold">
              <p className="text-white hover:text-[#F95716] transition-colors cursor-pointer">
                0877 1705 2018
              </p>
              <p className="text-white hover:text-[#F95716] transition-colors cursor-pointer">
                0819 3248 4286
              </p>
              <a
                href="mailto:sa.cons2020@gmail.com"
                className="text-amber-300 hover:text-amber-200 text-xs flex items-center gap-1.5 transition-colors font-sans pt-1 font-semibold block"
              >
                <Mail className="w-3.5 h-3.5 shrink-0 text-[#F95716]" />
                <span className="truncate">sa.cons2020@gmail.com</span>
              </a>
            </div>

            <button
              onClick={handleWa}
              className="w-full py-3 px-6 bg-[#22C55E] hover:bg-[#16a34a] text-white font-extrabold rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer text-xs"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Chat WhatsApp</span>
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <p>© {new Date().getFullYear()} PT. Sinergi Anugrah Nusantara. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button onClick={() => onNavigateSection('layanan')} className="hover:text-white transition-colors cursor-pointer">
              Catalog Layanan
            </button>
            <span>•</span>
            <button onClick={() => onNavigateSection('galeri')} className="hover:text-white transition-colors cursor-pointer">
              Galeri
            </button>
            <span>•</span>
            <button onClick={() => onNavigateSection('faq')} className="hover:text-white transition-colors cursor-pointer">
              FAQ & Bantuan
            </button>
            {onOpenAdminModal && (
              <>
                <span>•</span>
                <button
                  onClick={onOpenAdminModal}
                  className="hover:text-amber-400 text-slate-400 font-medium transition-colors cursor-pointer flex items-center gap-1"
                  title="Akses Khusus Admin & Internal S.A. Consulting"
                >
                  <span>🔐 Admin CMS</span>
                </button>
              </>
            )}
          </div>
        </div>

      </div>
    </footer>
  );
};
