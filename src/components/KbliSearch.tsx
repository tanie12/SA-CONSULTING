import React, { useState } from 'react';
import { Search, Filter, AlertTriangle, ExternalLink, FileCheck2 } from 'lucide-react';
import { KBLI_DATA } from '../data/kbliData';
import { KbliItem } from '../types';

export const KbliSearch: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRisk, setSelectedRisk] = useState<string>('all');

  const filteredKbli = KBLI_DATA.filter((item) => {
    const matchesQuery =
      item.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesRisk = selectedRisk === 'all' || item.riskLevel === selectedRisk;

    return matchesQuery && matchesRisk;
  });

  const getRiskBadgeColor = (risk: KbliItem['riskLevel']) => {
    switch (risk) {
      case 'Rendah':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Menengah Rendah':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Menengah Tinggi':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Tinggi':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const handleConsultKbli = (kbli: KbliItem) => {
    const text = `Halo S.A. Consulting, saya ingin berkonsultasi mengenai perizinan OSS RBA untuk KBLI ${kbli.code} (${kbli.title}) - Tingkat Risiko: ${kbli.riskLevel}.`;
    window.open(`https://wa.me/6281290008892?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="kbli" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold border border-emerald-200 mb-4">
            <Search className="w-4 h-4 text-emerald-600" />
            <span>DATABASE KBLI 2020 OSS RBA</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Cek Kode KBLI 2020 & Tingkat Risiko Usaha
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Cari klasifikasi lapangan usaha Anda untuk mengetahui tingkat risiko (Rendah, Menengah, Tinggi) dan dokumen perizinan wajib yang dibutuhkan di OSS RBA.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="max-w-4xl mx-auto bg-slate-50 p-4 sm:p-6 rounded-3xl border border-slate-200 mb-10 shadow-2xs">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            
            {/* Search Input */}
            <div className="md:col-span-8 relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ketik nama bisnis (cth: Restoran, Pemrograman, Klinik, Katering, 62019)..."
                className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl text-xs sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-2xs"
              />
            </div>

            {/* Risk Filter Dropdown */}
            <div className="md:col-span-4 relative">
              <Filter className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={selectedRisk}
                onChange={(e) => setSelectedRisk(e.target.value)}
                className="w-full pl-10 pr-8 py-3.5 bg-white border border-slate-200 rounded-2xl text-xs sm:text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none cursor-pointer"
              >
                <option value="all">Semua Tingkat Risiko</option>
                <option value="Rendah">Risiko Rendah</option>
                <option value="Menengah Rendah">Risiko Menengah Rendah</option>
                <option value="Menengah Tinggi">Risiko Menengah Tinggi</option>
                <option value="Tinggi">Risiko Tinggi</option>
              </select>
            </div>

          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 font-medium pt-3 mt-3 border-t border-slate-200/80">
            <span>Menampilkan {filteredKbli.length} Klasifikasi KBLI</span>
            <span>Regulasi BKPM & PP No. 5/2021 Terupdate</span>
          </div>
        </div>

        {/* Result Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredKbli.map((item) => (
            <div
              key={item.code}
              className="bg-white hover:bg-slate-50/50 border border-slate-200 rounded-3xl p-6 transition-all shadow-2xs hover:shadow-lg flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-xs font-black text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-lg border border-emerald-200">
                    KBLI {item.code}
                  </span>
                  <span
                    className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${getRiskBadgeColor(
                      item.riskLevel
                    )}`}
                  >
                    Risiko {item.riskLevel}
                  </span>
                </div>

                <h3 className="font-extrabold text-base text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {item.description}
                </p>

                {/* Permits needed */}
                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1.5">
                    <FileCheck2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Perizinan Wajib OSS:</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.permitsNeeded.map((permit, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-md border border-slate-200"
                      >
                        {permit}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="pt-5 mt-4 border-t border-slate-100">
                <button
                  onClick={() => handleConsultKbli(item)}
                  className="w-full py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-600 text-emerald-800 hover:text-white text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-emerald-200/80"
                >
                  <span>Konsultasi Izin KBLI Ini</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}

          {filteredKbli.length === 0 && (
            <div className="col-span-full py-12 text-center bg-slate-50 rounded-3xl border border-slate-200 p-8 space-y-3">
              <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto" />
              <p className="text-sm font-bold text-slate-800">
                KBLI yang Anda cari tidak ditemukan dalam tampilan cepat ini.
              </p>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                Tim legal PT Sinergi Anugrah Nusantara memiliki akses penuh ke database 1,800+ KBLI 2020. Hubungi kami langsung untuk analisis KBLI usaha Anda.
              </p>
              <button
                onClick={() =>
                  window.open(
                    'https://wa.me/6281290008892?text=Halo%20S.A.%20Consulting,%20saya%20ingin%20mencari%20KBLI%20khusus%20usaha%20saya.',
                    '_blank'
                  )
                }
                className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow cursor-pointer"
              >
                Tanyakan KBLI ke Tim Legal S.A. Consulting
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
