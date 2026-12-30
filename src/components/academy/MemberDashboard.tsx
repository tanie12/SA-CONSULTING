import React, { useState, useEffect } from 'react';
import type { User } from 'firebase/auth';
import {
  Play,
  Pause,
  CheckSquare,
  Square,
  Award,
  FileText,
  Download,
  BookOpen,
  Scale,
  Clock,
  ChevronRight,
  CheckCircle2,
  LogIn,
  LogOut,
  ShieldCheck,
  CloudCheck,
  Lock,
  Sparkles,
} from 'lucide-react';
import {
  AcademyCourse,
  AcademyLmsState,
  AcademySubscriptionConfig,
  AcademyTemplateFile,
} from '../../types';
import {
  ACADEMY_COURSES,
  formatIdr,
  getCourseProgressPercent,
  getCourseTotalLessons,
  triggerSimulatedTemplateDownload,
} from '../../data/academyData';
import { CertificateModal } from './CertificateModal';

interface MemberDashboardProps {
  courses?: AcademyCourse[];
  lmsState: AcademyLmsState;
  subscriptionConfig: AcademySubscriptionConfig;
  hasSubscription: boolean;
  authUser: User | null;
  isAdmin: boolean;
  isSyncingCloud: boolean;
  onSignInGoogle: () => Promise<void>;
  onSignOutGoogle: () => Promise<void>;
  onOpenAdminPanel: () => void;
  onOpenSubscriptionModal: () => void;
  onSelectCourse: (courseId: string) => void;
  onSelectLesson: (courseId: string, lessonId: string) => void;
  onToggleLessonComplete: (courseId: string, lessonId: string) => void;
  onUpdateParticipantName: (name: string) => void;
  onBrowseCatalog: () => void;
}

type PlayerTab = 'ringkasan' | 'template' | 'regulasi';

