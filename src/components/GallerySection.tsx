import React, { useState, useEffect } from 'react';
import { Camera, CheckCircle2, Eye, Filter, Sparkles, X, ChevronRight, Award, ShieldCheck, Users } from 'lucide-react';
import { GalleryItem } from '../types';
import { fetchGalleryItems, DATA_UPDATED_EVENT } from '../lib/firebase';
import { DEFAULT_GALLERY_ITEMS } from '../data/galleryData';

export const GallerySection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(DEFAULT_GALLERY_ITEMS);

  useEffect(() => {
    const loadGallery = () => {
      fetchGalleryItems().then((items) => setGalleryItems(items));
    };

    loadGallery();
    window.addEventListener('storage', loadGallery);
    window.addEventListener(DATA_UPDATED_EVENT, loadGallery);
    return () => {
      window.removeEventListener('storage', loadGallery);
      window.removeEventListener(DATA_UPDATED_EVENT, loadGallery);
    };
  }, []);

  const categories = [
    { id: 'all', label: 'Semua Portofolio' },
    { id: 'event', label: 'Coaching Clinic & Event' },
    { id: 'mbg', label: 'Dapur MBG & SLHS' },
    { id: 'pbg', label: 'PBG / SLF Gedung' },
    { id: 'pt', label: 'PT / PMA & OSS' },
    { id: 'iso', label: 'Sertifikasi ISO & Halal' },
    { id: 'kitas', label: 'Keimigrasian & Expat' },
  ];

  const filteredItems = activeTab === 'all'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeTab);

  const handleConsultWhatsApp = (itemTitle?: string) => {
    const text = itemTitle
      ? `Halo S.A. Consulting, saya tertarik konsultasi perizinan terkait: ${itemTitle}`
      : 'Halo S.A. Consulting, saya mau konsultasi pengurusan perizinan dan legalitas.';
    window.open(`https://wa.me/6281290008892?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="galeri" className="py-20 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-[#F95716]">
            <Camera className="w-4 h-4" />
            <span className="text-xs font-black uppercase tracking-wider font-heading">
              GALERI DOKUMENTASI & PORTOFOLIO
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1B254B] tracking-tight font-heading">
            Bukti Nyata Pengerjaan <span className="text-[#F95716]">Legalitas Usaha</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Dokumentasi pendampingan langsung tim konsultan PT. Sinergi Anugrah Nusantara dalam pengurusan Sertifikat SLHS, PBG/SLF Gedung, PT PMA, hingga Sertifikasi ISO & Keimigrasian.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap pb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                activeTab === cat.id
                  ? 'bg-[#1B254B] text-white shadow-md scale-105'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
              }`}
            >
              {cat.id === 'all' && <Filter className="w-3.5 h-3.5 text-[#F95716]" />}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-200/90 hover:border-[#F95716]/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Image Container with Hover Zoom & Badge */}
              <div className="relative h-56 overflow-hidden bg-slate-100 cursor-pointer" onClick={() => setSelectedImage(item)}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                
                {/* Category Badge */}
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full border border-slate-200 text-[10px] font-black uppercase tracking-wider text-[#1B254B] shadow-xs">
                  {item.categoryLabel}
                </div>

                {/* Lightbox Trigger Overlay Icon */}
                <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/90 text-slate-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-md group-hover:scale-110">
                  <Eye className="w-4 h-4 text-[#F95716]" />
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-semibold">
                    <span>{item.location}</span>
                    <span>{item.date}</span>
                  </div>
                  <h3
                    onClick={() => setSelectedImage(item)}
                    className="text-base font-extrabold text-[#1B254B] leading-snug group-hover:text-[#F95716] transition-colors cursor-pointer"
                  >
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-500 truncate max-w-[180px]">
                    Klien: {item.client}
                  </span>
                  <button
                    onClick={() => handleConsultWhatsApp(item.title)}
                    className="text-xs font-black text-[#F95716] hover:text-[#e0480b] flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    <span>Konsultasi</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner Callout */}
        <div className="bg-gradient-to-r from-[#1B254B] via-[#243266] to-[#1B254B] text-white p-8 sm:p-10 rounded-3xl shadow-xl border border-indigo-900/50 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-amber-400 text-xs font-extrabold uppercase tracking-widest">
              <Award className="w-4 h-4" />
              <span>Jaminan Legalitas 100% Sah & Terverifikasi</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black font-heading">
              Ingin Legalitas Bisnis Anda Selesai Tepat Waktu Seperti Mereka?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Konsultasikan kebutuhan perizinan usaha, Dapur MBG, PBG/SLF, atau PT PMA Anda secara gratis dengan tim senior S.A. Consulting hari ini.
            </p>
          </div>
          <button
            onClick={() => handleConsultWhatsApp()}
            className="px-6 py-3.5 rounded-2xl bg-[#F95716] hover:bg-[#e0480b] text-white text-sm font-black shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer shrink-0 flex items-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Konsultasi Legalitas Gratis</span>
          </button>
        </div>

      </div>

      {/* Lightbox / Image Preview Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-200 relative flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="p-4 sm:p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase px-2.5 py-1 rounded-full bg-orange-100 text-[#F95716]">
                  {selectedImage.categoryLabel}
                </span>
                <span className="text-xs text-slate-500 font-medium">| {selectedImage.date}</span>
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="w-9 h-9 rounded-full bg-slate-200/80 hover:bg-slate-300 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto p-6 space-y-6">
              <div className="rounded-2xl overflow-hidden bg-slate-900 max-h-[400px]">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full h-full object-contain max-h-[400px]"
                />
              </div>

              <div className="space-y-3">
                <h3 className="text-xl sm:text-2xl font-black text-[#1B254B] font-heading">
                  {selectedImage.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {selectedImage.description}
                </p>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-xs">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/60">
                    <span className="text-slate-400 block font-semibold text-[10px] uppercase">Klien / Perusahaan</span>
                    <strong className="text-slate-900 font-extrabold">{selectedImage.client}</strong>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/60">
                    <span className="text-slate-400 block font-semibold text-[10px] uppercase">Lokasi Pengurusan</span>
                    <strong className="text-slate-900 font-extrabold">{selectedImage.location}</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-4">
              <span className="text-xs text-slate-500 font-medium hidden sm:block">
                PT. Sinergi Anugrah Nusantara (S.A. Consulting)
              </span>
              <button
                onClick={() => {
                  const title = selectedImage.title;
                  setSelectedImage(null);
                  handleConsultWhatsApp(title);
                }}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#F95716] hover:bg-[#e0480b] text-white text-xs font-black shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Konsultasi Layanan Ini</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
