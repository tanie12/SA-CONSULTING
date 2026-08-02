import React, { useState } from 'react';
import { Bot, MessageSquare, Search, ChevronUp, ChevronDown, Sparkles, X, ChevronRight, ShieldCheck } from 'lucide-react';

interface FloatingConsultationDockProps {
  onOpenChatbot: () => void;
  onOpenTrackModal: () => void;
  isChatbotOpen: boolean;
}

export const FloatingConsultationDock: React.FC<FloatingConsultationDockProps> = ({
  onOpenChatbot,
  onOpenTrackModal,
  isChatbotOpen,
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
    <div className="fixed bottom-5 right-4 sm:right-6 z-50 flex flex-col items-end gap-3 select-none">
      
      {/* Expanded Quick Options Menu */}
      {isExpanded && (
        <div className="w-80 bg-[#1B254B] text-white border border-slate-700/80 rounded-3xl shadow-2xl p-4 space-y-3 animate-fadeIn backdrop-blur-md">
          <div className="flex items-center justify-between pb-2.5 border-b border-slate-700">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#FF9F1C]" />
              <span className="font-extrabold text-xs text-white">HOTLINE PUSAT KONSULTASI LEGAL</span>
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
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
                className="w-full p-2.5 rounded-2xl bg-slate-800/80 hover:bg-[#22C55E] text-slate-200 hover:text-white transition-all text-xs flex items-center justify-between group border border-slate-700/60 cursor-pointer"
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
            <button
              onClick={() => { setIsExpanded(false); onOpenTrackModal(); }}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-[#FF9F1C] rounded-xl font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Lacak Berkas Saya</span>
            </button>
            <span className="text-[10px] text-slate-400 font-medium">Notaris & Legal Officer Ready</span>
          </div>
        </div>
      )}

      {/* Main Integrated Floating Dock Control Bar */}
      <div className="bg-[#1B254B]/95 backdrop-blur-md text-white p-1.5 sm:p-2 rounded-full shadow-2xl border border-slate-700/80 flex items-center gap-1.5 sm:gap-2">
        
        {/* Button 1: AI Legal Chatbot Assistant */}
        <button
          onClick={onOpenChatbot}
          className={`px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
            isChatbotOpen
              ? 'bg-[#F95716] text-white shadow-lg ring-2 ring-orange-300'
              : 'bg-slate-800/90 hover:bg-slate-700 text-white hover:text-orange-300'
          }`}
          title="Tanya AI Sinar Consultant"
        >
          <div className="relative">
            <Bot className="w-4 h-4 text-[#FF9F1C]" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#22C55E] animate-ping" />
          </div>
          <span className="hidden sm:inline font-black tracking-tight">Tanya AI Sinar</span>
        </button>

        <div className="w-px h-5 bg-slate-700/80" />

        {/* Button 2: WhatsApp Specialist Hotline */}
        <button
          onClick={() => handleOpenWa('Halo S.A. Consulting, saya mau konsultasi perizinan.')}
          className="px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-[#22C55E] hover:bg-[#16a34a] text-white text-xs font-black transition-all cursor-pointer shadow-lg hover:scale-105 flex items-center gap-2 group"
          title="WhatsApp Legal Officer"
        >
          <div className="relative">
            <MessageSquare className="w-4 h-4 fill-white" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-white animate-pulse" />
          </div>
          <span className="hidden sm:inline font-black tracking-tight">Chat WhatsApp</span>
        </button>

        {/* Button 3: Expand Quick Topics Menu */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`p-2 rounded-full transition-all cursor-pointer ${
            isExpanded ? 'bg-slate-700 text-white' : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white'
          }`}
          title="Menu Opsi Cepat"
        >
          {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        </button>

      </div>

    </div>
  );
};
