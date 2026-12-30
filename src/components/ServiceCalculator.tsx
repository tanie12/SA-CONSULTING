import React, { useState, useEffect } from 'react';
import { Calculator, CheckCircle2, PhoneCall, Clock, ShieldCheck } from 'lucide-react';
import { ALL_175_SERVICES } from '../data/servicesData';
import { ServiceItem } from '../types';
import { fetchServices, DATA_UPDATED_EVENT } from '../lib/firebase';

export const ServiceCalculator: React.FC = () => {
  const [servicesList, setServicesList] = useState<ServiceItem[]>(ALL_175_SERVICES);

  useEffect(() => {
    const loadServices = () => {
      fetchServices().then((data) => {
        if (data && data.length > 0) {
          setServicesList(data);
        }
      });
    };

    loadServices();
    window.addEventListener('storage', loadServices);
    window.addEventListener(DATA_UPDATED_EVENT, loadServices);
    return () => {
      window.removeEventListener('storage', loadServices);
      window.removeEventListener(DATA_UPDATED_EVENT, loadServices);
    };
  }, []);

  const popularServices = servicesList.filter((s) => s.popular).slice(0, 8);

  const speedOptions = [
    { id: 'regular', name: 'Standar Reguler', priceMultiplier: 1, label: 'Waktu Normal Sesuai Draf' },
    { id: 'express', name: 'Express Fast-Track (+20%)', priceMultiplier: 1.2, label: 'Diprioritaskan Notaris/Sistem' },
  ];

  const addOnList = [
    { id: 'vo-jakarta', name: 'Virtual Office Grade A (1 Tahun)', price: 3500000, desc: 'Alamat komersial legal + Layanan Dokumen & WA' },
    { id: 'pkp-pajak', name: 'Pengukuhan PKP & Sertifikat Elektronik', price: 2500000, desc: 'Syarat e-Faktur & Tender B2B/Pemerintah' },
    { id: 'rekening-bank', name: 'Pendampingan Buka Rekening Bank Giro Bisnis', price: 0, desc: 'BCA / Mandiri / BNI - Termasuk Gratis' },
  ];

  const [selectedServiceId, setSelectedServiceId] = useState<string>(popularServices[0]?.id || 'service-001');
  const [selectedSpeedId, setSelectedSpeedId] = useState<string>('regular');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(['rekening-bank']);

  const selectedService = servicesList.find((s) => s.id === selectedServiceId) || servicesList[0] || ALL_175_SERVICES[0];
  const selectedSpeed = speedOptions.find((s) => s.id === selectedSpeedId) || speedOptions[0];

  const toggleAddOn = (id: string) => {
    if (selectedAddOns.includes(id)) {
      setSelectedAddOns(selectedAddOns.filter((item) => item !== id));
    } else {
      setSelectedAddOns([...selectedAddOns, id]);
    }
  };

  const basePriceCalculated = Math.round(selectedService.priceStart * selectedSpeed.priceMultiplier);
  const addOnsTotal = selectedAddOns.reduce((acc, addOnId) => {
    const found = addOnList.find((a) => a.id === addOnId);
    return acc + (found ? found.price : 0);
  }, 0);

  const grandTotal = basePriceCalculated + addOnsTotal;

  const handleExportWhatsApp = () => {
    const addOnNames = selectedAddOns
      .map((id) => addOnList.find((a) => a.id === id)?.name)
      .filter(Boolean)
      .join(', ');

    const text = `Halo S.A. Consulting, saya mau konsultasi hasil kalkulasi perizinan:
- *Kode/Layanan*: #${selectedService.numId} (${selectedService.code}) - ${selectedService.title}
- *Paket*: ${selectedSpeed.name}
- *Add-on*: ${addOnNames || 'Tidak ada'}
- *Estimasi Biaya*: Rp ${grandTotal.toLocaleString('id-ID')}
- *Estimasi Waktu*: ${selectedService.duration}

Mohon dibantu info persyaratan & penawaran resminya. Terima kasih!`;

    window.open(`https://wa.me/6281290008892?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="kalkulator" className="py-20 bg-slate-50 border-t border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold border border-emerald-200 mb-4">
            <Calculator className="w-4 h-4 text-emerald-600" />
            <span>SIMULASI BIAYA TRANSPARAN</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Kalkulator Simulasi Biaya Perizinan Usaha
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Hitung rincian biaya pengurusan paket legalitas dan sertifikasi secara instan sesuai harga pasaran resmi dari 175 pilihan layanan.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Options Column */}
          <div className="lg:col-span-7 space-y-8 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-2xs">
            
            {/* Step 1: Select Service */}
            <div className="space-y-4">
              <label className="block text-sm font-extrabold text-slate-900 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center font-black">1</span>
                  <span>Pilih Layanan Utama Dari Catalog ({servicesList.length} Layanan)</span>
                </span>
                <span className="text-xs text-emerald-700 font-bold">Terintegrasi</span>
              </label>

              {/* Service Select Box */}
              <select
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="w-full bg-slate-50 text-slate-900 text-xs sm:text-sm font-bold p-3.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {servicesList.map((s) => (
                  <option key={s.id} value={s.id}>
                    #{s.numId} - {s.code} | {s.title} (Rp {s.priceStart.toLocaleString('id-ID')})
                  </option>
                ))}
              </select>

              {/* Selected Service Card Preview */}
              <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/80">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black bg-emerald-600 text-white px-2.5 py-0.5 rounded-md">
                    #{selectedService.numId} • {selectedService.code}
                  </span>
                  <span className="text-xs font-bold text-slate-600 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    {selectedService.duration}
                  </span>
                </div>
                <h4 className="font-extrabold text-sm text-slate-900 mt-2">{selectedService.title}</h4>
                <p className="text-xs text-slate-600 mt-1">{selectedService.description}</p>
              </div>
            </div>

            {/* Step 2: Speed Option */}
            <div className="space-y-3 pt-2">
              <label className="block text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center font-black">2</span>
                <span>Pilih Prioritas Kecepatan Pengerjaan</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {speedOptions.map((speed) => {
                  const isSelected = selectedSpeedId === speed.id;
                  return (
                    <button
                      key={speed.id}
                      onClick={() => setSelectedSpeedId(speed.id)}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-50 border-emerald-600 text-emerald-900 ring-2 ring-emerald-500/20'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-xs">{speed.name}</span>
                        <Clock className={`w-4 h-4 ${isSelected ? 'text-emerald-600' : 'text-slate-400'}`} />
                      </div>
                      <span className="text-[11px] text-slate-500 block mt-1 font-medium">{speed.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Optional Add-ons */}
            <div className="space-y-3 pt-2">
              <label className="block text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center font-black">3</span>
                <span>Layanan Tambahan (Add-ons)</span>
              </label>

              <div className="space-y-2.5">
                {addOnList.map((addon) => {
                  const isChecked = selectedAddOns.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddOn(addon.id)}
                      className={`cursor-pointer p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                        isChecked
                          ? 'bg-emerald-50/80 border-emerald-500'
                          : 'bg-slate-50/50 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-lg flex items-center justify-center text-xs ${
                            isChecked ? 'bg-emerald-600 text-white font-bold' : 'border border-slate-300 bg-white'
                          }`}
                        >
                          {isChecked && '✓'}
                        </div>
                        <div>
                          <p className="text-xs font-extrabold text-slate-900">{addon.name}</p>
                          <p className="text-[11px] text-slate-500 font-medium">{addon.desc}</p>
                        </div>
                      </div>
                      <span className="text-xs font-extrabold text-emerald-700 shrink-0">
                        {addon.price === 0 ? 'GRATIS' : `+ Rp ${addon.price.toLocaleString('id-ID')}`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Result Card Summary */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-extrabold text-slate-900 text-base">Rincian Biaya Perizinan</h3>
                </div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-200">
                  PT Sinergi Anugrah Nusantara
                </span>
              </div>

              {/* Itemized List */}
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between py-1">
                  <span className="text-slate-700 font-bold max-w-[220px] truncate">
                    #{selectedService.numId} {selectedService.title}
                  </span>
                  <span className="font-extrabold text-slate-900">
                    Rp {basePriceCalculated.toLocaleString('id-ID')}
                  </span>
                </div>

                <div className="flex items-center justify-between py-1 text-slate-500">
                  <span>Kecepatan Pengerjaan</span>
                  <span className="font-bold text-slate-700">{selectedService.duration}</span>
                </div>

                {selectedAddOns.length > 0 && (
                  <div className="pt-2 border-t border-slate-100 space-y-1.5">
                    <span className="text-[11px] text-emerald-800 font-bold block">Add-ons Terpilih:</span>
                    {selectedAddOns.map((id) => {
                      const item = addOnList.find((a) => a.id === id);
                      if (!item) return null;
                      return (
                        <div key={id} className="flex justify-between text-slate-600 pl-2">
                          <span>• {item.name}</span>
                          <span className="font-bold text-slate-800">
                            {item.price === 0 ? 'Gratis' : `Rp ${item.price.toLocaleString('id-ID')}`}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Price Total Box */}
              <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold text-emerald-900">Total Biaya Layanan:</span>
                  <div className="text-right">
                    <p className="text-2xl font-black text-emerald-700">
                      Rp {grandTotal.toLocaleString('id-ID')}
                    </p>
                    <p className="text-[10px] text-emerald-800 font-medium">Bisa DP 50% - Pelunasan setelah SK terbit</p>
                  </div>
                </div>
              </div>

              {/* Included Guarantee */}
              <div className="space-y-2 text-xs text-slate-600 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Garansi Dokumen Resmi Kemenkumham, OSS & Instansi Terkait</span>
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Pendampingan Akun Master & Draf Disesuaikan</span>
                </div>
              </div>

              {/* WhatsApp Action Button */}
              <button
                onClick={handleExportWhatsApp}
                className="w-full py-4 rounded-2xl font-extrabold text-sm text-white bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition-transform hover:scale-102 cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Kirim Penawaran Langsung ke WhatsApp</span>
              </button>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
