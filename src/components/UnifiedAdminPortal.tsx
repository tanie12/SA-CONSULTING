import React, { useState, useEffect, useCallback } from 'react';
import type { User } from 'firebase/auth';
import {
  ShieldCheck,
  LogIn,
  LogOut,
  ArrowLeft,
  Building2,
  FileText,
  Camera,
  GraduationCap,
  Users,
  Search,
  UserPlus,
  Plus,
  Edit3,
  Trash2,
  Save,
  X,
  CheckCircle2,
  AlertCircle,
  Clock,
  Calendar,
  RefreshCw,
  Copy,
  Check,
  DollarSign,
  Home,
  Sparkles,
  PlayCircle,
  LockOpen,
} from 'lucide-react';
import {
  AcademyChapter,
  AcademyCourse,
  AcademyLiveClinic,
  AcademyMemberProfile,
  AcademyRegulationUpdate,
  AcademySubscriptionConfig,
  AcademySubscriptionPlan,
  AcademySubscriptionStatus,
  AdminRole,
  AdminUserRecord,
  ArticleItem,
  CategorySlug,
  GalleryItem,
  OrderStatus,
  ServiceItem,
} from '../types';
import { SERVICE_CATEGORIES } from '../data/servicesData';
import {
  ACADEMY_IMAGES,
  DEFAULT_SUBSCRIPTION_CONFIG,
  formatIdr,
  getCourseProgressPercent,
  getCourseTotalLessons,
  isSubscriptionActive,
} from '../data/academyData';
import {
  SUPER_ADMIN_EMAIL,
  addAdminUser,
  adminUpdateMemberAccess,
  checkIsAdmin,
  checkIsSuperAdmin,
  deleteAcademyCourse,
  deleteArticle,
  deleteGalleryItem,
  deleteOrder,
  deleteService,
  fetchAcademyClinics,
  fetchAcademyCourses,
  fetchAdminUsers,
  fetchAllAcademyMembers,
  fetchArticles,
  fetchGalleryItems,
  fetchOrders,
  fetchServices,
  fetchSubscriptionConfig,
  removeAdminUser,
  saveAcademyClinic,
  saveAcademyCourse,
  saveArticle,
  saveGalleryItem,
  saveOrder,
  saveService,
  saveSubscriptionConfig,
  signInWithGoogle,
  signOutGoogle,
  subscribeAuthState,
} from '../lib/firebase';

interface UnifiedAdminPortalProps {
  onNavigateHome: () => void;
  onNavigateAcademy: () => void;
}

type AdminTab =
  | 'services'
  | 'articles'
  | 'gallery'
  | 'courses'
  | 'subscription'
  | 'members'
  | 'orders'
  | 'admins';

const LOCAL_PHOTO_PRESETS = [
  { label: 'Foto Berita 1', url: '/berita1.JPG' },
  { label: 'Kegiatan Lapangan 1', url: '/IMG_0045.JPG' },
  { label: 'Kegiatan Lapangan 2', url: '/IMG_0053.JPG' },
  { label: 'Kegiatan Lapangan 3', url: '/IMG_0094.JPG' },
  { label: 'Kegiatan Lapangan 4', url: '/IMG_0099.JPG' },
  { label: 'Kegiatan Lapangan 5', url: '/IMG_0121.JPG' },
  { label: 'Dokumentasi Klien 1', url: '/IMG_0146.JPG' },
  { label: 'Dokumentasi Klien 2', url: '/IMG_0149.JPG' },
  { label: 'Briefing Academy', url: ACADEMY_IMAGES.hero },
  { label: 'Cover OSS RBA', url: ACADEMY_IMAGES.oss },
];

const COURSE_CATEGORIES: AcademyCourse['category'][] = [
  'OSS RBA & Legalitas',
  'Bangunan (PBG/SLF)',
  'Halal & MBG',
];

const COURSE_LEVELS: AcademyCourse['level'][] = [
  'Pemula',
  'Menengah',
  'Pemula - Menengah',
  'Menengah - Lanjutan',
];

function createEmptyCourse(): AcademyCourse {
  const ts = Date.now();
  const id = `course-${ts}`;
  return {
    id,
    slug: `kelas-perizinan-${ts}`,
    title: 'Kelas Baru Perizinan Usaha',
    subtitle: 'Panduan teknis langkah demi langkah berbasis regulasi terbaru 2026.',
    category: 'OSS RBA & Legalitas',
    price: 499000,
    originalPrice: 699000,
    moduleCount: 1,
    totalDuration: '3 Jam 30 Menit',
    level: 'Pemula - Menengah',
    badge: 'Updated 2026',
    instructor: {
      name: 'Tim Praktisi S.A. Consulting',
      role: 'Senior Licensing Specialist',
      credentials: 'PT. Sinergi Anugrah Nusantara · Praktisi Perizinan',
    },
    coverImage: ACADEMY_IMAGES.oss,
    highlights: [
      'Materi berbasis kasus riil pengurusan izin lapangan',
      'Dilengkapi checklist berkas & template siap pakai',
    ],
    certificatePrefix: `SAC-2026-${String(ts).slice(-3)}`,
    templates: [
      {
        id: `tpl-${ts}-1`,
        name: 'Checklist Persyaratan Teknis.pdf',
        fileType: 'PDF',
        size: '1.1 MB',
        description: 'Checklist verifikasi berkas sebelum pengajuan portal.',
      },
    ],
    regulationUpdates: [
      {
        quarter: 'Q4 2026',
        date: 'Desember 2026',
        title: 'Penyesuaian Prosedur Verifikasi Teknis 2026',
        summary: 'Update alur unggah dokumen persyaratan dan validasi sistem terbaru.',
      },
    ],
    chapters: [
      {
        id: `ch-${ts}-1`,
        title: 'Bab 1: Kerangka Regulasi & Persiapan Dokumen',
        lessons: [
          {
            id: `les-${ts}-1`,
            title: 'Pengenalan Alur Pengajuan & Mitigasi Penolakan Berkas',
            duration: '24:00',
            isFreePreview: true,
            summaryPoints: [
              'Pemetaan kewenangan dan checklist prasyarat dasar.',
              'Kesalahan input umum yang menyebabkan berkas dikembalikan.',
            ],
            regulationNote: 'Mengacu pada ketentuan terbaru tahun 2026.',
            templates: [],
          },
        ],
      },
    ],
  };
}

