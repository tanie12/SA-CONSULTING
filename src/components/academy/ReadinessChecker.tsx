import React, { useState } from 'react';
import {
  CheckSquare,
  Square,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { ACADEMY_COURSES, formatIdr } from '../../data/academyData';
import { AcademyCourse } from '../../types';

type NeedType = 'pendirian-oss' | 'pbg-slf' | 'halal-mbg';
type ScaleType = 'mikro' | 'menengah' | 'besar';

interface ChecklistItem {
  id: string;
  label: string;
  hint: string;
}

const NEED_OPTIONS: {
  id: NeedType;
  title: string;
  desc: string;
  recommendedCourseId: string;
  checklist: ChecklistItem[];
}[] = [
  {
    id: 'pendirian-oss',
    title: 'Pendirian Usaha & OSS RBA',
    desc: 'Pendirian PT/CV/PMA, pemilihan KBLI 2020, penerbitan NIB, hingga Sertifikat Standar.',
    recommendedCourseId: 'course-oss-rba',
    checklist: [
      { id: 'doc-akta', label: 'Akta Pendirian & SK Pengesahan Kemenkumham (AHU)', hint: 'Format badan hukum sesuai KBLI tujuan' },
      { id: 'doc-npwp', label: 'NPWP Badan 16 Digit & Status KSWP Valid (DJP)', hint: 'Bebas tunggakan SPT pengurus/perusahaan' },
      { id: 'doc-kbli', label: 'Pemetaan Kode KBLI 5 Digit & Tingkat Risiko', hint: 'Selaras dengan maksud & tujuan Akta' },
      { id: 'doc-kkpr', label: 'Persetujuan Tata Ruang / KKPR & Domisili Komersial', hint: 'Sesuai zonasi RDTR lokasi usaha' },
      { id: 'doc-sppl', label: 'Dokumen Pernyataan Mandiri K3L & SPPL / UKL-UPL', hint: 'Syarat aktivasi NIB di OSS RBA' },
    ],
  },
  {
    id: 'pbg-slf',
    title: 'Perizinan Bangunan (PBG & SLF)',
    desc: 'Persetujuan Bangunan Gedung baru/eksisting dan Sertifikat Laik Fungsi melalui portal SIMBG.',
    recommendedCourseId: 'course-pbg-slf',
    checklist: [
      { id: 'pbg-tanah', label: 'Bukti Kepemilikan Tanah (SHM/HGB) atau Perjanjian Sewa Notariil', hint: 'Mencantumkan klausul izin membangun' },
      { id: 'pbg-krk', label: 'Keterangan Rencana Kota (KRK) / KKPR Kesesuaian Zonasi', hint: 'Memuat ketentuan KDB, KLB, dan GSB' },
      { id: 'pbg-ars', label: 'Gambar Kerja Arsitektur, Struktur & As-Built Drawing', hint: 'Disahkan tenaga ahli ber-STRA / SKK' },
      { id: 'pbg-mep', label: 'Gambar MEP, Proteksi Kebakaran (Damkar) & IPAL', hint: 'Wajib untuk bangunan komersial & pabrik' },
      { id: 'pbg-kaji', label: 'Laporan Pengkaji Teknis Independen (khusus SLF)', hint: 'Hasil uji fungsi bangunan terpasang' },
    ],
  },
  {
    id: 'halal-mbg',
    title: 'Sertifikasi Halal & Dapur MBG',
    desc: 'Kepatuhan dapur Makan Bergizi Gratis (MBG), SLHS Dinas Kesehatan, dan Sertifikat Halal BPJPH.',
    recommendedCourseId: 'course-mbg-halal',
    checklist: [
      { id: 'mbg-nib', label: 'NIB OSS RBA dengan KBLI Katering/Jasa Boga (56210/56290)', hint: 'Alamat dapur terdaftar sebagai lokasi proyek' },
      { id: 'mbg-layout', label: 'Layout Dapur Satu Arah (Pemisahan Zona Kotor & Bersih)', hint: 'Dilengkapi exhaust hood & grease trap' },
      { id: 'mbg-lab', label: 'Hasil Uji Lab Air Bersih, Usap Alat & Penjamah Makanan', hint: 'Dari Labkesda atau lab terakreditasi KAN' },
      { id: 'mbg-sop', label: 'SOP Higiene Sanitasi & Kontrak Pest Control Rutin', hint: 'Syarat inspeksi IKL Dinas Kesehatan (SLHS)' },
      { id: 'mbg-sjph', label: 'Manual SJPH, Penyelia Halal & Matriks Bahan Baku SIHALAL', hint: 'Prasyarat audit LPH dan ketetapan Halal BPJPH' },
    ],
  },
];

const SCALE_OPTIONS: { id: ScaleType; title: string; desc: string }[] = [
  { id: 'mikro', title: 'UMKM / Perorangan', desc: 'Modal usaha s.d. Rp 1 Miliar, prioritas proses cepat & efisien.' },
  { id: 'menengah', title: 'Perusahaan Berkembang (PT / CV)', desc: 'Modal Rp 1–10 Miliar, mengikuti tender atau kemitraan B2B.' },
  { id: 'besar', title: 'Korporasi / PT PMA / Industri', desc: 'Investasi > Rp 10 Miliar, membutuhkan kepatuhan lintas instansi.' },
];

interface ReadinessCheckerProps {
  courses?: AcademyCourse[];
  onSelectCourse: (course: AcademyCourse) => void;
}

export const ReadinessChecker: React.FC<ReadinessCheckerProps> = ({
  courses = ACADEMY_COURSES,
  onSelectCourse,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedNeed, setSelectedNeed] = useState<NeedType>('pendirian-oss');
  const [checkedDocs, setCheckedDocs] = useState<string[]>(['doc-akta', 'doc-npwp']);
  const [scale, setScale] = useState<ScaleType>('menengah');

  const activeNeed = NEED_OPTIONS.find((n) => n.id === selectedNeed) || NEED_OPTIONS[0];

  const handleSelectNeed = (needId: NeedType) => {
    setSelectedNeed(needId);
    const defaultItem = NEED_OPTIONS.find((n) => n.id === needId)?.checklist[0];
    setCheckedDocs(defaultItem ? [defaultItem.id] : []);
  };

  const toggleDoc = (docId: string) => {
    setCheckedDocs((prev) =>
      prev.includes(docId) ? prev.filter((id) => id !== docId) : [...prev, docId]
    );
  };

  const totalChecklist = activeNeed.checklist.length;
  const completedCount = activeNeed.checklist.filter((item) => checkedDocs.includes(item.id)).length;
  const rawPercent = Math.round((completedCount / totalChecklist) * 100);
  // Adjust slightly for complexity when scale is besar & docs incomplete
  const readinessScore =
    scale === 'besar' && rawPercent < 100 ? Math.max(10, rawPercent - 5) : rawPercent;

  const missingDocs = activeNeed.checklist.filter((item) => !checkedDocs.includes(item.id));
  const readyDocs = activeNeed.checklist.filter((item) => checkedDocs.includes(item.id));

  const catalog = courses.length > 0 ? courses : ACADEMY_COURSES;
  const recommendedCourse =
    catalog.find((c) => {
      if (selectedNeed === 'pendirian-oss' && scale === 'besar') {
        return c.id === 'course-pt-cv-pma';
      }
      return c.id === activeNeed.recommendedCourseId;
    }) || catalog[0];

  const handleReset = () => {
    setStep(1);
    setSelectedNeed('pendirian-oss');
    setCheckedDocs(['doc-akta', 'doc-npwp']);
    setScale('menengah');
  };

  return (
    <section id="academy-readiness" className="py-16 sm:py-20 bg-[#F8FAFC] border-y border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D97706] mb-2">
            Alat Evaluasi Mandiri
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight text-balance">
            Cek Kesiapan Perizinan Usaha Anda
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            Lakukan audit cepat dalam 4 langkah untuk mengetahui persentase kesiapan berkas, dokumen yang masih kurang, dan rekomendasi kelas praktik yang tepat.
          </p>
        </div>

        {/* Interactive 4-Step Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
          {/* Step Progress Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200">
            <div className="flex items-center gap-2 sm:gap-4">
              {[
                { num: 1, label: 'Kebutuhan' },
                { num: 2, label: 'Status Berkas' },
                { num: 3, label: 'Skala Usaha' },
                { num: 4, label: 'Hasil Audit' },
              ].map((s) => {
                const isActive = step === s.num;
                const isDone = step > s.num;
                return (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => setStep(s.num as 1 | 2 | 3 | 4)}
                    className={`flex items-center gap-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'text-[#0F172A]'
                        : isDone
                        ? 'text-[#D97706]'
                        : 'text-slate-400'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold tabular-nums ${
                        isActive
                          ? 'bg-[#0F172A] text-white'
                          : isDone
                          ? 'bg-amber-100 text-[#B45309]'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {s.num}
                    </span>
                    <span className="hidden sm:inline">{s.label}</span>
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              Langkah {step} dari 4
            </span>
          </div>

          {/* STEP 1: Pilih Jenis Kebutuhan */}
          {step === 1 && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h3 className="text-lg font-bold text-[#0F172A]">
                  1. Pilih jenis perizinan yang sedang Anda siapkan
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Pilihan ini menentukan daftar persyaratan dokumen pada tahap berikutnya.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {NEED_OPTIONS.map((opt) => {
                  const selected = selectedNeed === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectNeed(opt.id)}
                      className={`text-left p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                        selected
                          ? 'border-[#0F172A] bg-slate-50 ring-1 ring-[#0F172A]'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div>
                        <p className="font-poppins font-semibold text-base text-[#0F172A]">
                          {opt.title}
                        </p>
                        <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                          {opt.desc}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                        <span className={selected ? 'text-[#D97706]' : 'text-slate-500'}>
                          {selected ? 'Terpilih' : 'Pilih kategori'}
                        </span>
                        <ArrowRight className={`w-4 h-4 ${selected ? 'text-[#D97706]' : 'text-slate-400'}`} />
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-5 py-2.5 bg-[#0F172A] hover:bg-[#1E293B] text-white text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>Lanjut ke Status Dokumen</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Checklist Status Dokumen Saat Ini */}
          {step === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h3 className="text-lg font-bold text-[#0F172A]">
                  2. Centang dokumen yang sudah Anda miliki saat ini
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Kategori aktif: <span className="font-semibold text-[#0F172A]">{activeNeed.title}</span>
                </p>
              </div>

              <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                {activeNeed.checklist.map((item) => {
                  const isChecked = checkedDocs.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleDoc(item.id)}
                      className={`w-full text-left px-4 py-3.5 flex items-start gap-3 transition-colors cursor-pointer ${
                        isChecked ? 'bg-amber-50/40' : 'bg-white hover:bg-slate-50'
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p className="text-sm font-semibold text-[#0F172A]">{item.label}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{item.hint}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-[#0F172A] inline-flex items-center gap-2 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Kembali</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-5 py-2.5 bg-[#0F172A] hover:bg-[#1E293B] text-white text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>Lanjut ke Skala Usaha</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Skala Usaha */}
          {step === 3 && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h3 className="text-lg font-bold text-[#0F172A]">
                  3. Tentukan skala usaha / proyek Anda
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Skala usaha memengaruhi kompleksitas verifikasi dinas dan kewajiban modal.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {SCALE_OPTIONS.map((opt) => {
                  const selected = scale === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setScale(opt.id)}
                      className={`text-left p-5 rounded-xl border transition-all cursor-pointer ${
                        selected
                          ? 'border-[#0F172A] bg-slate-50 ring-1 ring-[#0F172A]'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <p className="font-poppins font-semibold text-base text-[#0F172A]">
                        {opt.title}
                      </p>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">{opt.desc}</p>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-[#0F172A] inline-flex items-center gap-2 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Kembali</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="px-5 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>Lihat Skor Kesiapan</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Output Hasil Analisis */}
          {step === 4 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Score & Document Gap Summary */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="p-5 rounded-xl bg-[#0F172A] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-slate-300">
                        Skor Kesiapan Dokumen · {activeNeed.title}
                      </p>
                      <div className="flex items-baseline gap-3 mt-1">
                        <span className="font-poppins text-4xl font-bold tabular-nums text-[#F59E0B]">
                          {readinessScore}%
                        </span>
                        <span className="text-xs font-semibold text-slate-200">
                          {readinessScore >= 80
                            ? 'Siap Diajukan (Tingkat Risiko Revisi Rendah)'
                            : readinessScore >= 45
                            ? 'Perlu Melengkapi Beberapa Berkas Teknis'
                            : 'Tahap Persiapan Awal (Risiko Penolakan Tinggi)'}
                        </span>
                      </div>
                    </div>
                    <div className="text-xs text-slate-300 tabular-nums shrink-0">
                      {completedCount} / {totalChecklist} Berkas Siap
                    </div>
                  </div>

                  {/* Missing Documents */}
                  <div className="space-y-2.5">
                    <h4 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-[#D97706]" />
                      <span>
                        Dokumen yang Masih Perlu Disiapkan ({missingDocs.length})
                      </span>
                    </h4>
                    {missingDocs.length === 0 ? (
                      <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-medium flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                        <span>
                          Seluruh dokumen utama telah tersedia. Anda siap melakukan finalisasi verifikasi dan pengajuan ke portal resmi.
                        </span>
                      </div>
                    ) : (
                      <ul className="space-y-2">
                        {missingDocs.map((doc) => (
                          <li
                            key={doc.id}
                            className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs"
                          >
                            <p className="font-semibold text-[#0F172A]">{doc.label}</p>
                            <p className="text-slate-600 mt-0.5">{doc.hint}</p>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {readyDocs.length > 0 && (
                    <div className="text-xs text-slate-500">
                      Sudah siap: {readyDocs.map((d) => d.label).join(' · ')}
                    </div>
                  )}
                </div>

                {/* Recommended Course Card */}
                <div className="lg:col-span-5 border border-slate-200 rounded-xl overflow-hidden bg-[#F8FAFC]">
                  <div className="aspect-[4/3] w-full bg-slate-200 overflow-hidden">
                    <img
                      src={recommendedCourse.coverImage}
                      alt={recommendedCourse.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 space-y-3">
                    <div className="text-xs font-medium text-[#D97706]">
                      Rekomendasi Kelas Paling Cocok
                    </div>
                    <h4 className="font-poppins text-base font-bold text-[#0F172A] leading-snug">
                      {recommendedCourse.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {recommendedCourse.subtitle}
                    </p>
                    <div className="pt-2 flex items-center justify-between border-t border-slate-200">
                      <span className="font-poppins text-base font-bold text-[#0F172A] tabular-nums">
                        {formatIdr(recommendedCourse.price)}
                      </span>
                      <span className="text-xs text-slate-500 tabular-nums">
                        {recommendedCourse.moduleCount} Modul · {recommendedCourse.badge}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectCourse(recommendedCourse)}
                      className="w-full py-2.5 px-4 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Lihat Silabus & Panduan Kelas</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-xs font-semibold text-slate-600 hover:text-[#0F172A] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Ubah Checklist Dokumen</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs font-semibold text-slate-600 hover:text-[#0F172A] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Ulangi Cek Kesiapan</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
