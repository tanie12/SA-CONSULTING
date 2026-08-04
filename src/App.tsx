import React, { useState } from 'react';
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
import { ChatbotWidget } from './components/ChatbotWidget';
import { TrackOrderModal } from './components/TrackOrderModal';
import { AdminCmsModal } from './components/AdminCmsModal';
import { FloatingConsultationDock } from './components/FloatingConsultationDock';

export default function App() {
  const [isTrackModalOpen, setIsTrackModalOpen] = useState(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [catalogSearchQuery, setCatalogSearchQuery] = useState('');

  React.useEffect(() => {
    // Check if URL has ?admin=sac
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === 'sac' || params.get('admin') === '1') {
      setIsAdminModalOpen(true);
    }
  }, []);

  const handleNavigateSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHeroSearch = (query: string) => {
    setCatalogSearchQuery(query);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-emerald-600 selection:text-white">
      {/* Navigation Header */}
      <Navbar
        onOpenTrackModal={() => setIsTrackModalOpen(true)}
        onNavigateSection={handleNavigateSection}
        onOpenChatbot={() => setIsChatbotOpen(true)}
        onOpenAdminModal={() => setIsAdminModalOpen(true)}
      />

      {/* Hero Section */}
      <Hero
        onNavigateSection={handleNavigateSection}
        onOpenTrackModal={() => setIsTrackModalOpen(true)}
        onOpenChatbot={() => setIsChatbotOpen(true)}
        onSearchService={handleHeroSearch}
      />

      {/* Main Service Catalog (175 Services) */}
      <ServiceCatalog initialSearchQuery={catalogSearchQuery} />

      {/* Interactive Service & Cost Calculator */}
      <ServiceCalculator />

      {/* KBLI 2020 Search & Risk Classification Tool */}
      <KbliSearch />

      {/* Legal Articles & Educational Blog */}
      <ArticlesSection />

      {/* Legal Readiness Quiz Assessor */}
      <LegalQuiz />

      {/* Why Choose Us & Process Timeline */}
      <WhyUs />

      {/* Verified Client Portfolio Roster */}
      <ClientPortfolioSection />

      {/* Portfolio Gallery Section */}
      <GallerySection />

      {/* FAQ Accordion */}
      <FaqSection />

      {/* Contact Section & Office Locations */}
      <ContactSection />

      {/* Footer */}
      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenTrackModal={() => setIsTrackModalOpen(true)}
        onOpenAdminModal={() => setIsAdminModalOpen(true)}
      />

      {/* Integrated Floating Action & Consultation Dock */}
      <FloatingConsultationDock
        onOpenChatbot={() => setIsChatbotOpen(!isChatbotOpen)}
        onOpenTrackModal={() => setIsTrackModalOpen(true)}
        isChatbotOpen={isChatbotOpen}
      />

      {/* AI Legal Assistant Floating Chatbot Widget */}
      <ChatbotWidget
        isOpen={isChatbotOpen}
        onClose={() => setIsChatbotOpen(false)}
        onToggle={() => setIsChatbotOpen(!isChatbotOpen)}
      />

      {/* Tracking Document Status Modal */}
      <TrackOrderModal
        isOpen={isTrackModalOpen}
        onClose={() => setIsTrackModalOpen(false)}
      />

      {/* Admin CMS Modal (Add & Edit Articles, Input Tracking Orders) */}
      <AdminCmsModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onDataUpdated={() => {
          // Trigger re-render if needed
        }}
      />
    </div>
  );
}
