import React, { useState } from 'react';
import { Search, X, Clock, PhoneCall } from 'lucide-react';
import { OrderStatus } from '../types';
import { fetchOrders } from '../lib/firebase';

interface TrackOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TrackOrderModal: React.FC<TrackOrderModalProps> = ({ isOpen, onClose }) => {
  const [trackingCode, setTrackingCode] = useState('SA-2026-9812');
  const [orderResult, setOrderResult] = useState<OrderStatus | null>({
    trackingId: 'SA-2026-9812',
    clientName: 'Budi Kurniawan',
    companyName: 'PT. Nusantara Tech Solution',
    serviceName: 'Pendirian PT Lokal & NIB OSS RBA',
    currentStepIndex: 2,
    estimatedCompletion: '3 Agustus 2026',
    steps: [
      {
        title: 'Verifikasi Berkas & Cek Nama Kemenkumham',
        date: '1 Agustus 2026, 09:00 WIB',
        completed: true,
        description: 'Pengecekan ketersediaan nama PT & kelengkapan KTP/NPWP pengurus selesai.',
      },
      {
        title: 'Penyusunan & Penandatanganan Draf Akta Notaris',
        date: '1 Agustus 2026, 14:00 WIB',
        completed: true,
        description: 'Draf Akta Pendirian telah ditandatangani oleh Notaris Rekanan S.A. Consulting.',
      },
      {
        title: 'Pengesahan SK Kemenkumham RI (Proses Berjalan)',
        date: '2 Agustus 2026, 10:30 WIB',
        completed: false,
        description: 'Pengajuan nomor AHU di portal AHU Online Kemenkumham RI.',
      },
      {
        title: 'Penerbitan NPWP Badan & NIB OSS RBA Master Account',
        date: '3 Agustus 2026 (Estimasi)',
        completed: false,
        description: 'Penerbitan NIB & penyerahan berkas fisik + digital ke klien.',
      },
    ],
  });

  if (!isOpen) return null;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = trackingCode.trim().toUpperCase();

    if (!code) return;

    // Check Firebase / LocalStorage orders
    const allOrders = await fetchOrders();
    const match = allOrders.find((o) => o.trackingId.toUpperCase() === code);
    if (match) {
      setOrderResult(match);
      return;
    }

