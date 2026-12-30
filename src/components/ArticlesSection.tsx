import React, { useState, useEffect } from 'react';
import { ARTICLES_DATA } from '../data/articlesData';
import { ArticleItem } from '../types';
import { BookOpen, Search, Clock, Calendar, User, ArrowRight, X, PhoneCall, Tag, Share2 } from 'lucide-react';
import { FormattedMessage } from './FormattedMessage';
import { fetchArticles, DATA_UPDATED_EVENT } from '../lib/firebase';

export const ArticlesSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);
  const [articlesList, setArticlesList] = useState<ArticleItem[]>(ARTICLES_DATA);

  useEffect(() => {
    const loadArticles = async () => {
      const items = await fetchArticles();
      setArticlesList(items);
    };

    loadArticles();
    window.addEventListener('storage', loadArticles);
    window.addEventListener(DATA_UPDATED_EVENT, loadArticles);
    return () => {
      window.removeEventListener('storage', loadArticles);
      window.removeEventListener(DATA_UPDATED_EVENT, loadArticles);
    };
  }, []);

  const categories = ['Semua', 'Perizinan Pangan & MBG', 'Dapur MBG & Halal', 'Legalitas Usaha', 'Izin Bangunan', 'Izin TKA & Expat', 'HAKI & Hukum'];

  const filteredArticles = articlesList.filter((article) => {
    const matchesCategory = selectedCategory === 'Semua' || article.category === selectedCategory || (selectedCategory === 'Perizinan Pangan & MBG' && article.category.includes('MBG'));
    const matchesQuery =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesQuery;
  });

  const handleSelectArticle = (article: ArticleItem) => {
    setSelectedArticle(article);
    // Smooth scroll up to article section anchor
    const el = document.getElementById('artikel');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBackToList = () => {
    setSelectedArticle(null);
    const el = document.getElementById('artikel');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleShareWa = (article: ArticleItem) => {
    const msg = encodeURIComponent(`Saya membaca artikel "${article.title}" dari S.A. Consulting. Saya bermaksud berkonsultasi mengenai perizinan ini.`);
    window.open(`https://wa.me/6281290008892?text=${msg}`, '_blank');
  };

  // Other articles for "Artikel Terkait" bottom list
  const relatedArticles = selectedArticle
    ? articlesList.filter((a) => a.id !== selectedArticle.id).slice(0, 3)
    : [];

  return (
    <section id="artikel" className="py-16 sm:py-20 bg-[#F8F9FA] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ================= INLINE ARTICLE READER VIEW ================= */}
        {selectedArticle ? (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Top Navigation & Breadcrumb Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <button
                onClick={handleBackToList}
                className="px-5 py-2.5 bg-white hover:bg-slate-100 text-[#1B254B] border border-slate-200 rounded-2xl text-xs font-extrabold shadow-2xs transition-all cursor-pointer flex items-center gap-2 group"
              >
                <ArrowRight className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform text-[#F95716]" />
                <span>Kembali ke Daftar Artikel</span>
              </button>

              <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                <span className="cursor-pointer hover:text-[#F95716]" onClick={handleBackToList}>
                  Artikel & Edukasi
                </span>
                <span>/</span>
                <span className="font-bold text-[#F95716]">{selectedArticle.category}</span>
              </div>
            </div>

            {/* Article Main Card */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-8">
              
              {/* Category, Date & Title Header */}
              <div className="space-y-4 max-w-4xl">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3.5 py-1.5 bg-emerald-100 text-emerald-800 text-xs font-black rounded-full border border-emerald-200 uppercase tracking-wider">
                    {selectedArticle.category}
                  </span>
                  <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {selectedArticle.publishedAt}
                  </span>
                  <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {selectedArticle.readTime}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-4xl font-black text-[#1B254B] leading-tight font-heading">
                  {selectedArticle.title}
                </h1>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                  {selectedArticle.excerpt}
                </p>

                {/* Author Card */}
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <img
                    src={selectedArticle.author.avatar}
                    alt={selectedArticle.author.name}
                    className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-sm"
                  />
                  <div>
                    <p className="text-xs font-black text-[#1B254B]">{selectedArticle.author.name}</p>
                    <p className="text-[11px] text-slate-500 font-medium">{selectedArticle.author.role}</p>
                  </div>
                </div>
              </div>

              {/* Main Article Banner Image */}
              <div className="rounded-2xl overflow-hidden h-64 sm:h-[420px] bg-slate-100 border border-slate-200/80 shadow-inner">
                <img
                  src={selectedArticle.imageUrl}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Body Text Content */}
              <div className="max-w-4xl text-slate-800 text-sm sm:text-base leading-relaxed font-normal">
                <FormattedMessage text={selectedArticle.content} isArticle={true} />
              </div>

              {/* Article Tags */}
              <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-2">
                <span className="text-xs font-black text-slate-400 uppercase tracking-wider flex items-center gap-1 mr-2">
                  <Tag className="w-3.5 h-3.5" /> Tags Legalitas:
                </span>
                {selectedArticle.tags.map((tag, idx) => (
                  <span key={idx} className="text-xs bg-slate-100 text-slate-700 px-3 py-1.5 rounded-xl font-bold border border-slate-200">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Bottom Consultation Banner Box */}
              <div className="bg-gradient-to-br from-[#1B254B] to-[#111836] text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="space-y-1 text-center sm:text-left">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#FF9F1C]">KONSULTASI HUKUM & PERIZINAN</span>
                  <h4 className="text-lg sm:text-xl font-black text-white font-heading">
                    Ingin Mengurus Perizinan Usaha Ini Tanpa Kendala?
                  </h4>
                  <p className="text-xs text-slate-300 max-w-xl">
                    Tim konsultan dan notaris S.A. Consulting siap membantu analisa berkas, verifikasi regulasi, dan pendampingan resmi hingga SK terbit.
                  </p>
                </div>

                <button
                  onClick={() => handleShareWa(selectedArticle)}
                  className="w-full sm:w-auto px-6 py-3.5 bg-[#22C55E] hover:bg-[#16a34a] text-white text-xs font-black rounded-2xl shadow-lg transition-all hover:scale-105 cursor-pointer flex items-center justify-center gap-2 shrink-0"
                >
                  <PhoneCall className="w-4 h-4 fill-white" />
                  <span>Konsultasi WA Gratis</span>
                </button>
              </div>

            </div>

            {/* Related Articles Bottom Section */}
            {relatedArticles.length > 0 && (
              <div className="pt-8 space-y-6">
                <h3 className="text-xl font-black text-[#1B254B] font-heading">
                  Artikel & Panduan Terkait Lainnya
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relatedArticles.map((rel) => (
                    <div
                      key={rel.id}
                      onClick={() => handleSelectArticle(rel)}
                      className="bg-white rounded-3xl border border-slate-200 p-5 shadow-2xs hover:shadow-lg transition-all cursor-pointer group space-y-3"
                    >
                      <div className="h-36 rounded-2xl overflow-hidden bg-slate-100">
                        <img src={rel.imageUrl} alt={rel.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                      </div>
                      <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-md inline-block">
                        {rel.category}
                      </span>
                      <h4 className="font-black text-sm text-[#1B254B] group-hover:text-[#F95716] transition-colors line-clamp-2">
                        {rel.title}
                      </h4>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        ) : (
          /* ================= LIST GRID VIEW ================= */
          <div className="space-y-12">
            
            {/* Header Title */}
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold border border-emerald-200">
                <BookOpen className="w-4 h-4 text-emerald-600" />
                <span>EDUKASI & ARTIKEL PERIZINAN</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-[#1B254B] tracking-tight font-heading">
                Panduan Hukum & Insight Perizinan Usaha Terbaru
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Dapatkan informasi regulasi terupdate seputar Dapur MBG, OSS RBA, PT PMA, PBG/SLF, KITAS, dan perlindungan Merek Dagang langsung dari praktisi konsultan senior.
              </p>
            </div>

            {/* Filter and Search Bar */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 sm:p-6 rounded-3xl border border-slate-200 shadow-xs">
              {/* Category Chips */}
              <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-[#1B254B] text-white shadow-md'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200/80'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search Box */}
              <div className="relative w-full md:w-72 shrink-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari artikel / topik legal..."
                  className="w-full bg-[#F8F9FA] text-slate-800 text-xs font-medium pl-10 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#F95716]"
                />
              </div>
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  onClick={() => handleSelectArticle(article)}
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-xl transition-all duration-300 group cursor-pointer flex flex-col justify-between hover:-translate-y-1"
                >
                  <div>
                    <div className="relative h-52 overflow-hidden bg-slate-100">
                      <img
                        src={article.imageUrl}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute top-4 left-4 bg-emerald-700 text-white text-[10px] font-black px-3 py-1 rounded-full shadow-md uppercase tracking-wider">
                        {article.category}
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-4 text-[11px] text-slate-500 mb-3">
                        <span className="flex items-center gap-1 font-medium">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          {article.publishedAt}
                        </span>
                        <span className="flex items-center gap-1 font-medium">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {article.readTime}
                        </span>
                      </div>

                      <h3 className="text-lg font-extrabold text-[#1B254B] group-hover:text-[#F95716] transition-colors line-clamp-2 leading-snug font-heading">
                        {article.title}
                      </h3>

                      <p className="mt-2 text-xs text-slate-600 line-clamp-3 leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={article.author.avatar}
                          alt={article.author.name}
                          className="w-8 h-8 rounded-full object-cover border border-slate-200"
                        />
                        <div>
                          <p className="text-xs font-bold text-[#1B254B]">{article.author.name}</p>
                          <p className="text-[10px] text-slate-500 font-medium">{article.author.role}</p>
                        </div>
                      </div>

                      <span className="p-2 rounded-xl bg-orange-50 group-hover:bg-[#F95716] text-[#F95716] group-hover:text-white transition-all">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredArticles.length === 0 && (
              <div className="text-center py-12 bg-white rounded-3xl border border-slate-200 p-8 space-y-2">
                <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
                <p className="text-[#1B254B] font-bold">Tidak ada artikel yang cocok dengan pencarian Anda.</p>
                <p className="text-slate-500 text-xs">Coba gunakan kata kunci lain atau pilih kategori 'Semua'.</p>
              </div>
            )}

          </div>
        )}

      </div>
    </section>
  );
};
