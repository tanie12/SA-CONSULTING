import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  UserCheck,
  Clock,
  MessageSquare,
  ShieldCheck,
  Star,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

interface HeroProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenTrackModal?: () => void;
  onOpenChatbot?: () => void;
  onSearchService?: (query: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigateSection }) => {
  const handleConsult = () => {
    const message = encodeURIComponent('Halo S.A. Consulting, saya ingin bertanya seputar layanan perizinan & legalitas bisnis.');
    window.open(`https://wa.me/6281290008892?text=${message}`, '_blank');
  };

  return (
    <section id="hero" className="relative pt-28 sm:pt-36 pb-28 lg:pb-36 bg-[#151D36] text-white overflow-hidden">
      
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1F2A48] border border-[#F95716]/40 text-[#F95716] text-xs font-extrabold uppercase tracking-widest shadow-inner">
              <span className="w-2 h-2 rounded-full bg-[#F95716]" />
              <span>KONSULTAN PROFESIONAL</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.12] text-white font-heading">
              Solusi <span className="text-[#FF9F1C]">Legalitas</span> & Perizinan Bisnis Anda.
            </h1>

            {/* Subtitle */}
            <p className="text-slate-300 text-base sm:text-lg font-normal max-w-2xl leading-relaxed">
              Panduan terpadu pemesanan jasa konsultasi, pendirian perusahaan, perizinan gedung, hingga dokumen lingkungan dengan efisien dan transparan.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onNavigateSection('layanan')}
                className="px-8 py-4 text-sm font-extrabold text-white bg-[#F95716] hover:bg-[#E04808] rounded-full shadow-xl shadow-orange-600/25 transition-all hover:scale-105 cursor-pointer flex items-center gap-2"
              >
                <span>Eksplor Layanan</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleConsult}
                className="px-8 py-4 text-sm font-bold text-white bg-[#222D50] hover:bg-[#2B3863] border border-white/10 rounded-full shadow-md transition-all cursor-pointer"
              >
                Hubungi Tim Kami
              </button>
            </div>

          </div>

          {/* Right Column: Hero Card (Exact match to screenshot 1) */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            
            {/* Top Floating Pill: Resmi & Terdaftar */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-slate-900 text-xs font-bold shadow-xl border border-slate-100 mb-4 ml-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Resmi & Terdaftar</span>
            </div>

            {/* Main Card Container */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 text-slate-900 shadow-2xl space-y-6 relative border border-slate-100">
              
              {/* Header inside Card */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-[#1B254B] font-heading leading-tight">
                    S.A.C Advantage
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    Nilai unggul layanan kami
                  </p>
                </div>
              </div>

              {/* 2x2 Feature Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                
                {/* 1. Fokus Edukasi */}
                <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100/80 space-y-2">
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-[#1B254B]">Fokus 'Edukasi'</h4>
                    <p className="text-[11px] text-slate-500 font-medium mt-0.5 leading-snug">
                      Pemahaman regulasi penuh bagi klien
                    </p>
                  </div>
                </div>

                {/* 2. Tim Profesional */}
                <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100/80 space-y-2">
                  <div className="w-8 h-8 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-700">
                    <UserCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-[#1B254B]">Tim Profesional</h4>
                    <p className="text-[11px] text-slate-500 font-medium mt-0.5 leading-snug">
                      Penanganan oleh ahli tersertifikasi
                    </p>
                  </div>
                </div>

                {/* 3. Efisiensi Biaya */}
                <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-100/80 space-y-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-[#1B254B]">Efisiensi Biaya</h4>
                    <p className="text-[11px] text-slate-500 font-medium mt-0.5 leading-snug">
                      Transparan tanpa ada biaya tersembunyi
                    </p>
                  </div>
                </div>

                {/* 4. Gratis Konsultasi */}
                <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100/80 space-y-2">
                  <div className="w-8 h-8 rounded-xl bg-blue-100 flex items-center justify-center text-blue-700">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-[#1B254B]">Gratis Konsultasi</h4>
                    <p className="text-[11px] text-slate-500 font-medium mt-0.5 leading-snug">
                      Layanan diskusi awal tanpa biaya
                    </p>
                  </div>
                </div>

              </div>

            </div>

            {/* Bottom-right floating badge: Klien Terpercaya */}
            <div className="absolute -bottom-6 -right-2 sm:right-2 bg-white rounded-2xl p-3 shadow-xl border border-slate-100 flex items-center gap-3 animate-float-slow">
              <div className="flex -space-x-2">
                <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120" alt="Client 1" />
                <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120" alt="Client 2" />
                <div className="w-8 h-8 rounded-full bg-indigo-600 text-white text-[10px] font-black flex items-center justify-center border-2 border-white">
                  50+
                </div>
              </div>
              <div>
                <div className="flex items-center gap-0.5 text-amber-400">
                  <Star className="w-3 h-3 fill-amber-400" />
                  <Star className="w-3 h-3 fill-amber-400" />
                  <Star className="w-3 h-3 fill-amber-400" />
                  <Star className="w-3 h-3 fill-amber-400" />
                  <Star className="w-3 h-3 fill-amber-400" />
                </div>
                <span className="text-[11px] font-extrabold text-[#1B254B] block mt-0.5">
                  Klien Terpercaya
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Smooth Wave Divider Transition to Light Background */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none">
        <svg
          className="relative block w-full h-12 sm:h-20 text-[#F8F9FA]"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0,0 C150,90 350,-40 500,60 C650,160 900,10 1200,40 L1200,120 L0,120 Z"></path>
        </svg>
      </div>

    </section>
  );
};