export const UnifiedAdminPortal: React.FC<UnifiedAdminPortalProps> = ({
  onNavigateHome,
  onNavigateAcademy,
}) => {
  // Auth & RBAC state
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('services');
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  // 1. Services & Pricing state
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [serviceSearch, setServiceSearch] = useState('');
  const [serviceCatFilter, setServiceCatFilter] = useState<string>('all');
  const [quickPriceDrafts, setQuickPriceDrafts] = useState<Record<string, number>>({});
  const [savingQuickPriceId, setSavingQuickPriceId] = useState<string | null>(null);
  const [editingService, setEditingService] = useState<Partial<ServiceItem> | null>(null);
  const [isNewService, setIsNewService] = useState(false);
  const [confirmDeleteServiceId, setConfirmDeleteServiceId] = useState<string | null>(null);

  // 2. Articles state
  const [articles, setArticles] = useState<ArticleItem[]>([]);
  const [editingArticle, setEditingArticle] = useState<Partial<ArticleItem> | null>(null);
  const [isNewArticle, setIsNewArticle] = useState(false);
  const [confirmDeleteArticleId, setConfirmDeleteArticleId] = useState<string | null>(null);

  // 3. Gallery state
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [editingGallery, setEditingGallery] = useState<Partial<GalleryItem> | null>(null);
  const [isNewGallery, setIsNewGallery] = useState(false);
  const [confirmDeleteGalleryId, setConfirmDeleteGalleryId] = useState<string | null>(null);

  // 4. Academy Courses state
  const [courses, setCourses] = useState<AcademyCourse[]>([]);
  const [editingCourse, setEditingCourse] = useState<AcademyCourse | null>(null);
  const [highlightsText, setHighlightsText] = useState('');
  const [savingCourse, setSavingCourse] = useState(false);
  const [confirmDeleteCourseId, setConfirmDeleteCourseId] = useState<string | null>(null);

  // 5. Academy Members, Subscription & Live Clinics state
  const [members, setMembers] = useState<AcademyMemberProfile[]>([]);
  const [clinics, setClinics] = useState<AcademyLiveClinic[]>([]);
  const [subscriptionConfig, setSubscriptionConfig] = useState<AcademySubscriptionConfig>(
    DEFAULT_SUBSCRIPTION_CONFIG
  );
  const [subBenefitsText, setSubBenefitsText] = useState(
    DEFAULT_SUBSCRIPTION_CONFIG.benefits.join('\n')
  );
  const [savingSubConfig, setSavingSubConfig] = useState(false);
  const [togglingFreeLessonKey, setTogglingFreeLessonKey] = useState<string | null>(null);
  const [memberSearch, setMemberSearch] = useState('');
  const [editingMember, setEditingMember] = useState<AcademyMemberProfile | null>(null);
  const [memberNameDraft, setMemberNameDraft] = useState('');
  const [memberCourseIdsDraft, setMemberCourseIdsDraft] = useState<string[]>([]);
  const [memberSubPlanDraft, setMemberSubPlanDraft] = useState<AcademySubscriptionPlan>('free');
  const [memberSubStatusDraft, setMemberSubStatusDraft] =
    useState<AcademySubscriptionStatus>('free');
  const [memberSubExpiresDraft, setMemberSubExpiresDraft] = useState<string>('');
  const [savingMember, setSavingMember] = useState(false);
  const [editingClinic, setEditingClinic] = useState<AcademyLiveClinic | null>(null);
  const [savingClinic, setSavingClinic] = useState(false);

  // 6. Orders Tracking state
  const [orders, setOrders] = useState<OrderStatus[]>([]);
  const [editingOrder, setEditingOrder] = useState<Partial<OrderStatus> | null>(null);
  const [isNewOrder, setIsNewOrder] = useState(false);
  const [confirmDeleteOrderId, setConfirmDeleteOrderId] = useState<string | null>(null);

  // 7. Super Admin Roster state (exclusively sutansahlan20@gmail.com)
  const [adminUsers, setAdminUsers] = useState<AdminUserRecord[]>([]);
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminName, setNewAdminName] = useState('');
  const [newAdminRole, setNewAdminRole] = useState<AdminRole>('pengurus');
  const [savingAdminUser, setSavingAdminUser] = useState(false);
  const [confirmRemoveAdminId, setConfirmRemoveAdminId] = useState<string | null>(null);

  const [loadingData, setLoadingData] = useState(false);

  const showToast = useCallback((type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 4500);
  }, []);

  const loadAllAdminData = useCallback(
    async (superFlag: boolean) => {
      setLoadingData(true);
      try {
        const [svcs, arts, gals, crs, clns, ords, mems, subCfg] = await Promise.all([
          fetchServices(),
          fetchArticles(),
          fetchGalleryItems(),
          fetchAcademyCourses(),
          fetchAcademyClinics(),
          fetchOrders(),
          fetchAllAcademyMembers().catch(() => [] as AcademyMemberProfile[]),
          fetchSubscriptionConfig(),
        ]);
        setServices(svcs);
        setArticles(arts);
        setGallery(gals);
        setCourses(crs);
        setClinics(clns);
        setOrders(ords);
        setMembers(mems);
        setSubscriptionConfig(subCfg);
        setSubBenefitsText((subCfg.benefits || []).join('\n'));

        if (superFlag) {
          const adminsList = await fetchAdminUsers().catch(() => [] as AdminUserRecord[]);
          setAdminUsers(adminsList);
        } else {
          setAdminUsers([]);
        }
      } catch (err) {
        console.error('Admin load error:', err);
        showToast('error', 'Sebagian data gagal dimuat dari server.');
      } finally {
        setLoadingData(false);
      }
    },
    [showToast]
  );

  useEffect(() => {
    const unsub = subscribeAuthState(async (user) => {
      setCheckingAuth(true);
      setAuthUser(user);
      if (!user) {
        setIsAdmin(false);
        setIsSuperAdmin(false);
        setCheckingAuth(false);
        return;
      }

      const superFlag = checkIsSuperAdmin(user);
      const adminFlag = await checkIsAdmin(user);
      setIsSuperAdmin(superFlag);
      setIsAdmin(adminFlag);
      setCheckingAuth(false);

      if (adminFlag) {
        loadAllAdminData(superFlag);
      }
    });
    return () => unsub();
  }, [loadAllAdminData]);

  const handleGoogleLogin = async () => {
    try {
      await signInWithGoogle();
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        return;
      }
      showToast('error', 'Gagal masuk dengan Google. Pastikan popup diizinkan.');
    }
  };

  const handleCopySpecialUrl = () => {
    const url = `${window.location.origin}/admin-sac`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2500);
  };

  // =========================================================================
  // GUARD STATES: LOADING / NOT SIGNED IN / NOT AUTHORIZED
  // =========================================================================
  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-3 max-w-sm w-full shadow-xs">
          <RefreshCw className="w-7 h-7 text-[#D97706] animate-spin mx-auto" />
          <p className="font-poppins text-sm font-bold text-[#0F172A]">
            Memeriksa Sesi Admin...
          </p>
          <p className="text-xs text-slate-500">
            Menghubungkan ke autentikasi Google S.A. Consulting.
          </p>
        </div>
      </div>
    );
  }

  if (!authUser) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-4 sm:p-6">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-7 sm:p-8 text-center space-y-6 shadow-2xl">
          <div className="w-14 h-14 rounded-2xl bg-[#0F172A] text-[#F59E0B] flex items-center justify-center mx-auto">
            <ShieldCheck className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D97706]">
              Akses Internal Khusus
            </p>
            <h1 className="font-poppins text-xl sm:text-2xl font-bold text-[#0F172A]">
              Mode Admin S.A. Consulting
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Masuk menggunakan akun Google terdaftar (Super Admin atau Pengurus) untuk mengelola layanan, harga jualan, artikel, galeri, kelas Academy, dan berkas klien.
            </p>
          </div>

          <div className="space-y-3 pt-1">
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full py-3 px-4 bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <LogIn className="w-4 h-4" />
              <span>Masuk dengan Akun Google</span>
            </button>

            <button
              type="button"
              onClick={onNavigateHome}
              className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali ke Beranda</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-4 sm:p-6">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-7 sm:p-8 text-center space-y-5 shadow-2xl">
          <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 text-[#D97706] flex items-center justify-center mx-auto">
            <AlertCircle className="w-6 h-6" />
          </div>

          <div className="space-y-2">
            <h1 className="font-poppins text-xl font-bold text-[#0F172A]">
              Akses Admin Tidak Tersedia
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Akun <span className="font-semibold text-[#0F172A]">{authUser.email}</span> belum terdaftar sebagai Admin atau Pengurus. Hanya <span className="font-semibold text-[#0F172A]">{SUPER_ADMIN_EMAIL}</span> yang dapat menambahkan akses pengurus baru.
            </p>
          </div>

          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full py-2.5 px-4 bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogIn className="w-4 h-4 text-[#F59E0B]" />
              <span>Ganti Akun Google</span>
            </button>
            <button
              type="button"
              onClick={() => signOutGoogle()}
              className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl cursor-pointer"
            >
              Keluar dari Akun Ini
            </button>
            <button
              type="button"
              onClick={onNavigateHome}
              className="w-full py-2 text-xs font-semibold text-slate-500 hover:text-[#0F172A] cursor-pointer"
            >
              Kembali ke Website Utama
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // HANDLERS: 1. SERVICES & PRICING
  // =========================================================================
  const handleQuickSaveServicePrice = async (svc: ServiceItem) => {
    const draftPrice = quickPriceDrafts[svc.id];
    if (draftPrice === undefined || Number.isNaN(draftPrice)) return;
    setSavingQuickPriceId(svc.id);
    try {
      const updated = await saveService({ ...svc, priceStart: Math.max(0, draftPrice) }, false);
      setServices(updated);
      setQuickPriceDrafts((prev) => {
        const next = { ...prev };
        delete next[svc.id];
        return next;
      });
      showToast('success', `Harga "${svc.title}" diperbarui ke ${formatIdr(draftPrice)}.`);
    } catch {
      showToast('error', 'Gagal menyimpan harga layanan ke database.');
    } finally {
      setSavingQuickPriceId(null);
    }
  };

  const handleSaveServiceForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService || !editingService.title) return;
    const catObj = SERVICE_CATEGORIES.find((c) => c.slug === editingService.category);
    const payload: Partial<ServiceItem> = {
      ...editingService,
      categoryLabel: catObj ? catObj.label : editingService.categoryLabel || 'Legalitas Usaha',
      priceStart: Math.max(0, Number(editingService.priceStart) || 0),
      features: Array.isArray(editingService.features)
        ? editingService.features
        : String(editingService.features || '')
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
      requirements: Array.isArray(editingService.requirements)
        ? editingService.requirements
        : String(editingService.requirements || '')
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
      outputDocuments: Array.isArray(editingService.outputDocuments)
        ? editingService.outputDocuments
        : String(editingService.outputDocuments || '')
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
    };
    try {
      const updated = await saveService(payload, isNewService);
      setServices(updated);
      setEditingService(null);
      setIsNewService(false);
      showToast(
        'success',
        isNewService ? 'Layanan baru berhasil ditambahkan.' : 'Perubahan layanan berhasil disimpan.'
      );
    } catch {
      showToast('error', 'Gagal menyimpan layanan. Pastikan seluruh kolom valid.');
    }
  };

  const handleDeleteServiceConfirm = async (id: string) => {
    try {
      const updated = await deleteService(id);
      setServices(updated);
      setConfirmDeleteServiceId(null);
      showToast('success', 'Layanan berhasil dihapus dari katalog.');
    } catch {
      showToast('error', 'Gagal menghapus layanan.');
    }
  };

  const startNewService = () => {
    const nextNum = String(services.length + 1).padStart(3, '0');
    setIsNewService(true);
    setEditingService({
      id: `svc-${Date.now()}`,
      numId: nextNum,
      code: `LGL-${nextNum}`,
      title: '',
      category: 'legalitas-usaha',
      categoryLabel: 'Legalitas Usaha',
      description: '',
      priceStart: 3500000,
      duration: '3-5 Hari Kerja',
      popular: false,
      features: ['Konsultasi Legalitas Gratis', 'Pendampingan Berkas Resmi'],
      requirements: ['KTP & NPWP Pemohon / Direktur'],
      outputDocuments: ['Dokumen & SK Legalitas Terbit'],
      iconName: 'ShieldCheck',
    });
  };

  // =========================================================================
  // HANDLERS: 2. ARTICLES
  // =========================================================================
  const handleSaveArticleForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArticle || !editingArticle.title) return;
    try {
      const updated = await saveArticle(editingArticle, isNewArticle);
      setArticles(updated);
      setEditingArticle(null);
      setIsNewArticle(false);
      showToast(
        'success',
        isNewArticle ? 'Artikel baru berhasil diterbitkan.' : 'Artikel berhasil diperbarui.'
      );
    } catch {
      showToast('error', 'Gagal menyimpan artikel.');
    }
  };

  const handleDeleteArticleConfirm = async (id: string) => {
    try {
      const updated = await deleteArticle(id);
      setArticles(updated);
      setConfirmDeleteArticleId(null);
      showToast('success', 'Artikel berhasil dihapus.');
    } catch {
      showToast('error', 'Gagal menghapus artikel.');
    }
  };

  const startNewArticle = () => {
    setIsNewArticle(true);
    setEditingArticle({
      id: `art-${Date.now()}`,
      title: '',
      category: 'Dapur MBG & Halal',
      excerpt: '',
      content: '',
      publishedAt: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      readTime: '5 Menit Baca',
      imageUrl: '/berita1.JPG',
      tags: ['Perizinan', 'Legalitas'],
      author: {
        name: 'Tim Legal S.A. Consulting',
        role: 'Konsultan Perizinan Utama',
        avatar: '/logo.png',
      },
    });
  };

  // =========================================================================
  // HANDLERS: 3. GALLERY
  // =========================================================================
  const handleSaveGalleryForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingGallery || !editingGallery.title) return;
    const catLabels: Record<string, string> = {
      event: 'Coaching Clinic & Event',
      mbg: 'Dapur MBG & SLHS',
      pbg: 'PBG / SLF Gedung',
      pt: 'PT / PMA & OSS',
      iso: 'Sertifikasi ISO & Halal',
      kitas: 'Keimigrasian & Expat',
    };
    const cat = editingGallery.category || 'event';
    try {
      const updated = await saveGalleryItem(
        {
          ...editingGallery,
          categoryLabel: catLabels[cat] || 'Coaching Clinic & Event',
        },
        isNewGallery
      );
      setGallery(updated);
      setEditingGallery(null);
      setIsNewGallery(false);
      showToast(
        'success',
        isNewGallery ? 'Item galeri berhasil ditambahkan.' : 'Item galeri berhasil diperbarui.'
      );
    } catch {
      showToast('error', 'Gagal menyimpan foto galeri.');
    }
  };

  const handleDeleteGalleryConfirm = async (id: string) => {
    try {
      const updated = await deleteGalleryItem(id);
      setGallery(updated);
      setConfirmDeleteGalleryId(null);
      showToast('success', 'Item galeri berhasil dihapus.');
    } catch {
      showToast('error', 'Gagal menghapus item galeri.');
    }
  };

  const startNewGallery = () => {
    setIsNewGallery(true);
    setEditingGallery({
      id: `gal-${Date.now()}`,
      title: '',
      category: 'event',
      categoryLabel: 'Coaching Clinic & Event',
      image: '/IMG_0045.JPG',
      date: new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' }),
      client: 'Klien / Peserta S.A. Consulting',
      location: 'Jakarta',
      description: '',
    });
  };

  // =========================================================================
  // HANDLERS: 4. ACADEMY COURSES
  // =========================================================================
  const openCourseEditor = (course: AcademyCourse) => {
    const cloned: AcademyCourse = JSON.parse(JSON.stringify(course));
    setEditingCourse(cloned);
    setHighlightsText((cloned.highlights || []).join('\n'));
  };

  const handleSaveCourseForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCourse) return;
    setSavingCourse(true);
    try {
      const updatedHighlights = highlightsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      const totalMod = editingCourse.chapters.reduce((acc, ch) => acc + ch.lessons.length, 0);
      const payload: AcademyCourse = {
        ...editingCourse,
        highlights:
          updatedHighlights.length > 0 ? updatedHighlights : ['Materi studi kasus riil 2026'],
        moduleCount: Math.max(1, totalMod),
      };
      await saveAcademyCourse(payload);
      setCourses(await fetchAcademyCourses());
      setEditingCourse(null);
      showToast('success', `Kelas "${payload.title}" berhasil disimpan.`);
    } catch {
      showToast('error', 'Gagal menyimpan perubahan kelas Academy.');
    } finally {
      setSavingCourse(false);
    }
  };

  const handleDeleteCourseConfirm = async (courseId: string) => {
    try {
      await deleteAcademyCourse(courseId);
      setCourses(await fetchAcademyCourses());
      setConfirmDeleteCourseId(null);
      showToast('success', 'Kelas berhasil dihapus dari katalog Academy.');
    } catch {
      showToast('error', 'Gagal menghapus kelas.');
    }
  };

  // =========================================================================
  // HANDLERS: 5. ACADEMY MEMBERS, SUBSCRIPTION & FREE MODE
  // =========================================================================
  const handleSaveSubscriptionConfigForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSubConfig(true);
    try {
      const parsedBenefits = subBenefitsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      const payload: AcademySubscriptionConfig = {
        ...subscriptionConfig,
        id: 'subscription',
        benefits:
          parsedBenefits.length > 0
            ? parsedBenefits
            : DEFAULT_SUBSCRIPTION_CONFIG.benefits,
      };
      await saveSubscriptionConfig(payload);
      setSubscriptionConfig(payload);
      showToast('success', 'Pengaturan paket Subscription & Mode Free berhasil disimpan.');
    } catch {
      showToast('error', 'Gagal menyimpan pengaturan Subscription.');
    } finally {
      setSavingSubConfig(false);
    }
  };

  const handleToggleLessonFreePreview = async (courseId: string, lessonId: string) => {
    const targetCourse = courses.find((c) => c.id === courseId);
    if (!targetCourse) return;
    const key = `${courseId}:${lessonId}`;
    setTogglingFreeLessonKey(key);
    try {
      const updatedCourse: AcademyCourse = {
        ...targetCourse,
        chapters: targetCourse.chapters.map((ch) => ({
          ...ch,
          lessons: ch.lessons.map((les) =>
            les.id === lessonId ? { ...les, isFreePreview: !les.isFreePreview } : les
          ),
        })),
      };
      await saveAcademyCourse(updatedCourse);
      setCourses((prev) =>
        prev.map((c) => (c.id === courseId ? updatedCourse : c))
      );
      showToast('success', 'Status video Mode Free berhasil diperbarui.');
    } catch {
      showToast('error', 'Gagal memperbarui status video Mode Free.');
    } finally {
      setTogglingFreeLessonKey(null);
    }
  };

  const openMemberEditor = (m: AcademyMemberProfile) => {
    setEditingMember(m);
    setMemberNameDraft(m.participantName);
    setMemberCourseIdsDraft([...(m.enrolledCourseIds || [])]);
    setMemberSubPlanDraft(m.subscriptionPlan === 'subscription' ? 'subscription' : 'free');
    setMemberSubStatusDraft(
      m.subscriptionStatus === 'active' || m.subscriptionStatus === 'expired'
        ? m.subscriptionStatus
        : 'free'
    );
    setMemberSubExpiresDraft(
      m.subscriptionExpiresAt ? m.subscriptionExpiresAt.slice(0, 10) : ''
    );
  };

  const handleSaveMemberForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMember) return;
    setSavingMember(true);
    try {
      const isSub = memberSubPlanDraft === 'subscription';
      const nextStatus: AcademySubscriptionStatus = isSub
        ? memberSubStatusDraft === 'expired'
          ? 'expired'
          : 'active'
        : 'free';
      const startedAt = isSub
        ? editingMember.subscriptionStartedAt || new Date().toISOString()
        : '';
      const expiresAt =
        isSub && memberSubExpiresDraft
          ? new Date(`${memberSubExpiresDraft}T23:59:59`).toISOString()
          : '';

      await adminUpdateMemberAccess(editingMember.uid, {
        participantName: memberNameDraft.trim() || editingMember.participantName,
        enrolledCourseIds: memberCourseIdsDraft,
        subscriptionPlan: memberSubPlanDraft,
        subscriptionStatus: nextStatus,
        subscriptionStartedAt: startedAt,
        subscriptionExpiresAt: expiresAt,
      });
      setMembers((prev) =>
        prev.map((m) =>
          m.uid === editingMember.uid
            ? {
                ...m,
                participantName: memberNameDraft.trim() || m.participantName,
                enrolledCourseIds: [...memberCourseIdsDraft],
                subscriptionPlan: memberSubPlanDraft,
                subscriptionStatus: nextStatus,
                subscriptionStartedAt: startedAt,
                subscriptionExpiresAt: expiresAt,
              }
            : m
        )
      );
      setEditingMember(null);
      showToast('success', 'Paket Subscription, akses kelas & nama member berhasil diperbarui.');
    } catch {
      showToast('error', 'Gagal memperbarui data member.');
    } finally {
      setSavingMember(false);
    }
  };

  const handleSaveClinicForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingClinic) return;
    setSavingClinic(true);
    try {
      await saveAcademyClinic(editingClinic);
      setClinics(await fetchAcademyClinics());
      setEditingClinic(null);
      showToast('success', 'Jadwal Live Clinic berhasil diperbarui.');
    } catch {
      showToast('error', 'Gagal menyimpan jadwal Live Clinic.');
    } finally {
      setSavingClinic(false);
    }
  };

  // =========================================================================
  // HANDLERS: 6. ORDERS TRACKING
  // =========================================================================
  const startNewOrder = () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setIsNewOrder(true);
    setEditingOrder({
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
          description: 'Tim Legal memverifikasi kelengkapan dokumen pemohon.',
        },
        {
          title: 'Proses Registrasi Instansi Terkait',
          date: new Date().toLocaleDateString('id-ID'),
          completed: false,
          description: 'Pengajuan dokumen ke portal Kemenkumham / OSS / SIMBG.',
        },
        {
          title: 'Penerbitan SK Resmi & Serah Terima',
          date: 'Estimasi Selesai',
          completed: false,
          description: 'Penyerahan e-Sertifikat & berkas resmi kepada klien.',
        },
      ],
    });
  };

  const handleSaveOrderForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingOrder || !editingOrder.trackingId) return;
    try {
      const payload: OrderStatus = {
        trackingId: editingOrder.trackingId.toUpperCase().trim(),
        clientName: editingOrder.clientName || 'Pemohon',
        companyName: editingOrder.companyName || 'PT / CV Pemohon',
        serviceName: editingOrder.serviceName || 'Layanan Perizinan Legalitas',
        currentStepIndex: editingOrder.currentStepIndex ?? 0,
        estimatedCompletion: editingOrder.estimatedCompletion || '3 Hari Kerja',
        steps:
          editingOrder.steps && editingOrder.steps.length > 0
            ? editingOrder.steps
            : [
                {
                  title: 'Verifikasi Berkas',
                  date: new Date().toLocaleDateString('id-ID'),
                  completed: true,
                  description: 'Berkas diterima.',
                },
              ],
      };
      const updated = await saveOrder(payload);
      setOrders(updated);
      setEditingOrder(null);
      setIsNewOrder(false);
      showToast('success', `Berkas tracking ${payload.trackingId} berhasil disimpan.`);
    } catch {
      showToast('error', 'Gagal menyimpan berkas tracking.');
    }
  };

  const handleDeleteOrderConfirm = async (trackingId: string) => {
    try {
      const updated = await deleteOrder(trackingId);
      setOrders(updated);
      setConfirmDeleteOrderId(null);
      showToast('success', `Berkas ${trackingId} berhasil dihapus.`);
    } catch {
      showToast('error', 'Gagal menghapus berkas tracking.');
    }
  };

  // =========================================================================
  // HANDLERS: 7. SUPER ADMIN ROSTER (sutansahlan20@gmail.com ONLY)
  // =========================================================================
  const handleAddAdminUserForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSuperAdmin) return;
    setSavingAdminUser(true);
    try {
      await addAdminUser({
        email: newAdminEmail,
        name: newAdminName,
        role: newAdminRole,
      });
      setAdminUsers(await fetchAdminUsers());
      setNewAdminEmail('');
      setNewAdminName('');
      setNewAdminRole('pengurus');
      showToast('success', 'Admin / Pengurus baru berhasil ditambahkan.');
    } catch (err: unknown) {
      showToast('error', (err as Error)?.message || 'Gagal menambahkan admin.');
    } finally {
      setSavingAdminUser(false);
    }
  };

  const handleRemoveAdminConfirm = async (adminId: string) => {
    if (!isSuperAdmin) return;
    try {
      await removeAdminUser(adminId);
      setAdminUsers(await fetchAdminUsers());
      setConfirmRemoveAdminId(null);
      showToast('success', `Akses untuk ${adminId} berhasil dicabut.`);
    } catch {
      showToast('error', 'Gagal mencabut akses admin.');
    }
  };

  // Filtered views
  const filteredServices = services.filter((s) => {
    const matchCat = serviceCatFilter === 'all' || s.category === serviceCatFilter;
    const q = serviceSearch.trim().toLowerCase();
    if (!q) return matchCat;
    return (
      matchCat &&
      (s.title.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.numId.includes(q) ||
        s.categoryLabel.toLowerCase().includes(q))
    );
  });

  const filteredMembers = members.filter((m) => {
    const q = memberSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      m.participantName.toLowerCase().includes(q) ||
      m.email.toLowerCase().includes(q)
    );
  });

  const tabs: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'services', label: `Layanan & Harga (${services.length})`, icon: Building2 },
    { id: 'articles', label: `Artikel (${articles.length})`, icon: FileText },
    { id: 'gallery', label: `Galeri (${gallery.length})`, icon: Camera },
    { id: 'courses', label: `Kelas Academy (${courses.length})`, icon: GraduationCap },
    { id: 'subscription', label: 'Subscription & Mode Free', icon: Sparkles },
    { id: 'members', label: `Member & Clinic (${members.length})`, icon: Users },
    { id: 'orders', label: `Lacak Berkas (${orders.length})`, icon: Search },
    ...(isSuperAdmin
      ? [{ id: 'admins' as AdminTab, label: `Admin & Pengurus (${adminUsers.length + 1})`, icon: UserPlus }]
      : []),
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 pb-16">
      {/* Top Corporate Admin Header */}
      <header className="bg-[#0F172A] text-white border-b border-slate-800 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold uppercase tracking-wider text-[#F59E0B]">
                Mode Admin Khusus · S.A. Consulting
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-200 border border-slate-700 font-medium">
                {isSuperAdmin ? 'Super Admin Utama' : 'Admin / Pengurus'}
              </span>
            </div>
            <h1 className="font-poppins text-lg sm:text-xl font-bold text-white">
              Pusat Pengelolaan Konten, Harga & Member
            </h1>
            <p className="text-xs text-slate-300">
              Masuk sebagai <span className="font-semibold text-white">{authUser.email}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopySpecialUrl}
              className="px-3 py-2 bg-[#1E293B] hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
              title="Salin URL login admin khusus"
            >
              {copiedUrl ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>URL Disalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#F59E0B]" />
                  <span>/admin-sac</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => loadAllAdminData(isSuperAdmin)}
              disabled={loadingData}
              className="px-3 py-2 bg-[#1E293B] hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              <span>Segarkan</span>
            </button>

            <button
              type="button"
              onClick={onNavigateHome}
              className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Website Utama</span>
            </button>

            <button
              type="button"
              onClick={onNavigateAcademy}
              className="px-3.5 py-2 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Academy</span>
            </button>

            <button
              type="button"
              onClick={() => signOutGoogle()}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Feedback Toast */}
        {toast && (
          <div
            className={`p-4 rounded-xl border text-xs font-semibold flex items-center justify-between gap-3 ${
              toast.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}
          >
            <div className="flex items-center gap-2">
              {toast.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-700 shrink-0" />
              )}
              <span>{toast.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Unified Navigation Tabs */}
        <nav className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                  active
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-[#F59E0B]' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* =================================================================
            TAB 1: LAYANAN & HARGA JUALAN
            ================================================================= */}
        {activeTab === 'services' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-poppins text-base sm:text-lg font-bold text-[#0F172A]">
                  Kelola Layanan Perizinan & Harga Jualan
                </h2>
                <p className="text-xs text-slate-600">
                  Ubah harga layanan secara instan atau tambah layanan baru. Perubahan langsung tampil di katalog dan kalkulator biaya.
                </p>
              </div>
              {!editingService && (
                <button
                  type="button"
                  onClick={startNewService}
                  className="px-4 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold rounded-xl inline-flex items-center gap-1.5 cursor-pointer shrink-0 self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Layanan Baru</span>
                </button>
              )}
            </div>

            {editingService ? (
              <form
                onSubmit={handleSaveServiceForm}
                className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-xs"
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h3 className="font-poppins text-sm font-bold text-[#0F172A]">
                    {isNewService ? 'Tambah Layanan Perizinan Baru' : `Edit Layanan: ${editingService.title}`}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingService(null)}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                  >
                    Batal
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">Nomor Urut</label>
                    <input
                      type="text"
                      required
                      value={editingService.numId || ''}
                      onChange={(e) => setEditingService({ ...editingService, numId: e.target.value })}
                      className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">Kode Layanan</label>
                    <input
                      type="text"
                      required
                      value={editingService.code || ''}
                      onChange={(e) => setEditingService({ ...editingService, code: e.target.value })}
                      className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">Kategori</label>
                    <select
                      value={editingService.category || 'legalitas-usaha'}
                      onChange={(e) => {
                        const slug = e.target.value as CategorySlug;
                        const catObj = SERVICE_CATEGORIES.find((c) => c.slug === slug);
                        setEditingService({
                          ...editingService,
                          category: slug,
                          categoryLabel: catObj ? catObj.label : 'Legalitas Usaha',
                        });
                      }}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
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
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Nama / Judul Layanan</label>
                  <input
                    type="text"
                    required
                    maxLength={240}
                    value={editingService.title || ''}
                    onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    placeholder="Contoh: Pendirian PT Lokal & NIB OSS RBA"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">Harga Jual Mulai (IDR)</label>
                    <input
                      type="number"
                      required
                      min={0}
                      max={10000000000}
                      value={editingService.priceStart ?? 0}
                      onChange={(e) =>
                        setEditingService({ ...editingService, priceStart: Number(e.target.value) })
                      }
                      className="w-full px-3 py-2 text-xs font-bold tabular-nums border border-slate-300 rounded-lg"
                    />
                    <p className="text-[11px] text-[#D97706] font-semibold mt-1 tabular-nums">
                      {formatIdr(Number(editingService.priceStart) || 0)}
                    </p>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">Estimasi Waktu</label>
                    <input
                      type="text"
                      required
                      value={editingService.duration || ''}
                      onChange={(e) => setEditingService({ ...editingService, duration: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                      placeholder="3-5 Hari Kerja"
                    />
                  </div>
                  <div className="flex items-center pt-5">
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F172A] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(editingService.popular)}
                        onChange={(e) =>
                          setEditingService({ ...editingService, popular: e.target.checked })
                        }
                        className="accent-[#D97706]"
                      />
                      <span>Tandai sebagai Layanan Populer</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Deskripsi Layanan</label>
                  <textarea
                    rows={2}
                    required
                    value={editingService.description || ''}
                    onChange={(e) =>
                      setEditingService({ ...editingService, description: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                      Persyaratan (1 baris per poin)
                    </label>
                    <textarea
                      rows={4}
                      value={
                        Array.isArray(editingService.requirements)
                          ? editingService.requirements.join('\n')
                          : String(editingService.requirements || '')
                      }
                      onChange={(e) =>
                        setEditingService({
                          ...editingService,
                          requirements: e.target.value.split('\n'),
                        })
                      }
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                      Fasilitas & Cakupan (1 baris per poin)
                    </label>
                    <textarea
                      rows={4}
                      value={
                        Array.isArray(editingService.features)
                          ? editingService.features.join('\n')
                          : String(editingService.features || '')
                      }
                      onChange={(e) =>
                        setEditingService({
                          ...editingService,
                          features: e.target.value.split('\n'),
                        })
                      }
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                      Output Dokumen (1 baris per poin)
                    </label>
                    <textarea
                      rows={4}
                      value={
                        Array.isArray(editingService.outputDocuments)
                          ? editingService.outputDocuments.join('\n')
                          : String(editingService.outputDocuments || '')
                      }
                      onChange={(e) =>
                        setEditingService({
                          ...editingService,
                          outputDocuments: e.target.value.split('\n'),
                        })
                      }
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingService(null)}
                    className="px-4 py-2 bg-white border border-slate-200 text-xs font-semibold text-slate-700 rounded-lg cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Simpan Layanan</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={serviceSearch}
                      onChange={(e) => setServiceSearch(e.target.value)}
                      placeholder="Cari kode layanan, nomor, atau nama perizinan..."
                      className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                    />
                  </div>
                  <select
                    value={serviceCatFilter}
                    onChange={(e) => setServiceCatFilter(e.target.value)}
                    className="px-3 py-2 text-xs border border-slate-200 rounded-lg bg-slate-50 font-semibold text-[#0F172A]"
                  >
                    <option value="all">Semua Kategori ({services.length})</option>
                    {SERVICE_CATEGORIES.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2.5 max-h-[65vh] overflow-y-auto pr-1">
                  {filteredServices.map((svc) => {
                    const draftPrice = quickPriceDrafts[svc.id];
                    const hasDraft = draftPrice !== undefined && draftPrice !== svc.priceStart;
                    const isDeleting = confirmDeleteServiceId === svc.id;

                    return (
                      <div
                        key={svc.id}
                        className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                      >
                        <div className="space-y-1 min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 text-[11px]">
                            <span className="font-mono font-bold bg-[#0F172A] text-white px-2 py-0.5 rounded">
                              #{svc.numId} · {svc.code}
                            </span>
                            <span className="font-semibold text-[#D97706]">{svc.categoryLabel}</span>
                            <span className="text-slate-400">· {svc.duration}</span>
                          </div>
                          <h3 className="font-poppins text-sm font-bold text-[#0F172A] leading-snug">
                            {svc.title}
                          </h3>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {/* Inline Price Editor */}
                          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1">
                            <DollarSign className="w-3.5 h-3.5 text-[#D97706]" />
                            <input
                              type="number"
                              min={0}
                              step={50000}
                              value={draftPrice !== undefined ? draftPrice : svc.priceStart}
                              onChange={(e) =>
                                setQuickPriceDrafts((prev) => ({
                                  ...prev,
                                  [svc.id]: Number(e.target.value),
                                }))
                              }
                              aria-label={`Harga jual ${svc.title}`}
                              className="w-28 bg-transparent text-xs font-bold text-[#0F172A] tabular-nums focus:outline-none"
                            />
                            {hasDraft && (
                              <button
                                type="button"
                                disabled={savingQuickPriceId === svc.id}
                                onClick={() => handleQuickSaveServicePrice(svc)}
                                className="px-2 py-1 bg-[#D97706] hover:bg-[#B45309] text-white text-[11px] font-semibold rounded cursor-pointer"
                              >
                                {savingQuickPriceId === svc.id ? '...' : 'Simpan'}
                              </button>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setIsNewService(false);
                              setEditingService(svc);
                            }}
                            className="px-3 py-2 bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5 text-[#F59E0B]" />
                            <span>Detail</span>
                          </button>

                          {isDeleting ? (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleDeleteServiceConfirm(svc.id)}
                                className="px-2.5 py-2 bg-rose-600 text-white text-xs font-semibold rounded-lg cursor-pointer"
                              >
                                Ya, Hapus
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteServiceId(null)}
                                className="px-2.5 py-2 bg-slate-100 text-slate-700 text-xs font-medium rounded-lg cursor-pointer"
                              >
                                Batal
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteServiceId(svc.id)}
                              className="p-2 border border-slate-200 hover:bg-rose-50 hover:border-rose-200 text-slate-500 hover:text-rose-700 rounded-lg cursor-pointer"
                              title="Hapus layanan"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* =================================================================
            TAB 2: ARTIKEL & LEGAL INSIGHT
            ================================================================= */}
        {activeTab === 'articles' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-poppins text-base sm:text-lg font-bold text-[#0F172A]">
                  Kelola Artikel & Edukasi Legal
                </h2>
                <p className="text-xs text-slate-600">
                  Terbitkan artikel baru, perbarui konten regulasi, atau hapus artikel yang sudah kedaluwarsa.
                </p>
              </div>
              {!editingArticle && (
                <button
                  type="button"
                  onClick={startNewArticle}
                  className="px-4 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Artikel Baru</span>
                </button>
              )}
            </div>

            {editingArticle ? (
              <form
                onSubmit={handleSaveArticleForm}
                className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs"
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h3 className="font-poppins text-sm font-bold text-[#0F172A]">
                    {isNewArticle ? 'Tulis Artikel Baru' : `Edit Artikel: ${editingArticle.title}`}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingArticle(null)}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                  >
                    Batal
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">Judul Artikel</label>
                    <input
                      type="text"
                      required
                      maxLength={240}
                      value={editingArticle.title || ''}
                      onChange={(e) => setEditingArticle({ ...editingArticle, title: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">Kategori</label>
                    <select
                      value={editingArticle.category || 'Dapur MBG & Halal'}
                      onChange={(e) =>
                        setEditingArticle({ ...editingArticle, category: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="Dapur MBG & Halal">Dapur MBG & Halal</option>
                      <option value="Perizinan Pangan & MBG">Perizinan Pangan & MBG</option>
                      <option value="Legalitas Usaha">Legalitas Usaha</option>
                      <option value="Izin Bangunan">Izin Bangunan</option>
                      <option value="Izin TKA & Expat">Izin TKA & Expat</option>
                      <option value="HAKI & Hukum">HAKI & Hukum</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Ringkasan Singkat (Excerpt)
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={editingArticle.excerpt || ''}
                    onChange={(e) => setEditingArticle({ ...editingArticle, excerpt: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Isi Artikel Lengkap (Mendukung **teks tebal**, # heading, dan - poin)
                  </label>
                  <textarea
                    rows={9}
                    required
                    value={editingArticle.content || ''}
                    onChange={(e) => setEditingArticle({ ...editingArticle, content: e.target.value })}
                    className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-lg"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#0F172A]">
                    Gambar Sampul Artikel (Pilih preset atau isi URL)
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {LOCAL_PHOTO_PRESETS.slice(0, 6).map((p) => (
                      <button
                        key={p.url}
                        type="button"
                        onClick={() => setEditingArticle({ ...editingArticle, imageUrl: p.url })}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border cursor-pointer ${
                          editingArticle.imageUrl === p.url
                            ? 'bg-[#0F172A] text-white border-[#0F172A]'
                            : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                    <input
                      type="text"
                      value={editingArticle.imageUrl || ''}
                      onChange={(e) =>
                        setEditingArticle({ ...editingArticle, imageUrl: e.target.value })
                      }
                      placeholder="/berita1.JPG atau https://..."
                      className="md:col-span-2 px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                    <input
                      type="text"
                      value={editingArticle.readTime || '5 Menit Baca'}
                      onChange={(e) =>
                        setEditingArticle({ ...editingArticle, readTime: e.target.value })
                      }
                      placeholder="Waktu baca"
                      className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingArticle(null)}
                    className="px-4 py-2 bg-white border border-slate-200 text-xs font-semibold text-slate-700 rounded-lg cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{isNewArticle ? 'Terbitkan Artikel' : 'Simpan Artikel'}</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-3">
                {articles.map((art) => {
                  const isDeleting = confirmDeleteArticleId === art.id;
                  return (
                    <div
                      key={art.id}
                      className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <img
                          src={art.imageUrl}
                          alt={art.title}
                          className="w-16 h-16 rounded-lg object-cover border border-slate-200 shrink-0"
                        />
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-[11px]">
                            <span className="font-semibold text-[#D97706]">{art.category}</span>
                            <span className="text-slate-400">· {art.publishedAt}</span>
                          </div>
                          <h3 className="font-poppins text-sm font-bold text-[#0F172A] truncate">
                            {art.title}
                          </h3>
                          <p className="text-xs text-slate-500 line-clamp-1">{art.excerpt}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                        <button
                          type="button"
                          onClick={() => {
                            setIsNewArticle(false);
                            setEditingArticle(art);
                          }}
                          className="px-3 py-2 bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-[#F59E0B]" />
                          <span>Edit</span>
                        </button>
                        {isDeleting ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleDeleteArticleConfirm(art.id)}
                              className="px-2.5 py-2 bg-rose-600 text-white text-xs font-semibold rounded-lg cursor-pointer"
                            >
                              Ya, Hapus
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteArticleId(null)}
                              className="px-2.5 py-2 bg-slate-100 text-slate-700 text-xs font-medium rounded-lg cursor-pointer"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteArticleId(art.id)}
                            className="p-2 border border-slate-200 hover:bg-rose-50 hover:border-rose-200 text-slate-500 hover:text-rose-700 rounded-lg cursor-pointer"
                            title="Hapus artikel"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* =================================================================
            TAB 3: GALERI & DOKUMENTASI
            ================================================================= */}
        {activeTab === 'gallery' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-poppins text-base sm:text-lg font-bold text-[#0F172A]">
                  Kelola Galeri Dokumentasi & Event
                </h2>
                <p className="text-xs text-slate-600">
                  Tambahkan foto dokumentasi serah terima izin, seminar, atau pilih langsung foto proyek yang tersedia.
                </p>
              </div>
              {!editingGallery && (
                <button
                  type="button"
                  onClick={startNewGallery}
                  className="px-4 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Foto Galeri</span>
                </button>
              )}
            </div>

            {editingGallery ? (
              <form
                onSubmit={handleSaveGalleryForm}
                className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs"
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h3 className="font-poppins text-sm font-bold text-[#0F172A]">
                    {isNewGallery ? 'Tambah Dokumentasi Galeri' : `Edit Galeri: ${editingGallery.title}`}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingGallery(null)}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                  >
                    Batal
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">Judul Kegiatan</label>
                    <input
                      type="text"
                      required
                      maxLength={200}
                      value={editingGallery.title || ''}
                      onChange={(e) => setEditingGallery({ ...editingGallery, title: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">Kategori</label>
                    <select
                      value={editingGallery.category || 'event'}
                      onChange={(e) =>
                        setEditingGallery({
                          ...editingGallery,
                          category: e.target.value as GalleryItem['category'],
                        })
                      }
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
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
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">Tanggal</label>
                    <input
                      type="text"
                      value={editingGallery.date || ''}
                      onChange={(e) => setEditingGallery({ ...editingGallery, date: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">Nama Klien / Peserta</label>
                    <input
                      type="text"
                      value={editingGallery.client || ''}
                      onChange={(e) => setEditingGallery({ ...editingGallery, client: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">Lokasi</label>
                    <input
                      type="text"
                      value={editingGallery.location || ''}
                      onChange={(e) => setEditingGallery({ ...editingGallery, location: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#0F172A]">
                    Foto Dokumentasi (Pilih aset lokal atau tempel URL gambar)
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {LOCAL_PHOTO_PRESETS.map((p) => (
                      <button
                        key={p.url}
                        type="button"
                        onClick={() => setEditingGallery({ ...editingGallery, image: p.url })}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border cursor-pointer ${
                          editingGallery.image === p.url
                            ? 'bg-[#0F172A] text-white border-[#0F172A]'
                            : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    required
                    value={editingGallery.image || ''}
                    onChange={(e) => setEditingGallery({ ...editingGallery, image: e.target.value })}
                    placeholder="/IMG_0045.JPG atau https://..."
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Deskripsi</label>
                  <textarea
                    rows={3}
                    value={editingGallery.description || ''}
                    onChange={(e) =>
                      setEditingGallery({ ...editingGallery, description: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>

                <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingGallery(null)}
                    className="px-4 py-2 bg-white border border-slate-200 text-xs font-semibold text-slate-700 rounded-lg cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Simpan Foto Galeri</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {gallery.map((item) => {
                  const isDeleting = confirmDeleteGalleryId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between"
                    >
                      <div className="h-44 bg-slate-100 relative overflow-hidden">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                        <span className="absolute top-2.5 left-2.5 bg-white/95 text-[#0F172A] text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                          {item.categoryLabel}
                        </span>
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                        <div className="space-y-1">
                          <p className="text-[11px] text-slate-500">
                            {item.location} · {item.date}
                          </p>
                          <h3 className="font-poppins text-sm font-bold text-[#0F172A] line-clamp-2">
                            {item.title}
                          </h3>
                          <p className="text-xs text-slate-600 line-clamp-2">{item.description}</p>
                        </div>

                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                          <span className="text-[11px] text-slate-500 truncate">{item.client}</span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                setIsNewGallery(false);
                                setEditingGallery(item);
                              }}
                              className="px-2.5 py-1.5 bg-[#0F172A] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Edit3 className="w-3 h-3 text-[#F59E0B]" />
                              <span>Edit</span>
                            </button>
                            {isDeleting ? (
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleDeleteGalleryConfirm(item.id)}
                                  className="px-2 py-1.5 bg-rose-600 text-white text-[11px] font-semibold rounded-lg cursor-pointer"
                                >
                                  Hapus
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteGalleryId(null)}
                                  className="px-2 py-1.5 bg-slate-100 text-slate-700 text-[11px] rounded-lg cursor-pointer"
                                >
                                  Batal
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteGalleryId(item.id)}
                                className="p-1.5 border border-slate-200 hover:bg-rose-50 text-slate-500 hover:text-rose-700 rounded-lg cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* =================================================================
            TAB 4: KELAS & HARGA ACADEMY
            ================================================================= */}
        {activeTab === 'courses' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-poppins text-base sm:text-lg font-bold text-[#0F172A]">
                  Kelola Kelas & Harga S.A. Consulting Academy
                </h2>
                <p className="text-xs text-slate-600">
                  Edit harga, silabus bab/modul, instruktur, dan catatan regulasi setiap kelas online.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openCourseEditor(createEmptyCourse())}
                className="px-4 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Kelas Academy</span>
              </button>
            </div>

            <div className="space-y-3">
              {courses.map((course) => {
                const totalLessons = getCourseTotalLessons(course);
                const freeCount = course.chapters.reduce(
                  (acc, ch) => acc + ch.lessons.filter((l) => Boolean(l.isFreePreview)).length,
                  0
                );
                const isDeleting = confirmDeleteCourseId === course.id;
                return (
                  <div
                    key={course.id}
                    className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      <img
                        src={course.coverImage}
                        alt={course.title}
                        className="w-24 h-16 rounded-xl object-cover border border-slate-200 shrink-0 hidden sm:block"
                      />
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-semibold text-[#D97706]">{course.category}</span>
                          <span className="text-slate-400">· {totalLessons} Modul</span>
                          <span className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold text-[11px]">
                            {freeCount} Video Mode Free
                          </span>
                          <span className="px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-[#B45309] font-semibold text-[11px]">
                            {course.badge}
                          </span>
                        </div>
                        <h3 className="font-poppins text-sm sm:text-base font-bold text-[#0F172A]">
                          {course.title}
                        </h3>
                        <p className="text-xs text-slate-500">
                          Terbuka penuh bagi member Subscription · Modul bertanda Free dapat ditonton di Mode Free.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => openCourseEditor(course)}
                        className="px-3.5 py-2 bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-[#F59E0B]" />
                        <span>Edit Kelas & Video Free</span>
                      </button>

                      {isDeleting ? (
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleDeleteCourseConfirm(course.id)}
                            className="px-3 py-2 bg-rose-600 text-white text-xs font-semibold rounded-lg cursor-pointer"
                          >
                            Ya, Hapus
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteCourseId(null)}
                            className="px-2.5 py-2 bg-slate-100 text-slate-700 text-xs rounded-lg cursor-pointer"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteCourseId(course.id)}
                          className="p-2 border border-slate-200 hover:bg-rose-50 text-slate-500 hover:text-rose-700 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* =================================================================
            TAB 4B: PENGATURAN SUBSCRIPTION & VIDEO MODE FREE
            ================================================================= */}
        {activeTab === 'subscription' && (
          <div className="space-y-8 animate-fadeIn">
            <div>
              <h2 className="font-poppins text-base sm:text-lg font-bold text-[#0F172A]">
                Pengaturan Paket Subscription & Mode Free Academy
              </h2>
              <p className="text-xs text-slate-600">
                Atur harga berlangganan All-Access untuk membuka seluruh kelas serta tentukan video mana saja yang dapat ditonton secara gratis pada Mode Free.
              </p>
            </div>

            {/* Form 1: Subscription Pricing & Mode Free Config */}
            <form
              onSubmit={handleSaveSubscriptionConfigForm}
              className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#D97706]" />
                  <h3 className="font-poppins text-sm font-bold text-[#0F172A]">
                    Konfigurasi Paket Subscription All-Access
                  </h3>
                </div>
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F172A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={subscriptionConfig.freeModeEnabled}
                    onChange={(e) =>
                      setSubscriptionConfig({
                        ...subscriptionConfig,
                        freeModeEnabled: e.target.checked,
                      })
                    }
                    className="accent-[#D97706]"
                  />
                  <span>Aktifkan Mode Free (Preview Video Terpilih)</span>
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Nama Paket Subscription
                  </label>
                  <input
                    type="text"
                    required
                    value={subscriptionConfig.planName}
                    onChange={(e) =>
                      setSubscriptionConfig({ ...subscriptionConfig, planName: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Label Periode / Tagline Singkat
                  </label>
                  <input
                    type="text"
                    required
                    value={subscriptionConfig.billingLabel}
                    onChange={(e) =>
                      setSubscriptionConfig({ ...subscriptionConfig, billingLabel: e.target.value })
                    }
                    placeholder="Contoh: Akses Semua Kelas · 30 Hari"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Harga Subscription (IDR)
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    max={100000000}
                    value={subscriptionConfig.price}
                    onChange={(e) =>
                      setSubscriptionConfig({
                        ...subscriptionConfig,
                        price: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 text-xs font-bold tabular-nums border border-slate-300 rounded-lg"
                  />
                  <p className="text-[11px] text-[#D97706] font-semibold mt-1 tabular-nums">
                    {formatIdr(subscriptionConfig.price)}
                  </p>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Harga Coret / Normal (Opsional)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100000000}
                    value={subscriptionConfig.originalPrice || 0}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setSubscriptionConfig({
                        ...subscriptionConfig,
                        originalPrice: val > 0 ? val : undefined,
                      });
                    }}
                    className="w-full px-3 py-2 text-xs tabular-nums border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Durasi Langganan (Hari · isi 0 untuk Tanpa Batas)
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    max={3650}
                    value={subscriptionConfig.durationDays}
                    onChange={(e) =>
                      setSubscriptionConfig({
                        ...subscriptionConfig,
                        durationDays: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 text-xs tabular-nums border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Badge Promo Paket
                  </label>
                  <input
                    type="text"
                    required
                    value={subscriptionConfig.badge}
                    onChange={(e) =>
                      setSubscriptionConfig({ ...subscriptionConfig, badge: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Deskripsi Paket Subscription
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={subscriptionConfig.description}
                    onChange={(e) =>
                      setSubscriptionConfig({
                        ...subscriptionConfig,
                        description: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Catatan Banner Mode Free
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={subscriptionConfig.freeModeNote}
                    onChange={(e) =>
                      setSubscriptionConfig({
                        ...subscriptionConfig,
                        freeModeNote: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                  Daftar Keuntungan Subscription (1 baris per poin)
                </label>
                <textarea
                  rows={4}
                  value={subBenefitsText}
                  onChange={(e) => setSubBenefitsText(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                />
              </div>

              <div className="pt-2 border-t border-slate-100 flex justify-end">
                <button
                  type="submit"
                  disabled={savingSubConfig}
                  className="px-5 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{savingSubConfig ? 'Menyimpan...' : 'Simpan Pengaturan Subscription'}</span>
                </button>
              </div>
            </form>

            {/* Control 2: Instant Free-Mode Video Toggle per Course */}
            <div className="space-y-4">
              <div>
                <h3 className="font-poppins text-sm sm:text-base font-bold text-[#0F172A]">
                  Pilih Video yang Terbuka pada Mode Free
                </h3>
                <p className="text-xs text-slate-600">
                  Centang modul video yang dapat ditonton secara gratis tanpa berlangganan Subscription. Perubahan langsung berlaku di Academy.
                </p>
              </div>

              <div className="space-y-4">
                {courses.map((course) => {
                  const totalLessons = getCourseTotalLessons(course);
                  const freeCount = course.chapters.reduce(
                    (acc, ch) => acc + ch.lessons.filter((l) => Boolean(l.isFreePreview)).length,
                    0
                  );

                  return (
                    <div
                      key={course.id}
                      className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
                    >
                      <div className="px-5 py-3.5 bg-[#F8FAFC] border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-semibold text-[#D97706]">
                            {course.category}
                          </span>
                          <h4 className="font-poppins text-sm font-bold text-[#0F172A]">
                            {course.title}
                          </h4>
                        </div>
                        <span className="px-2.5 py-1 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold tabular-nums">
                          {freeCount} / {totalLessons} Video Mode Free
                        </span>
                      </div>

                      <div className="divide-y divide-slate-100">
                        {course.chapters.map((ch) => (
                          <div key={ch.id} className="p-4 space-y-2">
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                              {ch.title}
                            </p>
                            <div className="space-y-1.5">
                              {ch.lessons.map((les) => {
                                const busy = togglingFreeLessonKey === `${course.id}:${les.id}`;
                                const isFree = Boolean(les.isFreePreview);
                                return (
                                  <label
                                    key={les.id}
                                    className={`flex items-center justify-between gap-3 p-2.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                                      isFree
                                        ? 'bg-emerald-50/70 border-emerald-200 text-[#0F172A]'
                                        : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                                    }`}
                                  >
                                    <div className="flex items-center gap-2.5 min-w-0">
                                      <input
                                        type="checkbox"
                                        disabled={busy}
                                        checked={isFree}
                                        onChange={() =>
                                          handleToggleLessonFreePreview(course.id, les.id)
                                        }
                                        className="accent-emerald-600 shrink-0"
                                      />
                                      <PlayCircle
                                        className={`w-4 h-4 shrink-0 ${
                                          isFree ? 'text-emerald-700' : 'text-slate-400'
                                        }`}
                                      />
                                      <span className="font-medium truncate">{les.title}</span>
                                    </div>
                                    <div className="flex items-center gap-2 shrink-0">
                                      <span className="text-[11px] text-slate-400 tabular-nums">
                                        {les.duration}
                                      </span>
                                      <span
                                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                          isFree
                                            ? 'bg-emerald-600 text-white'
                                            : 'bg-slate-100 text-slate-500'
                                        }`}
                                      >
                                        {busy ? 'Menyimpan...' : isFree ? 'FREE PREVIEW' : 'SUBSCRIPTION'}
                                      </span>
                                    </div>
                                  </label>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* =================================================================
            TAB 5: MEMBER & LIVE CLINIC ACADEMY
            ================================================================= */}
        {activeTab === 'members' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Live Clinic Schedules */}
            <div className="space-y-4">
              <div>
                <h2 className="font-poppins text-base font-bold text-[#0F172A]">
                  Jadwal Live Clinic & Bedah Kasus Zoom
                </h2>
                <p className="text-xs text-slate-600">
                  Klik edit untuk mengubah topik, tanggal, pembicara, atau sisa kursi.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {clinics.map((clinic) => (
                  <div
                    key={clinic.id}
                    className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#D97706]">{clinic.category}</span>
                        <span className="text-slate-500 tabular-nums">Sisa {clinic.remainingSeats}</span>
                      </div>
                      <h3 className="font-poppins text-sm font-bold text-[#0F172A]">
                        {clinic.topic}
                      </h3>
                      <p className="text-xs text-slate-600">
                        <Calendar className="w-3.5 h-3.5 inline mr-1 text-slate-400" />
                        {clinic.dateLabel} · {clinic.timeLabel}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEditingClinic({ ...clinic })}
                      className="w-full py-2 bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold rounded-lg inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-[#F59E0B]" />
                      <span>Edit Jadwal</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Google Members List */}
            <div className="space-y-4 pt-4 border-t border-slate-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="font-poppins text-base font-bold text-[#0F172A]">
                    Daftar Member Google Academy ({members.length})
                  </h2>
                  <p className="text-xs text-slate-600">
                    Pantau progres belajar dan atur kelas yang terbuka untuk setiap member.
                  </p>
                </div>
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={memberSearch}
                    onChange={(e) => setMemberSearch(e.target.value)}
                    placeholder="Cari nama / email member..."
                    className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              {filteredMembers.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-xs text-slate-500">
                  Belum ada member Google yang terdaftar atau cocok dengan pencarian.
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredMembers.map((member) => {
                    const enrolled = member.enrolledCourseIds || [];
                    const memberActiveSub = isSubscriptionActive(member);
                    return (
                      <div
                        key={member.uid}
                        className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                      >
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-poppins text-sm font-bold text-[#0F172A]">
                              {member.participantName || member.email}
                            </h3>
                            {memberActiveSub ? (
                              <span className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-bold inline-flex items-center gap-1">
                                <LockOpen className="w-3 h-3" />
                                <span>SUBSCRIPTION AKTIF</span>
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700 text-[10px] font-bold">
                                MODE FREE
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500">
                            {member.email} ·{' '}
                            {memberActiveSub
                              ? member.subscriptionExpiresAt
                                ? `Berlaku s/d ${new Date(member.subscriptionExpiresAt).toLocaleDateString('id-ID')}`
                                : 'Akses Subscription Penuh'
                              : 'Hanya Video Preview Mode Free'}
                          </p>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {enrolled.map((cid) => {
                              const c = courses.find((item) => item.id === cid);
                              const pct = c
                                ? getCourseProgressPercent(c, member.completedLessonIds?.[cid] || [])
                                : 0;
                              return (
                                <span
                                  key={cid}
                                  className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-[11px] font-medium text-[#0F172A] tabular-nums"
                                >
                                  {c ? c.title : cid} · <strong className="text-[#D97706]">{pct}%</strong>
                                </span>
                              );
                            })}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => openMemberEditor(member)}
                          className="px-3.5 py-2 bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer shrink-0 self-start lg:self-center"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-[#F59E0B]" />
                          <span>Atur Subscription & Profil</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* =================================================================
            TAB 6: LACAK BERKAS KLIEN (ORDERS)
            ================================================================= */}
        {activeTab === 'orders' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-poppins text-base sm:text-lg font-bold text-[#0F172A]">
                  Kelola Berkas Tracking Pemohon
                </h2>
                <p className="text-xs text-slate-600">
                  Input nomor resi baru atau perbarui progres tahapan berkas yang dapat dilacak klien.
                </p>
              </div>
              {!editingOrder && (
                <button
                  type="button"
                  onClick={startNewOrder}
                  className="px-4 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Input Berkas Tracking Baru</span>
                </button>
              )}
            </div>

            {editingOrder ? (
              <form
                onSubmit={handleSaveOrderForm}
                className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-xs"
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h3 className="font-poppins text-sm font-bold text-[#0F172A]">
                    {isNewOrder ? 'Registrasi Berkas Tracking Baru' : `Edit Berkas: ${editingOrder.trackingId}`}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingOrder(null)}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                  >
                    Batal
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">Tracking ID</label>
                    <input
                      type="text"
                      required
                      disabled={!isNewOrder}
                      value={editingOrder.trackingId || ''}
                      onChange={(e) =>
                        setEditingOrder({ ...editingOrder, trackingId: e.target.value.toUpperCase() })
                      }
                      className="w-full px-3 py-2 text-xs font-mono font-bold border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">Nama Pemohon</label>
                    <input
                      type="text"
                      required
                      value={editingOrder.clientName || ''}
                      onChange={(e) =>
                        setEditingOrder({ ...editingOrder, clientName: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">Nama Perusahaan</label>
                    <input
                      type="text"
                      required
                      value={editingOrder.companyName || ''}
                      onChange={(e) =>
                        setEditingOrder({ ...editingOrder, companyName: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">Layanan Perizinan</label>
                    <input
                      type="text"
                      required
                      value={editingOrder.serviceName || ''}
                      onChange={(e) =>
                        setEditingOrder({ ...editingOrder, serviceName: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">Estimasi Selesai</label>
                    <input
                      type="text"
                      value={editingOrder.estimatedCompletion || ''}
                      onChange={(e) =>
                        setEditingOrder({ ...editingOrder, estimatedCompletion: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#0F172A]">
                      Tahapan Progres ({editingOrder.steps?.length || 0})
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingOrder({
                          ...editingOrder,
                          steps: [
                            ...(editingOrder.steps || []),
                            {
                              title: `Tahapan Ke-${(editingOrder.steps?.length || 0) + 1}`,
                              date: new Date().toLocaleDateString('id-ID'),
                              completed: false,
                              description: 'Keterangan tahapan.',
                            },
                          ],
                        })
                      }
                      className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-xs font-semibold rounded-lg cursor-pointer"
                    >
                      + Tambah Tahapan
                    </button>
                  </div>

                  {(editingOrder.steps || []).map((st, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            const next = (editingOrder.steps || []).map((item, i) =>
                              i === idx ? { ...item, completed: !item.completed } : item
                            );
                            setEditingOrder({ ...editingOrder, steps: next });
                          }}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer inline-flex items-center gap-1 ${
                            st.completed
                              ? 'bg-emerald-600 text-white'
                              : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {st.completed ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                          <span>{st.completed ? 'SELESAI' : 'DALAM PROSES'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setEditingOrder({
                              ...editingOrder,
                              steps: (editingOrder.steps || []).filter((_, i) => i !== idx),
                            })
                          }
                          className="text-slate-400 hover:text-rose-600 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={st.title}
                          onChange={(e) => {
                            const next = [...(editingOrder.steps || [])];
                            next[idx] = { ...st, title: e.target.value };
                            setEditingOrder({ ...editingOrder, steps: next });
                          }}
                          className="px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg font-semibold"
                        />
                        <input
                          type="text"
                          value={st.date}
                          onChange={(e) => {
                            const next = [...(editingOrder.steps || [])];
                            next[idx] = { ...st, date: e.target.value };
                            setEditingOrder({ ...editingOrder, steps: next });
                          }}
                          className="px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                        />
                      </div>
                      <input
                        type="text"
                        value={st.description}
                        onChange={(e) => {
                          const next = [...(editingOrder.steps || [])];
                          next[idx] = { ...st, description: e.target.value };
                          setEditingOrder({ ...editingOrder, steps: next });
                        }}
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                      />
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingOrder(null)}
                    className="px-4 py-2 bg-white border border-slate-200 text-xs font-semibold text-slate-700 rounded-lg cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Simpan Berkas</span>
                  </button>
                </div>
              </form>
            ) : orders.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-xs text-slate-500">
                Belum ada berkas tracking tersimpan di Firestore. Klik tombol "Input Berkas Tracking Baru" di atas untuk menambahkan.
              </div>
            ) : (
              <div className="space-y-3">
                {orders.map((ord) => {
                  const isDeleting = confirmDeleteOrderId === ord.trackingId;
                  return (
                    <div
                      key={ord.trackingId}
                      className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-mono font-bold bg-[#0F172A] text-white px-2.5 py-0.5 rounded">
                            {ord.trackingId}
                          </span>
                          <span className="text-emerald-700 font-semibold">
                            Est: {ord.estimatedCompletion}
                          </span>
                        </div>
                        <h3 className="font-poppins text-sm font-bold text-[#0F172A]">
                          {ord.companyName} ({ord.clientName})
                        </h3>
                        <p className="text-xs text-slate-600">{ord.serviceName}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setIsNewOrder(false);
                            setEditingOrder(ord);
                          }}
                          className="px-3 py-2 bg-[#0F172A] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-[#F59E0B]" />
                          <span>Update Progres</span>
                        </button>
                        {isDeleting ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleDeleteOrderConfirm(ord.trackingId)}
                              className="px-2.5 py-2 bg-rose-600 text-white text-xs font-semibold rounded-lg cursor-pointer"
                            >
                              Ya, Hapus
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteOrderId(null)}
                              className="px-2.5 py-2 bg-slate-100 text-slate-700 text-xs rounded-lg cursor-pointer"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteOrderId(ord.trackingId)}
                            className="p-2 border border-slate-200 hover:bg-rose-50 text-slate-500 hover:text-rose-700 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* =================================================================
            TAB 7: KELOLA ADMIN & PENGURUS (EXCLUSIVELY sutansahlan20@gmail.com)
            ================================================================= */}
        {activeTab === 'admins' && isSuperAdmin && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#B45309]">
                  Otoritas Eksklusif Super Admin
                </p>
                <h2 className="font-poppins text-base font-bold text-[#0F172A]">
                  Manajemen Akun Admin & Pengurus
                </h2>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Hanya akun <span className="font-semibold text-[#0F172A]">{SUPER_ADMIN_EMAIL}</span> yang dapat menambahkan atau mencabut akses Admin dan Pengurus untuk login ke URL <span className="font-mono font-semibold">/admin-sac</span>.
                </p>
              </div>
            </div>

            {/* Add Admin / Pengurus Form */}
            <form
              onSubmit={handleAddAdminUserForm}
              className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs"
            >
              <h3 className="font-poppins text-sm font-bold text-[#0F172A]">
                Tambah Admin atau Pengurus Baru
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Email Akun Google
                  </label>
                  <input
                    type="email"
                    required
                    value={newAdminEmail}
                    onChange={(e) => setNewAdminEmail(e.target.value)}
                    placeholder="contoh: pengurus@gmail.com"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Nama Pengurus / Admin
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={newAdminName}
                    onChange={(e) => setNewAdminName(e.target.value)}
                    placeholder="Nama lengkap"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Peran
                  </label>
                  <select
                    value={newAdminRole}
                    onChange={(e) => setNewAdminRole(e.target.value as AdminRole)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="pengurus">Pengurus</option>
                    <option value="admin">Admin Konten & Harga</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={savingAdminUser}
                  className="px-5 py-2.5 bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <UserPlus className="w-4 h-4 text-[#F59E0B]" />
                  <span>{savingAdminUser ? 'Menambahkan...' : 'Berikan Akses Admin / Pengurus'}</span>
                </button>
              </div>
            </form>

            {/* Roster List */}
            <div className="space-y-3">
              <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-poppins text-sm font-bold text-[#0F172A]">
                      {SUPER_ADMIN_EMAIL}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#0F172A] text-[#F59E0B] text-[10px] font-bold">
                      Super Admin Utama (Permanen)
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Memiliki akses penuh termasuk mengelola daftar Admin dan Pengurus.
                  </p>
                </div>
              </div>

              {adminUsers.map((adm) => {
                const isRemoving = confirmRemoveAdminId === adm.id;
                return (
                  <div
                    key={adm.id}
                    className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-poppins text-sm font-bold text-[#0F172A]">
                          {adm.name}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-[#B45309] text-[10px] font-bold uppercase">
                          {adm.role}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">{adm.email}</p>
                    </div>

                    {isRemoving ? (
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleRemoveAdminConfirm(adm.id)}
                          className="px-3 py-1.5 bg-rose-600 text-white text-xs font-semibold rounded-lg cursor-pointer"
                        >
                          Ya, Cabut Akses
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmRemoveAdminId(null)}
                          className="px-3 py-1.5 bg-slate-100 text-slate-700 text-xs font-medium rounded-lg cursor-pointer"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmRemoveAdminId(adm.id)}
                        className="px-3 py-1.5 border border-rose-200 hover:bg-rose-50 text-rose-700 text-xs font-semibold rounded-lg inline-flex items-center gap-1 cursor-pointer self-start sm:self-center"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Cabut Akses</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* ===================================================================
          MODAL: EDIT AKSES & NAMA MEMBER
          =================================================================== */}
      {editingMember && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSaveMemberForm}
            className="bg-white border border-slate-200 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl"
          >
            <div className="bg-[#0F172A] text-white px-5 py-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-[#F59E0B] font-semibold">Kelola Akses Member</p>
                <h3 className="font-poppins text-sm font-bold">{editingMember.email}</h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingMember(null)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                  Nama Peserta (untuk E-Certificate)
                </label>
                <input
                  type="text"
                  required
                  value={memberNameDraft}
                  onChange={(e) => setMemberNameDraft(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                />
              </div>

              {/* Subscription Mode Toggle */}
              <div className="space-y-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-xs font-semibold text-[#0F172A]">
                  Status Paket Keanggotaan
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMemberSubPlanDraft('free');
                      setMemberSubStatusDraft('free');
                    }}
                    className={`p-2.5 rounded-lg border text-left text-xs transition-colors cursor-pointer ${
                      memberSubPlanDraft === 'free'
                        ? 'border-[#0F172A] bg-white font-bold text-[#0F172A] shadow-2xs'
                        : 'border-slate-200 bg-white/60 text-slate-600'
                    }`}
                  >
                    <div>Mode Free</div>
                    <div className="text-[11px] font-normal text-slate-500">
                      Hanya video gratis terpilih
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMemberSubPlanDraft('subscription');
                      setMemberSubStatusDraft('active');
                    }}
                    className={`p-2.5 rounded-lg border text-left text-xs transition-colors cursor-pointer ${
                      memberSubPlanDraft === 'subscription'
                        ? 'border-[#D97706] bg-amber-50 font-bold text-[#0F172A] shadow-2xs'
                        : 'border-slate-200 bg-white/60 text-slate-600'
                    }`}
                  >
                    <div className="text-[#B45309]">Subscription All-Access</div>
                    <div className="text-[11px] font-normal text-slate-600">
                      Buka seluruh kelas & template
                    </div>
                  </button>
                </div>

                {memberSubPlanDraft === 'subscription' && (
                  <div className="pt-2 space-y-2">
                    <label className="block text-[11px] font-semibold text-slate-700">
                      Berlaku Sampai Tanggal (kosongkan = tanpa batas waktu)
                    </label>
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="date"
                        value={memberSubExpiresDraft}
                        onChange={(e) => setMemberSubExpiresDraft(e.target.value)}
                        className="px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = new Date(Date.now() + 30 * 86400000)
                            .toISOString()
                            .slice(0, 10);
                          setMemberSubExpiresDraft(next);
                        }}
                        className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-[11px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        +30 Hari
                      </button>
                      <button
                        type="button"
                        onClick={() => setMemberSubExpiresDraft('')}
                        className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-[11px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        Tanpa Batas
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#0F172A]">
                  Pengecualian Akses Kelas Satuan (Opsional jika Mode Free)
                </p>
                <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                  {courses.map((c) => {
                    const checked = memberCourseIdsDraft.includes(c.id);
                    return (
                      <label
                        key={c.id}
                        className="p-3 flex items-center justify-between gap-3 bg-white hover:bg-slate-50 cursor-pointer text-xs"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              setMemberCourseIdsDraft((prev) =>
                                prev.includes(c.id)
                                  ? prev.filter((id) => id !== c.id)
                                  : [...prev, c.id]
                              )
                            }
                            className="accent-[#D97706]"
                          />
                          <span className="font-medium text-[#0F172A] truncate">{c.title}</span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="px-5 py-4 bg-[#F8FAFC] border-t border-slate-200 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingMember(null)}
                className="px-4 py-2 bg-white border border-slate-200 text-xs font-semibold text-slate-700 rounded-lg cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={savingMember}
                className="px-4 py-2 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold rounded-lg cursor-pointer"
              >
                {savingMember ? 'Menyimpan...' : 'Simpan Perubahan'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ===================================================================
          MODAL: EDIT / TAMBAH KELAS ACADEMY
          =================================================================== */}
      {editingCourse && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSaveCourseForm}
            className="bg-white border border-slate-200 rounded-2xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="bg-[#0F172A] text-white px-6 py-4 flex items-center justify-between shrink-0">
              <div>
                <p className="text-[11px] font-semibold text-[#F59E0B]">Editor Kelas Academy</p>
                <h3 className="font-poppins text-base font-bold">{editingCourse.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingCourse(null)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Judul Kelas</label>
                  <input
                    type="text"
                    required
                    minLength={3}
                    maxLength={160}
                    value={editingCourse.title}
                    onChange={(e) => setEditingCourse({ ...editingCourse, title: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Deskripsi Singkat</label>
                  <textarea
                    rows={2}
                    required
                    minLength={5}
                    maxLength={500}
                    value={editingCourse.subtitle}
                    onChange={(e) =>
                      setEditingCourse({ ...editingCourse, subtitle: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Harga Jual (IDR)</label>
                  <input
                    type="number"
                    required
                    min={0}
                    max={100000000}
                    value={editingCourse.price}
                    onChange={(e) =>
                      setEditingCourse({ ...editingCourse, price: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Harga Normal (Opsional)</label>
                  <input
                    type="number"
                    min={0}
                    max={100000000}
                    value={editingCourse.originalPrice || 0}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setEditingCourse({
                        ...editingCourse,
                        originalPrice: val > 0 ? val : undefined,
                      });
                    }}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Kategori</label>
                  <select
                    value={editingCourse.category}
                    onChange={(e) =>
                      setEditingCourse({
                        ...editingCourse,
                        category: e.target.value as AcademyCourse['category'],
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                  >
                    {COURSE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Tingkat Kesulitan</label>
                  <select
                    value={editingCourse.level}
                    onChange={(e) =>
                      setEditingCourse({
                        ...editingCourse,
                        level: e.target.value as AcademyCourse['level'],
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                  >
                    {COURSE_LEVELS.map((lv) => (
                      <option key={lv} value={lv}>
                        {lv}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Badge Kelas</label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={40}
                    value={editingCourse.badge}
                    onChange={(e) => setEditingCourse({ ...editingCourse, badge: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Total Durasi Video</label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={60}
                    value={editingCourse.totalDuration}
                    onChange={(e) =>
                      setEditingCourse({ ...editingCourse, totalDuration: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Gambar Sampul Kelas</label>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {[
                      { label: 'OSS RBA', url: ACADEMY_IMAGES.oss },
                      { label: 'PBG & SLF', url: ACADEMY_IMAGES.pbg },
                      { label: 'Halal & MBG', url: ACADEMY_IMAGES.mbg },
                      { label: 'PT & PMA', url: ACADEMY_IMAGES.ptPma },
                    ].map((preset) => (
                      <button
                        key={preset.url}
                        type="button"
                        onClick={() => setEditingCourse({ ...editingCourse, coverImage: preset.url })}
                        className={`px-2.5 py-1 rounded text-[11px] font-semibold border cursor-pointer ${
                          editingCourse.coverImage === preset.url
                            ? 'bg-[#0F172A] text-white border-[#0F172A]'
                            : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    required
                    value={editingCourse.coverImage}
                    onChange={(e) =>
                      setEditingCourse({ ...editingCourse, coverImage: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                  Poin Keunggulan (1 baris per poin)
                </label>
                <textarea
                  rows={3}
                  value={highlightsText}
                  onChange={(e) => setHighlightsText(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                />
              </div>

              {/* Chapters */}
              <div className="space-y-2.5 pt-2 border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#0F172A]">
                    Silabus Bab & Modul ({editingCourse.chapters.length} Bab)
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const ts = Date.now();
                      const nextCh: AcademyChapter = {
                        id: `${editingCourse.id}-ch-${ts}`,
                        title: `Bab ${editingCourse.chapters.length + 1}: Pembahasan Baru`,
                        lessons: [
                          {
                            id: `${editingCourse.id}-les-${ts}`,
                            title: 'Materi Baru',
                            duration: '20:00',
                            summaryPoints: ['Poin pembahasan materi.'],
                            regulationNote: 'Disesuaikan regulasi 2026.',
                            templates: [],
                          },
                        ],
                      };
                      setEditingCourse({
                        ...editingCourse,
                        chapters: [...editingCourse.chapters, nextCh],
                      });
                    }}
                    className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    + Tambah Bab
                  </button>
                </div>

                {editingCourse.chapters.map((ch, cIdx) => (
                  <div key={ch.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={ch.title}
                        onChange={(e) => {
                          const next = editingCourse.chapters.map((item, i) =>
                            i === cIdx ? { ...item, title: e.target.value } : item
                          );
                          setEditingCourse({ ...editingCourse, chapters: next });
                        }}
                        className="flex-1 px-2.5 py-1.5 text-xs font-semibold bg-white border border-slate-300 rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const ts = Date.now();
                          const next = editingCourse.chapters.map((item, i) =>
                            i === cIdx
                              ? {
                                  ...item,
                                  lessons: [
                                    ...item.lessons,
                                    {
                                      id: `${ch.id}-les-${ts}`,
                                      title: 'Modul Baru',
                                      duration: '20:00',
                                      summaryPoints: ['Ringkasan materi modul.'],
                                      regulationNote: 'Update regulasi 2026.',
                                      templates: [],
                                    },
                                  ],
                                }
                              : item
                          );
                          setEditingCourse({ ...editingCourse, chapters: next });
                        }}
                        className="px-2.5 py-1.5 bg-white border border-slate-200 text-[11px] font-semibold rounded-lg cursor-pointer"
                      >
                        + Modul
                      </button>
                    </div>
                    {ch.lessons.map((les, lIdx) => (
                      <div key={les.id} className="grid grid-cols-12 gap-2 pl-2 items-center">
                        <input
                          type="text"
                          value={les.title}
                          onChange={(e) => {
                            const next = editingCourse.chapters.map((item, i) =>
                              i !== cIdx
                                ? item
                                : {
                                    ...item,
                                    lessons: item.lessons.map((l, li) =>
                                      li === lIdx ? { ...l, title: e.target.value } : l
                                    ),
                                  }
                            );
                            setEditingCourse({ ...editingCourse, chapters: next });
                          }}
                          className="col-span-7 px-2.5 py-1 text-xs bg-white border border-slate-200 rounded-lg"
                        />
                        <input
                          type="text"
                          value={les.duration}
                          onChange={(e) => {
                            const next = editingCourse.chapters.map((item, i) =>
                              i !== cIdx
                                ? item
                                : {
                                    ...item,
                                    lessons: item.lessons.map((l, li) =>
                                      li === lIdx ? { ...l, duration: e.target.value } : l
                                    ),
                                  }
                            );
                            setEditingCourse({ ...editingCourse, chapters: next });
                          }}
                          className="col-span-2 px-2 py-1 text-xs bg-white border border-slate-200 rounded-lg tabular-nums"
                        />
                        <label className="col-span-3 inline-flex items-center justify-end gap-1.5 text-[11px] font-semibold text-emerald-800 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={Boolean(les.isFreePreview)}
                            onChange={(e) => {
                              const next = editingCourse.chapters.map((item, i) =>
                                i !== cIdx
                                  ? item
                                  : {
                                      ...item,
                                      lessons: item.lessons.map((l, li) =>
                                        li === lIdx ? { ...l, isFreePreview: e.target.checked } : l
                                      ),
                                    }
                              );
                              setEditingCourse({ ...editingCourse, chapters: next });
                            }}
                            className="accent-emerald-600"
                          />
                          <span>Mode Free</span>
                        </label>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              {/* Regulation log */}
              <div className="space-y-2 pt-2 border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#0F172A]">
                    Log Update Regulasi ({editingCourse.regulationUpdates.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const upd: AcademyRegulationUpdate = {
                        quarter: 'Q4 2026',
                        date: 'Desember 2026',
                        title: 'Penyesuaian Regulasi',
                        summary: 'Ringkasan pembaruan aturan.',
                      };
                      setEditingCourse({
                        ...editingCourse,
                        regulationUpdates: [upd, ...editingCourse.regulationUpdates],
                      });
                    }}
                    className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    + Tambah Update
                  </button>
                </div>
                {editingCourse.regulationUpdates.map((upd, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-amber-50/50 border border-amber-200 rounded-xl grid grid-cols-2 gap-2"
                  >
                    <input
                      type="text"
                      value={upd.quarter}
                      onChange={(e) => {
                        const next = [...editingCourse.regulationUpdates];
                        next[idx] = { ...upd, quarter: e.target.value };
                        setEditingCourse({ ...editingCourse, regulationUpdates: next });
                      }}
                      className="px-2.5 py-1 text-xs bg-white border border-slate-200 rounded-lg"
                    />
                    <input
                      type="text"
                      value={upd.date}
                      onChange={(e) => {
                        const next = [...editingCourse.regulationUpdates];
                        next[idx] = { ...upd, date: e.target.value };
                        setEditingCourse({ ...editingCourse, regulationUpdates: next });
                      }}
                      className="px-2.5 py-1 text-xs bg-white border border-slate-200 rounded-lg"
                    />
                    <input
                      type="text"
                      value={upd.title}
                      onChange={(e) => {
                        const next = [...editingCourse.regulationUpdates];
                        next[idx] = { ...upd, title: e.target.value };
                        setEditingCourse({ ...editingCourse, regulationUpdates: next });
                      }}
                      className="col-span-2 px-2.5 py-1 text-xs bg-white border border-slate-200 rounded-lg font-semibold"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="px-6 py-4 bg-[#F8FAFC] border-t border-slate-200 flex justify-end gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setEditingCourse(null)}
                className="px-4 py-2 bg-white border border-slate-200 text-xs font-semibold text-slate-700 rounded-lg cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={savingCourse}
                className="px-5 py-2 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{savingCourse ? 'Menyimpan...' : 'Simpan Kelas'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ===================================================================
          MODAL: EDIT LIVE CLINIC
          =================================================================== */}
      {editingClinic && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSaveClinicForm}
            className="bg-white border border-slate-200 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl"
          >
            <div className="bg-[#0F172A] text-white px-5 py-4 flex items-center justify-between">
              <h3 className="font-poppins text-sm font-bold truncate">Edit Jadwal Live Clinic</h3>
              <button
                type="button"
                onClick={() => setEditingClinic(null)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 max-h-[75vh] overflow-y-auto">
              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1">Topik Sesi</label>
                <input
                  type="text"
                  required
                  value={editingClinic.topic}
                  onChange={(e) => setEditingClinic({ ...editingClinic, topic: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Tanggal</label>
                  <input
                    type="text"
                    required
                    value={editingClinic.dateLabel}
                    onChange={(e) =>
                      setEditingClinic({ ...editingClinic, dateLabel: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Jam</label>
                  <input
                    type="text"
                    required
                    value={editingClinic.timeLabel}
                    onChange={(e) =>
                      setEditingClinic({ ...editingClinic, timeLabel: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Pembicara</label>
                  <input
                    type="text"
                    required
                    value={editingClinic.speaker}
                    onChange={(e) => setEditingClinic({ ...editingClinic, speaker: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Sisa Kursi</label>
                  <input
                    type="number"
                    required
                    min={0}
                    max={1000}
                    value={editingClinic.remainingSeats}
                    onChange={(e) =>
                      setEditingClinic({
                        ...editingClinic,
                        remainingSeats: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg tabular-nums"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1">Deskripsi</label>
                <textarea
                  rows={3}
                  required
                  value={editingClinic.description}
                  onChange={(e) =>
                    setEditingClinic({ ...editingClinic, description: e.target.value })
                  }
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                />
              </div>
            </div>
            <div className="px-5 py-4 bg-[#F8FAFC] border-t border-slate-200 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingClinic(null)}
                className="px-4 py-2 bg-white border border-slate-200 text-xs font-semibold text-slate-700 rounded-lg cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={savingClinic}
                className="px-4 py-2 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold rounded-lg cursor-pointer"
              >
                {savingClinic ? 'Menyimpan...' : 'Simpan Jadwal'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
