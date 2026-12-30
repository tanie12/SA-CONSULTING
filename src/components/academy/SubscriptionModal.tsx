import React, { useState } from 'react';
import type { User } from 'firebase/auth';
import {
  X,
  CheckCircle2,
  ShieldCheck,
  QrCode,
  Building2,
  Wallet,
  ArrowRight,
  LockOpen,
  LogIn,
  Sparkles,
} from 'lucide-react';
import { AcademySubscriptionConfig } from '../../types';
import { formatIdr } from '../../data/academyData';

interface SubscriptionModalProps {
  isOpen: boolean;
  config: AcademySubscriptionConfig;
  totalCoursesCount: number;
  authUser: User | null;
  hasActiveSubscription: boolean;
  onSignInGoogle: () => Promise<void>;
  onClose: () => void;
  onSubscribeSuccess: (paymentMethod: string) => void;
  onGoToDashboard: () => void;
}

type PaymentGroup = 'QRIS' | 'Virtual Account' | 'E-Wallet';

const VA_BANKS = [
  'BCA Virtual Account',
  'Mandiri Virtual Account',
  'BNI Virtual Account',
  'BRI Virtual Account',
];
const EWALLETS = ['GoPay', 'OVO', 'DANA'];

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  isOpen,
  config,
  totalCoursesCount,
  authUser,
  hasActiveSubscription,
  onSignInGoogle,
  onClose,
  onSubscribeSuccess,
  onGoToDashboard,
}) => {
  const [paymentGroup, setPaymentGroup] = useState<PaymentGroup>('QRIS');
  const [selectedVa, setSelectedVa] = useState<string>(VA_BANKS[0]);
  const [selectedWallet, setSelectedWallet] = useState<string>(EWALLETS[0]);
  const [authLoading, setAuthLoading] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  if (!isOpen) return null;

  const getSelectedPaymentLabel = (): string => {
    if (paymentGroup === 'QRIS') return 'QRIS Instan';
    if (paymentGroup === 'Virtual Account') return selectedVa;
    return `E-Wallet (${selectedWallet})`;
  };

  const handleGoogleRegister = async () => {
    setAuthLoading(true);
    try {
      await onSignInGoogle();
    } finally {
      setAuthLoading(false);
    }
  };

  const handleConfirmPayment = () => {
    if (!authUser) return;
    onSubscribeSuccess(getSelectedPaymentLabel());
    setIsCompleted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto print:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Aktivasi Subscription Academy"
    >
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl animate-fadeIn">
        {/* Header */}
        <div className="bg-[#0F172A] text-white px-6 py-4 flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#F59E0B]">
              {config.badge} · S.A. Consulting Academy
            </p>
            <h2 className="font-poppins text-base sm:text-lg font-bold truncate">
              {isCompleted
                ? 'Subscription Aktif — Semua Kelas Terbuka'
                : !authUser
                ? 'Registrasi Akun Google Sebelum Pembayaran'
                : `Aktivasi ${config.planName}`}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer shrink-0"
            aria-label="Tutup jendela berlangganan"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {/* ALREADY SUBSCRIBED STATE (before paying again) */}
          {hasActiveSubscription && !isCompleted ? (
            <div className="py-8 max-w-md mx-auto text-center space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="font-poppins text-xl font-bold text-[#0F172A]">
                  Akun Anda Sudah Berstatus Subscription Aktif
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Seluruh kelas ({totalCoursesCount} kelas), modul video, Bank Template, dan E-Certificate sudah terbuka penuh untuk akun{' '}
                  <span className="font-semibold text-[#0F172A]">{authUser?.email}</span>.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToDashboard();
                }}
                className="px-6 py-3 bg-[#0F172A] hover:bg-[#1E293B] text-white text-sm font-semibold rounded-xl inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Masuk ke Ruang Belajar</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : isCompleted ? (
            /* PAYMENT SUCCESS */
            <div className="py-8 max-w-lg mx-auto text-center space-y-5 animate-fadeIn">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  Subscription Berhasil Diaktifkan
                </p>
                <h3 className="font-poppins text-2xl font-bold text-[#0F172A]">
                  Semua Kelas Academy Kini Terbuka
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Paket <span className="font-semibold text-[#0F172A]">{config.planName}</span> telah aktif untuk akun{' '}
                  <span className="font-semibold text-[#0F172A]">{authUser?.email}</span> melalui metode{' '}
                  <span className="font-semibold text-[#0F172A]">{getSelectedPaymentLabel()}</span>.
                </p>
              </div>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onGoToDashboard();
                  }}
                  className="w-full sm:w-auto px-6 py-3 bg-[#0F172A] hover:bg-[#1E293B] text-white text-sm font-semibold rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Mulai Belajar Semua Kelas</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-xl cursor-pointer"
                >
                  Tutup
                </button>
              </div>
            </div>
          ) : !authUser ? (
            /* STEP 1: MANDATORY GOOGLE REGISTRATION BEFORE PAYMENT */
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-7 space-y-5">
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#B45309]">
                    Langkah 1 dari 2 · Wajib Registrasi Akun
                  </p>
                  <h3 className="font-poppins text-base font-bold text-[#0F172A]">
                    Daftar atau Masuk dengan Akun Google Terlebih Dahulu
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Untuk berlangganan dan membuka akses seluruh kelas berbayar, Anda wajib mendaftarkan akun Google terlebih dahulu agar status Subscription, progres belajar, dan E-Certificate tersimpan resmi di akun Anda.
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-semibold text-[#0F172A]">
                    Keuntungan Paket {config.planName}:
                  </p>
                  <ul className="space-y-2">
                    {config.benefits.map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  disabled={authLoading}
                  onClick={handleGoogleRegister}
                  className="w-full py-3.5 px-5 bg-[#D97706] hover:bg-[#B45309] disabled:opacity-60 text-white text-sm font-semibold rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-xs"
                >
                  <LogIn className="w-4 h-4" />
                  <span>
                    {authLoading
                      ? 'Menghubungkan ke Google...'
                      : 'Daftar / Masuk dengan Google untuk Bayar'}
                  </span>
                </button>
              </div>

              <div className="md:col-span-5">
                <div className="p-5 rounded-2xl bg-[#0F172A] text-white space-y-4">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 text-[#F59E0B] text-[11px] font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>All-Access Subscription</span>
                  </div>
                  <div>
                    <p className="font-poppins text-base font-bold">{config.planName}</p>
                    <p className="text-xs text-slate-300 mt-1">{config.billingLabel}</p>
                  </div>
                  <div className="pt-3 border-t border-slate-800">
                    {config.originalPrice && config.originalPrice > config.price && (
                      <p className="text-xs text-slate-400 line-through tabular-nums">
                        {formatIdr(config.originalPrice)}
                      </p>
                    )}
                    <p className="font-poppins text-2xl font-bold text-[#F59E0B] tabular-nums">
                      {formatIdr(config.price)}
                    </p>
                    <p className="text-[11px] text-slate-300 mt-1">
                      Membuka {totalCoursesCount} kelas aktif beserta seluruh update materi 2026.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* STEP 2: PAYMENT METHOD SELECTION FOR AUTHENTICATED MEMBER */
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 animate-fadeIn">
              <div className="md:col-span-7 space-y-4">
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <p className="font-semibold text-emerald-900">Akun Terdaftar Siap Bayar</p>
                    <p className="text-emerald-800">{authUser.email}</p>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                </div>

                <div>
                  <h3 className="font-poppins text-base font-bold text-[#0F172A]">
                    Pilih Metode Pembayaran Subscription
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Pilih metode pembayaran lokal untuk mengaktifkan akses seluruh kelas secara instan.
                  </p>
                </div>

                <div className="space-y-3">
                  {/* QRIS */}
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
                          <p className="text-xs text-slate-500">m-Banking & semua dompet digital</p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-[#D97706]">Otomatis</span>
                    </div>
                  </div>

                  {/* Virtual Account */}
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

                  {/* E-Wallet */}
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

              <div className="md:col-span-5">
                <div className="p-5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-4">
                  <h4 className="font-poppins text-sm font-bold text-[#0F172A]">
                    Ringkasan Subscription
                  </h4>

                  <div className="space-y-1.5 pb-4 border-b border-slate-200 text-xs">
                    <p className="font-semibold text-[#0F172A]">{config.planName}</p>
                    <p className="text-slate-600">{config.billingLabel}</p>
                    <p className="text-slate-500">
                      Akses penuh ke {totalCoursesCount} kelas video, Bank Template & E-Certificate
                    </p>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span>Metode Dipilih</span>
                      <span className="font-semibold text-[#0F172A]">{getSelectedPaymentLabel()}</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-[#0F172A] pt-3 border-t border-slate-200">
                      <span>Total Bayar</span>
                      <span className="font-poppins text-lg text-[#D97706] tabular-nums">
                        {formatIdr(config.price)}
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-white border border-slate-200 text-[11px] text-slate-600 space-y-1">
                    <p className="font-semibold text-[#0F172A]">
                      {paymentGroup === 'QRIS'
                        ? 'Kode QRIS: SAC-SUB-2026'
                        : paymentGroup === 'Virtual Account'
                        ? `Nomor ${selectedVa}: 8801 0812 9000 8892`
                        : `Nomor ${selectedWallet}: 0812-9000-8892 (S.A. Academy)`}
                    </p>
                    <p>Klik tombol di bawah untuk mengonfirmasi aktivasi Subscription ke akun Google Anda.</p>
                  </div>

                  <button
                    type="button"
                    onClick={handleConfirmPayment}
                    className="w-full py-3 px-4 bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    <LockOpen className="w-4 h-4" />
                    <span>Bayar Sekarang (Aktivasi Pro)</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