    if (code.includes('5510') || code.includes('KITAS')) {
      setOrderResult({
        trackingId: code,
        clientName: 'Sarah Jenkins',
        companyName: 'PT. Bali Horizon Investment',
        serviceName: 'KITAS Investor C314 WNA',
        currentStepIndex: 1,
        estimatedCompletion: '6 Agustus 2026',
        steps: [
          {
            title: 'Pengesahan RPTKA Kemnaker',
            date: '30 Juli 2026',
            completed: true,
            description: 'Rekomendasi Tenaga Kerja Asing Kemnaker disetujui.',
          },
          {
            title: 'Penerbitan E-Visa Imigrasi (Proses Berjalan)',
            date: '1 Agustus 2026',
            completed: false,
            description: 'Proses verifikasi paspor & modal investasi di Direktorat Jenderal Imigrasi.',
          },
          {
            title: 'Biometrik & Pengambilan E-KITAS',
            date: '5 Agustus 2026 (Estimasi)',
            completed: false,
            description: 'Jadwal foto & sidik jari di Kantor Imigrasi.',
          },
        ],
      });
    } else {
      setOrderResult({
        trackingId: code,
        clientName: 'Klien S.A. Consulting',
        companyName: 'PT. Sinergi Klien Nusantara',
        serviceName: 'Layanan Legalitas & Perizinan Usaha (175 Catalog)',
        currentStepIndex: 1,
        estimatedCompletion: 'Dalam Proses 3 Hari Kerja',
        steps: [
          {
            title: 'Penerimaan & Verifikasi Berkas',
            date: '1 Agustus 2026',
            completed: true,
            description: 'Dokumen administrasi telah diterima & diverifikasi tim legal.',
          },
          {
            title: 'Proses Verifikasi Instansi (Kemenkumham / OSS / Pemda)',
            date: '1 - 2 Agustus 2026',
            completed: false,
            description: 'Pendaftaran berkas pada sistem online instansi penerbit.',
          },
          {
            title: 'Penerbitan Sertifikat & Penyerahan Dokumen',
            date: '3 Agustus 2026',
            completed: false,
            description: 'Penyerahan file digital PDF & hardcopy resmi.',
          },
        ],
      });
    }
  };

  const handleWaAskStatus = () => {
    const text = `Halo S.A. Consulting, saya ingin menanyakan status berkas layanan dengan Nomor Tracking: *${trackingCode}*. Mohon informasinya.`;
    window.open(`https://wa.me/6281290008892?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl relative text-slate-800">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-800 bg-slate-100 rounded-full cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Title */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-black text-emerald-700">
            <Search className="w-4 h-4" />
            <span>SISTEM LACAK BERKAS ONLINE</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900">Lacak Status Pengurusan Legalitas</h3>
          <p className="text-xs text-slate-500">
            Masukkan Nomor Invoice / Kode Referensi Berkas dari PT Sinergi Anugrah Nusantara.
          </p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            value={trackingCode}
            onChange={(e) => setTrackingCode(e.target.value)}
            placeholder="Contoh: SA-2026-9812 atau KITAS-5510"
            className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs sm:text-sm font-mono text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button
            type="submit"
            className="px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-2xl transition-all shrink-0 cursor-pointer shadow-md"
          >
            Lacak Berkas
          </button>
        </form>

        {/* Sample Codes Helper */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 pt-1 font-medium">
          <span>Kode Sampel:</span>
          <button
            onClick={() => {
              setTrackingCode('SA-2026-9812');
              handleSearch({ preventDefault: () => {} } as any);
            }}
            className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 font-mono text-emerald-800 rounded-lg border border-emerald-200 text-[11px] font-bold cursor-pointer"
          >
            SA-2026-9812 (PT)
          </button>
          <button
            onClick={() => {
              setTrackingCode('KITAS-5510');
              handleSearch({ preventDefault: () => {} } as any);
            }}
            className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 font-mono text-emerald-800 rounded-lg border border-emerald-200 text-[11px] font-bold cursor-pointer"
          >
            KITAS-5510 (Imigrasi)
          </button>
        </div>

        {/* Result Area */}
        {orderResult && (
          <div className="space-y-6 pt-4 border-t border-slate-200">
            
            {/* Header Result Card */}
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-emerald-900 font-extrabold bg-white px-2.5 py-0.5 rounded-md border border-emerald-200">
                  REF: {orderResult.trackingId}
                </span>
                <span className="text-emerald-800 font-extrabold flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Estimasi Selesai: {orderResult.estimatedCompletion}</span>
                </span>
              </div>

              <div>
                <h4 className="font-black text-base text-slate-900">{orderResult.companyName}</h4>
                <p className="text-xs text-slate-600 font-medium">{orderResult.serviceName} • Pemohon: {orderResult.clientName}</p>
              </div>
            </div>

            {/* Stepper Roadmap */}
            <div className="space-y-4">
              <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Timeline Kemajuan Berkas:
              </h5>

              <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                {orderResult.steps.map((step, idx) => {
                  const isCurrent = idx === orderResult.currentStepIndex;
                  const isDone = step.completed || idx < orderResult.currentStepIndex;

                  return (
                    <div key={idx} className="relative">
                      {/* Step Indicator Dot */}
                      <div
                        className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          isDone
                            ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                            : isCurrent
                            ? 'bg-amber-500 text-white animate-pulse ring-4 ring-amber-100'
                            : 'bg-slate-100 text-slate-400 border border-slate-300'
                        }`}
                      >
                        {isDone ? '✓' : idx + 1}
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className={`font-extrabold ${isDone ? 'text-emerald-800' : isCurrent ? 'text-amber-700' : 'text-slate-500'}`}>
                            {step.title}
                          </span>
                          <span className="text-[11px] text-slate-400">{step.date}</span>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Help & Direct Consultation Button */}
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleWaAskStatus}
                className="flex-1 py-3.5 rounded-2xl font-bold text-xs text-white bg-emerald-600 hover:bg-emerald-700 shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Tanyakan Update via WhatsApp Customer Care</span>
              </button>
              <button
                onClick={onClose}
                className="py-3.5 px-5 rounded-2xl font-semibold text-xs text-slate-700 bg-slate-100 hover:bg-slate-200 cursor-pointer"
              >
                Tutup
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
