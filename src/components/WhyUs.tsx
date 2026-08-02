import React from 'react';
import { ShieldCheck, Clock, Award, FileText, Scale, Briefcase, CheckCircle2 } from 'lucide-react';

export const WhyUs: React.FC = () => {
  const advantages = [
    {
      icon: ShieldCheck,
      title: '100% Legal & Terverifikasi Kemenkumham',
      description: 'Seluruh akta, SK, NIB, dan perizinan diterbitkan secara sah dan terdaftar langsung pada AHU Kemenkumham & OSS RBA Republik Indonesia.',
      color: 'text-emerald-700 bg-emerald-100 border-emerald-200',
    },
    {
      icon: Clock,
      title: 'Garansi Tepat Waktu (Express Fast-Track)',
      description: 'Sistem pengerjaan digital terintegrasi memastikan dokumen selesai tepat sesuai timeline yang telah disepakati bersama.',
      color: 'text-amber-700 bg-amber-100 border-amber-200',
    },
    {
      icon: Award,
      title: 'Tim Notaris & Konsultan Legal Senior',
      description: 'Didukung praktisi hukum, advokat, dan notaris terakreditasi berpengalaman lebih dari 12 tahun menangani PT Lokal, PT PMA, & Dapur MBG.',
      color: 'text-blue-700 bg-blue-100 border-blue-200',
    },
    {
      icon: FileText,
      title: 'Transparan & Bebas Pungli',
      description: 'Rincian biaya jujur sejak awal, tanpa ada tambahan pungutan liar tersembunyi. DP 50% dan pelunasan saat SK terbit.',
      color: 'text-purple-700 bg-purple-100 border-purple-200',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Konsultasi & Cek Nama Usaha',
      description: 'Diskusi gratis pemilihan jenis badan usaha & pengecekan ketersediaan nama PT di Kemenkumham.',
    },
    {
      number: '02',
      title: 'Penyusunan Draf Akta & Notaris',
      description: 'Pembuatan draf Akta Pendirian oleh Notaris Rekanan resmi S.A. Consulting.',
    },
    {
      number: '03',
      title: 'SK Kemenkumham & NPWP Badan',
      description: 'Penerbitan Surat Keputusan Pengesahan Kemenkumham RI dan Kartu NPWP Perusahaan.',
    },
    {
      number: '04',
      title: 'NIB OSS RBA & Penyerahan',
      description: 'Penerbitan NIB & Hak Akses OSS Master. Berkas siap diserahterimakan fisik & digital.',
    },
  ];

  return (
    <section id="tentang" className="py-20 bg-[#F8F9FA] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* ==================== TENTANG PERUSAHAAN (Match Screenshot 2) ==================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Orange Line Eyebrow */}
            <div className="flex items-center gap-2">
              <span className="w-8 h-1 bg-[#F95716] rounded-full inline-block" />
              <span className="text-xs font-black uppercase tracking-widest text-[#F95716]">
                TENTANG PERUSAHAAN
              </span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1B254B] leading-tight font-heading">
              Mitra Strategis Untuk <span className="text-[#F95716]">Legalitas Bisnis</span> Anda.
            </h2>

            {/* Body Text */}
            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                <strong className="text-[#1B254B]">PT. Sinergi Anugrah Nusantara (S.A. Consulting)</strong> hadir sebagai solusi menyeluruh dalam menghadapi kompleksitas regulasi dan birokrasi di Indonesia.
              </p>
              <p>
                Kami adalah konsultan yang mendedikasikan diri untuk mempermudah langkah para pelaku usaha—mulai dari pendirian awal, perizinan bangunan gedung, aspek pertanahan, hingga dokumen teknis lingkungan hidup.
              </p>
            </div>

            {/* Bottom Stats Grid */}
            <div className="pt-6 grid grid-cols-2 gap-6 border-t border-slate-200">
              
              {/* Stat 1 */}
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-12 bg-indigo-900 rounded-full shrink-0" />
                <div>
                  <span className="text-2xl sm:text-3xl font-black text-[#1B254B] font-heading block">
                    178+
                  </span>
                  <span className="text-xs text-slate-500 font-bold">
                    Layanan Hulu ke Hilir
                  </span>
                </div>
              </div>

              {/* Stat 2 */}
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-12 bg-[#F95716] rounded-full shrink-0" />
                <div>
                  <span className="text-2xl sm:text-3xl font-black text-[#1B254B] font-heading block">
                    Edukasi
                  </span>
                  <span className="text-xs text-slate-500 font-bold">
                    Pemahaman Regulasi
                  </span>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column Layout: Modern Cards & Office Photos */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4 items-center">
              
              {/* Top Left: Main Photo with Floating Badge */}
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200 group">
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
                  alt="Modern Office"
                  className="w-full h-64 sm:h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Floating Green Pill Badge */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl border border-emerald-100 flex items-center gap-2.5 whitespace-nowrap">
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-black uppercase text-slate-400 block tracking-wider">FOKUS UTAMA</span>
                    <span className="text-xs font-black text-[#1B254B]">Legalitas & Izin</span>
                  </div>
                </div>
              </div>

              {/* Top Right: Blue Card */}
              <div className="bg-gradient-to-br from-indigo-50/80 to-blue-50/80 p-6 rounded-3xl border border-indigo-100 space-y-3 shadow-sm">
                <div className="w-10 h-10 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-[#1B254B]">Izin Tepat Waktu</h4>
                  <p className="text-xs text-slate-500 font-medium mt-1">Operasional lancar</p>
                </div>
              </div>

              {/* Bottom Left: Orange Card */}
              <div className="bg-gradient-to-br from-orange-50/80 to-amber-50/80 p-6 rounded-3xl border border-orange-100 space-y-3 shadow-sm">
                <div className="w-10 h-10 rounded-2xl bg-orange-100 text-[#F95716] flex items-center justify-center">
                  <Scale className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-[#1B254B]">Kepatuhan Hukum</h4>
                  <p className="text-xs text-slate-500 font-medium mt-1">Sesuai regulasi terbaru</p>
                </div>
              </div>

              {/* Bottom Right: Skyscraper Photo */}
              <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 group">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800"
                  alt="Modern High Rise"
                  className="w-full h-48 sm:h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

            </div>
          </div>

        </div>

        {/* ==================== WHY CHOOSE US CARDS ==================== */}
        <div className="pt-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1B254B] tracking-tight font-heading">
              Komitmen Kualitas & Keunggulan Layanan Kami
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Setiap dokumen ditangani langsung oleh praktisi terverifikasi dengan jaminan legalitas 100% sah.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-200/90 rounded-3xl p-6 hover:border-[#F95716]/40 transition-all space-y-4 hover:-translate-y-1 shadow-2xs hover:shadow-lg"
                >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${item.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-extrabold text-base text-[#1B254B]">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Process Steps */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 space-y-8 shadow-sm">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-2xl font-black text-[#1B254B] font-heading">4 Langkah Alur Pendirian Usaha</h3>
            <p className="text-xs text-slate-500 font-medium">Proses sederhana, transparan, dan dapat dipantau setiap saat.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, idx) => (
              <div key={idx} className="bg-[#F8F9FA] border border-slate-200/80 p-6 rounded-2xl space-y-3 relative">
                <span className="text-3xl font-black text-[#F95716]/40 block font-mono">
                  {s.number}
                </span>
                <h4 className="font-extrabold text-sm text-[#1B254B]">{s.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
