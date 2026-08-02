import React, { useState } from 'react';
import { MessageSquare, X, ChevronRight, PhoneCall } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  const [open, setOpen] = useState(false);

  const quickOptions = [
    {
      title: 'Perizinan Dapur MBG & Halal',
      desc: 'Syarat Dapur MBG, SLHS, & Halal BPJPH',
      msg: 'Halo S.A. Consulting, saya mau tanya perizinan Dapur MBG & Sertifikat Halal.',
    },
    {
      title: 'Konsultasi PT / CV / PT PMA',
      desc: 'Bicara tentang pendirian badan usaha & notaris',
      msg: 'Halo S.A. Consulting, saya mau konsultasi pendirian PT / CV / PMA.',
    },
    {
      title: 'Perizinan OSS RBA & KBLI 2020',
      desc: 'Cek syarat NIB, Sertifikat Standar & KBLI',
      msg: 'Halo S.A. Consulting, saya mau tanya perizinan OSS RBA & NIB.',
    },
    {
      title: 'KITAS & Visa TKA Asing',
      desc: 'Layanan keimigrasian WNA & investor',
      msg: 'Halo S.A. Consulting, saya butuh info pengurusan KITAS Investor / TKA.',
    },
    {
      title: 'Izin PBG, SLF & HAKI Brand',
      desc: 'Pengurusan PBG/SLF gedung & daftar merek',
      msg: 'Halo S.A. Consulting, saya berminat konsultasi PBG / HAKI Merek.',
    },
  ];

  const handleOpenWa = (message: string) => {
    window.open(`https://wa.me/6281290008892?text=${encodeURIComponent(message)}`, '_blank');
    setOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Quick Menu Popup */}
      {open && (
        <div className="mb-4 w-72 sm:w-80 bg-white border border-slate-200 rounded-3xl shadow-2xl p-4 text-slate-800 space-y-3 animate-fadeIn">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E] animate-ping" />
              <span className="font-extrabold text-xs text-[#1B254B]">S.A. Consulting WA Hotline</span>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-slate-400 hover:text-slate-700 p-1 rounded-full cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-slate-600 font-medium">Pilih topik perizinan yang Anda butuhkan:</p>

          <div className="space-y-1.5">
            {quickOptions.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleOpenWa(opt.msg)}
                className="w-full text-left p-3 rounded-2xl bg-slate-50 hover:bg-[#22C55E] hover:text-white transition-all text-xs group flex items-center justify-between border border-slate-200 cursor-pointer"
              >
                <div>
                  <p className="font-bold text-slate-900 group-hover:text-white">{opt.title}</p>
                  <p className="text-[10px] text-slate-500 group-hover:text-emerald-100">{opt.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white shrink-0" />
              </button>
            ))}
          </div>

          <p className="text-[10px] text-center text-slate-400 pt-1 font-medium">
            Respon Cepat 24 Jam • PT. Sinergi Anugrah Nusantara
          </p>
        </div>
      )}

      {/* Floating Toggle Button matching Screenshot 3 bottom green button */}
      <button
        onClick={() => (open ? setOpen(false) : handleOpenWa('Halo S.A. Consulting, saya mau konsultasi perizinan.'))}
        className="w-12 h-12 rounded-full bg-[#22C55E] hover:bg-[#16a34a] text-white flex items-center justify-center shadow-xl transition-transform hover:scale-110 active:scale-95 cursor-pointer ring-2 ring-emerald-200"
        aria-label="Konsultasi WhatsApp"
      >
        <MessageSquare className="w-6 h-6 fill-white" />
      </button>
    </div>
  );
};
