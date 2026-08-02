import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, Building2 } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceInterest: 'Pendirian PT Lokal',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const waText = `Halo S.A. Consulting, saya mengajukan formulir dari website:
- *Nama*: ${formData.name}
- *No. Telepon*: ${formData.phone}
- *Email*: ${formData.email || '-'}
- *Minat Layanan*: ${formData.serviceInterest}
- *Pesan*: ${formData.message || '-'}`;

    window.open(`https://wa.me/6281290008892?text=${encodeURIComponent(waText)}`, '_blank');
  };

  return (
    <section id="kontak" className="py-20 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold border border-emerald-200">
            <MapPin className="w-4 h-4 text-emerald-600" />
            <span>KANTOR & HUBUNGI KAMI</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Hubungi Konsultan PT Sinergi Anugrah Nusantara
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Kunjungi kantor resmi kami atau lakukan konsultasi gratis langsung via WhatsApp & Telepon.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Office Cards & Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Jakarta Office Card */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 space-y-3 shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">Kantor Jakarta Pusat</h3>
                  <p className="text-xs text-emerald-700 font-bold">Gedung Sahid Sudirman Center</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pl-13">
                Jl. Jend. Sudirman No. 86, Karet Tengsin, Tanah Abang, Jakarta Pusat 10220
              </p>
            </div>

            {/* Bogor Office Card */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 space-y-3 shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">Kantor Operasional Bogor</h3>
                  <p className="text-xs text-amber-800 font-bold">PT. Sinergi Anugrah Nusantara</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pl-13">
                Jl. Raya Pajajaran No. 88, Baranangsiang, Bogor Timur, Kota Bogor 16143
              </p>
            </div>

            {/* Quick Contact Details */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 space-y-4 text-xs shadow-2xs">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <p className="text-slate-500 font-medium">Telepon / WhatsApp Hotline</p>
                  <p className="font-black text-slate-900 text-sm">+62 812-9000-8892</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <p className="text-slate-500 font-medium">Email Layanan</p>
                  <p className="font-bold text-slate-900">legal@sinergianugrah.co.id</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <p className="text-slate-500 font-medium">Jam Operasional Kantor</p>
                  <p className="font-bold text-slate-900">Senin - Sabtu: 08.00 - 18.00 WIB (WA 24 Jam)</p>
                </div>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">Formulir Permohonan Konsultasi</h3>
              <p className="text-xs text-slate-500 mt-1">
                Isi data singkat di bawah ini. Tim konsultan legalitas kami akan menghubungi Anda dalam kurun waktu 15 menit.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="font-extrabold text-lg text-slate-900">Pesan Anda Berhasil Terkirim!</h4>
                <p className="text-xs text-slate-600 max-w-sm mx-auto">
                  Terima kasih {formData.name}. Pesan Anda telah diteruskan ke tim konsultan legal S.A. Consulting.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-xs text-emerald-700 font-bold underline cursor-pointer"
                >
                  Kirim Pesan Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Nama Lengkap *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Nama Anda"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">No. WhatsApp / HP *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="0812xxxxxxx"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="email@perusahaan.com"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Pilihan Layanan (175 Option)</label>
                    <select
                      value={formData.serviceInterest}
                      onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                    >
                      <option value="Perizinan Dapur MBG">Perizinan Dapur MBG (Makan Bergizi Gratis)</option>
                      <option value="Pendirian PT Lokal">Pendirian PT Lokal</option>
                      <option value="Pendirian PT PMA">Pendirian PT PMA (Foreigner)</option>
                      <option value="Pendirian PT Perorangan">PT Perorangan UMKM</option>
                      <option value="Pendirian CV">Pendirian CV</option>
                      <option value="Perizinan OSS RBA & NIB">Perizinan OSS RBA & NIB</option>
                      <option value="Izin PBG / SLF Gedung">Izin PBG / SLF Gedung</option>
                      <option value="KITAS & Visa TKA">KITAS & Visa TKA Asing</option>
                      <option value="Pendaftaran HAKI Merek">Pendaftaran HAKI Merek</option>
                      <option value="Lainnya">Lainnya / General Consultation</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Detail Kebutuhan Usaha</label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Jelaskan jenis usaha, rencana domisili kantor, atau pertanyaan Anda..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-2xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim & Terhubung ke WhatsApp Konsultan</span>
                </button>
              </form>
            )}

          </div>

        </div>
      </div>
    </section>
  );
};
