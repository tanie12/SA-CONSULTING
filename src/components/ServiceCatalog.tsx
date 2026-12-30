import React, { useState, useEffect } from 'react';
import { SERVICE_CATEGORIES, ALL_175_SERVICES } from '../data/servicesData';
import { ServiceItem, CategorySlug } from '../types';
import { fetchServices, DATA_UPDATED_EVENT } from '../lib/firebase';
import {
  Search,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  ArrowLeft,
  X,
  PhoneCall,
  FileText,
  Award,
  Building2,
  Utensils,
  Globe,
  Home,
  Activity,
  Landmark,
  Briefcase,
  Compass,
  ChevronDown,
  ChevronUp,
  FolderOpen,
  LayoutGrid,
  List
} from 'lucide-react';

interface ServiceCatalogProps {
  initialSearchQuery?: string;
  isSummaryOnly?: boolean;
  onNavigateFullCatalog?: (categorySlug?: string) => void;
}

export const ServiceCatalog: React.FC<ServiceCatalogProps> = ({
  initialSearchQuery = '',
  isSummaryOnly = false,
  onNavigateFullCatalog,
}) => {
  const [servicesList, setServicesList] = useState<ServiceItem[]>(ALL_175_SERVICES);
  const [selectedCat, setSelectedCat] = useState<CategorySlug | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>(initialSearchQuery);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});
  const [viewMode, setViewMode] = useState<'category-folders' | 'accordion' | 'flat'>('category-folders');

  // Prevent main background scrolling when service detail modal is open on mobile/desktop
  useEffect(() => {
    if (selectedService) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedService]);

  useEffect(() => {
    const loadServices = () => {
      fetchServices().then((data) => {
        setServicesList(data);
      });
    };

    loadServices();
    window.addEventListener('storage', loadServices);
    window.addEventListener(DATA_UPDATED_EVENT, loadServices);
    return () => {
      window.removeEventListener('storage', loadServices);
      window.removeEventListener(DATA_UPDATED_EVENT, loadServices);
    };
  }, []);

  useEffect(() => {
    if (initialSearchQuery) {
      setSearchQuery(initialSearchQuery);
      setViewMode('flat');
    }
  }, [initialSearchQuery]);

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    if (val.trim().length > 0) {
      setViewMode('flat');
    }
  };

  const handleSelectCategory = (slug: CategorySlug) => {
    setSelectedCat(slug);
    setViewMode('flat');
  };

  const handleConsultService = (service: ServiceItem) => {
    const msg = encodeURIComponent(
      `Halo S.A. Consulting, saya tertarik untuk mengurus layanan (#${service.numId} - ${service.code}): ${service.title}. Mohon informasi alur, syarat, dan estimasi penawarannya.`
    );
    window.open(`https://wa.me/6281290008892?text=${msg}`, '_blank');
  };

  const renderCategoryIcon = (iconName: string, className: string = 'w-6 h-6') => {
    switch (iconName) {
      case 'Building2': return <Building2 className={className} />;
      case 'Utensils': return <Utensils className={className} />;
      case 'Globe': return <Globe className={className} />;
      case 'Home': return <Home className={className} />;
      case 'ShieldCheck': return <ShieldCheck className={className} />;
      case 'Activity': return <Activity className={className} />;
      case 'Landmark': return <Landmark className={className} />;
      case 'Briefcase': return <Briefcase className={className} />;
      case 'Award': return <Award className={className} />;
      case 'Compass': return <Compass className={className} />;
      default: return <ShieldCheck className={className} />;
    }
  };

  const toggleAccordion = (slug: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [slug]: !prev[slug],
    }));
  };

  const filteredServices = servicesList.filter((service) => {
    const matchesCategory = selectedCat === 'all' || service.category === selectedCat;
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      service.numId.includes(q) ||
      service.code.toLowerCase().includes(q) ||
      service.title.toLowerCase().includes(q) ||
      service.categoryLabel.toLowerCase().includes(q) ||
      service.description.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  if (isSummaryOnly) {
    return (
      <section id="layanan" className="py-20 bg-[#F8F9FA] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Header Section */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-[#F95716] text-xs font-extrabold border border-orange-200">
              <ShieldCheck className="w-4 h-4 text-[#F95716]" />
              <span>RANGKUMAN KATALOG PERIZINAN</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1B254B] tracking-tight font-heading">
              10 Kategori Layanan & Legalitas Usaha
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              S.A. Consulting melayani lebih dari 175+ perizinan resmi terdaftar Kemenkumham & OSS RBA. Pilih kategori di bawah atau buka katalog perizinan lengkap.
            </p>
          </div>

          {/* Quick Search Input */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="w-5 h-5 text-[#F95716] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Cari kode/nama perizinan (misal: PT PMA, Dapur MBG, PBG, KITAS, Halal)..."
              className="w-full bg-white text-[#1B254B] text-sm font-medium pl-12 pr-10 py-3.5 rounded-2xl border border-slate-300 shadow-xs focus:outline-none focus:ring-2 focus:ring-[#F95716] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => handleSearchChange('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Summary Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_CATEGORIES.map((cat) => {
              const count = servicesList.filter((s) => s.category === cat.slug).length;
              const sampleServices = servicesList.filter((s) => s.category === cat.slug).slice(0, 2);

              return (
                <div
                  key={cat.slug}
                  onClick={() => onNavigateFullCatalog ? onNavigateFullCatalog(cat.slug) : handleSelectCategory(cat.slug)}
                  className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-2xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group cursor-pointer relative overflow-hidden"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold ${cat.badgeColor}`}>
                        {renderCategoryIcon(cat.iconName, 'w-6 h-6')}
                      </div>
                      <span className="text-[11px] font-black px-3 py-1 rounded-full bg-slate-100 text-[#1B254B] border border-slate-200">
                        {count} Layanan Resmi
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base sm:text-lg font-black text-[#1B254B] group-hover:text-[#F95716] transition-colors font-heading">
                        {cat.label}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed line-clamp-2">
                        {cat.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 space-y-1.5">
                      {sampleServices.map((s) => (
                        <div key={s.id} className="text-xs text-slate-700 font-semibold flex items-center gap-1.5 truncate">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F95716] shrink-0" />
                          <span className="truncate">{s.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-extrabold text-[#F95716] group-hover:underline">
                      Lihat {count} Layanan
                    </span>
                    <div className="w-8 h-8 rounded-full bg-orange-50 text-[#F95716] flex items-center justify-center group-hover:bg-[#F95716] group-hover:text-white transition-all">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="text-center pt-4">
            <button
              onClick={() => onNavigateFullCatalog && onNavigateFullCatalog()}
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#1B254B] hover:bg-[#111836] text-white font-black text-sm sm:text-base rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:scale-[1.02] cursor-pointer"
            >
              <FolderOpen className="w-5 h-5 text-[#FF9F1C]" />
              <span>Buka Katalog Lengkap {servicesList.length} Layanan Perizinan Usaha</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

        </div>
      </section>
    );
  }

  return (
    <section id="layanan" className="py-20 bg-[#F8F9FA] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-[#F95716] text-xs font-extrabold border border-orange-200">
            <ShieldCheck className="w-4 h-4 text-[#F95716]" />
            <span>KATALOG RESMI {servicesList.length} LAYANAN PERIZINAN</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1B254B] tracking-tight font-heading">
            Pilih Kategori Perizinan & Legalitas Usaha
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Pilih kategori perizinan di bawah untuk membuka daftar layanan lengkap, atau gunakan pencarian cepat untuk mencari kode dan nama perizinan.
          </p>
        </div>

        {/* Notice Banner */}
        <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-2xl flex items-center gap-3">
          <div className="p-1.5 rounded-lg bg-amber-100 text-[#F95716] shrink-0">
            <Award className="w-4 h-4 text-[#F95716]" />
          </div>
          <p className="text-xs text-slate-700 font-medium">
            Biaya pengurusan perizinan bersifat transparan dan <strong className="text-slate-900 font-bold">menyesuaikan</strong> dengan kebutuhan, skala badan usaha, serta wilayah domisili Anda.
          </p>
        </div>

        {/* Search & Layout Control Bar */}
        <div className="bg-white p-4 sm:p-6 rounded-3xl border border-slate-200 shadow-md space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative w-full md:flex-1">
              <Search className="w-5 h-5 text-[#F95716] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Cari kode layanan (misal: 001, Dapur MBG, PT PMA, PBG, KITAS, Halal)..."
                className="w-full bg-[#F8F9FA] text-[#1B254B] text-sm font-medium pl-12 pr-10 py-3.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#F95716] focus:bg-white transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => handleSearchChange('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* View Mode Toggle Buttons */}
            <div className="flex items-center gap-2 w-full md:w-auto shrink-0 overflow-x-auto pb-1 md:pb-0">
              <button
                onClick={() => {
                  setViewMode('category-folders');
                  setSelectedCat('all');
                  setSearchQuery('');
                }}
                className={`px-4 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                  viewMode === 'category-folders' && !searchQuery
                    ? 'bg-[#1B254B] text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <FolderOpen className="w-4 h-4 text-[#FF9F1C]" />
                <span>Folder Kategori ({SERVICE_CATEGORIES.length})</span>
              </button>

              <button
                onClick={() => setViewMode('accordion')}
                className={`px-4 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                  viewMode === 'accordion'
                    ? 'bg-[#1B254B] text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <List className="w-4 h-4 text-[#FF9F1C]" />
                <span>Model Accordion</span>
              </button>

              <button
                onClick={() => setViewMode('flat')}
                className={`px-4 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                  viewMode === 'flat'
                    ? 'bg-[#1B254B] text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <LayoutGrid className="w-4 h-4 text-[#FF9F1C]" />
                <span>Semua ({servicesList.length}) Grid</span>
              </button>
            </div>

          </div>

          {/* Quick Category Pill Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pt-2 pb-1 scrollbar-none border-t border-slate-100">
            <button
              onClick={() => {
                setSelectedCat('all');
                if (viewMode !== 'flat') setViewMode('flat');
              }}
              className={`px-3.5 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all cursor-pointer ${
                selectedCat === 'all'
                  ? 'bg-[#F95716] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Semua ({servicesList.length})
            </button>
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => handleSelectCategory(cat.slug)}
                className={`px-3.5 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                  selectedCat === cat.slug
                    ? 'bg-[#F95716] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>{cat.label}</span>
                <span className="text-[10px] bg-slate-200/80 text-slate-700 px-1.5 py-0.2 rounded-md font-extrabold">
                  {servicesList.filter((s) => s.category === cat.slug).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Category Header Breadcrumb */}
        {selectedCat !== 'all' && (
          <div className="bg-[#1B254B] text-white p-6 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
            <div className="space-y-1">
              <span className="text-xs font-extrabold text-[#FF9F1C] uppercase tracking-wider">Kategori Terpilih:</span>
              <h3 className="text-xl sm:text-2xl font-black text-white font-heading">
                {SERVICE_CATEGORIES.find((c) => c.slug === selectedCat)?.label}
              </h3>
              <p className="text-xs text-slate-300">
                {SERVICE_CATEGORIES.find((c) => c.slug === selectedCat)?.description}
              </p>
            </div>
            <button
              onClick={() => {
                setSelectedCat('all');
                setViewMode('category-folders');
              }}
              className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-2xl backdrop-blur-md transition-all cursor-pointer flex items-center gap-2 shrink-0 border border-white/20"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali ke Semua Kategori</span>
            </button>
          </div>
        )}

        {/* VIEW MODE 1: CATEGORY FOLDERS */}
        {viewMode === 'category-folders' && selectedCat === 'all' && !searchQuery && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_CATEGORIES.map((cat) => {
              const count = servicesList.filter((s) => s.category === cat.slug).length;
              const sampleServices = servicesList.filter((s) => s.category === cat.slug).slice(0, 3);

              return (
                <div
                  key={cat.slug}
                  onClick={() => handleSelectCategory(cat.slug)}
                  className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group cursor-pointer relative overflow-hidden"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold ${cat.badgeColor}`}>
                        {renderCategoryIcon(cat.iconName, 'w-6 h-6')}
                      </div>
                      <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-slate-100 text-[#1B254B] border border-slate-200">
                        {count} Layanan Resmi
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-black text-[#1B254B] group-hover:text-[#F95716] transition-colors font-heading">
                        {cat.label}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                        {cat.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                        Contoh Perizinan Populer:
                      </span>
                      {sampleServices.map((s) => (
                        <div key={s.id} className="text-xs text-slate-700 font-medium flex items-center gap-1.5 truncate">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F95716] shrink-0" />
                          <span className="truncate">{s.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-extrabold text-[#F95716] group-hover:underline">
                      Buka {count} Layanan
                    </span>
                    <div className="w-8 h-8 rounded-full bg-orange-50 text-[#F95716] flex items-center justify-center group-hover:bg-[#F95716] group-hover:text-white transition-all">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* VIEW MODE 2: ACCORDION BY CATEGORY */}
        {viewMode === 'accordion' && selectedCat === 'all' && !searchQuery && (
          <div className="space-y-4">
            {SERVICE_CATEGORIES.map((cat) => {
              const servicesInCat = servicesList.filter((s) => s.category === cat.slug);
              const isExpanded = expandedCategories[cat.slug] ?? true;

              return (
                <div key={cat.slug} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-2xs">
                  <button
                    onClick={() => toggleAccordion(cat.slug)}
                    className="w-full p-5 sm:p-6 bg-slate-50 hover:bg-slate-100 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer border-b border-slate-200"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${cat.badgeColor}`}>
                        {renderCategoryIcon(cat.iconName, 'w-5 h-5')}
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-extrabold text-[#1B254B] font-heading">
                          {cat.label}
                        </h3>
                        <p className="text-xs text-slate-500 font-medium">{cat.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-xs font-extrabold bg-orange-100 text-[#F95716] px-3 py-1 rounded-full border border-orange-200">
                        {servicesInCat.length} Layanan
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-slate-500" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-500" />
                      )}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 bg-white animate-fadeIn">
                      {servicesInCat.map((service) => (
                        <div
                          key={service.id}
                          onClick={() => setSelectedService(service)}
                          className="p-4 rounded-2xl border border-slate-200 hover:border-orange-300 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-3 bg-slate-50/50 hover:bg-white"
                        >
                          <div>
                            <div className="flex items-center justify-between text-[11px] mb-2">
                              <span className="font-extrabold bg-orange-100 text-[#F95716] px-2 py-0.5 rounded-md">
                                #{service.numId} • {service.code}
                              </span>
                              <span className="text-slate-500 font-bold">{service.duration}</span>
                            </div>
                            <h4 className="font-extrabold text-sm text-[#1B254B] leading-snug hover:text-[#F95716] transition-colors">
                              {service.title}
                            </h4>
                            <p className="text-xs text-slate-600 mt-1 line-clamp-2">{service.description}</p>
                          </div>

                          <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedService(service);
                              }}
                              className="text-xs font-bold text-slate-700 hover:text-[#F95716] underline cursor-pointer"
                            >
                              Detail Syarat
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleConsultService(service);
                              }}
                              className="px-3 py-1.5 bg-[#22C55E] hover:bg-[#16a34a] text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1 cursor-pointer shrink-0"
                            >
                              <PhoneCall className="w-3 h-3" />
                              <span>Konsultasi WA</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* VIEW MODE 3: FLAT GRID */}
        {(viewMode === 'flat' || selectedCat !== 'all' || searchQuery) && (
          <div className="space-y-6">
            
            <div className="flex items-center justify-between px-1">
              <p className="text-xs font-bold text-slate-600">
                Menampilkan <span className="text-[#F95716] font-extrabold">{filteredServices.length}</span> layanan dari total {servicesList.length}
              </p>
              {searchQuery && (
                <button
                  onClick={() => handleSearchChange('')}
                  className="text-xs text-[#F95716] font-bold hover:underline"
                >
                  Hapus Filter Pencarian
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service) => (
                <div
                  key={service.id}
                  onClick={() => setSelectedService(service)}
                  className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group cursor-pointer relative overflow-hidden"
                >
                  {service.popular && (
                    <div className="absolute top-4 right-4 bg-[#FF9F1C] text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-xs uppercase tracking-wider">
                      Populer
                    </div>
                  )}

                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[11px] font-extrabold bg-orange-100 text-[#F95716] border border-orange-200 px-2.5 py-0.5 rounded-lg">
                        #{service.numId} • {service.code}
                      </span>
                      <span className="text-[10px] font-bold text-slate-500 truncate">
                        {service.categoryLabel}
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-[#1B254B] group-hover:text-[#F95716] transition-colors leading-snug">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-500 block font-bold uppercase tracking-tight">Biaya Mulai (Menyesuaikan)</span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-[10px] font-bold text-slate-400">Mulai</span>
                          <span className="text-base font-black text-[#F95716]">
                            Rp {service.priceStart.toLocaleString('id-ID')}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block font-medium">Estimasi Waktu</span>
                        <span className="text-xs font-bold text-slate-700 flex items-center gap-1 justify-end">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {service.duration}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedService(service);
                        }}
                        className="flex-1 py-2.5 px-3 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer text-center"
                      >
                        Detail Syarat
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleConsultService(service);
                        }}
                        className="flex-1 py-2.5 px-3 text-xs font-bold text-white bg-[#22C55E] hover:bg-[#16a34a] rounded-xl transition-colors shadow-xs flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>Pesan WA</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredServices.length === 0 && (
              <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
                <Search className="w-12 h-12 text-slate-300 mx-auto" />
                <h4 className="text-slate-800 font-bold">Layanan tidak ditemukan</h4>
                <p className="text-slate-500 text-xs max-w-sm mx-auto">
                  Coba kata kunci lain atau hubungi tim konsultan kami untuk pengecekan perizinan kustom.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCat('all');
                  }}
                  className="px-4 py-2 bg-[#F95716] text-white font-bold text-xs rounded-xl cursor-pointer"
                >
                  Lihat Semua Layanan
                </button>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs animate-fadeIn p-3 sm:p-6 flex items-start sm:items-center justify-center">
          <div className="bg-white w-full max-w-2xl my-auto max-h-[85vh] sm:max-h-[90vh] rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col relative">
            
            <div className="p-6 bg-[#1B254B] text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] font-extrabold bg-[#FF9F1C] text-slate-950 px-2.5 py-0.5 rounded-md font-mono">
                  LAYANAN #{selectedService.numId} • {selectedService.code}
                </span>
                <h3 className="text-xl font-black text-white mt-2 leading-tight font-heading">
                  {selectedService.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedService(null)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-800">
              <div className="bg-[#F8F9FA] p-4 rounded-2xl border border-slate-200/80 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-600 font-extrabold block">Biaya Layanan (Mulai Dari)</span>
                  <span className="text-xl font-black text-[#F95716] font-heading">
                    Rp {selectedService.priceStart.toLocaleString('id-ID')}
                  </span>
                  <p className="text-[10px] text-slate-400 mt-0.5">*Biaya menyesuaikan kebutuhan & skala usaha</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-500 font-medium block">Waktu Pengerjaan</span>
                  <span className="text-sm font-bold text-slate-800">{selectedService.duration}</span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2">Deskripsi Layanan</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{selectedService.description}</p>
              </div>

              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#F95716]" />
                  <span>Persyaratan Dokumen Pemohon:</span>
                </h4>
                <ul className="space-y-2">
                  {selectedService.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#F95716]" />
                  <span>Cakupan & Fasilitas Layanan:</span>
                </h4>
                <ul className="space-y-2">
                  {selectedService.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F95716] shrink-0 mt-2" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#F95716]" />
                  <span>Output Dokumen Legalitas:</span>
                </h4>
                <ul className="space-y-2 bg-orange-50/50 p-4 rounded-2xl border border-orange-100">
                  {selectedService.outputDocuments.map((out, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs font-bold text-slate-900">
                      <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-4 bg-[#F8F9FA] border-t border-slate-200 flex items-center justify-between gap-3">
              <button
                onClick={() => setSelectedService(null)}
                className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-800 rounded-xl cursor-pointer"
              >
                Tutup
              </button>
              <button
                onClick={() => handleConsultService(selectedService)}
                className="flex-1 py-3 px-5 text-xs font-bold text-white bg-[#22C55E] hover:bg-[#16a34a] rounded-xl shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Konsultasikan Layanan Ini Via WA</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
