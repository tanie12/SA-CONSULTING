import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServiceCatalog } from './components/ServiceCatalog';
import { ServiceCalculator } from './components/ServiceCalculator';
import { KbliSearch } from './components/KbliSearch';
import { ArticlesSection } from './components/ArticlesSection';
import { LegalQuiz } from './components/LegalQuiz';
import { WhyUs } from './components/WhyUs';
import { ClientPortfolioSection } from './components/ClientPortfolioSection';
import { GallerySection } from './components/GallerySection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { TrackOrderModal } from './components/TrackOrderModal';
import { FloatingConsultationDock } from './components/FloatingConsultationDock';
import { AcademyPortal } from './components/academy/AcademyPortal';
import { UnifiedAdminPortal } from './components/UnifiedAdminPortal';
import { Home, ChevronRight, ArrowLeft, GraduationCap, ArrowRight } from 'lucide-react';

export default function App() {
  const [isTrackModalOpen, setIsTrackModalOpen] = useState(false);
  const [catalogSearchQuery, setCatalogSearchQuery] = useState('');

  // Helper to resolve route from current URL path, hash, or query
  const getRouteFromUrl = () => {
    const path = window.location.pathname.toLowerCase().replace(/^\//, '').replace(/\/$/, '');
    const hash = window.location.hash.toLowerCase().replace(/^#/, '');
    const params = new URLSearchParams(window.location.search);

    if (
      path === 'admin-sac' ||
      hash === 'admin-sac' ||
      params.get('admin') === 'sac' ||
      params.get('admin') === '1'
    ) {
      return 'admin';
    }
    if (path === 'academy' || hash === 'academy') return 'academy';
    if (path === 'layanan' || hash === 'layanan') return 'layanan';
    if (path === 'artikel' || hash === 'artikel') return 'artikel';
    if (path === 'galeri' || hash === 'galeri') return 'galeri';
    if (path === 'klien' || hash === 'klien') return 'klien';
    if (path === 'tentang' || path === 'profil' || hash === 'tentang' || hash === 'profil') return 'tentang';
    return 'home';
  };

  const [currentRoute, setCurrentRoute] = useState<string>(getRouteFromUrl());

  useEffect(() => {
    // Sync state with popstate (browser back/forward) or hashchange
    const handleUrlChange = () => {
      setCurrentRoute(getRouteFromUrl());
    };

    window.addEventListener('popstate', handleUrlChange);
    window.addEventListener('hashchange', handleUrlChange);

    return () => {
      window.removeEventListener('popstate', handleUrlChange);
      window.removeEventListener('hashchange', handleUrlChange);
    };
  }, []);

  const navigateToRoute = (route: string, sectionId?: string) => {
    setCurrentRoute(route);
    const targetPath =
      route === 'home' ? '/' : route === 'admin' ? '/admin-sac' : `/${route}`;
    try {
      window.history.pushState({ route }, '', targetPath);
    } catch {
      window.location.hash =
        route === 'home' ? 'hero' : route === 'admin' ? 'admin-sac' : route;
    }

    if (sectionId && route === 'home') {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateSection = (sectionId: string) => {
    if (sectionId === 'academy') {
      navigateToRoute('academy');
    } else if (sectionId === 'layanan') {
      navigateToRoute('layanan');
    } else if (sectionId === 'artikel') {
      navigateToRoute('artikel');
    } else if (sectionId === 'galeri') {
      navigateToRoute('galeri');
    } else if (sectionId === 'klien') {
      navigateToRoute('klien');
    } else if (sectionId === 'tentang') {
      navigateToRoute('tentang');
    } else if (sectionId === 'hero' || sectionId === 'home') {
      navigateToRoute('home');
    } else {
      if (currentRoute !== 'home') {
        navigateToRoute('home', sectionId);
      } else {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  const handleHeroSearch = (query: string) => {
    setCatalogSearchQuery(query);
    navigateToRoute('layanan');
  };

  // Subpage Banner Component for dedicated pages
  const renderSubpageBanner = (title: string, subtitle: string, breadcrumb: string) => (
    <div className="bg-[#1B254B] text-white pt-28 pb-12 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
          <button
            onClick={() => navigateToRoute('home')}
            className="hover:text-[#F95716] flex items-center gap-1 cursor-pointer transition-colors"
          >
            <Home className="w-3.5 h-3.5" /> Beranda
          </button>
          <ChevronRight className="w-3 h-3 text-slate-500" />
          <span className="text-[#FF9F1C] font-bold">{breadcrumb}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-white tracking-tight">
          {title}
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          {subtitle}
        </p>
        <div>
          <button
            onClick={() => navigateToRoute('home')}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl backdrop-blur-md transition-all cursor-pointer border border-white/20 mt-2"
          >
            <ArrowLeft className="w-4 h-4 text-[#F95716]" />
            <span>Kembali ke Beranda Utama</span>
          </button>
        </div>
      </div>
    </div>
  );

  if (currentRoute === 'admin') {
    return (
      <UnifiedAdminPortal
        onNavigateHome={() => navigateToRoute('home')}
        onNavigateAcademy={() => navigateToRoute('academy')}
      />
    );
  }

  if (currentRoute === 'academy') {
    return (
      <>
        <AcademyPortal
          onNavigateMainSite={(sec) => navigateToRoute('home', sec)}
          onNavigateAdmin={() => navigateToRoute('admin')}
        />
        <FloatingConsultationDock
          onOpenTrackModal={() => setIsTrackModalOpen(true)}
        />
        <TrackOrderModal
          isOpen={isTrackModalOpen}
          onClose={() => setIsTrackModalOpen(false)}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-emerald-600 selection:text-white">
      {/* Navigation Header */}
      <Navbar
        onOpenTrackModal={() => setIsTrackModalOpen(true)}
        onNavigateSection={handleNavigateSection}
        activeRoute={currentRoute}
      />

      {/* DEDICATED ROUTE 1: LAYANAN (/layanan) */}
      {currentRoute === 'layanan' && (
        <main className="animate-fadeIn">
          {renderSubpageBanner(
            'Katalog Lengkap 175+ Perizinan & Legalitas Usaha',
            'Pusat layanan resmi pengurusan SK Kemenkumham, NIB OSS RBA, Dapur MBG, PBG/SLF, ISO, Halal, dan Izin Imigrasi TKA dengan estimasi biaya transparan.',
            'Layanan & Perizinan'
          )}
          <ServiceCatalog
            initialSearchQuery={catalogSearchQuery}
            isSummaryOnly={false}
          />
          <ServiceCalculator />
          <KbliSearch />
          <FaqSection />
          <ContactSection />
        </main>
      )}

      {/* DEDICATED ROUTE 2: ARTIKEL (/artikel) */}
      {currentRoute === 'artikel' && (
        <main className="animate-fadeIn">
          {renderSubpageBanner(
            'Pusat Artikel, Legal Insight & Panduan Regulasi',
            'Kumpulan artikel edukatif, updates regulasi Dapur MBG, OSS RBA, Sertifikasi Halal, dan panduan praktis pendirian badan usaha di Indonesia.',
            'Artikel & Legal Insight'
          )}
          <ArticlesSection />
          <ContactSection />
        </main>
      )}

      {/* DEDICATED ROUTE 3: GALERI (/galeri) */}
      {currentRoute === 'galeri' && (
        <main className="animate-fadeIn">
          {renderSubpageBanner(
            'Galeri Dokumentasi & Event Coaching Clinic',
            'Dokumentasi resmi serah terima dokumen perizinan, coaching clinic legalitas, serta kegiatan lapangan tim S.A. Consulting.',
            'Galeri Dokumentasi'
          )}
          <GallerySection />
          <ContactSection />
        </main>
      )}

      {/* DEDICATED ROUTE 4: KLIEN (/klien) */}
      {currentRoute === 'klien' && (
        <main className="animate-fadeIn">
          {renderSubpageBanner(
            'Portofolio Klien & Perusahaan Rekanan',
            'Kepercayaan dari puluhan pelaku usaha nasional, PMA, industri kuliner MBG, konstruksi, dan institusi yang telah kami tangani.',
            'Portofolio Klien'
          )}
          <ClientPortfolioSection />
          <ContactSection />
        </main>
      )}

      {/* DEDICATED ROUTE 5: PROFIL / TENTANG (/tentang) */}
      {currentRoute === 'tentang' && (
        <main className="animate-fadeIn">
          {renderSubpageBanner(
            'Profil Perusahaan & Komitmen Keunggulan',
            'Mengenal lebih dekat PT. Sinergi Anugrah Nusantara (S.A. Consulting) sebagai mitra profesional konsultan legalitas & perizinan usaha.',
            'Profil Perusahaan'
          )}
          <WhyUs />
          <ClientPortfolioSection />
          <ContactSection />
        </main>
      )}

      {/* HOMEPAGE ROUTE (/) */}
      {currentRoute === 'home' && (
        <main className="animate-fadeIn">
          {/* Hero Section */}
          <Hero
            onNavigateSection={handleNavigateSection}
            onOpenTrackModal={() => setIsTrackModalOpen(true)}
            onSearchService={handleHeroSearch}
          />

          {/* S.A. Consulting Academy Entry Banner */}
          <section className="bg-[#0F172A] text-white border-y border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/30 text-[#F59E0B] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#F59E0B]">
                    Platform Edukasi & Kursus Online Resmi
                  </p>
                  <h2 className="text-base sm:text-lg font-bold text-white">
                    S.A. Consulting Academy — Belajar Perizinan OSS RBA, PBG/SLF, & Halal MBG dari Praktisi
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigateToRoute('academy')}
                className="px-5 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white text-xs sm:text-sm font-semibold rounded-lg inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Buka S.A. Consulting Academy</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>

          {/* Profil Perusahaan & Keunggulan S.A. Consulting */}
          <WhyUs />

          {/* Rangkuman 10 Kategori Layanan di Homepage */}
          <ServiceCatalog
            initialSearchQuery={catalogSearchQuery}
            isSummaryOnly={true}
            onNavigateFullCatalog={(cat) => {
              if (cat) {
                setCatalogSearchQuery(cat);
              }
              navigateToRoute('layanan');
            }}
          />

          {/* Legal Readiness Quiz Assessor */}
          <LegalQuiz />

          {/* Verified Client Portfolio Roster Preview */}
          <ClientPortfolioSection />

          {/* Portfolio Gallery Section Preview */}
          <GallerySection />

          {/* Legal Articles & Educational Blog Preview */}
          <ArticlesSection />

          {/* FAQ Accordion */}
          <FaqSection />

          {/* Contact Section & Office Locations */}
          <ContactSection />
        </main>
      )}

      {/* Footer */}
      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenTrackModal={() => setIsTrackModalOpen(true)}
      />

      {/* Integrated Floating Action & Consultation Dock */}
      <FloatingConsultationDock
        onOpenTrackModal={() => setIsTrackModalOpen(true)}
      />

      {/* Tracking Document Status Modal */}
      <TrackOrderModal
        isOpen={isTrackModalOpen}
        onClose={() => setIsTrackModalOpen(false)}
      />
    </div>
  );
}
