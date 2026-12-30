import React, { useState } from 'react';
import type { User } from 'firebase/auth';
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
  QrCode,
  Building2,
  Wallet,
  ArrowLeft,
  ArrowRight,
  LockOpen,
  LogIn,
} from 'lucide-react';
import { AcademyCourse } from '../../types';
import { formatIdr, getCourseTotalLessons } from '../../data/academyData';

interface CourseDetailModalProps {
  course: AcademyCourse | null;
  isEnrolled: boolean;
  authUser?: User | null;
  onSignInGoogle?: () => Promise<void>;
  onClose: () => void;
  onPurchaseSuccess: (courseId: string, paymentMethod: string) => void;
  onGoToCoursePlayer: (courseId: string) => void;
}

type DetailTab = 'silabus' | 'template' | 'regulasi';
type CheckoutStep = 'detail' | 'checkout' | 'success';
type PaymentGroup = 'QRIS' | 'Virtual Account' | 'E-Wallet';

const VA_BANKS = ['BCA Virtual Account', 'Mandiri Virtual Account', 'BNI Virtual Account', 'BRI Virtual Account'];
const EWALLETS = ['GoPay', 'OVO', 'DANA'];

export const CourseDetailModal: React.FC<CourseDetailModalProps> = ({
  course,
  isEnrolled,
  authUser,
  onSignInGoogle,
  onClose,
  onPurchaseSuccess,
  onGoToCoursePlayer,
}) => {
  const [activeTab, setActiveTab] = useState<DetailTab>('silabus');
  const [openChapterIds, setOpenChapterIds] = useState<string[]>([]);
  const [checkoutStep, setCheckoutStep] = useState<CheckoutStep>('detail');
  const [paymentGroup, setPaymentGroup] = useState<PaymentGroup>('QRIS');
  const [selectedVa, setSelectedVa] = useState<string>(VA_BANKS[0]);
  const [selectedWallet, setSelectedWallet] = useState<string>(EWALLETS[0]);
  const [imgFailed, setImgFailed] = useState(false);

  if (!course) return null;

  const totalLessons = getCourseTotalLessons(course);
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

  const getSelectedPaymentLabel = (): string => {
    if (paymentGroup === 'QRIS') return 'QRIS Instan';
    if (paymentGroup === 'Virtual Account') return selectedVa;
    return `E-Wallet (${selectedWallet})`;
  };

  const handleConfirmSimulatedPayment = () => {
    const methodLabel = getSelectedPaymentLabel();
    onPurchaseSuccess(course.id, methodLabel);
    setCheckoutStep('success');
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
              {checkoutStep === 'detail'
                ? course.title
                : checkoutStep === 'checkout'
                ? 'Checkout Pendaftaran Kelas'
                : 'Pembayaran Berhasil Dikonfirmasi'}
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
          {/* VIEW 1: DETAIL SILABUS */}
          {checkoutStep === 'detail' && (
            <>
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
                    <span aria-hidden="true">·</span>
                    <span>Akses Seumur Hidup</span>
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
                            {chapter.lessons.map((lesson, idx) => (
                              <div
                                key={lesson.id}
                                className="px-4 py-3 flex items-center justify-between gap-4 text-xs"
                              >
                                <div className="flex items-start gap-2.5 min-w-0">
                                  <PlayCircle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                                  <div>
                                    <p className="font-medium text-slate-800">
                                      {idx + 1}. {lesson.title}
                                    </p>
                                    {lesson.isFreePreview && (
                                      <span className="text-[11px] font-semibold text-emerald-700">
                                        Materi Pengantar Terbuka
                                      </span>
                                    )}
                                  </div>
                                </div>
                                <span className="text-slate-500 tabular-nums shrink-0 flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5" />
                                  {lesson.duration}
                                </span>
                              </div>
                            ))}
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
                    Seluruh file kerja di bawah ini dapat diunduh langsung dari halaman belajar setelah kelas aktif di Dashboard Member Anda.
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
            </>
          )}

          {/* VIEW 2: SIMULASI CHECKOUT PEMBAYARAN INDONESIA */}
          {checkoutStep === 'checkout' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 animate-fadeIn">
              <div className="md:col-span-7 space-y-5">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('detail')}
                  className="text-xs font-semibold text-slate-600 hover:text-[#0F172A] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Kembali ke Silabus Kelas</span>
                </button>

                <div>
                  <h3 className="font-poppins text-base font-bold text-[#0F172A]">
                    Pilih Metode Pembayaran
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Mendukung pembayaran lokal Indonesia untuk aktivasi akses kelas secara instan.
                  </p>
                </div>

                {/* Payment Method Groups */}
                <div className="space-y-3">
                  {/* Option 1: QRIS */}
                  <div
                    onClick={() => setPaymentGroup('QRIS')}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      paymentGroup === 'QRIS'
                        ? 'border-[#0F172A] bg-slate-50 ring-1 ring-[#0F172A]'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <QrCode className="w-5 h-5 text-[#D97706]" />
                        <div>
                          <p className="text-sm font-bold text-[#0F172A]">QRIS Instan</p>
                          <p className="text-xs text-slate-500">
                            Scan dari aplikasi m-Banking atau E-Wallet mana saja
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-[#D97706]">Otomatis</span>
                    </div>
                  </div>

                  {/* Option 2: Virtual Account */}
                  <div
                    onClick={() => setPaymentGroup('Virtual Account')}
                    className={`p-4 rounded-xl border cursor-pointer transition-all space-y-3 ${
                      paymentGroup === 'Virtual Account'
                        ? 'border-[#0F172A] bg-slate-50 ring-1 ring-[#0F172A]'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Building2 className="w-5 h-5 text-[#0F172A]" />
                      <div>
                        <p className="text-sm font-bold text-[#0F172A]">Virtual Account Bank</p>
                        <p className="text-xs text-slate-500">BCA, Mandiri, BNI, BRI</p>
                      </div>
                    </div>

                    {paymentGroup === 'Virtual Account' && (
                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200">
                        {VA_BANKS.map((bank) => (
                          <button
                            key={bank}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedVa(bank);
                            }}
                            className={`px-3 py-2 text-xs font-semibold rounded-lg border text-left cursor-pointer transition-colors ${
                              selectedVa === bank
                                ? 'bg-[#0F172A] text-white border-[#0F172A]'
                                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            {bank.replace(' Virtual Account', ' VA')}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Option 3: E-Wallet */}
                  <div
                    onClick={() => setPaymentGroup('E-Wallet')}
                    className={`p-4 rounded-xl border cursor-pointer transition-all space-y-3 ${
                      paymentGroup === 'E-Wallet'
                        ? 'border-[#0F172A] bg-slate-50 ring-1 ring-[#0F172A]'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Wallet className="w-5 h-5 text-emerald-700" />
                      <div>
                        <p className="text-sm font-bold text-[#0F172A]">E-Wallet</p>
                        <p className="text-xs text-slate-500">GoPay, OVO, DANA</p>
                      </div>
                    </div>

                    {paymentGroup === 'E-Wallet' && (
                      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-200">
                        {EWALLETS.map((wallet) => (
                          <button
                            key={wallet}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedWallet(wallet);
                            }}
                            className={`px-3 py-2 text-xs font-semibold rounded-lg border text-center cursor-pointer transition-colors ${
                              selectedWallet === wallet
                                ? 'bg-[#0F172A] text-white border-[#0F172A]'
                                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            {wallet}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Order Summary & Simulated Payment Trigger */}
              <div className="md:col-span-5">
                <div className="p-5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-4">
                  <h4 className="font-poppins text-sm font-bold text-[#0F172A]">
                    Ringkasan Pembelian
                  </h4>

                  <div className="space-y-2 pb-4 border-b border-slate-200 text-xs">
                    <p className="font-semibold text-[#0F172A] leading-snug">{course.title}</p>
                    <p className="text-slate-500">
                      {totalLessons} Modul Video · Bank Template · E-Certificate
                    </p>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span>Harga Kelas</span>
                      <span className="tabular-nums font-medium">{formatIdr(course.price)}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Metode Dipilih</span>
                      <span className="font-semibold text-[#0F172A]">{getSelectedPaymentLabel()}</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-[#0F172A] pt-3 border-t border-slate-200">
                      <span>Total Tagihan</span>
                      <span className="font-poppins text-lg text-[#D97706] tabular-nums">
                        {formatIdr(course.price)}
                      </span>
                    </div>
                  </div>

                  {/* Account Sync Notice */}
                  {authUser ? (
                    <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
                      Akses kelas akan tersimpan permanen ke akun Google{' '}
                      <span className="font-semibold">{authUser.email}</span>.
                    </div>
                  ) : (
                    onSignInGoogle && (
                      <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs space-y-2">
                        <p className="text-slate-700 leading-relaxed">
                          Ingin akses kelas & E-Certificate tersimpan di akun Anda? Daftar / masuk dengan Google sebelum membayar:
                        </p>
                        <button
                          type="button"
                          onClick={onSignInGoogle}
                          className="w-full py-2 px-3 bg-white hover:bg-slate-50 border border-slate-300 text-[#0F172A] text-xs font-semibold rounded-lg inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <LogIn className="w-3.5 h-3.5 text-[#D97706]" />
                          <span>Daftar / Masuk Akun Google</span>
                        </button>
                      </div>
                    )
                  )}

                  {/* Simulated Payment Preview Info */}
                  <div className="p-3 rounded-lg bg-white border border-slate-200 text-xs space-y-1">
                    <p className="font-semibold text-[#0F172A]">
                      {paymentGroup === 'QRIS'
                        ? 'Kode Referensi QRIS: SAC-QR-202604'
                        : paymentGroup === 'Virtual Account'
                        ? `Nomor ${selectedVa}: 8801 0812 9000 8892`
                        : `Akun ${selectedWallet}: 0812-9000-8892 (S.A. Academy)`}
                    </p>
                    <p className="text-slate-500">
                      Klik tombol di bawah untuk menguji aktivasi kelas instan tanpa transfer riil.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleConfirmSimulatedPayment}
                    className="w-full py-3 px-4 bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    <LockOpen className="w-4 h-4" />
                    <span>Bayar Sekarang (Simulasi Lunas)</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* VIEW 3: SUCCESS STATE */}
          {checkoutStep === 'success' && (
            <div className="py-8 max-w-lg mx-auto text-center space-y-5 animate-fadeIn">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  Akses Kelas Terbuka
                </p>
                <h3 className="font-poppins text-2xl font-bold text-[#0F172A]">
                  Selamat Belajar di S.A. Consulting Academy
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Kelas <span className="font-semibold text-[#0F172A]">{course.title}</span> telah berhasil ditambahkan ke Dashboard Member Anda melalui metode{' '}
                  <span className="font-semibold text-[#0F172A]">{getSelectedPaymentLabel()}</span>.
                </p>
              </div>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onGoToCoursePlayer(course.id);
                  }}
                  className="w-full sm:w-auto px-6 py-3 bg-[#0F172A] hover:bg-[#1E293B] text-white text-sm font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Mulai Belajar Sekarang</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-lg cursor-pointer"
                >
                  Kembali ke Katalog
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Modal Footer when in Detail view */}
        {checkoutStep === 'detail' && (
          <div className="px-6 py-4 bg-[#F8FAFC] border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0">
            <div>
              <p className="text-xs text-slate-500">Investasi Belajar Sekali Bayar</p>
              <div className="flex items-baseline gap-2.5">
                <span className="font-poppins text-xl font-bold text-[#0F172A] tabular-nums">
                  {formatIdr(course.price)}
                </span>
                {course.originalPrice && (
                  <span className="text-xs text-slate-400 line-through tabular-nums">
                    {formatIdr(course.originalPrice)}
                  </span>
                )}
              </div>
            </div>

            {isEnrolled ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToCoursePlayer(course.id);
                }}
                className="w-full sm:w-auto px-6 py-3 bg-[#0F172A] hover:bg-[#1E293B] text-white text-sm font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
                <span>Masuk ke Ruang Belajar</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setCheckoutStep('checkout')}
                className="w-full sm:w-auto px-6 py-3 bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>Beli Kelas Sekarang</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