export const MemberDashboard: React.FC<MemberDashboardProps> = ({
  courses = ACADEMY_COURSES,
  lmsState,
  subscriptionConfig,
  hasSubscription,
  authUser,
  isAdmin,
  isSyncingCloud,
  onSignInGoogle,
  onSignOutGoogle,
  onOpenAdminPanel,
  onOpenSubscriptionModal,
  onSelectCourse,
  onSelectLesson,
  onToggleLessonComplete,
  onUpdateParticipantName,
  onBrowseCatalog,
}) => {
  const [subView, setSubView] = useState<'overview' | 'player'>('player');
  const [playerTab, setPlayerTab] = useState<PlayerTab>('ringkasan');
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSeconds, setPlaybackSeconds] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<'1x' | '1.25x' | '1.5x'>('1x');
  const [certificateCourse, setCertificateCourse] = useState<AcademyCourse | null>(null);
  const [downloadFeedback, setDownloadFeedback] = useState<string | null>(null);

  const catalog = courses.length > 0 ? courses : ACADEMY_COURSES;

  const doesUserHaveCourseFullAccess = (courseId: string): boolean => {
    return hasSubscription || lmsState.enrolledCourseIds.includes(courseId);
  };

  const activeCourse =
    catalog.find((c) => c.id === lmsState.activeCourseId) || catalog[0];

  const hasCourseFullAccess = activeCourse
    ? doesUserHaveCourseFullAccess(activeCourse.id)
    : false;

  const allLessons = activeCourse ? activeCourse.chapters.flatMap((ch) => ch.lessons) : [];
  const defaultLessonForMode = hasCourseFullAccess
    ? allLessons[0]
    : (subscriptionConfig.freeModeEnabled
        ? allLessons.find((l) => l.isFreePreview)
        : undefined) || allLessons[0];

  const requestedLessonId = activeCourse
    ? lmsState.activeLessonByCourse[activeCourse.id]
    : undefined;
  const activeLesson =
    allLessons.find((l) => l.id === requestedLessonId) || defaultLessonForMode;
  const activeChapter = activeCourse?.chapters.find((ch) =>
    ch.lessons.some((l) => l.id === activeLesson?.id)
  );

  const isActiveLessonPlayable = Boolean(
    activeLesson &&
      (hasCourseFullAccess ||
        (subscriptionConfig.freeModeEnabled && Boolean(activeLesson.isFreePreview)))
  );

  const completedIdsForCourse = activeCourse
    ? lmsState.completedLessonIds[activeCourse.id] || []
    : [];
  const progressPercent = activeCourse
    ? getCourseProgressPercent(activeCourse, completedIdsForCourse)
    : 0;
  const totalLessons = activeCourse ? getCourseTotalLessons(activeCourse) : 0;
  const completedCount = allLessons.filter((l) =>
    completedIdsForCourse.includes(l.id)
  ).length;
  const isCourseCompleted = hasCourseFullAccess && progressPercent === 100;

  // Simulated video playback timer
  const simulatedTotalSec = 1800;
  useEffect(() => {
    if (!isPlaying || !isActiveLessonPlayable) return;
    const stepMs = playbackSpeed === '1.5x' ? 660 : playbackSpeed === '1.25x' ? 800 : 1000;
    const timer = window.setInterval(() => {
      setPlaybackSeconds((prev) => (prev >= simulatedTotalSec ? 0 : prev + 1));
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, isActiveLessonPlayable, playbackSpeed]);

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const handleLessonSwitch = (lessonId: string) => {
    if (!activeCourse) return;
    onSelectLesson(activeCourse.id, lessonId);
    setPlaybackSeconds(0);
    setIsPlaying(false);
  };

  const handleMarkAndNext = () => {
    if (!activeCourse || !activeLesson || !isActiveLessonPlayable) return;
    if (authUser && !completedIdsForCourse.includes(activeLesson.id)) {
      onToggleLessonComplete(activeCourse.id, activeLesson.id);
    }
    const idx = allLessons.findIndex((l) => l.id === activeLesson.id);
    if (idx >= 0 && idx < allLessons.length - 1) {
      handleLessonSwitch(allLessons[idx + 1].id);
    }
  };

  const handleDownloadFile = (file: AcademyTemplateFile) => {
    if (!activeCourse || !hasCourseFullAccess) return;
    triggerSimulatedTemplateDownload(file, activeCourse.title);
    setDownloadFeedback(`Berhasil mengunduh ${file.name}`);
    window.setTimeout(() => setDownloadFeedback(null), 3500);
  };

  const cycleSpeed = () => {
    setPlaybackSpeed((prev) => (prev === '1x' ? '1.25x' : prev === '1.25x' ? '1.5x' : '1x'));
  };

  const combinedTemplates = React.useMemo(() => {
    if (!activeCourse) return [];
    const map = new Map<string, AcademyTemplateFile>();
    (activeLesson?.templates || []).forEach((t) => map.set(t.id, t));
    activeCourse.templates.forEach((t) => {
      if (!map.has(t.id)) map.set(t.id, t);
    });
    return Array.from(map.values());
  }, [activeCourse, activeLesson]);

  const displayName = authUser
    ? lmsState.participantName || authUser.displayName || authUser.email || 'Member Academy'
    : 'Pengunjung Mode Free';

  const formattedExpiry = lmsState.subscriptionExpiresAt
    ? new Date(lmsState.subscriptionExpiresAt).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '';

  return (
    <div className="bg-[#F8FAFC] min-h-screen py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Dashboard Bar */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D97706]">
                  Dashboard Member · S.A. Consulting Academy
                </p>
                {hasSubscription ? (
                  <span className="px-2.5 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold">
                    Subscription Aktif{formattedExpiry ? ` · s/d ${formattedExpiry}` : ' · All-Access'}
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-bold">
                    Mode Free (Video Preview Terpilih)
                  </span>
                )}
              </div>

              <h1 className="font-poppins text-xl sm:text-2xl font-bold text-[#0F172A] mt-1">
                {authUser ? `Selamat Datang, ${displayName}` : 'Ruang Belajar S.A. Consulting Academy'}
              </h1>
              <p className="text-xs text-slate-600 mt-1">
                {authUser
                  ? hasSubscription
                    ? `Seluruh ${catalog.length} kelas terbuka penuh untuk akun ${authUser.email}`
                    : isSyncingCloud
                    ? 'Menyinkronkan progres akun Google...'
                    : `Akun ${authUser.email} aktif di Mode Free · Upgrade Subscription untuk akses seluruh ${catalog.length} kelas`
                  : 'Anda sedang melihat Mode Free. Daftar dengan akun Google untuk berlangganan dan membuka seluruh modul video, template dokumen, serta E-Certificate.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setSubView('player')}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    subView === 'player'
                      ? 'bg-white text-[#0F172A] shadow-2xs'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  Ruang Belajar
                </button>
                <button
                  type="button"
                  onClick={() => setSubView('overview')}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                    subView === 'overview'
                      ? 'bg-white text-[#0F172A] shadow-2xs'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  Daftar Kelas ({catalog.length})
                </button>
              </div>

              {!hasSubscription && (
                <button
                  type="button"
                  onClick={onOpenSubscriptionModal}
                  className="px-4 py-2 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Upgrade Subscription</span>
                </button>
              )}
            </div>
          </div>

          {/* Google Account Status & Admin Shortcut Bar */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {authUser ? (
              <div className="flex items-center gap-3 min-w-0">
                {authUser.photoURL ? (
                  <img
                    src={authUser.photoURL}
                    alt={displayName}
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-[#0F172A] text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {displayName.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#0F172A] truncate flex items-center gap-1.5">
                    <span>{authUser.email}</span>
                    <CloudCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {hasSubscription
                      ? `${subscriptionConfig.planName} aktif`
                      : 'Akun Google terhubung (Mode Free)'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-xs text-slate-600">
                Belum terdaftar? Klik <span className="font-semibold text-[#0F172A]">Daftar / Masuk dengan Google</span> untuk menyimpan progres belajar dan melanjutkan ke pembayaran Subscription.
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {isAdmin && (
                <button
                  type="button"
                  onClick={onOpenAdminPanel}
                  className="px-3.5 py-2 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-[#B45309] text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Buka Kolom Admin</span>
                </button>
              )}

              {authUser ? (
                <button
                  type="button"
                  onClick={onSignOutGoogle}
                  className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Keluar Google</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onSignInGoogle}
                  className="px-4 py-2 bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#F59E0B]" />
                  <span>Daftar / Masuk dengan Google</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* SUBVIEW 1: DAFTAR KELAS ACADEMY */}
        {subView === 'overview' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-poppins text-lg font-bold text-[#0F172A]">
                  Daftar Kelas Academy ({catalog.length})
                </h2>
                <p className="text-xs text-slate-600">
                  {hasSubscription
                    ? 'Seluruh kelas terbuka penuh melalui paket Subscription aktif Anda.'
                    : 'Mode Free membuka video berlabel Gratis. Berlangganan Subscription untuk membuka seluruh modul & E-Certificate.'}
                </p>
              </div>
              {!hasSubscription && (
                <button
                  type="button"
                  onClick={onOpenSubscriptionModal}
                  className="px-4 py-2 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold rounded-lg cursor-pointer"
                >
                  Berlangganan {formatIdr(subscriptionConfig.price)}
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {catalog.map((course) => {
                const courseUnlocked = doesUserHaveCourseFullAccess(course.id);
                const doneIds = lmsState.completedLessonIds[course.id] || [];
                const pct = getCourseProgressPercent(course, doneIds);
                const totalMod = getCourseTotalLessons(course);
                const freeModCount = course.chapters
                  .flatMap((c) => c.lessons)
                  .filter((l) => l.isFreePreview).length;
                const certReady = courseUnlocked && pct === 100;

                return (
                  <div
                    key={course.id}
                    className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[4/3] bg-slate-200 overflow-hidden relative">
                        <img
                          src={course.coverImage}
                          alt={course.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <span
                          className={`absolute top-3 left-3 px-2.5 py-1 rounded text-[11px] font-bold ${
                            courseUnlocked
                              ? 'bg-emerald-700 text-white'
                              : 'bg-slate-900/90 text-[#F59E0B]'
                          }`}
                        >
                          {courseUnlocked
                            ? 'Akses Penuh Terbuka'
                            : subscriptionConfig.freeModeEnabled && freeModCount > 0
                            ? `${freeModCount} Video Mode Free`
                            : 'Khusus Subscription'}
                        </span>
                      </div>
                      <div className="p-5 space-y-3">
                        <div className="text-xs text-slate-500 flex items-center gap-2 tabular-nums">
                          <span className="font-semibold text-[#D97706]">{course.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{totalMod} Modul</span>
                        </div>
                        <h3 className="font-poppins text-base font-bold text-[#0F172A] leading-snug">
                          {course.title}
                        </h3>

                        {courseUnlocked ? (
                          <div className="space-y-1.5 pt-1">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-slate-600 font-medium">Progres Belajar</span>
                              <span className="font-bold text-[#0F172A] tabular-nums">{pct}%</span>
                            </div>
                            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className={`h-full transition-all duration-300 ${
                                  certReady ? 'bg-emerald-600' : 'bg-[#D97706]'
                                }`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        ) : (
                          <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                            {course.subtitle}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-2 flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectCourse(course.id);
                          setSubView('player');
                        }}
                        className="w-full py-2.5 px-4 bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                      >
                        {courseUnlocked
                          ? pct === 0
                            ? 'Mulai Belajar'
                            : pct === 100
                            ? 'Ulangi Materi'
                            : 'Lanjut Belajar'
                          : freeModCount > 0 && subscriptionConfig.freeModeEnabled
                          ? 'Tonton Video Mode Free'
                          : 'Buka Pratinjau Kelas'}
                      </button>

                      {courseUnlocked ? (
                        <button
                          type="button"
                          disabled={!certReady}
                          onClick={() => setCertificateCourse(course)}
                          className={`w-full py-2.5 px-4 text-xs font-semibold rounded-lg border inline-flex items-center justify-center gap-1.5 transition-colors ${
                            certReady
                              ? 'bg-amber-50 border-[#D97706] text-[#B45309] hover:bg-amber-100 cursor-pointer'
                              : 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed'
                          }`}
                        >
                          <Award className="w-4 h-4" />
                          <span>
                            {certReady
                              ? 'Lihat & Unduh E-Certificate'
                              : 'E-Certificate (Selesaikan 100%)'}
                          </span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={onOpenSubscriptionModal}
                          className="w-full py-2.5 px-4 bg-amber-50 hover:bg-amber-100 border border-[#D97706] text-[#B45309] text-xs font-semibold rounded-lg inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Buka Semua Modul (Subscription)</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SUBVIEW 2: COURSE PLAYER */}
        {subView === 'player' && activeCourse && activeLesson && (
          <div className="space-y-6 animate-fadeIn">
            {/* Active Course Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {catalog.map((course) => {
                  const unlocked = doesUserHaveCourseFullAccess(course.id);
                  const pct = getCourseProgressPercent(
                    course,
                    lmsState.completedLessonIds[course.id] || []
                  );
                  const isCurrent = course.id === activeCourse.id;
                  return (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => {
                        onSelectCourse(course.id);
                        setIsPlaying(false);
                      }}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                        isCurrent
                          ? 'bg-[#0F172A] text-white border-[#0F172A]'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {course.title} {unlocked ? `(${pct}%)` : '· Free Preview'}
                    </button>
                  );
                })}
              </div>

              {hasCourseFullAccess ? (
                <button
                  type="button"
                  disabled={!isCourseCompleted}
                  onClick={() => setCertificateCourse(activeCourse)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                    isCourseCompleted
                      ? 'bg-[#D97706] hover:bg-[#B45309] text-white cursor-pointer shadow-xs'
                      : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <Award className="w-4 h-4" />
                  <span>
                    {isCourseCompleted
                      ? 'Lihat & Unduh E-Certificate'
                      : `E-Certificate Terkunci (${progressPercent}%)`}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenSubscriptionModal}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#D97706] hover:bg-[#B45309] text-white inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Berlangganan ({formatIdr(subscriptionConfig.price)})</span>
                </button>
              )}
            </div>

            {/* Main Two-Column Course Player Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left 8 Cols: 16:9 Video Player + 3 Tabs */}
              <div className="lg:col-span-8 space-y-6">
                {/* 16:9 Video Player or Locked Paywall */}
                <div className="bg-[#0F172A] rounded-2xl overflow-hidden border border-slate-800 shadow-sm">
                  <div className="relative aspect-video w-full overflow-hidden bg-[#0F172A]">
                    <img
                      src={activeCourse.coverImage}
                      alt={activeLesson.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-25"
                    />
                    {isActiveLessonPlayable ? (
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/60 to-[#0F172A]/40 flex flex-col justify-between p-5 sm:p-8">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-2 min-w-0">
                            {!hasCourseFullAccess && (
                              <span className="px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold shrink-0">
                                VIDEO MODE FREE
                              </span>
                            )}
                            <span className="text-xs font-semibold text-[#F59E0B] truncate">
                              {activeChapter?.title}
                            </span>
                          </div>
                          <span className="text-xs text-slate-300 tabular-nums shrink-0">
                            Durasi {activeLesson.duration}
                          </span>
                        </div>

                        <div className="my-auto text-center max-w-2xl mx-auto space-y-4">
                          <button
                            type="button"
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="w-16 h-16 rounded-full bg-[#D97706] hover:bg-[#F59E0B] text-white inline-flex items-center justify-center transition-transform hover:scale-105 cursor-pointer shadow-lg"
                            aria-label={isPlaying ? 'Jeda materi video' : 'Putar materi video'}
                          >
                            {isPlaying ? (
                              <Pause className="w-7 h-7 fill-white" />
                            ) : (
                              <Play className="w-7 h-7 fill-white ml-0.5" />
                            )}
                          </button>
                          <div>
                            <h2 className="font-poppins text-base sm:text-xl font-bold text-white leading-snug text-balance">
                              {activeLesson.title}
                            </h2>
                            <p className="text-xs text-slate-300 mt-1.5">
                              Pemateri: {activeCourse.instructor.name} · {activeCourse.instructor.role}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <input
                            type="range"
                            min={0}
                            max={simulatedTotalSec}
                            value={playbackSeconds}
                            onChange={(e) => setPlaybackSeconds(Number(e.target.value))}
                            aria-label="Timeline pemutaran video"
                            className="w-full accent-[#F59E0B] cursor-pointer h-1.5"
                          />
                          <div className="flex items-center justify-between text-xs text-slate-300 tabular-nums">
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => setIsPlaying(!isPlaying)}
                                className="font-semibold text-white hover:text-[#F59E0B] cursor-pointer"
                              >
                                {isPlaying ? 'Jeda' : 'Putar'}
                              </button>
                              <span>
                                {formatTimer(playbackSeconds)} / {activeLesson.duration}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={cycleSpeed}
                              className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold cursor-pointer"
                            >
                              Kecepatan {playbackSpeed}
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* LOCKED VIDEO OVERLAY IN FREE MODE */
                      <div className="absolute inset-0 bg-[#0F172A]/88 flex flex-col items-center justify-center p-6 text-center space-y-4">
                        <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/15 text-[#F59E0B] flex items-center justify-center">
                          <Lock className="w-7 h-7" />
                        </div>
                        <div className="max-w-md space-y-1.5">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#F59E0B]">
                            Materi Khusus Member Berbayar
                          </p>
                          <h2 className="font-poppins text-base sm:text-xl font-bold text-white leading-snug">
                            {activeLesson.title}
                          </h2>
                          <p className="text-xs text-slate-300 leading-relaxed">
                            {!authUser
                              ? 'Daftar dengan akun Google dan aktifkan Subscription untuk membuka video ini, seluruh kelas lain, Bank Template, dan E-Certificate.'
                              : `Berlangganan ${subscriptionConfig.planName} (${formatIdr(subscriptionConfig.price)}) untuk langsung membuka video ini dan seluruh kelas Academy.`}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-2.5">
                          <button
                            type="button"
                            onClick={onOpenSubscriptionModal}
                            className="px-5 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold rounded-xl inline-flex items-center gap-2 cursor-pointer"
                          >
                            <Sparkles className="w-4 h-4" />
                            <span>
                              {!authUser
                                ? 'Daftar Google & Berlangganan'
                                : 'Berlangganan Sekarang'}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={onBrowseCatalog}
                            className="px-4 py-2.5 bg-white/10 hover:bg-white/15 text-white text-xs font-semibold rounded-xl cursor-pointer"
                          >
                            Lihat Katalog
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Strip below Video */}
                {isActiveLessonPlayable && (
                  <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-xs text-slate-600">
                      {!authUser ? (
                        <span>
                          Masuk dengan Google agar progres belajar & sertifikat Anda tersimpan.
                        </span>
                      ) : completedIdsForCourse.includes(activeLesson.id) ? (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                          <CheckCircle2 className="w-4 h-4" />
                          Modul ini telah ditandai selesai
                        </span>
                      ) : (
                        <span>Tandai selesai untuk memperbarui progres kelulusan Anda.</span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={handleMarkAndNext}
                      className="px-4 py-2 bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold rounded-lg inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                    >
                      <span>{authUser ? 'Tandai Selesai & Lanjut' : 'Materi Berikutnya'}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* 3 Tabs Below Video */}
                <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                  <div className="border-b border-slate-200 flex items-center overflow-x-auto px-2">
                    {[
                      { id: 'ringkasan' as PlayerTab, label: 'Ringkasan Materi', icon: BookOpen },
                      {
                        id: 'template' as PlayerTab,
                        label: `Bank Template & Checklist (${combinedTemplates.length})`,
                        icon: FileText,
                      },
                      { id: 'regulasi' as PlayerTab, label: 'Update Regulasi', icon: Scale },
                    ].map((tab) => {
                      const Icon = tab.icon;
                      const active = playerTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setPlayerTab(tab.id)}
                          className={`px-4 py-3.5 text-xs font-semibold border-b-2 inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                            active
                              ? 'border-[#D97706] text-[#0F172A]'
                              : 'border-transparent text-slate-500 hover:text-[#0F172A]'
                          }`}
                        >
                          <Icon className={`w-4 h-4 ${active ? 'text-[#D97706]' : 'text-slate-400'}`} />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="p-6">
                    {/* Tab 1: Ringkasan Materi */}
                    {playerTab === 'ringkasan' && (
                      <div className="space-y-4">
                        <h3 className="font-poppins text-base font-bold text-[#0F172A]">
                          Poin Penting Modul: {activeLesson.title}
                        </h3>
                        {isActiveLessonPlayable ? (
                          <ul className="space-y-3">
                            {activeLesson.summaryPoints.map((point, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
                              >
                                <span className="w-6 h-6 rounded-md bg-slate-100 text-[#0F172A] text-xs font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                                  {idx + 1}
                                </span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <span>Ringkasan detail modul ini terbuka untuk Member Subscription.</span>
                            <button
                              type="button"
                              onClick={onOpenSubscriptionModal}
                              className="px-4 py-2 bg-[#D97706] text-white font-semibold rounded-lg cursor-pointer shrink-0"
                            >
                              Berlangganan
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Tab 2: Bank Template & Checklist */}
                    {playerTab === 'template' && (
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-poppins text-base font-bold text-[#0F172A]">
                            File Pendukung & Template Siap Pakai
                          </h3>
                          {downloadFeedback && (
                            <span className="text-xs font-semibold text-emerald-700">
                              {downloadFeedback}
                            </span>
                          )}
                        </div>

                        {!hasCourseFullAccess && (
                          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                            <div className="text-slate-700">
                              Unduhan file Bank Template & Checklist tersedia penuh untuk Member Subscription.
                            </div>
                            <button
                              type="button"
                              onClick={onOpenSubscriptionModal}
                              className="px-3.5 py-2 bg-[#D97706] text-white font-semibold rounded-lg cursor-pointer shrink-0"
                            >
                              Aktifkan Subscription
                            </button>
                          </div>
                        )}

                        <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl">
                          {combinedTemplates.map((tpl) => (
                            <div
                              key={tpl.id}
                              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            >
                              <div className="flex items-start gap-3">
                                <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-200 text-[#B45309] flex items-center justify-center shrink-0">
                                  <FileText className="w-4 h-4" />
                                </div>
                                <div>
                                  <p className="text-sm font-semibold text-[#0F172A]">{tpl.name}</p>
                                  <p className="text-xs text-slate-600 mt-0.5">
                                    {tpl.description} · {tpl.fileType} ({tpl.size})
                                  </p>
                                </div>
                              </div>

                              {hasCourseFullAccess ? (
                                <button
                                  type="button"
                                  onClick={() => handleDownloadFile(tpl)}
                                  className="px-3.5 py-2 bg-[#F8FAFC] hover:bg-[#0F172A] text-[#0F172A] hover:text-white border border-slate-200 text-xs font-semibold rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                                >
                                  <Download className="w-3.5 h-3.5" />
                                  <span>Unduh File</span>
                                </button>
                              ) : (
                                <span className="px-3 py-1.5 bg-slate-100 text-slate-500 text-xs font-semibold rounded-lg inline-flex items-center gap-1 shrink-0">
                                  <Lock className="w-3.5 h-3.5" />
                                  <span>Terkunci</span>
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tab 3: Update Regulasi */}
                    {playerTab === 'regulasi' && (
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1">
                          <p className="text-xs font-bold text-[#B45309]">
                            Catatan Pembaruan Regulasi Modul Ini
                          </p>
                          <p className="text-sm text-slate-800 leading-relaxed">
                            {activeLesson.regulationNote}
                          </p>
                        </div>

                        <div className="space-y-3 pt-2">
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                            Riwayat Update Regulasi Kelas
                          </h4>
                          {activeCourse.regulationUpdates.map((upd, idx) => (
                            <div
                              key={idx}
                              className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1"
                            >
                              <div className="text-xs text-slate-500 flex items-center gap-2">
                                <span className="font-bold text-[#D97706]">{upd.quarter}</span>
                                <span aria-hidden="true">·</span>
                                <span>{upd.date}</span>
                              </div>
                              <p className="font-poppins text-sm font-semibold text-[#0F172A]">
                                {upd.title}
                              </p>
                              <p className="text-xs text-slate-600 leading-relaxed">
                                {upd.summary}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right 4 Cols: Sidebar Daftar Modul & Progress */}
              <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl overflow-hidden lg:sticky lg:top-24">
                <div className="p-5 border-b border-slate-200 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-poppins text-sm font-bold text-[#0F172A]">
                      Daftar Modul Kelas
                    </h3>
                    <span className="text-xs font-bold text-[#D97706] tabular-nums">
                      {hasCourseFullAccess ? `${progressPercent}% Selesai` : 'Mode Free'}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        isCourseCompleted ? 'bg-emerald-600' : 'bg-[#D97706]'
                      }`}
                      style={{ width: `${hasCourseFullAccess ? progressPercent : 0}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-500 tabular-nums">
                    {hasCourseFullAccess
                      ? `${completedCount} dari ${totalLessons} pelajaran selesai`
                      : `${allLessons.filter((l) => l.isFreePreview).length} dari ${totalLessons} video terbuka gratis`}
                  </p>
                </div>

                {/* Chapter & Lesson List */}
                <div className="max-h-[540px] overflow-y-auto divide-y divide-slate-200">
                  {activeCourse.chapters.map((chapter) => (
                    <div key={chapter.id} className="bg-white">
                      <div className="px-4 py-3 bg-[#F8FAFC] border-b border-slate-100">
                        <p className="font-poppins text-xs font-bold text-[#0F172A]">
                          {chapter.title}
                        </p>
                      </div>
                      <div className="divide-y divide-slate-100">
                        {chapter.lessons.map((lesson) => {
                          const isActive = lesson.id === activeLesson.id;
                          const isDone = completedIdsForCourse.includes(lesson.id);
                          const isFreeLesson =
                            subscriptionConfig.freeModeEnabled && Boolean(lesson.isFreePreview);
                          const canWatch = hasCourseFullAccess || isFreeLesson;

                          return (
                            <div
                              key={lesson.id}
                              className={`p-3.5 flex items-start gap-3 transition-colors ${
                                isActive ? 'bg-amber-50/60' : 'hover:bg-slate-50'
                              }`}
                            >
                              {hasCourseFullAccess && authUser ? (
                                <button
                                  type="button"
                                  onClick={() => onToggleLessonComplete(activeCourse.id, lesson.id)}
                                  className="mt-0.5 shrink-0 cursor-pointer"
                                  title={isDone ? 'Batalkan status selesai' : 'Tandai selesai'}
                                  aria-label={`Tandai selesai: ${lesson.title}`}
                                >
                                  {isDone ? (
                                    <CheckSquare className="w-4 h-4 text-emerald-600" />
                                  ) : (
                                    <Square className="w-4 h-4 text-slate-400 hover:text-[#D97706]" />
                                  )}
                                </button>
                              ) : (
                                <span className="mt-0.5 shrink-0">
                                  {canWatch ? (
                                    <Play className="w-4 h-4 text-emerald-600" />
                                  ) : (
                                    <Lock className="w-4 h-4 text-slate-400" />
                                  )}
                                </span>
                              )}

                              <button
                                type="button"
                                onClick={() => handleLessonSwitch(lesson.id)}
                                className="flex-1 text-left cursor-pointer min-w-0"
                              >
                                <p
                                  className={`text-xs leading-snug ${
                                    isActive
                                      ? 'font-bold text-[#0F172A]'
                                      : canWatch
                                      ? 'font-medium text-slate-800'
                                      : 'font-medium text-slate-500'
                                  }`}
                                >
                                  {lesson.title}
                                </p>
                                <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-1 tabular-nums">
                                  <span className="inline-flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {lesson.duration}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  {hasCourseFullAccess ? (
                                    <span className={isDone ? 'text-emerald-700 font-semibold' : ''}>
                                      {isDone ? 'Selesai' : 'Terbuka'}
                                    </span>
                                  ) : isFreeLesson ? (
                                    <span className="text-emerald-700 font-semibold">
                                      Gratis (Mode Free)
                                    </span>
                                  ) : (
                                    <span>Subscription</span>
                                  )}
                                </div>
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Certificate Footer inside Sidebar */}
                <div className="p-4 bg-[#F8FAFC] border-t border-slate-200 space-y-2.5">
                  {hasCourseFullAccess ? (
                    <button
                      type="button"
                      disabled={!isCourseCompleted}
                      onClick={() => setCertificateCourse(activeCourse)}
                      className={`w-full py-2.5 px-4 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
                        isCourseCompleted
                          ? 'bg-[#D97706] hover:bg-[#B45309] text-white cursor-pointer'
                          : 'bg-white border border-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <Award className="w-4 h-4" />
                      <span>
                        {isCourseCompleted
                          ? 'Lihat & Unduh E-Certificate'
                          : `E-Certificate (${progressPercent}% / 100%)`}
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenSubscriptionModal}
                      className="w-full py-2.5 px-4 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold rounded-lg inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Buka Semua Kelas & Sertifikat</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setSubView('overview')}
                    className="w-full py-2 text-xs font-medium text-slate-600 hover:text-[#0F172A] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Lihat Semua Kelas ({catalog.length})</span>
                  </button>
                </div>
              </aside>
            </div>
          </div>
        )}
      </div>

      {/* E-Certificate Modal */}
      <CertificateModal
        course={certificateCourse}
        participantName={displayName}
        onChangeParticipantName={onUpdateParticipantName}
        onClose={() => setCertificateCourse(null)}
      />
    </div>
  );
};
