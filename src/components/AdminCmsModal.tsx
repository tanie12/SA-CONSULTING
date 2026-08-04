import React, { useState, useEffect } from 'react';
import { X, Plus, Edit2, Trash2, Save, FileText, Search, CheckCircle, Clock, Sparkles, RefreshCw, Building2, Tag, ShieldCheck, DollarSign, Camera } from 'lucide-react';
import { ArticleItem, OrderStatus, ServiceItem, CategorySlug, GalleryItem } from '../types';
import { ARTICLES_DATA } from '../data/articlesData';
import { SERVICE_CATEGORIES } from '../data/servicesData';
import { fetchArticles, saveArticle, deleteArticle, fetchOrders, saveOrder, deleteOrder, fetchServices, saveService, deleteService, fetchGalleryItems, saveGalleryItem, deleteGalleryItem } from '../lib/firebase';

interface AdminCmsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDataUpdated?: () => void;
}

const DEFAULT_ORDERS: OrderStatus[] = [
  {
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
  },
  {
    trackingId: 'KITAS-5510',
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
  },
];

export const AdminCmsModal: React.FC<AdminCmsModalProps> = ({ isOpen, onClose, onDataUpdated }) => {
  const [activeTab, setActiveTab] = useState<'articles' | 'orders' | 'services' | 'gallery'>('articles');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  // Articles state
  const [articles, setArticles] = useState<ArticleItem[]>([]);
  const [articleEditing, setArticleEditing] = useState<Partial<ArticleItem> | null>(null);
  const [isNewArticle, setIsNewArticle] = useState(false);

  // Orders state
  const [orders, setOrders] = useState<OrderStatus[]>([]);
  const [orderEditing, setOrderEditing] = useState<Partial<OrderStatus> | null>(null);
  const [isNewOrder, setIsNewOrder] = useState(false);

  // Services state
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [serviceEditing, setServiceEditing] = useState<Partial<ServiceItem> | null>(null);
  const [isNewService, setIsNewService] = useState(false);
  const [serviceSearch, setServiceSearch] = useState('');

  // Gallery state
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [galleryEditing, setGalleryEditing] = useState<Partial<GalleryItem> | null>(null);
  const [isNewGallery, setIsNewGallery] = useState(false);

  // Status message
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    // Check if URL has ?admin=sac or local session authenticated
    if (window.location.search.includes('admin=sac') || sessionStorage.getItem('sa_admin_auth') === 'true') {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
    }

    // Load articles from Firebase/localStorage
    fetchArticles().then((res) => setArticles(res));

    // Load orders from Firebase/localStorage
    fetchOrders().then((res) => setOrders(res.length > 0 ? res : DEFAULT_ORDERS));

    // Load services from Firebase/localStorage
    fetchServices().then((res) => setServices(res));

    // Load gallery from Firebase/localStorage
    fetchGalleryItems().then((res) => setGallery(res));
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validPins = ['sac2026', '123456', 'admin', 'sac'];
    if (validPins.includes(pinInput.trim().toLowerCase())) {
      setIsAuthenticated(true);
      sessionStorage.setItem('sa_admin_auth', 'true');
      setPinError(false);
      setPinInput('');
    } else {
      setPinError(true);
    }
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  // ARTICLES HANDLERS
  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!articleEditing || !articleEditing.title) return;

    const updatedList = await saveArticle(articleEditing, isNewArticle);
    setArticles(updatedList);
    showToast(isNewArticle ? '✅ Artikel baru berhasil diterbitkan!' : '✅ Perubahan artikel berhasil disimpan!');
    setArticleEditing(null);
    setIsNewArticle(false);
    if (onDataUpdated) onDataUpdated();
  };

  const handleDeleteArticle = async (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus artikel ini?')) {
      const updated = await deleteArticle(id);
      setArticles(updated);
      showToast('🗑️ Artikel berhasil dihapus.');
      if (onDataUpdated) onDataUpdated();
    }
  };

  const handleStartNewArticle = () => {
    setIsNewArticle(true);
    setArticleEditing({
      title: '',
      category: 'Dapur MBG & Halal',
      excerpt: '',
      content: '',
      publishedAt: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      readTime: '5 Menit Baca',
      imageUrl: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=800',
      tags: ['Legalitas', 'Kemenkumham'],
      author: {
        name: 'Tim Legal S.A. Consulting',
        role: 'Konsultan Perizinan Utama',
        avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150',
      },
    });
  };

  // ORDERS HANDLERS
  const handleSaveOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderEditing || !orderEditing.trackingId) return;

    const orderToSave: OrderStatus = {
      trackingId: orderEditing.trackingId.toUpperCase().trim(),
      clientName: orderEditing.clientName || 'Nama Pemohon',
      companyName: orderEditing.companyName || 'PT / CV Pemohon',
      serviceName: orderEditing.serviceName || 'Layanan Perizinan Legalitas',
      currentStepIndex: orderEditing.currentStepIndex ?? 0,
      estimatedCompletion: orderEditing.estimatedCompletion || '3 Hari Kerja',
      steps: orderEditing.steps && orderEditing.steps.length > 0 ? orderEditing.steps : [
        {
          title: 'Verifikasi Dokumen & Administrasi Berkas',
          date: new Date().toLocaleDateString('id-ID'),
          completed: true,
          description: 'Kelengkapan berkas KTP, NPWP & Persyaratan telah diverifikasi.',
        },
        {
          title: 'Proses Registrasi di Portal Resmi Instansi',
          date: new Date().toLocaleDateString('id-ID'),
          completed: false,
          description: 'Pendaftaran nomor berkas di sistem Kemenkumham / OSS / Imigrasi.',
        },
        {
          title: 'Penerbitan SK / Sertifikat / Dokumen Selesai',
          date: 'Estimasi Selesai',
          completed: false,
          description: 'Serah terima hardcopy & e-Sertifikat resmi.',
        },
      ],
    };

    const updatedList = await saveOrder(orderToSave);
    setOrders(updatedList);
    showToast(isNewOrder ? '✅ Berkas pemohon baru berhasil ditambahkan!' : '✅ Status lacak berkas berhasil diperbarui!');
    setOrderEditing(null);
    setIsNewOrder(false);
    if (onDataUpdated) onDataUpdated();
  };

  const handleDeleteOrder = async (trackingId: string) => {
    if (confirm(`Hapus berkas tracking ID ${trackingId}?`)) {
      const updated = await deleteOrder(trackingId);
      setOrders(updated);
      showToast('🗑️ Berkas lacak order berhasil dihapus.');
      if (onDataUpdated) onDataUpdated();
    }
  };

  const handleStartNewOrder = () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setIsNewOrder(true);
    setOrderEditing({
      trackingId: `SA-2026-${randomNum}`,
      clientName: '',
      companyName: '',
      serviceName: 'Pendirian PT & NIB OSS RBA',
      currentStepIndex: 0,
      estimatedCompletion: '3 Hari Kerja',
      steps: [
        {
          title: 'Diterima & Verifikasi Berkas Awal',
          date: new Date().toLocaleDateString('id-ID'),
          completed: true,
          description: 'Tim Notaris & Legal memverifikasi kelengkapan dokumen dasar.',
        },
        {
          title: 'Penyusunan Akta / Registrasi Instansi',
          date: new Date().toLocaleDateString('id-ID'),
          completed: false,
          description: 'Proses pengajuan pada portal online instansi terkait.',
        },
        {
          title: 'Penerbitan SK Resmi & E-Dokumen',
          date: 'Proses Berjalan',
          completed: false,
          description: 'Penerbitan e-Sertifikat & pengiriman dokumen resmi.',
        },
      ],
    });
  };

  const handleAddOrderStep = () => {
    if (!orderEditing) return;
    const currentSteps = orderEditing.steps || [];
    const newStep = {
      title: `Tahapan Ke-${currentSteps.length + 1}`,
      date: new Date().toLocaleDateString('id-ID'),
      completed: false,
      description: 'Deskripsi singkat progres pengerjaan.',
    };
    setOrderEditing({
      ...orderEditing,
      steps: [...currentSteps, newStep],
    });
  };

  const handleToggleStepCompleted = (stepIdx: number) => {
    if (!orderEditing || !orderEditing.steps) return;
    const updatedSteps = orderEditing.steps.map((st, i) => (i === stepIdx ? { ...st, completed: !st.completed } : st));
    setOrderEditing({ ...orderEditing, steps: updatedSteps });
  };

  // SERVICES HANDLERS
  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceEditing || !serviceEditing.title) return;

    const catObj = SERVICE_CATEGORIES.find((c) => c.slug === serviceEditing.category);
    const catLabel = catObj ? catObj.label : 'Legalitas Usaha';

    const serviceToSave: Partial<ServiceItem> = {
      ...serviceEditing,
      categoryLabel: catLabel,
      priceStart: Number(serviceEditing.priceStart) || 0,
      features: Array.isArray(serviceEditing.features)
        ? serviceEditing.features
        : String(serviceEditing.features || '').split('\n').map(s => s.trim()).filter(Boolean),
      requirements: Array.isArray(serviceEditing.requirements)
        ? serviceEditing.requirements
        : String(serviceEditing.requirements || '').split('\n').map(s => s.trim()).filter(Boolean),
      outputDocuments: Array.isArray(serviceEditing.outputDocuments)
        ? serviceEditing.outputDocuments
        : String(serviceEditing.outputDocuments || '').split('\n').map(s => s.trim()).filter(Boolean),
    };

    const updatedList = await saveService(serviceToSave, isNewService);
    setServices(updatedList);
    showToast(isNewService ? '✅ Layanan perizinan baru berhasil ditambahkan!' : '✅ Data layanan perizinan berhasil diperbarui!');
    setServiceEditing(null);
    setIsNewService(false);
    if (onDataUpdated) onDataUpdated();
  };

  const handleDeleteService = async (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus layanan perizinan ini dari katalog?')) {
      const updatedList = await deleteService(id);
      setServices(updatedList);
      showToast('🗑️ Layanan berhasil dihapus.');
      if (onDataUpdated) onDataUpdated();
    }
  };

  const handleStartNewService = () => {
    setIsNewService(true);
    const nextNum = String(services.length + 1).padStart(3, '0');
    setServiceEditing({
      id: `svc-${Date.now()}`,
      numId: nextNum,
      code: `LGL-SVC-${nextNum}`,
      title: '',
      category: 'legalitas-usaha',
      categoryLabel: 'Legalitas Usaha',
      description: '',
      priceStart: 3500000,
      duration: '3-5 Hari Kerja',
      popular: false,
      features: ['Konsultasi Legalitas Gratis', 'Pendampingan Berkas Full', 'Draft Akta / SK Resmi'],
      requirements: ['KTP & NPWP Pemohon / Pengurus'],
      outputDocuments: ['Dokumen / SK Legalitas Resmi Terbit'],
      iconName: 'ShieldCheck',
    });
  };

  // GALLERY HANDLERS
  const handleSaveGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryEditing || !galleryEditing.title) return;

    const catLabels: Record<string, string> = {
      event: 'Coaching Clinic & Event',
      mbg: 'Dapur MBG & SLHS',
      pbg: 'PBG / SLF Gedung',
      pt: 'PT / PMA & OSS',
      iso: 'Sertifikasi ISO & Halal',
      kitas: 'Keimigrasian & Expat',
    };

    const catLabel = catLabels[galleryEditing.category || 'event'] || 'Coaching Clinic & Event';

    const itemToSave: Partial<GalleryItem> = {
      ...galleryEditing,
      categoryLabel: catLabel,
      image: galleryEditing.image || 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800',
      date: galleryEditing.date || new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' }),
      client: galleryEditing.client || 'Peserta / Klien S.A. Consulting',
      location: galleryEditing.location || 'Jakarta',
      description: galleryEditing.description || '',
    };

    const updatedList = await saveGalleryItem(itemToSave, isNewGallery);
    setGallery(updatedList);
    showToast(isNewGallery ? '✅ Foto/Event kegiatan baru berhasil ditambahkan ke Galeri!' : '✅ Perubahan foto galeri berhasil disimpan!');
    setGalleryEditing(null);
    setIsNewGallery(false);
    if (onDataUpdated) onDataUpdated();
  };

  const handleDeleteGallery = async (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus foto/kegiatan ini dari Galeri?')) {
      const updatedList = await deleteGalleryItem(id);
      setGallery(updatedList);
      showToast('🗑️ Foto kegiatan berhasil dihapus dari galeri.');
      if (onDataUpdated) onDataUpdated();
    }
  };

  const handleStartNewGallery = () => {
    setIsNewGallery(true);
    setGalleryEditing({
      id: `gal-custom-${Date.now()}`,
      title: '',
      category: 'event',
      categoryLabel: 'Coaching Clinic & Event',
      image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800',
      date: new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' }),
      client: 'S.A. Consulting Coaching Clinic',
      location: 'Jakarta',
      description: '',
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
        <div className="bg-[#1B254B] text-white rounded-3xl border border-slate-700 shadow-2xl max-w-md w-full p-6 sm:p-8 relative overflow-hidden text-left">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-12 h-12 rounded-2xl bg-[#F95716]/20 border border-[#F95716]/40 text-[#F95716] flex items-center justify-center mb-4">
            <Sparkles className="w-6 h-6" />
          </div>

          <h3 className="text-xl font-black text-white font-heading tracking-tight mb-1">
            Autentikasi Portal Admin CMS
          </h3>
          <p className="text-xs text-slate-300 mb-6 leading-relaxed">
            Halaman ini khusus untuk Tim Officer S.A. Consulting. Silakan masukkan PIN keamanan untuk mengelola artikel & tracking order.
          </p>

          <form onSubmit={handlePinSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2">
                PIN / Passcode Administrator
              </label>
              <input
                type="password"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError(false);
                }}
                placeholder="Masukkan PIN (e.g. sac2026)"
                autoFocus
                className="w-full bg-slate-800 text-white text-sm px-4 py-3 rounded-2xl border border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#F95716] font-mono"
              />
              {pinError && (
                <p className="text-xs font-bold text-red-400 mt-2">
                  ❌ PIN salah! Coba <code className="bg-slate-800 px-1 py-0.5 rounded text-amber-300">sac2026</code> atau <code className="bg-slate-800 px-1 py-0.5 rounded text-amber-300">123456</code>.
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#F95716] hover:bg-[#e04808] text-white font-extrabold text-sm rounded-2xl shadow-lg transition-all cursor-pointer"
            >
              Buka Panel CMS Admin
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-slate-800 text-center text-[11px] text-slate-400">
            Akses langsung juga dapat dilakukan via URL: <span className="font-mono text-amber-300 font-bold">?admin=sac</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/70 backdrop-blur-md animate-fadeIn">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-5xl w-full max-h-[92vh] flex flex-col overflow-hidden">
        
        {/* Toast Alert */}
        {toastMsg && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-[#1B254B] text-white text-xs font-black px-5 py-2.5 rounded-full shadow-2xl border border-amber-400 flex items-center gap-2 animate-bounce">
            <Sparkles className="w-4 h-4 text-[#FF9F1C]" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Modal Top Header */}
        <div className="px-6 py-4 bg-[#1B254B] text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-orange-500/20 text-[#FF9F1C] border border-orange-500/30">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black font-heading tracking-tight">
                PANEL CMS ADMIN S.A. CONSULTING
              </h3>
              <p className="text-[11px] text-slate-300">
                Kelola Artikel Legalitas, Tambah Berkas Pemohon, & Update Status Lacak Realtime
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation Bar */}
        <div className="px-6 py-3 bg-slate-100 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto">
            <button
              onClick={() => { setActiveTab('articles'); setArticleEditing(null); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'articles'
                  ? 'bg-white text-[#1B254B] shadow-sm border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="w-4 h-4 text-[#F95716]" />
              <span>1. Artikel ({articles.length})</span>
            </button>

            <button
              onClick={() => { setActiveTab('orders'); setOrderEditing(null); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'orders'
                  ? 'bg-white text-[#1B254B] shadow-sm border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Search className="w-4 h-4 text-[#22C55E]" />
              <span>2. Lacak Berkas ({orders.length})</span>
            </button>

            <button
              onClick={() => { setActiveTab('services'); setServiceEditing(null); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'services'
                  ? 'bg-white text-[#1B254B] shadow-sm border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Building2 className="w-4 h-4 text-[#FF9F1C]" />
              <span>3. Kelola 175+ Layanan ({services.length})</span>
            </button>

            <button
              onClick={() => { setActiveTab('gallery'); setGalleryEditing(null); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'gallery'
                  ? 'bg-white text-[#1B254B] shadow-sm border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Camera className="w-4 h-4 text-[#E11D48]" />
              <span>4. Kelola Galeri & Event ({gallery.length})</span>
            </button>
          </div>

          {activeTab === 'articles' && !articleEditing && (
            <button
              onClick={handleStartNewArticle}
              className="px-3.5 py-2 bg-[#F95716] hover:bg-[#ea4908] text-white text-xs font-black rounded-xl shadow-sm transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Artikel</span>
            </button>
          )}

          {activeTab === 'orders' && !orderEditing && (
            <button
              onClick={handleStartNewOrder}
              className="px-3.5 py-2 bg-[#22C55E] hover:bg-[#16a34a] text-white text-xs font-black rounded-xl shadow-sm transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Input Berkas Tracking</span>
            </button>
          )}

          {activeTab === 'services' && !serviceEditing && (
            <button
              onClick={handleStartNewService}
              className="px-3.5 py-2 bg-[#FF9F1C] hover:bg-amber-600 text-slate-950 font-black text-xs rounded-xl shadow-sm transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Layanan Baru</span>
            </button>
          )}

          {activeTab === 'gallery' && !galleryEditing && (
            <button
              onClick={handleStartNewGallery}
              className="px-3.5 py-2 bg-[#E11D48] hover:bg-[#be123c] text-white font-black text-xs rounded-xl shadow-sm transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Foto / Event Galeri</span>
            </button>
          )}
        </div>

        {/* Modal Scroll Content Area */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 bg-[#F8F9FA]">
          
          {/* ================= TAB 1: ARTICLES CMS ================= */}
          {activeTab === 'articles' && (
            <div>
              {articleEditing ? (
                /* FORM EDIT / TAMBAH ARTIKEL */
                <form onSubmit={handleSaveArticle} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <h4 className="font-black text-slate-900 text-sm font-heading">
                      {isNewArticle ? '📝 Tulis & Terbitkan Artikel Baru' : '✏️ Edit Artikel Legalitas'}
                    </h4>
                    <button
                      type="button"
                      onClick={() => setArticleEditing(null)}
                      className="text-xs text-slate-500 hover:text-slate-800 font-bold underline cursor-pointer"
                    >
                      Batal
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">Judul Artikel</label>
                      <input
                        type="text"
                        required
                        value={articleEditing.title || ''}
                        onChange={(e) => setArticleEditing({ ...articleEditing, title: e.target.value })}
                        placeholder="Contoh: Syarat Terbaru Dapur MBG & Sertifikasi Halal 2026"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#F95716]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">Kategori Artikel</label>
                      <select
                        value={articleEditing.category || 'Dapur MBG & Halal'}
                        onChange={(e) => setArticleEditing({ ...articleEditing, category: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#F95716]"
                      >
                        <option value="Dapur MBG & Halal">Dapur MBG & Halal</option>
                        <option value="Legalitas Usaha">Legalitas Usaha</option>
                        <option value="OSS RBA">OSS RBA</option>
                        <option value="WNA & KITAS">WNA & KITAS</option>
                        <option value="Bangunan & Gedung">Bangunan & Gedung</option>
                        <option value="HAKI & Merek">HAKI & Merek</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1">Ringkasan Singkat (Excerpt)</label>
                    <textarea
                      rows={2}
                      required
                      value={articleEditing.excerpt || ''}
                      onChange={(e) => setArticleEditing({ ...articleEditing, excerpt: e.target.value })}
                      placeholder="Penjelasan ringkas 1-2 kalimat untuk preview card..."
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#F95716]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1">
                      Isi Lengkap Artikel (Mendukung Teks Tebal **kata**, Judul #, dan Poin -)
                    </label>
                    <textarea
                      rows={10}
                      required
                      value={articleEditing.content || ''}
                      onChange={(e) => setArticleEditing({ ...articleEditing, content: e.target.value })}
                      placeholder="Tulis artikel di sini... Gunakan **teks tebal** untuk penekanan."
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-mono leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#F95716]"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">Penulis (Author)</label>
                      <input
                        type="text"
                        value={articleEditing.author?.name || 'S.A. Consulting Legal Team'}
                        onChange={(e) =>
                          setArticleEditing({
                            ...articleEditing,
                            author: {
                              name: e.target.value,
                              role: articleEditing.author?.role || 'Konsultan Perizinan',
                              avatar: articleEditing.author?.avatar || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150',
                            },
                          })
                        }
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">Estimasi Waktu Baca</label>
                      <input
                        type="text"
                        value={articleEditing.readTime || '5 Menit Baca'}
                        onChange={(e) => setArticleEditing({ ...articleEditing, readTime: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">URL Gambar Banner</label>
                      <input
                        type="text"
                        value={articleEditing.imageUrl || ''}
                        onChange={(e) => setArticleEditing({ ...articleEditing, imageUrl: e.target.value })}
                        placeholder="https://..."
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setArticleEditing(null)}
                      className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-[#F95716] hover:bg-[#ea4908] text-white text-xs font-black shadow-md transition-all cursor-pointer flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      <span>Simpan Artikel</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* ARTICLES LIST TABLE */
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-500 font-bold">
                      Daftar Artikel Diterbitkan: {articles.length} Artikel
                    </p>
                    <button
                      onClick={() => {
                        localStorage.removeItem('sa_consulting_articles');
                        setArticles(ARTICLES_DATA);
                        showToast('🔄 Reset artikel ke data bawaan.');
                        if (onDataUpdated) onDataUpdated();
                      }}
                      className="text-[11px] text-slate-500 hover:text-slate-800 flex items-center gap-1 font-bold cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" /> Reset Bawaan
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    {articles.map((art) => (
                      <div
                        key={art.id}
                        className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-start gap-3 flex-1 min-w-0">
                          <img
                            src={art.imageUrl}
                            alt={art.title}
                            className="w-16 h-16 rounded-xl object-cover shrink-0 border border-slate-200"
                          />
                          <div className="space-y-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-black bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md">
                                {art.category}
                              </span>
                              <span className="text-[10px] text-slate-400 font-medium">
                                {art.publishedAt}
                              </span>
                            </div>
                            <h4 className="text-xs sm:text-sm font-black text-[#1B254B] truncate">
                              {art.title}
                            </h4>
                            <p className="text-[11px] text-slate-500 line-clamp-1">
                              {art.excerpt}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                          <button
                            onClick={() => {
                              setIsNewArticle(false);
                              setArticleEditing(art);
                            }}
                            className="p-2 bg-slate-100 hover:bg-[#1B254B] hover:text-white text-slate-700 rounded-xl transition-all cursor-pointer flex items-center gap-1 text-xs font-bold"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => handleDeleteArticle(art.id)}
                            className="p-2 bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-600 rounded-xl transition-all cursor-pointer"
                            title="Hapus Artikel"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================= TAB 2: LACAK BERKAS CMS ================= */}
          {activeTab === 'orders' && (
            <div>
              {orderEditing ? (
                /* FORM EDIT / INPUT BERKAS TRACKING */
                <form onSubmit={handleSaveOrder} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <h4 className="font-black text-slate-900 text-sm font-heading">
                      {isNewOrder ? '📋 Register Nomor Resi Berkas Pemohon Baru' : `✏️ Edit Tracking ID: ${orderEditing.trackingId}`}
                    </h4>
                    <button
                      type="button"
                      onClick={() => setOrderEditing(null)}
                      className="text-xs text-slate-500 hover:text-slate-800 font-bold underline cursor-pointer"
                    >
                      Batal
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">Nomor Tracking / Invoice ID</label>
                      <input
                        type="text"
                        required
                        disabled={!isNewOrder}
                        value={orderEditing.trackingId || ''}
                        onChange={(e) => setOrderEditing({ ...orderEditing, trackingId: e.target.value })}
                        placeholder="Contoh: SA-2026-9901"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#22C55E]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">Nama Klien / Pemohon</label>
                      <input
                        type="text"
                        required
                        value={orderEditing.clientName || ''}
                        onChange={(e) => setOrderEditing({ ...orderEditing, clientName: e.target.value })}
                        placeholder="Contoh: Ir. Hendra Prasetyo"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#22C55E]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">Nama PT / Perusahaan</label>
                      <input
                        type="text"
                        required
                        value={orderEditing.companyName || ''}
                        onChange={(e) => setOrderEditing({ ...orderEditing, companyName: e.target.value })}
                        placeholder="Contoh: PT Kinarya Mandiri Sejahtera"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#22C55E]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">Layanan Perizinan</label>
                      <input
                        type="text"
                        required
                        value={orderEditing.serviceName || ''}
                        onChange={(e) => setOrderEditing({ ...orderEditing, serviceName: e.target.value })}
                        placeholder="Contoh: Sertifikasi Halal Dapur MBG BPJPH"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#22C55E]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">Estimasi Tanggal Selesai</label>
                      <input
                        type="text"
                        value={orderEditing.estimatedCompletion || ''}
                        onChange={(e) => setOrderEditing({ ...orderEditing, estimatedCompletion: e.target.value })}
                        placeholder="Contoh: 5 Agustus 2026"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#22C55E]"
                      />
                    </div>
                  </div>

                  {/* Steps Progress Manager */}
                  <div className="space-y-3 pt-3 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-extrabold text-slate-700">
                        Tahapan Kemajuan Berkas ({orderEditing.steps?.length || 0} Step)
                      </label>
                      <button
                        type="button"
                        onClick={handleAddOrderStep}
                        className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold rounded-lg cursor-pointer flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5 text-[#22C55E]" />
                        <span>Tambah Step Tahapan</span>
                      </button>
                    </div>

                    <div className="space-y-2">
                      {orderEditing.steps?.map((st, idx) => (
                        <div key={idx} className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs">
                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => handleToggleStepCompleted(idx)}
                              className={`px-3 py-1 rounded-full text-[10px] font-black cursor-pointer flex items-center gap-1 ${
                                st.completed
                                  ? 'bg-[#22C55E] text-white'
                                  : 'bg-amber-100 text-amber-800 border border-amber-200'
                              }`}
                            >
                              {st.completed ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                              <span>{st.completed ? 'SELESAI (✓)' : 'DALAM PROSES'}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                const newSteps = orderEditing.steps?.filter((_, i) => i !== idx);
                                setOrderEditing({ ...orderEditing, steps: newSteps });
                              }}
                              className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={st.title}
                              onChange={(e) => {
                                const newSteps = [...(orderEditing.steps || [])];
                                newSteps[idx].title = e.target.value;
                                setOrderEditing({ ...orderEditing, steps: newSteps });
                              }}
                              placeholder="Judul Tahapan (misal: Cek Nama Kemenkumham)"
                              className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold"
                            />
                            <input
                              type="text"
                              value={st.date}
                              onChange={(e) => {
                                const newSteps = [...(orderEditing.steps || [])];
                                newSteps[idx].date = e.target.value;
                                setOrderEditing({ ...orderEditing, steps: newSteps });
                              }}
                              placeholder="Waktu/Tanggal Update"
                              className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                            />
                          </div>

                          <input
                            type="text"
                            value={st.description}
                            onChange={(e) => {
                              const newSteps = [...(orderEditing.steps || [])];
                              newSteps[idx].description = e.target.value;
                              setOrderEditing({ ...orderEditing, steps: newSteps });
                            }}
                            placeholder="Penjelasan rincian progres..."
                            className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setOrderEditing(null)}
                      className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-[#22C55E] hover:bg-[#16a34a] text-white text-xs font-black shadow-md transition-all cursor-pointer flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      <span>Simpan Berkas Tracking</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* ORDERS LIST TABLE */
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-500 font-bold">
                      Daftar Berkas Terdaftar: {orders.length} Pemohon
                    </p>
                    <button
                      onClick={() => {
                        localStorage.removeItem('sa_consulting_orders');
                        setOrders(DEFAULT_ORDERS);
                        showToast('🔄 Reset data tracking ke sampel bawaan.');
                        if (onDataUpdated) onDataUpdated();
                      }}
                      className="text-[11px] text-slate-500 hover:text-slate-800 flex items-center gap-1 font-bold cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" /> Reset Bawaan
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    {orders.map((ord) => (
                      <div
                        key={ord.trackingId}
                        className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1.5 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-black bg-[#1B254B] text-white px-2.5 py-0.5 rounded-md">
                              REF: {ord.trackingId}
                            </span>
                            <span className="text-[11px] text-[#22C55E] font-extrabold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                              Est: {ord.estimatedCompletion}
                            </span>
                          </div>

                          <h4 className="text-sm font-black text-slate-900">
                            {ord.companyName} <span className="text-slate-400 font-normal">({ord.clientName})</span>
                          </h4>

                          <p className="text-xs text-slate-600 font-medium">
                            {ord.serviceName}
                          </p>

                          <div className="text-[11px] text-slate-500 flex items-center gap-1 pt-1">
                            <span>Status:</span>
                            <span className="font-bold text-amber-600">
                              {ord.steps[ord.currentStepIndex]?.title || 'Proses Pengerjaan'}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                          <button
                            onClick={() => {
                              setIsNewOrder(false);
                              setOrderEditing(ord);
                            }}
                            className="p-2.5 bg-emerald-50 hover:bg-[#22C55E] hover:text-white text-emerald-800 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 text-xs font-extrabold"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                            <span>Update Progres</span>
                          </button>
                          <button
                            onClick={() => handleDeleteOrder(ord.trackingId)}
                            className="p-2.5 bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-600 rounded-xl transition-all cursor-pointer"
                            title="Hapus Ticket"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================= TAB 3: SERVICES CMS ================= */}
          {activeTab === 'services' && (
            <div>
              {serviceEditing ? (
                /* FORM EDIT / TAMBAH LAYANAN */
                <form onSubmit={handleSaveService} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <h4 className="font-black text-slate-900 text-sm font-heading flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-[#FF9F1C]" />
                      <span>{isNewService ? '✨ Tambah Layanan Perizinan Baru' : '✏️ Edit Layanan Perizinan'}</span>
                    </h4>
                    <button
                      type="button"
                      onClick={() => setServiceEditing(null)}
                      className="text-xs text-slate-500 hover:text-slate-800 font-bold underline cursor-pointer"
                    >
                      Batal
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">Nomor Layanan (Num ID)</label>
                      <input
                        type="text"
                        value={serviceEditing.numId || ''}
                        onChange={(e) => setServiceEditing({ ...serviceEditing, numId: e.target.value })}
                        placeholder="Contoh: 001"
                        className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 font-mono focus:border-[#FF9F1C] focus:ring-1 focus:ring-[#FF9F1C]"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">Kode Layanan</label>
                      <input
                        type="text"
                        value={serviceEditing.code || ''}
                        onChange={(e) => setServiceEditing({ ...serviceEditing, code: e.target.value })}
                        placeholder="Contoh: LGL-PT-0"
                        className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 font-mono focus:border-[#FF9F1C] focus:ring-1 focus:ring-[#FF9F1C]"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">Kategori Perizinan</label>
                      <select
                        value={serviceEditing.category || 'legalitas-usaha'}
                        onChange={(e) => {
                          const catSlug = e.target.value as CategorySlug;
                          const catObj = SERVICE_CATEGORIES.find((c) => c.slug === catSlug);
                          setServiceEditing({
                            ...serviceEditing,
                            category: catSlug,
                            categoryLabel: catObj ? catObj.label : 'Legalitas Usaha',
                          });
                        }}
                        className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 font-bold focus:border-[#FF9F1C] focus:ring-1 focus:ring-[#FF9F1C]"
                      >
                        {SERVICE_CATEGORIES.map((cat) => (
                          <option key={cat.slug} value={cat.slug}>
                            {cat.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1">Judul Layanan Perizinan</label>
                    <input
                      type="text"
                      value={serviceEditing.title || ''}
                      onChange={(e) => setServiceEditing({ ...serviceEditing, title: e.target.value })}
                      placeholder="Contoh: Pendirian PT Lokal & NIB OSS RBA Lengkap"
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 font-bold focus:border-[#FF9F1C] focus:ring-1 focus:ring-[#FF9F1C]"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">
                        Biaya Mulai (Rp)
                      </label>
                      <input
                        type="number"
                        value={serviceEditing.priceStart ?? 0}
                        onChange={(e) => setServiceEditing({ ...serviceEditing, priceStart: Number(e.target.value) })}
                        placeholder="3500000"
                        className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 font-bold focus:border-[#FF9F1C] focus:ring-1 focus:ring-[#FF9F1C]"
                        required
                      />
                      <span className="text-[10px] text-slate-400 mt-0.5 block">
                        = Rp {Number(serviceEditing.priceStart || 0).toLocaleString('id-ID')}
                      </span>
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">Waktu Pengerjaan</label>
                      <input
                        type="text"
                        value={serviceEditing.duration || ''}
                        onChange={(e) => setServiceEditing({ ...serviceEditing, duration: e.target.value })}
                        placeholder="Contoh: 3-5 Hari Kerja"
                        className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 font-bold focus:border-[#FF9F1C] focus:ring-1 focus:ring-[#FF9F1C]"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">Label Populer?</label>
                      <label className="flex items-center gap-2 mt-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={serviceEditing.popular || false}
                          onChange={(e) => setServiceEditing({ ...serviceEditing, popular: e.target.checked })}
                          className="w-4 h-4 rounded text-[#FF9F1C] focus:ring-[#FF9F1C]"
                        />
                        <span className="text-xs font-bold text-slate-700">Tampilkan Badge 'Populer' di Katalog</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1">Deskripsi Ringkas Layanan</label>
                    <textarea
                      value={serviceEditing.description || ''}
                      onChange={(e) => setServiceEditing({ ...serviceEditing, description: e.target.value })}
                      placeholder="Jelaskan ruang lingkup layanan secara ringkas..."
                      rows={2}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-[#FF9F1C] focus:ring-1 focus:ring-[#FF9F1C]"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">
                        Persyaratan Dokumen (1 item per baris)
                      </label>
                      <textarea
                        value={
                          Array.isArray(serviceEditing.requirements)
                            ? serviceEditing.requirements.join('\n')
                            : serviceEditing.requirements || ''
                        }
                        onChange={(e) => setServiceEditing({ ...serviceEditing, requirements: e.target.value as any })}
                        placeholder="e.g. KTP Pengurus&#10;NPWP Pribadi&#10;Email Aktif"
                        rows={4}
                        className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-[#FF9F1C] focus:ring-1 focus:ring-[#FF9F1C]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">
                        Cakupan & Fasilitas (1 item per baris)
                      </label>
                      <textarea
                        value={
                          Array.isArray(serviceEditing.features)
                            ? serviceEditing.features.join('\n')
                            : serviceEditing.features || ''
                        }
                        onChange={(e) => setServiceEditing({ ...serviceEditing, features: e.target.value as any })}
                        placeholder="e.g. Konsultasi Gratis&#10;Draft Akta Notaris&#10;Pendampingan OSS"
                        rows={4}
                        className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-[#FF9F1C] focus:ring-1 focus:ring-[#FF9F1C]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">
                        Output Dokumen Legal (1 item per baris)
                      </label>
                      <textarea
                        value={
                          Array.isArray(serviceEditing.outputDocuments)
                            ? serviceEditing.outputDocuments.join('\n')
                            : serviceEditing.outputDocuments || ''
                        }
                        onChange={(e) => setServiceEditing({ ...serviceEditing, outputDocuments: e.target.value as any })}
                        placeholder="e.g. Akta Pendirian Notaris&#10;SK Kemenkumham&#10;NIB Berbasis Risiko"
                        rows={4}
                        className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-[#FF9F1C] focus:ring-1 focus:ring-[#FF9F1C]"
                      />
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setServiceEditing(null)}
                      className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-[#FF9F1C] hover:bg-amber-600 text-slate-950 text-xs font-black shadow-md transition-all cursor-pointer flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      <span>Simpan Layanan & Harga</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* SERVICES LIST TABLE */
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={serviceSearch}
                        onChange={(e) => setServiceSearch(e.target.value)}
                        placeholder="Cari kode / nama perizinan dari 175+ daftar..."
                        className="w-full pl-9 pr-4 py-2 bg-white rounded-xl border border-slate-200 text-xs text-slate-800 focus:border-[#FF9F1C] focus:ring-1 focus:ring-[#FF9F1C]"
                      />
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <span className="text-xs text-slate-500 font-bold">
                        Total: {services.length} Layanan
                      </span>
                      <button
                        onClick={async () => {
                          if (confirm('Reset ulang data layanan ke 175 katalog bawaan?')) {
                            localStorage.removeItem('sa_consulting_services');
                            const res = await fetchServices();
                            setServices(res);
                            showToast('🔄 Katalog layanan berhasil direset ke 175 item bawaan.');
                            if (onDataUpdated) onDataUpdated();
                          }
                        }}
                        className="text-[11px] text-slate-500 hover:text-slate-800 flex items-center gap-1 font-bold cursor-pointer ml-2 border border-slate-200 bg-white px-2.5 py-1.5 rounded-lg"
                      >
                        <RefreshCw className="w-3 h-3" /> Reset Katalog 175
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 max-h-[60vh] overflow-y-auto pr-1">
                    {services
                      .filter((s) => {
                        const q = serviceSearch.toLowerCase().trim();
                        if (!q) return true;
                        return (
                          s.title.toLowerCase().includes(q) ||
                          s.code.toLowerCase().includes(q) ||
                          s.numId.includes(q) ||
                          s.categoryLabel.toLowerCase().includes(q)
                        );
                      })
                      .map((svc) => (
                        <div
                          key={svc.id}
                          className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                        >
                          <div className="space-y-1 flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-mono text-[10px] font-black bg-slate-900 text-white px-2 py-0.5 rounded-md">
                                #{svc.numId} • {svc.code}
                              </span>
                              <span className="text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-200 px-2 py-0.5 rounded-md">
                                {svc.categoryLabel}
                              </span>
                              {svc.popular && (
                                <span className="text-[10px] font-black bg-[#FF9F1C] text-slate-950 px-2 py-0.5 rounded-md">
                                  Populer 🔥
                                </span>
                              )}
                            </div>

                            <h5 className="font-extrabold text-slate-900 text-sm font-heading leading-snug">
                              {svc.title}
                            </h5>

                            <p className="text-xs text-slate-500 line-clamp-1">{svc.description}</p>
                          </div>

                          <div className="flex items-center gap-4 shrink-0 self-end md:self-auto pt-2 md:pt-0 border-t md:border-t-0 border-slate-100 w-full md:w-auto justify-between md:justify-end">
                            <div className="text-left md:text-right">
                              <span className="text-[10px] text-slate-400 block font-medium">Biaya Mulai</span>
                              <span className="text-sm font-black text-[#F95716]">
                                Rp {svc.priceStart.toLocaleString('id-ID')}
                              </span>
                              <span className="text-[10px] text-slate-500 block font-bold">{svc.duration}</span>
                            </div>

                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => {
                                  setIsNewService(false);
                                  setServiceEditing(svc);
                                }}
                                className="p-2 bg-amber-50 hover:bg-[#FF9F1C] hover:text-slate-950 text-amber-800 rounded-xl transition-all cursor-pointer flex items-center gap-1 text-xs font-extrabold"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                                <span>Edit</span>
                              </button>
                              <button
                                onClick={() => handleDeleteService(svc.id)}
                                className="p-2 bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-600 rounded-xl transition-all cursor-pointer"
                                title="Hapus Layanan"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: KELOLA GALERI & EVENT */}
          {activeTab === 'gallery' && (
            <div className="space-y-6">
              {galleryEditing ? (
                <form onSubmit={handleSaveGallery} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <h4 className="font-black text-slate-900 text-sm font-heading flex items-center gap-2">
                      <Camera className="w-4 h-4 text-[#E11D48]" />
                      <span>{isNewGallery ? '✨ Tambah Foto / Event Kegiatan Galeri Baru' : '✏️ Edit Foto / Event Galeri'}</span>
                    </h4>
                    <button
                      type="button"
                      onClick={() => setGalleryEditing(null)}
                      className="text-xs text-slate-500 hover:text-slate-800 font-bold"
                    >
                      Batal
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">
                        Judul Kegiatan / Event / Pengurusan
                      </label>
                      <input
                        type="text"
                        required
                        value={galleryEditing.title || ''}
                        onChange={(e) => setGalleryEditing({ ...galleryEditing, title: e.target.value })}
                        placeholder="Contoh: Coaching Clinic Legalitas PT & Sertifikasi Halal Dapur MBG"
                        className="w-full px-4 py-2 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-[#E11D48] focus:ring-1 focus:ring-[#E11D48]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">
                        Kategori Kegiatan
                      </label>
                      <select
                        value={galleryEditing.category || 'event'}
                        onChange={(e) => setGalleryEditing({ ...galleryEditing, category: e.target.value as any })}
                        className="w-full px-4 py-2 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-[#E11D48] focus:ring-1 focus:ring-[#E11D48]"
                      >
                        <option value="event">Coaching Clinic & Event</option>
                        <option value="mbg">Dapur MBG & SLHS</option>
                        <option value="pbg">PBG / SLF Gedung</option>
                        <option value="pt">PT / PMA & OSS</option>
                        <option value="iso">Sertifikasi ISO & Halal</option>
                        <option value="kitas">Keimigrasian & Expat</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">
                        Tanggal Kegiatan / Pengurusan
                      </label>
                      <input
                        type="text"
                        value={galleryEditing.date || ''}
                        onChange={(e) => setGalleryEditing({ ...galleryEditing, date: e.target.value })}
                        placeholder="Contoh: Februari 2026"
                        className="w-full px-4 py-2 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-[#E11D48] focus:ring-1 focus:ring-[#E11D48]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">
                        URL Gambar / Foto Dokumentasi
                      </label>
                      <input
                        type="url"
                        required
                        value={galleryEditing.image || ''}
                        onChange={(e) => setGalleryEditing({ ...galleryEditing, image: e.target.value })}
                        placeholder="https://images.unsplash.com/photo-..."
                        className="w-full px-4 py-2 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-[#E11D48] focus:ring-1 focus:ring-[#E11D48]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">
                        Nama Klien / Peserta / Penyelenggara
                      </label>
                      <input
                        type="text"
                        value={galleryEditing.client || ''}
                        onChange={(e) => setGalleryEditing({ ...galleryEditing, client: e.target.value })}
                        placeholder="Contoh: Peserta Coaching Clinic Katering & UMKM"
                        className="w-full px-4 py-2 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-[#E11D48] focus:ring-1 focus:ring-[#E11D48]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">
                        Lokasi Acara / Pengurusan
                      </label>
                      <input
                        type="text"
                        value={galleryEditing.location || ''}
                        onChange={(e) => setGalleryEditing({ ...galleryEditing, location: e.target.value })}
                        placeholder="Contoh: Auditorium S.A. Consulting, Jakarta"
                        className="w-full px-4 py-2 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-[#E11D48] focus:ring-1 focus:ring-[#E11D48]"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs font-extrabold text-slate-700 mb-1">
                        Deskripsi Singkat Kegiatan / Dokumentasi
                      </label>
                      <textarea
                        rows={3}
                        value={galleryEditing.description || ''}
                        onChange={(e) => setGalleryEditing({ ...galleryEditing, description: e.target.value })}
                        placeholder="Jelaskan secara singkat rincian kegiatan coaching clinic, event, atau pendampingan pengurusan legalitas yang dilakukan..."
                        className="w-full px-4 py-2 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:border-[#E11D48] focus:ring-1 focus:ring-[#E11D48]"
                      />
                    </div>
                  </div>

                  {galleryEditing.image && (
                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center gap-4">
                      <img
                        src={galleryEditing.image}
                        alt="Preview"
                        className="w-20 h-20 object-cover rounded-xl border border-slate-300 shrink-0"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400';
                        }}
                      />
                      <div className="text-xs text-slate-600">
                        <span className="font-bold block text-slate-900 mb-0.5">Preview Foto Galeri</span>
                        <span>{galleryEditing.title || 'Judul Foto'}</span>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setGalleryEditing(null)}
                      className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-100 cursor-pointer"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-[#E11D48] hover:bg-[#be123c] text-white font-black text-xs shadow-md cursor-pointer flex items-center gap-1.5"
                    >
                      <Save className="w-4 h-4" />
                      <span>{isNewGallery ? 'Terbitkan Ke Galeri' : 'Simpan Perubahan Galeri'}</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-600">
                        Total Foto & Event Galeri: {gallery.length} Item
                      </span>
                    </div>
                    <button
                      onClick={async () => {
                        if (confirm('Reset ulang data galeri ke foto & event bawaan?')) {
                          localStorage.removeItem('sa_consulting_gallery');
                          const res = await fetchGalleryItems();
                          setGallery(res);
                          showToast('🔄 Galeri berhasil direset ke foto bawaan.');
                          if (onDataUpdated) onDataUpdated();
                        }
                      }}
                      className="text-[11px] text-slate-500 hover:text-slate-800 flex items-center gap-1 font-bold cursor-pointer border border-slate-200 bg-white px-2.5 py-1.5 rounded-lg"
                    >
                      <RefreshCw className="w-3 h-3" /> Reset Galeri Default
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[60vh] overflow-y-auto pr-1">
                    {gallery.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                      >
                        <div className="relative h-40 bg-slate-100 overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-2 left-2 bg-white/95 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-slate-200 text-[9px] font-black uppercase text-[#1B254B]">
                            {item.categoryLabel}
                          </div>
                        </div>

                        <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                          <div className="space-y-1">
                            <span className="text-[10px] font-semibold text-slate-400 block">{item.location} • {item.date}</span>
                            <h5 className="text-xs font-extrabold text-[#1B254B] line-clamp-2 leading-snug">{item.title}</h5>
                            <p className="text-[11px] text-slate-500 line-clamp-2">{item.description}</p>
                          </div>

                          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[10px]">
                            <span className="font-semibold text-slate-500 truncate max-w-[140px]">Klien: {item.client}</span>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                onClick={() => {
                                  setIsNewGallery(false);
                                  setGalleryEditing(item);
                                }}
                                className="p-1.5 bg-rose-50 hover:bg-[#E11D48] hover:text-white text-rose-700 rounded-lg transition-all cursor-pointer flex items-center gap-1 font-bold"
                              >
                                <Edit2 className="w-3 h-3" />
                                <span>Edit</span>
                              </button>
                              <button
                                onClick={() => handleDeleteGallery(item.id)}
                                className="p-1.5 bg-slate-100 hover:bg-rose-600 hover:text-white text-slate-600 rounded-lg transition-all cursor-pointer"
                                title="Hapus Foto"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-xl cursor-pointer"
          >
            Tutup Panel
          </button>
        </div>

      </div>
    </div>
  );
};
