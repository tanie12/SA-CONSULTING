import React, { useState } from 'react';
import { HelpCircle, RotateCcw, Sparkles, PhoneCall } from 'lucide-react';

export const LegalQuiz: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const [answers, setAnswers] = useState<{
    entityType?: string;
    hasForeigner?: string;
    needsBuildingPermit?: string;
  }>({});

  const handleSelectOption = (key: string, value: string) => {
    setAnswers({ ...answers, [key]: value });
    if (step < 3) {
      setStep(step + 1);
    } else {
      setStep(4); // Result
    }
  };

  const handleReset = () => {
    setStep(1);
    setAnswers({});
  };

  const getRecommendations = () => {
    const recs = [];

    if (answers.hasForeigner === 'yes') {
      recs.push({
        title: 'PT PMA (Penanaman Modal Asing) & KITAS Investor/TKA',
        desc: 'Sesuai aturan BKPM & Imigrasi, usaha dengan investasi asing wajib berbadan hukum PT PMA dengan skema KITAS Investor (C313/C314).',
        badge: 'Usaha Modal Asing',
      });
    } else if (answers.entityType === 'perorangan') {
      recs.push({
        title: 'PT Perorangan (PT UMKM Single Founder)',
        desc: 'Pilihan hemat & praktis untuk 1 orang pemilik modal mikro/kecil. Tanpa akta notaris, terbit dalam 1-2 hari kerja.',
        badge: 'Rekomendasi Hemat',
      });
    } else if (answers.entityType === 'kemitraan') {
      recs.push({
        title: 'Pendirian CV (Persekutuan Komanditer)',
        desc: 'Cocok untuk kemitraan 2 orang atau lebih dengan anggaran sangat efisien.',
        badge: 'Kemitraan Lokal',
      });
    } else {
      recs.push({
        title: 'PT Lokal (Perseroan Terbatas Standar)',
        desc: 'Bentuk legalitas paling solid untuk tender pemerintah, perbankan, dan kemitraan B2B nasional.',
        badge: 'Rekomendasi Utama',
      });
    }

    if (answers.needsBuildingPermit === 'yes') {
      recs.push({
        title: 'PBG & SLF Gedung + Persetujuan Lingkungan',
        desc: 'Untuk lokasi usaha fisik/pabrik/dapur umum/klinik, wajib dilengkapi PBG, SLF, dan Izin Lingkungan (UKL-UPL/SPPL).',
        badge: 'Fisik Wajib',
      });
    }

    recs.push({
      title: 'Pendaftaran Merek HAKI DJKI & NIB OSS RBA',
      desc: 'Perlindungan nama brand di Kemenkumham agar aman dari peniru atau klaim hak cipta.',
      badge: 'Proteksi Brand',
    });

    return recs;
  };

  const handleConsultQuizResult = () => {
    const text = `Halo S.A. Consulting, saya baru mencoba Penilai Kelayakan Legalitas di website:
- *Jenis Usaha*: ${answers.entityType || '-'}
- *Ada WNA*: ${answers.hasForeigner === 'yes' ? 'Ya (Butuh KITAS/PMA)' : 'Tidak'}
- *Bangunan Fisik/PBG*: ${answers.needsBuildingPermit === 'yes' ? 'Ya (Butuh PBG/SLF)' : 'Tidak'}

Mohon saran rekomendasi perizinan resmi dari PT Sinergi Anugrah Nusantara.`;

    window.open(`https://wa.me/6281290008892?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold border border-emerald-200">
            <HelpCircle className="w-4 h-4 text-emerald-600" />
            <span>ASSESSOR PINTAR LEGALITAS USAHA</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Cek Izin Usaha Yang Wajib Anda Miliki
          </h2>
          <p className="text-slate-600 text-sm max-w-xl mx-auto">
            Jawab 3 pertanyaan singkat untuk mengetahui rekomendasi struktur legalitas & dokumen perizinan resmi.
          </p>
        </div>

        {/* Quiz Box */}
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xs relative">
          
          {/* Step Progress */}
          {step <= 3 && (
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200/80 text-xs font-bold">
              <span className="text-emerald-800">Pertanyaan {step} dari 3</span>
              <div className="flex gap-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`w-8 h-2 rounded-full transition-all ${
                      i <= step ? 'bg-emerald-600' : 'bg-slate-200'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Question 1 */}
          {step === 1 && (
            <div className="space-y-6 animate-fadeIn">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                1. Berapa jumlah pendiri & skala rencana usaha Anda?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => handleSelectOption('entityType', 'perorangan')}
                  className="p-5 text-left rounded-2xl bg-white hover:bg-emerald-50/80 border border-slate-200 hover:border-emerald-500 transition-all space-y-1 cursor-pointer shadow-2xs"
                >
                  <p className="font-extrabold text-sm text-slate-900">Pendiri Tunggal (1 Orang)</p>
                  <p className="text-xs text-slate-500">Skala Mikro/Kecil, modal fleksibel & butuh terbit instan.</p>
                </button>

                <button
                  onClick={() => handleSelectOption('entityType', 'kemitraan')}
                  className="p-5 text-left rounded-2xl bg-white hover:bg-emerald-50/80 border border-slate-200 hover:border-emerald-500 transition-all space-y-1 cursor-pointer shadow-2xs"
                >
                  <p className="font-extrabold text-sm text-slate-900">Kemitraan 2 Orang atau Lebih (CV)</p>
                  <p className="text-xs text-slate-500">Usaha bersama lokal dengan anggaran efisien.</p>
                </button>

                <button
                  onClick={() => handleSelectOption('entityType', 'pt_biasa')}
                  className="p-5 text-left rounded-2xl bg-white hover:bg-emerald-50/80 border border-slate-200 hover:border-emerald-500 transition-all space-y-1 sm:col-span-2 cursor-pointer shadow-2xs"
                >
                  <p className="font-extrabold text-sm text-slate-900">PT Standar / Corporate B2B (Minimal 2 Pendiri)</p>
                  <p className="text-xs text-slate-500">Untuk tender instansi, perbankan, kredibilitas tinggi & ekspansi.</p>
                </button>
              </div>
            </div>
          )}

          {/* Question 2 */}
          {step === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                2. Apakah ada pemegang saham / pengurus warga negara asing (WNA)?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => handleSelectOption('hasForeigner', 'yes')}
                  className="p-5 text-left rounded-2xl bg-white hover:bg-emerald-50/80 border border-slate-200 hover:border-emerald-500 transition-all space-y-1 cursor-pointer shadow-2xs"
                >
                  <p className="font-extrabold text-sm text-slate-900">Ya, Ada WNA (Investor / Expat)</p>
                  <p className="text-xs text-slate-500">Membutuhkan struktur PT PMA & Pengurusan KITAS Imigrasi.</p>
                </button>

                <button
                  onClick={() => handleSelectOption('hasForeigner', 'no')}
                  className="p-5 text-left rounded-2xl bg-white hover:bg-emerald-50/80 border border-slate-200 hover:border-emerald-500 transition-all space-y-1 cursor-pointer shadow-2xs"
                >
                  <p className="font-extrabold text-sm text-slate-900">Tidak Ada (100% WNI)</p>
                  <p className="text-xs text-slate-500">Seluruh pemilik modal & direksi adalah warga negara Indonesia.</p>
                </button>
              </div>
            </div>
          )}

          {/* Question 3 */}
          {step === 3 && (
            <div className="space-y-6 animate-fadeIn">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                3. Apakah lokasi bisnis menggunakan bangunan fisik khusus (Gedung/Dapur MBG/Pabrik/Restoran)?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => handleSelectOption('needsBuildingPermit', 'yes')}
                  className="p-5 text-left rounded-2xl bg-white hover:bg-emerald-50/80 border border-slate-200 hover:border-emerald-500 transition-all space-y-1 cursor-pointer shadow-2xs"
                >
                  <p className="font-extrabold text-sm text-slate-900">Ya, Membutuhkan Bangunan Fisik Khusus</p>
                  <p className="text-xs text-slate-500">Memerlukan PBG, SLF, Sertifikat Higiene, & Izin Lingkungan.</p>
                </button>

                <button
                  onClick={() => handleSelectOption('needsBuildingPermit', 'no')}
                  className="p-5 text-left rounded-2xl bg-white hover:bg-emerald-50/80 border border-slate-200 hover:border-emerald-500 transition-all space-y-1 cursor-pointer shadow-2xs"
                >
                  <p className="font-extrabold text-sm text-slate-900">Tidak (Virtual Office / Online)</p>
                  <p className="text-xs text-slate-500">Jasa konsultasi, teknologi, perdagangan e-commerce, atau kantor sewa.</p>
                </button>
              </div>
            </div>
          )}

          {/* Result Step */}
          {step === 4 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center gap-3 text-emerald-800 pb-4 border-b border-slate-200">
                <Sparkles className="w-6 h-6 text-emerald-600" />
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">Rekomendasi Paket Perizinan Usaha Anda</h3>
                  <p className="text-xs text-slate-500">Analisis resmi dari Tim Konsultan PT Sinergi Anugrah Nusantara</p>
                </div>
              </div>

              <div className="space-y-3">
                {getRecommendations().map((rec, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-white border border-slate-200 space-y-1 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <h4 className="font-extrabold text-sm text-slate-900">{rec.title}</h4>
                      <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                        {rec.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{rec.desc}</p>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleConsultQuizResult}
                  className="flex-1 py-3.5 rounded-2xl font-extrabold text-xs sm:text-sm text-white bg-emerald-600 hover:bg-emerald-700 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Dapatkan Penawaran Resmi via WhatsApp</span>
                </button>
                <button
                  onClick={handleReset}
                  className="py-3.5 px-5 rounded-2xl font-bold text-xs text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Ulangi Assessor</span>
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
};
