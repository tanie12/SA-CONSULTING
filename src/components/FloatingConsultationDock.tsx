import React, { useState } from 'react';
import { MessageSquare, Search, ChevronUp, ChevronDown, X, ChevronRight, ShieldCheck } from 'lucide-react';

interface FloatingConsultationDockProps {
  onOpenTrackModal?: () => void;
}

export const FloatingConsultationDock: React.FC<FloatingConsultationDockProps> = ({
  onOpenTrackModal,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const quickTopicOptions = [
    {
      label: 'Dapur MBG & Halal',
      desc: 'Syarat Dapur MBG, SLHS, BPJPH',
      msg: 'Halo S.A. Consulting, saya ingin bertanya mengenai perizinan Dapur MBG & Sertifikasi Halal BPJPH.',
    },
    {
      label: 'PT / CV / PT PMA',
      desc: 'Syarat & Akta Notaris Kemenkumham',
      msg: 'Halo S.A. Consulting, mohon informasi pendirian PT / CV / PT PMA.',
    },
    {
      label: 'OSS RBA & KBLI 2020',
      desc: 'Cek Risiko & NIB Master Account',
      msg: 'Halo S.A. Consulting, saya butuh panduan OSS RBA & KBLI 2020.',
    },
    {
      label: 'VISA / KITAS Investor WNA',
      desc: 'Perizinan Tenaga Kerja Asing Kemnaker',
      msg: 'Halo S.A. Consulting, saya konsultasi KITAS Investor WNA.',
    },
  ];

  const handleOpenWa = (message: string) => {
    window.open(`https://wa.me/6281290008892?text=${encodeURIComponent(message)}`, '_blank');
    setIsExpanded(false);
  };

  return (
    <div className="fixed bottom-5 right-4 sm:right-6 z-50 flex flex-col items-end gap-3 select-none print:hidden">
      {/* Expanded Quick Options Menu */}
      {isExpanded && (
        <div className="w-80 bg-[#0F172A] text-white border border-slate-700/80 rounded-2xl shadow-2xl p-4 space-y-3 animate-fadeIn">
          <div className="flex items-center justify-between pb-2.5 border-b border-slate-700">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
              <span className="font-bold text-xs text-white">Pusat Konsultasi Legal</span>
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              aria-label="Tutup menu konsultasi"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] text-slate-300 font-medium">Topik Perizinan Cepat:</p>
            {quickTopicOptions.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleOpenWa(opt.msg)}
                className="w-full p-2.5 rounded-xl bg-slate-800/80 hover:bg-emerald-600 text-slate-200 hover:text-white transition-all text-xs flex items-center justify-between group border border-slate-700/60 cursor-pointer"
              >
                <div className="text-left">
                  <p className="font-bold text-white">{opt.label}</p>
                  <p className="text-[10px] text-slate-400 group-hover:text-emerald-100">{opt.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white" />
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-700/80 flex items-center justify-between text-[11px]">
            {onOpenTrackModal ? (
              <button
                onClick={() => { setIsExpanded(false); onOpenTrackModal(); }}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-[#F59E0B] rounded-lg font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Lacak Berkas Saya</span>
              </button>
            ) : (
              <span className="text-slate-400 font-medium">Konsultasi Resmi</span>
            )}
            <span className="text-[10px] text-slate-400 font-medium">CS WhatsApp Ready</span>
          </div>
        </div>
      )}

      {/* Main Floating WhatsApp CS Dock */}
      <div className="bg-[#0F172A]/95 backdrop-blur-md text-white p-1.5 rounded-full shadow-xl border border-slate-700/80 flex items-center gap-1.5">
        <button
          onClick={() => handleOpenWa('Halo S.A. Consulting, saya mau konsultasi perizinan & kelas Academy.')}
          className="px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap"
          title="WhatsApp Customer Service"
        >
          <MessageSquare className="w-4 h-4" />
          <span>WhatsApp CS</span>
        </button>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`p-2 rounded-full transition-colors cursor-pointer ${
            isExpanded ? 'bg-slate-700 text-white' : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white'
          }`}
          title="Menu Opsi Cepat"
          aria-label="Menu opsi cepat WhatsApp"
        >
          {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};

