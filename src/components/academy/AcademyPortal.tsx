import React, { useState, useEffect, useCallback } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  FileCheck2,
  LockOpen,
  LogIn,
  MapPin,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
  X,
} from 'lucide-react';
import {
  AcademyCategory,
  AcademyCourse,
  AcademyLiveClinic,
  AcademyLmsState,
  AcademySubscriptionConfig,
} from '../../types';
import {
  ACADEMY_COURSES,
  ACADEMY_FAQS,
  ACADEMY_IMAGES,
  ACADEMY_LIVE_CLINICS,
  DEFAULT_SUBSCRIPTION_CONFIG,
  formatIdr,
  getCourseTotalLessons,
  isSubscriptionActive,
  loadAcademyLmsState,
  saveAcademyLmsState,
} from '../../data/academyData';
import {
  DATA_UPDATED_EVENT,
  checkIsAdmin,
  fetchAcademyClinics,
  fetchAcademyCourses,
  fetchOrCreateAcademyMember,
  fetchSubscriptionConfig,
  signInWithGoogle,
  signOutGoogle,
  subscribeAuthState,
  updateAcademyMember,
} from '../../lib/firebase';
import { AcademyNavbar, AcademyViewMode } from './AcademyNavbar';
import { ReadinessChecker } from './ReadinessChecker';
import { CourseDetailModal } from './CourseDetailModal';
import { MemberDashboard } from './MemberDashboard';
import { SubscriptionModal } from './SubscriptionModal';

interface AcademyPortalProps {
  onNavigateMainSite: (sectionId?: string) => void;
  onNavigateAdmin: () => void;
}

const CATEGORIES: AcademyCategory[] = [
  'Semua',
  'OSS RBA & Legalitas',
  'Bangunan (PBG/SLF)',
  'Halal & MBG',
];

