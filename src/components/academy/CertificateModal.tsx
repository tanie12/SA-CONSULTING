import React from 'react';
import { X, Printer, Award, CheckCircle2 } from 'lucide-react';
import { AcademyCourse } from '../../types';
import { getCourseTotalLessons } from '../../data/academyData';

interface CertificateModalProps {
  course: AcademyCourse | null;
  participantName: string;
  onChangeParticipantName: (name: string) => void;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  course,
  participantName,
  onChangeParticipantName,
  onClose,
}) => {
  if (!course) return null;

  const totalLessons = getCourseTotalLessons(course);
  const issueDate = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const certNumber = `${course.certificatePrefix}-08492`;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Pratinjau E-Certificate Kelulusan"
    >
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-4xl max-h-[94vh] flex flex-col overflow-hidden shadow-2xl animate-fadeIn">
        {/* Top Controls (Hidden when printing) */}
        <div className="bg-[#0F172A] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4 print:hidden">
          <div className="flex items-center gap-2.5">
            <Award className="w-5 h-5 text-[#F59E0B]" />
            <div>
              <h2 className="font-poppins text-sm sm:text-base font-bold">
                E-Certificate Kelulusan Resmi
              </h2>
              <p className="text-xs text-slate-300">
                Sesuaikan nama peserta sebelum mencetak atau menyimpan sebagai PDF
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak / Simpan PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
              aria-label="Tutup pratinjau sertifikat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Participant Name Live Editor */}
        <div className="px-6 py-3 bg-[#F8FAFC] border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 print:hidden">
          <label htmlFor="cert-participant-name" className="text-xs font-semibold text-[#0F172A]">
            Nama Peserta pada Sertifikat:
          </label>
          <input
            id="cert-participant-name"
            type="text"
            value={participantName}
            onChange={(e) => onChangeParticipantName(e.target.value)}
            placeholder="Masukkan nama lengkap Anda..."
            className="w-full sm:w-80 px-3.5 py-2 text-sm font-medium text-[#0F172A] bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D97706]"
          />
        </div>

        {/* Printable Certificate Canvas */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-100 print:bg-white print:p-0">
          <div
            id="academy-certificate-printable"
            className="bg-white border-2 border-[#0F172A] p-6 sm:p-10 max-w-3xl mx-auto shadow-sm relative"
          >
            {/* Inner Gold Frame */}
            <div className="border border-[#D97706] p-6 sm:p-10 space-y-8">
              {/* Certificate Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-200 pb-6">
                <div>
                  <p className="font-poppins text-lg font-bold text-[#0F172A] tracking-tight">
                    S.A. Consulting Academy
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    PT. Sinergi Anugrah Nusantara · saconsulting.asia
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D97706]">
                    Nomor Sertifikat
                  </p>
                  <p className="font-mono text-xs font-bold text-[#0F172A] tabular-nums mt-0.5">
                    {certNumber}
                  </p>
                </div>
              </div>

              {/* Recipient & Course Title */}
              <div className="text-center space-y-4 py-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97706]">
                  Sertifikat Kelulusan Pelatihan Praktisi
                </p>
                <p className="text-xs text-slate-500">Diberikan kepada:</p>
                <h3 className="font-poppins text-2xl sm:text-4xl font-bold text-[#0F172A] tracking-tight border-b border-slate-300 pb-3 max-w-xl mx-auto">
                  {participantName.trim() || 'Peserta S.A. Consulting Academy'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed pt-1">
                  Telah menyelesaikan seluruh materi, studi kasus lapangan, dan evaluasi mandiri pada program pelatihan online:
                </p>
                <h4 className="font-poppins text-lg sm:text-2xl font-bold text-[#0F172A] max-w-2xl mx-auto">
                  {course.title}
                </h4>
                <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-600 tabular-nums pt-1">
                  <span>Kategori: {course.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{totalLessons} Modul ({course.totalDuration})</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Selesai 100%
                  </span>
                </div>
              </div>

              {/* Signature & Seal Footer */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-end pt-6 border-t border-slate-200">
                <div className="text-xs text-slate-600 space-y-1">
                  <p className="font-semibold text-[#0F172A]">Tanggal Penerbitan</p>
                  <p className="tabular-nums">{issueDate}</p>
                  <p className="text-[11px] text-slate-500">Jakarta, Indonesia</p>
                </div>

                {/* Official Emblem SVG */}
                <div className="flex justify-center">
                  <div className="w-20 h-20 rounded-full border-2 border-[#D97706] flex flex-col items-center justify-center text-center p-2 bg-amber-50/40">
                    <Award className="w-6 h-6 text-[#D97706]" />
                    <span className="text-[9px] font-bold uppercase tracking-wider text-[#0F172A] leading-tight mt-1">
                      Verified Academy
                    </span>
                  </div>
                </div>

                <div className="text-left sm:text-right text-xs space-y-1">
                  <p className="font-poppins italic text-base font-semibold text-[#0F172A]">
                    Sutan Sahlan, S.H.
                  </p>
                  <div className="border-t border-slate-300 pt-1">
                    <p className="font-bold text-[#0F172A]">Direktur S.A. Consulting Academy</p>
                    <p className="text-[11px] text-slate-500">PT. Sinergi Anugrah Nusantara</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
