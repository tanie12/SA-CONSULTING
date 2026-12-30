import React, { useState } from 'react';
import type { User } from 'firebase/auth';
import { Menu, X, LogIn } from 'lucide-react';

export type AcademyViewMode = 'landing' | 'dashboard';

interface AcademyNavbarProps {
  activeView: AcademyViewMode;
  onNavigateView: (view: AcademyViewMode) => void;
  onScrollToSection: (sectionId: string) => void;
  hasSubscription: boolean;
  authUser: User | null;
  onSignInGoogle: () => void;
}

export const AcademyNavbar: React.FC<AcademyNavbarProps> = ({
  activeView,
  onNavigateView,
  onScrollToSection,
  hasSubscription,
  authUser,
  onSignInGoogle,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Katalog Kelas', id: 'academy-catalog' },
    { label: 'Paket & Free Mode', id: 'academy-pricing' },
    { label: 'Cek Kesiapan Izin', id: 'academy-readiness' },
    { label: 'Live Clinic', id: 'academy-clinic' },
  ];

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    if (activeView !== 'landing') {
      onNavigateView('landing');
      setTimeout(() => {
        onScrollToSection(sectionId);
      }, 60);
    } else {
      onScrollToSection(sectionId);
    }
  };

  const firstName =
    authUser?.displayName?.split(' ')[0] ||
    authUser?.email?.split('@')[0] ||
    'Member';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigateView('landing');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-poppins text-base sm:text-lg font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#D97706] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97706]"
        >
          S.A. Consulting Academy
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Navigasi Academy">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="text-sm font-medium text-slate-600 hover:text-[#0F172A] hover:underline underline-offset-8 decoration-[#D97706] decoration-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Google Account + Dashboard Member CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          {!authUser ? (
            <button
              type="button"
              onClick={onSignInGoogle}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0F172A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5 text-[#D97706]" />
              <span>Daftar / Masuk Google</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onNavigateView('dashboard');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title={authUser.email || ''}
            >
              {authUser.photoURL ? (
                <img
                  src={authUser.photoURL}
                  alt={firstName}
                  referrerPolicy="no-referrer"
                  className="w-5 h-5 rounded-full object-cover"
                />
              ) : (
                <span className="w-5 h-5 rounded-full bg-[#0F172A] text-white text-[10px] font-bold flex items-center justify-center">
                  {firstName.charAt(0).toUpperCase()}
                </span>
              )}
              <span className="max-w-[90px] truncate">{firstName}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigateView(activeView === 'dashboard' ? 'landing' : 'dashboard');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`hidden sm:inline-flex items-center px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'dashboard'
                ? 'bg-[#0F172A] text-white hover:bg-[#1E293B]'
                : 'bg-[#D97706] text-white hover:bg-[#B45309]'
            }`}
          >
            {activeView === 'dashboard'
              ? 'Beranda Academy'
              : hasSubscription
              ? 'Dashboard Member · Pro'
              : 'Dashboard Member'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
            aria-label="Buka menu navigasi"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2 shadow-lg">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0F172A] rounded-lg cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 border-t border-slate-100 space-y-2">
            {!authUser && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onSignInGoogle();
                }}
                className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-[#0F172A] text-sm font-semibold rounded-lg inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <LogIn className="w-4 h-4 text-[#D97706]" />
                <span>Daftar / Masuk dengan Google</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateView(activeView === 'dashboard' ? 'landing' : 'dashboard');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full py-2.5 px-4 bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold rounded-lg cursor-pointer"
            >
              {activeView === 'dashboard'
                ? 'Kembali ke Beranda Academy'
                : hasSubscription
                ? 'Dashboard Member · Pro'
                : 'Dashboard Member'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