export const AcademyPortal: React.FC<AcademyPortalProps> = ({
  onNavigateMainSite,
  onNavigateAdmin,
}) => {
  const [courses, setCourses] = useState<AcademyCourse[]>(ACADEMY_COURSES);
  const [clinics, setClinics] = useState<AcademyLiveClinic[]>(ACADEMY_LIVE_CLINICS);
  const [subscriptionConfig, setSubscriptionConfig] = useState<AcademySubscriptionConfig>(
    DEFAULT_SUBSCRIPTION_CONFIG
  );
  const [lmsState, setLmsState] = useState<AcademyLmsState>(() => loadAcademyLmsState());
  const [activeView, setActiveView] = useState<AcademyViewMode>('landing');
  const [selectedCategory, setSelectedCategory] = useState<AcademyCategory>('Semua');
  const [detailCourse, setDetailCourse] = useState<AcademyCourse | null>(null);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [clinicModalTarget, setClinicModalTarget] = useState<AcademyLiveClinic | null>(null);
  const [clinicForm, setClinicForm] = useState({ name: '', email: '', whatsapp: '', question: '' });
  const [clinicConfirmed, setClinicConfirmed] = useState(false);

  // Firebase Google Auth + Admin + Cloud Sync state
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isSyncingCloud, setIsSyncingCloud] = useState(false);
  const [authBannerMsg, setAuthBannerMsg] = useState<string | null>(null);

  const loadCatalogFromCloud = useCallback(async () => {
    const [cloudCourses, cloudClinics, cloudSubConfig] = await Promise.all([
      fetchAcademyCourses(),
      fetchAcademyClinics(),
      fetchSubscriptionConfig(),
    ]);
    setCourses(cloudCourses);
    setClinics(cloudClinics);
    setSubscriptionConfig(cloudSubConfig);
  }, []);

  useEffect(() => {
    loadCatalogFromCloud();
    window.addEventListener(DATA_UPDATED_EVENT, loadCatalogFromCloud);
    return () => window.removeEventListener(DATA_UPDATED_EVENT, loadCatalogFromCloud);
  }, [loadCatalogFromCloud]);

  useEffect(() => {
    const unsub = subscribeAuthState(async (user) => {
      setAuthUser(user);
      if (!user) {
        setIsAdmin(false);
        setLmsState(loadAcademyLmsState());
        return;
      }

      setIsSyncingCloud(true);
      try {
        const [adminFlag, profile] = await Promise.all([
          checkIsAdmin(user),
          fetchOrCreateAcademyMember(user),
        ]);
        setIsAdmin(adminFlag);
        setLmsState({
          participantName: profile.participantName,
          enrolledCourseIds: profile.enrolledCourseIds,
          completedLessonIds: profile.completedLessonIds,
          activeCourseId: profile.activeCourseId,
          activeLessonByCourse: profile.activeLessonByCourse,
          registeredClinicIds: profile.registeredClinicIds,
          purchaseHistory: profile.purchaseHistory,
          subscriptionPlan: profile.subscriptionPlan || 'free',
          subscriptionStatus: profile.subscriptionStatus || 'free',
          subscriptionStartedAt: profile.subscriptionStartedAt || '',
          subscriptionExpiresAt: profile.subscriptionExpiresAt || '',
        });
      } catch (err) {
        console.error('Auth profile sync error:', err);
        setAuthBannerMsg('Gagal menyinkronkan profil akun Google. Mencoba mode lokal.');
      } finally {
        setIsSyncingCloud(false);
      }
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!authUser) {
      saveAcademyLmsState(lmsState);
    }
  }, [lmsState, authUser]);

  const syncMemberPatchToCloud = useCallback(
    async (
      patch: Partial<
        Pick<
          AcademyLmsState,
          | 'participantName'
          | 'enrolledCourseIds'
          | 'completedLessonIds'
          | 'activeCourseId'
          | 'activeLessonByCourse'
          | 'registeredClinicIds'
          | 'purchaseHistory'
          | 'subscriptionPlan'
          | 'subscriptionStatus'
          | 'subscriptionStartedAt'
          | 'subscriptionExpiresAt'
        >
      >
    ) => {
      if (!authUser) return;
      setIsSyncingCloud(true);
      try {
        await updateAcademyMember(authUser.uid, patch);
      } catch (err) {
        console.error('Sync member patch error:', err);
      } finally {
        setIsSyncingCloud(false);
      }
    },
    [authUser]
  );

  const handleSignInGoogle = async () => {
    setAuthBannerMsg(null);
    try {
      await signInWithGoogle();
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        return;
      }
      console.error('Google Sign-In error:', err);
      setAuthBannerMsg('Login Google tidak dapat diselesaikan. Pastikan popup browser diizinkan.');
    }
  };

  const handleSignOutGoogle = async () => {
    try {
      await signOutGoogle();
    } catch (err) {
      console.error('Google Sign-Out error:', err);
    }
  };

  const hasSubscription = isSubscriptionActive(lmsState);

  const totalFreePreviewCount = subscriptionConfig.freeModeEnabled
    ? courses.reduce(
        (sum, course) =>
          sum +
          course.chapters.reduce(
            (cSum, ch) => cSum + ch.lessons.filter((l) => Boolean(l.isFreePreview)).length,
            0
          ),
        0
      )
    : 0;

  const filteredCourses =
    selectedCategory === 'Semua'
      ? courses
      : courses.filter((c) => c.category === selectedCategory);

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubscribeSuccess = (paymentMethod: string) => {
    const startedAt = new Date().toISOString();
    const expiresAt =
      subscriptionConfig.durationDays > 0
        ? new Date(Date.now() + subscriptionConfig.durationDays * 86400000).toISOString()
        : '';

    setLmsState((prev) => {
      const nextHistory = [
        {
          courseId: 'all-access-subscription',
          paymentMethod,
          purchasedAt: new Date().toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          }),
          amount: subscriptionConfig.price,
        },
        ...prev.purchaseHistory,
      ];
      syncMemberPatchToCloud({
        subscriptionPlan: 'subscription',
        subscriptionStatus: 'active',
        subscriptionStartedAt: startedAt,
        subscriptionExpiresAt: expiresAt,
        purchaseHistory: nextHistory,
      });
      return {
        ...prev,
        subscriptionPlan: 'subscription',
        subscriptionStatus: 'active',
        subscriptionStartedAt: startedAt,
        subscriptionExpiresAt: expiresAt,
        purchaseHistory: nextHistory,
      };
    });
  };

  const handleGoToCoursePlayer = (courseId: string, lessonId?: string) => {
    setLmsState((prev) => {
      const nextActiveLessons = lessonId
        ? { ...prev.activeLessonByCourse, [courseId]: lessonId }
        : prev.activeLessonByCourse;
      syncMemberPatchToCloud({
        activeCourseId: courseId,
        activeLessonByCourse: nextActiveLessons,
      });
      return {
        ...prev,
        activeCourseId: courseId,
        activeLessonByCourse: nextActiveLessons,
      };
    });
    setActiveView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleLessonComplete = (courseId: string, lessonId: string) => {
    setLmsState((prev) => {
      const existing = prev.completedLessonIds[courseId] || [];
      const updated = existing.includes(lessonId)
        ? existing.filter((id) => id !== lessonId)
        : [...existing, lessonId];
      const nextCompleted = {
        ...prev.completedLessonIds,
        [courseId]: updated,
      };
      syncMemberPatchToCloud({ completedLessonIds: nextCompleted });
      return {
        ...prev,
        completedLessonIds: nextCompleted,
      };
    });
  };

  const handleOpenClinicModal = (clinic: AcademyLiveClinic) => {
    setClinicModalTarget(clinic);
    setClinicConfirmed(lmsState.registeredClinicIds.includes(clinic.id));
    if (authUser) {
      setClinicForm((prev) => ({
        ...prev,
        name: prev.name || lmsState.participantName || authUser.displayName || '',
        email: prev.email || authUser.email || '',
      }));
    }
  };

  const handleClinicSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clinicModalTarget) return;
    setLmsState((prev) => {
      const nextClinics = prev.registeredClinicIds.includes(clinicModalTarget.id)
        ? prev.registeredClinicIds
        : [...prev.registeredClinicIds, clinicModalTarget.id];
      syncMemberPatchToCloud({ registeredClinicIds: nextClinics });
      return {
        ...prev,
        registeredClinicIds: nextClinics,
      };
    });
    setClinicConfirmed(true);
  };

  return (
    <div className="academy-shell min-h-screen bg-white text-slate-800 flex flex-col">
      {/* Sticky 3-Zone Academy Navbar */}
      <AcademyNavbar
        activeView={activeView}
        onNavigateView={setActiveView}
        onScrollToSection={handleScrollToSection}
        hasSubscription={hasSubscription}
        authUser={authUser}
        onSignInGoogle={handleSignInGoogle}
      />

      {authBannerMsg && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2.5 text-center text-xs font-medium text-[#B45309] flex items-center justify-center gap-3">
          <span>{authBannerMsg}</span>
          <button
            type="button"
            onClick={() => setAuthBannerMsg(null)}
            className="font-bold underline cursor-pointer"
          >
            Tutup
          </button>
        </div>
      )}

      {/* MEMBER AREA / LMS DASHBOARD VIEW */}
      {activeView === 'dashboard' && (
        <main className="flex-1">
          <MemberDashboard
            courses={courses}
            lmsState={lmsState}
            subscriptionConfig={subscriptionConfig}
            hasSubscription={hasSubscription}
            authUser={authUser}
            isAdmin={isAdmin}
            isSyncingCloud={isSyncingCloud}
            onSignInGoogle={handleSignInGoogle}
            onSignOutGoogle={handleSignOutGoogle}
            onOpenAdminPanel={onNavigateAdmin}
            onOpenSubscriptionModal={() => setIsSubscriptionModalOpen(true)}
            onSelectCourse={(courseId) => {
              syncMemberPatchToCloud({ activeCourseId: courseId });
              setLmsState((prev) => ({ ...prev, activeCourseId: courseId }));
            }}
            onSelectLesson={(courseId, lessonId) => {
              setLmsState((prev) => {
                const nextActiveLessons = {
                  ...prev.activeLessonByCourse,
                  [courseId]: lessonId,
                };
                syncMemberPatchToCloud({ activeLessonByCourse: nextActiveLessons });
                return {
                  ...prev,
                  activeLessonByCourse: nextActiveLessons,
                };
              });
            }}
            onToggleLessonComplete={handleToggleLessonComplete}
            onUpdateParticipantName={(name) => {
              syncMemberPatchToCloud({ participantName: name });
              setLmsState((prev) => ({ ...prev, participantName: name }));
            }}
            onBrowseCatalog={() => {
              setActiveView('landing');
              setTimeout(() => handleScrollToSection('academy-catalog'), 60);
            }}
          />
        </main>
      )}

      {/* ACADEMY LANDING PAGE VIEW */}
      {activeView === 'landing' && (
        <main className="flex-1">
          {/* 1. HERO SECTION */}
          <section className="bg-[#0F172A] text-white border-b border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                {/* Left Column */}
                <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
                  <div className="text-xs font-semibold tracking-wider uppercase text-[#F59E0B]">
                    Platform Pelatihan Praktisi Perizinan Usaha Indonesia
                  </div>

                  <h1 className="font-poppins text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight text-white text-balance">
                    Kuasai Perizinan Usaha Langsung dari Praktisi Lapangan, Bukan Sekadar Teori.
                  </h1>

                  <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                    Pelajari langkah teknis OSS RBA, PBG & SLF SIMBG, hingga Sertifikasi Halal & Dapur MBG melalui studi kasus nyata tim konsultan PT. Sinergi Anugrah Nusantara.
                  </p>

                  {/* Primary CTAs + Subscription & Google Registration */}
                  <div className="flex flex-wrap items-center gap-3.5 pt-1">
                    <button
                      type="button"
                      onClick={() => handleScrollToSection('academy-catalog')}
                      className="px-6 py-3.5 bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                    >
                      <span>Lihat Katalog Kelas</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleScrollToSection('academy-pricing')}
                      className="px-6 py-3.5 bg-[#1E293B] hover:bg-slate-700 text-white border border-slate-700 text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                    >
                      <Sparkles className="w-4 h-4 text-[#F59E0B]" />
                      <span>{hasSubscription ? 'Subscription Aktif' : 'Mode Free & Subscription'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleScrollToSection('academy-readiness')}
                      className="px-5 py-3.5 bg-transparent hover:bg-white/10 text-slate-200 border border-slate-700 text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Coba Cek Kesiapan Izin Gratis
                    </button>

                    {!authUser && (
                      <button
                        type="button"
                        onClick={handleSignInGoogle}
                        className="px-4 py-3.5 bg-white/10 hover:bg-white/15 text-white border border-slate-700 text-xs sm:text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                      >
                        <LogIn className="w-4 h-4 text-[#F59E0B]" />
                        <span>Daftar Member via Google</span>
                      </button>
                    )}
                  </div>

                  {/* 3 Trust Badges (Clean typographic strip, no pill clutter) */}
                  <div className="pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-200">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#F59E0B] shrink-0" />
                      <span className="font-medium">Materi Berbasis Kasus Riil</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#F59E0B] shrink-0" />
                      <span className="font-medium">Update Regulasi 2026</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FileCheck2 className="w-4 h-4 text-[#F59E0B] shrink-0" />
                      <span className="font-medium">Dilengkapi Bank Template Dokumen</span>
                    </div>
                  </div>
                </div>

                {/* Right Column: Editorial 16:9 / Full-Height Visual */}
                <div className="lg:col-span-5 flex flex-col">
                  <div className="relative flex-1 min-h-[260px] rounded-2xl overflow-hidden border border-slate-700/80 bg-[#1E293B]">
                    <img
                      src={ACADEMY_IMAGES.hero}
                      alt="Sesi bedah kasus perizinan usaha oleh konsultan senior S.A. Consulting Academy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/25 to-transparent flex flex-col justify-end p-6">
                      <p className="text-xs font-semibold text-[#F59E0B]">
                        Kurikulum Praktisi S.A. Consulting
                      </p>
                      <p className="font-poppins text-sm sm:text-base font-semibold text-white mt-1">
                        Disusun dari pengalaman mendampingi 175+ jenis perizinan komersial & industri di Indonesia.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. KATALOG KELAS (COURSE CATALOG) */}
          <section id="academy-catalog" className="py-16 sm:py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D97706] mb-2">
                    Kurikulum Terstruktur
                  </p>
                  <h2 className="font-poppins text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight text-balance">
                    Katalog Kelas Perizinan Usaha
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                    Pilih kelas sesuai kebutuhan bisnis atau klien Anda. Klik kartu kelas untuk melihat rincian silabus per bab, template dokumen, dan log update regulasi.
                  </p>
                </div>

                {/* Category Filter Tabs */}
                <div
                  className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start md:self-auto"
                  role="tablist"
                  aria-label="Filter kategori kelas"
                >
                  {CATEGORIES.map((cat) => {
                    const active = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-white text-[#0F172A] shadow-2xs'
                            : 'text-slate-600 hover:text-[#0F172A]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Course Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {filteredCourses.map((course) => {
                  const hasCourseAccess =
                    hasSubscription || lmsState.enrolledCourseIds.includes(course.id);
                  const totalLessons = getCourseTotalLessons(course);
                  const freeCount = subscriptionConfig.freeModeEnabled
                    ? course.chapters.reduce(
                        (acc, ch) =>
                          acc + ch.lessons.filter((l) => Boolean(l.isFreePreview)).length,
                        0
                      )
                    : 0;

                  return (
                    <article
                      key={course.id}
                      onClick={() => setDetailCourse(course)}
                      className="group bg-white border border-slate-200 hover:border-slate-300 rounded-2xl overflow-hidden transition-all cursor-pointer flex flex-col justify-between"
                    >
                      <div>
                        <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden relative">
                          <img
                            src={course.coverImage}
                            alt={course.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                          />
                        </div>

                        <div className="p-6 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div className="flex items-center gap-2 text-slate-500 tabular-nums">
                              <span className="font-semibold text-[#0F172A]">{course.category}</span>
                              <span aria-hidden="true">·</span>
                              <span>{totalLessons} Modul</span>
                              <span aria-hidden="true">·</span>
                              <span>{course.level}</span>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-amber-50 text-[#B45309] border border-amber-200 text-[11px] font-semibold">
                              {course.badge}
                            </span>
                          </div>

                          <h3 className="font-poppins text-lg sm:text-xl font-bold text-[#0F172A] group-hover:text-[#D97706] transition-colors leading-snug">
                            {course.title}
                          </h3>

                          <p className="text-sm text-slate-600 leading-relaxed">
                            {course.subtitle}
                          </p>

                          <div className="pt-1 text-xs text-slate-500">
                            Instruktur: <span className="font-medium text-slate-700">{course.instructor.name}</span>
                          </div>
                        </div>
                      </div>

                      <div className="px-6 py-4 bg-[#F8FAFC] border-t border-slate-200 flex items-center justify-between gap-4">
                        <div className="space-y-0.5">
                          {hasCourseAccess ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                              <LockOpen className="w-3.5 h-3.5" />
                              <span>Akses Penuh Terbuka</span>
                            </span>
                          ) : freeCount > 0 ? (
                            <div className="space-y-0.5">
                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                                <PlayCircle className="w-3.5 h-3.5" />
                                <span>{freeCount} Video Mode Free Tersedia</span>
                              </span>
                              <p className="text-[11px] text-slate-500">
                                Penuh via {subscriptionConfig.planName}
                              </p>
                            </div>
                          ) : (
                            <span className="text-xs font-semibold text-slate-600">
                              Termasuk Paket Subscription
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDetailCourse(course);
                          }}
                          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                            hasCourseAccess
                              ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
                              : 'bg-[#0F172A] hover:bg-[#1E293B] text-white'
                          }`}
                        >
                          <span>
                            {hasCourseAccess
                              ? 'Masuk Ruang Belajar'
                              : freeCount > 0
                              ? 'Buka Detail & Video Free'
                              : 'Lihat Detail Silabus'}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 2B. MODE FREE VS MEMBERSHIP SUBSCRIPTION ALL-ACCESS */}
          <section id="academy-pricing" className="py-16 sm:py-20 bg-[#F8FAFC] border-y border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D97706] mb-2">
                  Mode Free & Paket Berbayar
                </p>
                <h2 className="font-poppins text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight text-balance">
                  Coba Gratis Dulu atau Buka Semua Kelas dengan Subscription
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Tidak perlu membeli satu per satu. Pilih Mode Free untuk menonton video pilihan, atau daftar dengan Google dan berlangganan Subscription untuk membuka seluruh kurikulum.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                {/* Card 1: Mode Free */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded bg-slate-100 text-slate-700 text-xs font-bold">
                        MODE FREE
                      </span>
                      <span className="text-xs font-semibold text-emerald-700">
                        {subscriptionConfig.freeModeEnabled
                          ? `${totalFreePreviewCount} Video Terbuka`
                          : 'Nonaktif Sementara'}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-poppins text-xl font-bold text-[#0F172A]">
                        Akses Video Preview Gratis
                      </h3>
                      <p className="mt-2 font-poppins text-3xl font-bold text-[#0F172A] tabular-nums">
                        Rp 0
                      </p>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {subscriptionConfig.freeModeNote}
                    </p>

                    <ul className="space-y-2.5 pt-2 border-t border-slate-100 text-sm text-slate-700">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>
                          Menonton {totalFreePreviewCount} video materi terpilih bertanda Gratis di katalog
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Akses penuh alat Cek Kesiapan Perizinan & silabus lengkap</span>
                      </li>
                      <li className="flex items-start gap-2.5 text-slate-400">
                        <span className="w-4 h-4 inline-flex items-center justify-center shrink-0 font-bold">
                          —
                        </span>
                        <span>Modul lanjutan, Bank Template Dokumen, dan E-Certificate terkunci</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleGoToCoursePlayer(courses[0]?.id || 'course-oss-rba')}
                    className="w-full py-3.5 px-5 bg-[#0F172A] hover:bg-[#1E293B] text-white text-sm font-semibold rounded-xl transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <PlayCircle className="w-4 h-4 text-[#F59E0B]" />
                    <span>Coba Mode Free di Ruang Belajar</span>
                  </button>
                </div>

                {/* Card 2: Paid Subscription */}
                <div className="bg-[#0F172A] text-white border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-lg">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded bg-[#D97706] text-white text-xs font-bold">
                        {subscriptionConfig.badge || 'PAKET BERBAYAR'}
                      </span>
                      <span className="text-xs font-semibold text-[#F59E0B]">
                        {subscriptionConfig.billingLabel}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-poppins text-xl font-bold text-white">
                        {subscriptionConfig.planName}
                      </h3>
                      <div className="mt-2 flex items-baseline gap-2.5 flex-wrap">
                        <span className="font-poppins text-3xl font-bold text-white tabular-nums">
                          {formatIdr(subscriptionConfig.price)}
                        </span>
                        {subscriptionConfig.originalPrice &&
                          subscriptionConfig.originalPrice > subscriptionConfig.price && (
                            <span className="text-sm text-slate-400 line-through tabular-nums">
                              {formatIdr(subscriptionConfig.originalPrice)}
                            </span>
                          )}
                      </div>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed">
                      {subscriptionConfig.description}
                    </p>

                    <ul className="space-y-2.5 pt-2 border-t border-slate-800 text-sm text-slate-200">
                      {subscriptionConfig.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {hasSubscription ? (
                    <button
                      type="button"
                      onClick={() => handleGoToCoursePlayer(courses[0]?.id || 'course-oss-rba')}
                      className="w-full py-3.5 px-5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Subscription Aktif · Buka Semua Kelas</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsSubscriptionModalOpen(true)}
                      className="w-full py-3.5 px-5 bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold rounded-xl transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>
                        {authUser
                          ? 'Berlangganan Subscription Sekarang'
                          : 'Daftar Google & Berlangganan'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* 3. INTERACTIVE MINI-TOOL: CEK KESIAPAN PERIZINAN */}
          <ReadinessChecker courses={courses} onSelectCourse={(course) => setDetailCourse(course)} />

          {/* 4. JADWAL LIVE CLINIC & BEDAH KASUS */}
          <section id="academy-clinic" className="py-16 sm:py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D97706] mb-2">
                  Sesi Interaktif Zoom
                </p>
                <h2 className="font-poppins text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight text-balance">
                  Jadwal Live Clinic & Bedah Kasus
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Konsultasi langsung kendala berkas Anda bersama praktisi senior S.A. Consulting dalam sesi Q&A terjadwal setiap pekan.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {clinics.map((clinic) => {
                  const isRegistered = lmsState.registeredClinicIds.includes(clinic.id);
                  return (
                    <div
                      key={clinic.id}
                      className="border border-slate-200 rounded-2xl p-6 bg-white flex flex-col justify-between space-y-5"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-[#D97706]">{clinic.category}</span>
                          <span className="text-slate-500 tabular-nums">
                            Sisa {clinic.remainingSeats} Kursi
                          </span>
                        </div>

                        <h3 className="font-poppins text-base font-bold text-[#0F172A] leading-snug">
                          {clinic.topic}
                        </h3>

                        <p className="text-xs text-slate-600 leading-relaxed">
                          {clinic.description}
                        </p>

                        <div className="pt-2 space-y-1.5 text-xs text-slate-700 border-t border-slate-100">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className="font-medium tabular-nums">
                              {clinic.dateLabel} · {clinic.timeLabel}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Video className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span>{clinic.platform}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span>
                              {clinic.speaker} ({clinic.speakerRole})
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleOpenClinicModal(clinic)}
                        className={`w-full py-2.5 px-4 text-xs font-semibold rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center gap-2 ${
                          isRegistered
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                            : 'bg-[#0F172A] hover:bg-[#1E293B] text-white'
                        }`}
                      >
                        {isRegistered ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                            <span>Terdaftar · Lihat Detail Zoom</span>
                          </>
                        ) : (
                          <span>Daftar Sesi</span>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 5. TENTANG S.A. CONSULTING ACADEMY & FAQ */}
          <section id="academy-about" className="py-16 sm:py-20 bg-[#F8FAFC] border-t border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* About Column */}
              <div className="lg:col-span-5 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D97706]">
                  Tentang Platform Edukasi
                </p>
                <h2 className="font-poppins text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight text-balance">
                  Bagian Resmi dari PT. Sinergi Anugrah Nusantara
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  S.A. Consulting Academy lahir dari praktik konsultasi legalitas dan perizinan bisnis di saconsulting.asia. Kami merangkum prosedur teknis OSS RBA, SIMBG, dan BPJPH ke dalam kurikulum aplikatif agar pelaku usaha, tim legal internal, dan konsultan pemula mampu menyiapkan berkas secara akurat sejak hari pertama.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-white border border-slate-200">
                    <p className="font-poppins text-2xl font-bold text-[#0F172A] tabular-nums">
                      175+
                    </p>
                    <p className="text-xs text-slate-600 mt-1">
                      Jenis layanan izin riil sebagai basis studi kasus
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white border border-slate-200">
                    <p className="font-poppins text-2xl font-bold text-[#D97706] tabular-nums">
                      2026
                    </p>
                    <p className="text-xs text-slate-600 mt-1">
                      Pembaruan regulasi OSS RBA, SIMBG & SIHALAL
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigateMainSite('home')}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F172A] hover:text-[#D97706] cursor-pointer"
                  >
                    <span>Kunjungi Website Utama PT. Sinergi Anugrah Nusantara (saconsulting.asia)</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* FAQ Accordion Column */}
              <div className="lg:col-span-7 space-y-4">
                <h3 className="font-poppins text-xl font-bold text-[#0F172A]">
                  Pertanyaan yang Sering Diajukan (FAQ)
                </h3>

                <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl bg-white overflow-hidden">
                  {ACADEMY_FAQS.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div key={idx}>
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <span className="font-poppins text-sm font-semibold text-[#0F172A]">
                            {faq.question}
                          </span>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed animate-fadeIn">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ACADEMY FOOTER */}
      <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800 py-12 text-xs print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5 space-y-3">
              <p className="font-poppins text-base font-bold text-white">
                S.A. Consulting Academy
              </p>
              <p className="text-slate-400 leading-relaxed max-w-sm">
                Platform edukasi & kursus online perizinan usaha resmi oleh PT. Sinergi Anugrah Nusantara. Belajar langsung dari studi kasus lapangan.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <p className="font-semibold text-white">Navigasi Academy</p>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveView('landing');
                      setTimeout(() => handleScrollToSection('academy-catalog'), 60);
                    }}
                    className="hover:text-white cursor-pointer"
                  >
                    Katalog Kelas
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveView('landing');
                      setTimeout(() => handleScrollToSection('academy-readiness'), 60);
                    }}
                    className="hover:text-white cursor-pointer"
                  >
                    Cek Kesiapan Izin
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveView('landing');
                      setTimeout(() => handleScrollToSection('academy-clinic'), 60);
                    }}
                    className="hover:text-white cursor-pointer"
                  >
                    Jadwal Live Clinic
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveView('dashboard')}
                    className="hover:text-[#F59E0B] cursor-pointer font-medium text-slate-300"
                  >
                    Dashboard Member
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5">
              <p className="font-semibold text-white">Kantor & Portal Utama</p>
              <p className="flex items-start gap-2 text-slate-400">
                <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                <span>Sentra Timur Residence S.03.03 G, Jakarta Timur & Jl. Cempaka I No.8 Cileungsi, Bogor</span>
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigateMainSite('home')}
                  className="px-3.5 py-2 rounded-lg bg-[#1E293B] hover:bg-slate-700 text-white font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#F59E0B]" />
                  <span>Kembali ke saconsulting.asia</span>
                </button>
                <a
                  href="https://saconsulting.asia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F59E0B] hover:underline inline-flex items-center gap-1"
                >
                  <span>saconsulting.asia</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-400">
            <p>© {new Date().getFullYear()} S.A. Consulting Academy · PT. Sinergi Anugrah Nusantara.</p>
            <p>WhatsApp CS: +62 812-9000-8892 · Email: sa.cons2020@gmail.com</p>
          </div>
        </div>
      </footer>

      {/* COURSE DETAIL & SYLLABUS MODAL */}
      {detailCourse && (
        <CourseDetailModal
          key={detailCourse.id}
          course={detailCourse}
          hasFullAccess={hasSubscription || lmsState.enrolledCourseIds.includes(detailCourse.id)}
          subscriptionConfig={subscriptionConfig}
          onClose={() => setDetailCourse(null)}
          onOpenSubscriptionModal={() => {
            setDetailCourse(null);
            setIsSubscriptionModalOpen(true);
          }}
          onGoToCoursePlayer={handleGoToCoursePlayer}
        />
      )}

      {/* SUBSCRIPTION CHECKOUT MODAL (MANDATORY GOOGLE REGISTRATION BEFORE PAYMENT) */}
      <SubscriptionModal
        isOpen={isSubscriptionModalOpen}
        config={subscriptionConfig}
        totalCoursesCount={courses.length}
        authUser={authUser}
        hasActiveSubscription={hasSubscription}
        onSignInGoogle={handleSignInGoogle}
        onClose={() => setIsSubscriptionModalOpen(false)}
        onSubscribeSuccess={handleSubscribeSuccess}
        onGoToDashboard={() => {
          setIsSubscriptionModalOpen(false);
          setActiveView('dashboard');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* LIVE CLINIC REGISTRATION MODAL */}
      {clinicModalTarget && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 print:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Pendaftaran Live Clinic"
        >
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-fadeIn">
            <div className="bg-[#0F172A] text-white px-5 py-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold text-[#F59E0B]">
                  {clinicModalTarget.dateLabel} · {clinicModalTarget.timeLabel}
                </p>
                <h3 className="font-poppins text-sm font-bold text-white">
                  Pendaftaran Sesi Live Clinic
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setClinicModalTarget(null)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
                aria-label="Tutup form pendaftaran sesi"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5">
              {clinicConfirmed ? (
                <div className="space-y-4 text-center py-3">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-poppins text-base font-bold text-[#0F172A]">
                      Kursi Anda Terkonfirmasi
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Anda terdaftar pada sesi <span className="font-semibold text-[#0F172A]">{clinicModalTarget.topic}</span>. Tautan Zoom Meeting: <span className="font-mono font-semibold text-[#0F172A]">zoom.us/j/884-2026-SAC</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setClinicModalTarget(null)}
                    className="w-full py-2.5 bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    Tutup Konfirmasi
                  </button>
                </div>
              ) : (
                <form onSubmit={handleClinicSubmit} className="space-y-3.5">
                  <p className="text-xs font-semibold text-[#0F172A] leading-snug">
                    {clinicModalTarget.topic}
                  </p>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      required
                      value={clinicForm.name}
                      onChange={(e) => setClinicForm({ ...clinicForm, name: e.target.value })}
                      placeholder="Contoh: Andi Wijaya"
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Email Aktif (untuk tautan Zoom)
                    </label>
                    <input
                      type="email"
                      required
                      value={clinicForm.email}
                      onChange={(e) => setClinicForm({ ...clinicForm, email: e.target.value })}
                      placeholder="nama@perusahaan.co.id"
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Nomor WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      value={clinicForm.whatsapp}
                      onChange={(e) => setClinicForm({ ...clinicForm, whatsapp: e.target.value })}
                      placeholder="0812xxxxxxxx"
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Pertanyaan / Kasus yang Ingin Dibahas (Opsional)
                    </label>
                    <textarea
                      rows={2}
                      value={clinicForm.question}
                      onChange={(e) => setClinicForm({ ...clinicForm, question: e.target.value })}
                      placeholder="Tuliskan kendala singkat agar dibahas mentor..."
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D97706]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    Konfirmasi Pendaftaran Sesi
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
