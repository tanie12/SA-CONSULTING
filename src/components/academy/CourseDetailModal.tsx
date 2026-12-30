import React, { useState } from 'react';
import {
  X,
  ChevronDown,
  ChevronUp,
  FileText,
  Clock,
  CheckCircle2,
  PlayCircle,
  BookOpen,
  ShieldCheck,
  ArrowRight,
  Lock,
  Sparkles,
} from 'lucide-react';
import { AcademyCourse, AcademySubscriptionConfig } from '../../types';
import { formatIdr, getCourseTotalLessons } from '../../data/academyData';

interface CourseDetailModalProps {
  course: AcademyCourse | null;
  hasFullAccess: boolean;
  subscriptionConfig: AcademySubscriptionConfig;
  onClose: () => void;
  onOpenSubscriptionModal: () => void;
  onGoToCoursePlayer: (courseId: string, lessonId?: string) => void;
}

type DetailTab = 'silabus' | 'template' | 'regulasi';

export const CourseDetailModal: React.FC<CourseDetailModalProps> = ({
  course,
  hasFullAccess,
  subscriptionConfig,
  onClose,
  onOpenSubscriptionModal,
  onGoToCoursePlayer,
}) => {
  const [activeTab, setActiveTab] = useState<DetailTab>('silabus');
  const [openChapterIds, setOpenChapterIds] = useState<string[]>([]);
  const [imgFailed, setImgFailed] = useState(false);

  if (!course) return null;

  const totalLessons = getCourseTotalLessons(course);
  const freeLessons = course.chapters
    .flatMap((ch) => ch.lessons)
    .filter((l) => Boolean(l.isFreePreview));
  const firstFreeLesson = subscriptionConfig.freeModeEnabled ? freeLessons[0] : undefined;

  const effectiveOpenChapters =
    openChapterIds.length > 0 ? openChapterIds : [course.chapters[0]?.id].filter(Boolean);

  const toggleChapter = (chapterId: string) => {
    setOpenChapterIds((prev) => {
      const current = prev.length > 0 ? prev : [course.chapters[0]?.id].filter(Boolean);
      return current.includes(chapterId)
        ? current.filter((id) => id !== chapterId)
        : [...current, chapterId];
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto print:hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-detail-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl animate-fadeIn">
        {/* Modal Header */}
        <div className="bg-[#0F172A] text-white px-6 py-4 flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#F59E0B] truncate">
              {course.category} · {course.badge}
            </p>
            <h2
              id="course-detail-title"
              className="font-poppins text-base sm:text-lg font-bold text-white truncate"
            >
              {course.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            aria-label="Tutup jendela detail kelas"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-5">
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                {!imgFailed ? (
                  <img
                    src={course.coverImage}
                    alt={course.title}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-slate-900 text-white p-5 flex flex-col justify-end">
                    <BookOpen className="w-8 h-8 text-[#F59E0B] mb-2" />
                    <p className="font-poppins font-bold text-sm">{course.title}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="md:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-[#D97706]">{course.level}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{totalLessons} Modul Video</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{course.totalDuration}</span>
                {subscriptionConfig.freeModeEnabled && freeLessons.length > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-emerald-700">
                      {freeLessons.length} Video Mode Free
                    </span>
                  </>
                )}
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">{course.subtitle}</p>

              <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200">
                <p className="text-xs font-bold text-[#0F172A]">{course.instructor.name}</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  {course.instructor.role} · {course.instructor.credentials}
                </p>
              </div>

              <ul className="space-y-1.5">
                {course.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Navigation Tabs inside Detail */}
          <div className="border-b border-slate-200 flex items-center gap-2 overflow-x-auto">
            {[
              { id: 'silabus' as DetailTab, label: `Silabus Kelas (${course.chapters.length} Bab)` },
              { id: 'template' as DetailTab, label: `Bank Template (${course.templates.length} File)` },
              { id: 'regulasi' as DetailTab, label: `Log Update Regulasi (${course.regulationUpdates.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                  activeTab === tab.id
                    ? 'border-[#D97706] text-[#0F172A]'
                    : 'border-transparent text-slate-500 hover:text-[#0F172A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab 1: Silabus Accordion */}
          {activeTab === 'silabus' && (
            <div className="space-y-3">
              {course.chapters.map((chapter) => {
                const isOpen = effectiveOpenChapters.includes(chapter.id);
                return (
                  <div
                    key={chapter.id}
                    className="border border-slate-200 rounded-xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleChapter(chapter.id)}
                      className="w-full px-4 py-3.5 bg-[#F8FAFC] hover:bg-slate-100 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div>
                        <p className="font-poppins text-sm font-semibold text-[#0F172A]">
                          {chapter.title}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                          {chapter.lessons.length} Pelajaran
                        </p>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="divide-y divide-slate-100 bg-white">
                        {chapter.lessons.map((lesson, idx) => {
                          const canPlayFree =
                            subscriptionConfig.freeModeEnabled && Boolean(lesson.isFreePreview);
                          const unlocked = hasFullAccess || canPlayFree;
                          return (
                            <div
                              key={lesson.id}
                              className="px-4 py-3 flex items-center justify-between gap-4 text-xs"
                            >
                              <div className="flex items-start gap-2.5 min-w-0">
                                {unlocked ? (
                                  <PlayCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                ) : (
                                  <Lock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                                )}
                                <div>
                                  <p className="font-medium text-slate-800">
                                    {idx + 1}. {lesson.title}
                                  </p>
                                  {canPlayFree && !hasFullAccess && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        onClose();
                                        onGoToCoursePlayer(course.id, lesson.id);
                                      }}
                                      className="mt-1 text-[11px] font-semibold text-emerald-700 hover:underline cursor-pointer"
                                    >
                                      Video Gratis (Mode Free) — Klik untuk Tonton
                                    </button>
                                  )}
                                  {!unlocked && (
                                    <span className="text-[11px] text-slate-500">
                                      Khusus Member Subscription
                                    </span>
                                  )}
                                </div>
                              </div>
                              <span className="text-slate-500 tabular-nums shrink-0 flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                {lesson.duration}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Tab 2: Bank Template Dokumen */}
          {activeTab === 'template' && (
            <div className="space-y-3">
              <p className="text-xs text-slate-600">
                Seluruh file kerja di bawah ini dapat diunduh langsung dari Ruang Belajar dengan status Member Subscription aktif.
              </p>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl">
                {course.templates.map((tpl) => (
                  <div key={tpl.id} className="p-4 flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-200 text-[#B45309] flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#0F172A]">{tpl.name}</p>
                        <p className="text-xs text-slate-600 mt-0.5">{tpl.description}</p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-slate-500 whitespace-nowrap tabular-nums shrink-0">
                      {tpl.fileType} · {tpl.size}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Log Update Regulasi */}
          {activeTab === 'regulasi' && (
            <div className="space-y-3">
              {course.regulationUpdates.map((upd, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-1.5"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-bold text-[#D97706]">{upd.quarter}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-500">{upd.date}</span>
                  </div>
                  <h4 className="font-poppins text-sm font-semibold text-[#0F172A]">
                    {upd.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{upd.summary}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sticky Modal Footer */}
        <div className="px-6 py-4 bg-[#F8FAFC] border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs text-slate-500">
              {hasFullAccess
                ? 'Akses Kelas Aktif di Akun Anda'
                : `${subscriptionConfig.planName} (${subscriptionConfig.billingLabel})`}
            </p>
            <div className="flex items-baseline gap-2.5">
              <span className="font-poppins text-xl font-bold text-[#0F172A] tabular-nums">
                {formatIdr(subscriptionConfig.price)}
              </span>
              {subscriptionConfig.originalPrice && subscriptionConfig.originalPrice > subscriptionConfig.price && (
                <span className="text-xs text-slate-400 line-through tabular-nums">
                  {formatIdr(subscriptionConfig.originalPrice)}
                </span>
              )}
              <span className="text-[11px] font-semibold text-[#D97706]">
                · Akses Semua Kelas
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
            {firstFreeLesson && !hasFullAccess && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToCoursePlayer(course.id, firstFreeLesson.id);
                }}
                className="px-4 py-2.5 bg-white hover:bg-slate-100 border border-slate-300 text-[#0F172A] text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <PlayCircle className="w-4 h-4 text-emerald-600" />
                <span>Tonton Video Gratis</span>
              </button>
            )}

            {hasFullAccess ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToCoursePlayer(course.id);
                }}
                className="px-6 py-3 bg-[#0F172A] hover:bg-[#1E293B] text-white text-sm font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
                <span>Masuk ke Ruang Belajar</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSubscriptionModal();
                }}
                className="px-6 py-3 bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4" />
                <span>Berlangganan Semua Kelas</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
