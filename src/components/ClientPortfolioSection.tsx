import React, { useState } from 'react';
import { Building2, Search, ShieldCheck, Award, ExternalLink, Factory, Hotel, Utensils, Landmark, Gem, ShoppingBag } from 'lucide-react';

export interface ClientItem {
  id: string;
  name: string;
  sector: string;
  tag: string;
  logoText: string;
  logoBg: string;
  logoTextColor: string;
  iconType?: string;
}

export const CLIENT_PORTFOLIO_LIST: ClientItem[] = [
  {
    id: 'cli-1',
    name: 'PT. Horn Ming Indonesia',
    sector: 'Pabrik Sepatu Puma',
    tag: 'Manufaktur & Olahraga',
    logoText: 'PUMA',
    logoBg: 'bg-red-50 border-red-200',
    logoTextColor: 'text-red-700',
  },
  {
    id: 'cli-2',
    name: 'PT. Insan Asia Nusantara',
    sector: 'MB Indofood Tower',
    tag: 'Properti & Perkantoan',
    logoText: 'IAN',
    logoBg: 'bg-blue-50 border-blue-200',
    logoTextColor: 'text-blue-700',
  },
  {
    id: 'cli-3',
    name: 'PT. Putra Pesona Manggala',
    sector: 'D Hotel Jakarta',
    tag: 'Hospitality & Perhotelan',
    logoText: 'PPM',
    logoBg: 'bg-amber-50 border-amber-200',
    logoTextColor: 'text-amber-800',
  },
  {
    id: 'cli-4',
    name: 'Hotel Park Royal Sentul',
    sector: 'Hospitality & Perhotelan',
    tag: 'Resort & Perhotelan',
    logoText: 'ROYAL',
    logoBg: 'bg-emerald-50 border-emerald-200',
    logoTextColor: 'text-emerald-800',
  },
  {
    id: 'cli-5',
    name: 'PT. Shansui Karya Bandara',
    sector: 'Hotel Ibis Bandara Soetta',
    tag: 'Hospitality & Perhotelan',
    logoText: 'IBIS',
    logoBg: 'bg-lime-50 border-lime-200',
    logoTextColor: 'text-lime-800',
  },
  {
    id: 'cli-6',
    name: 'Crystal Jade Kitchen',
    sector: 'Food & Beverage',
    tag: 'Restoran & Kuliner',
    logoText: 'CJ',
    logoBg: 'bg-purple-50 border-purple-200',
    logoTextColor: 'text-purple-800',
  },
  {
    id: 'cli-7',
    name: 'PT. Central Mega Kencana',
    sector: 'Pabrik Perhiasan Franc & CO',
    tag: 'Perhiasan & Ritel',
    logoText: 'CMK',
    logoBg: 'bg-[#1B254B] border-slate-700',
    logoTextColor: 'text-amber-400',
  },
  {
    id: 'cli-8',
    name: 'Cosmax',
    sector: 'Pabrik Kosmetik Korea',
    tag: 'Manufaktur & Farmasi',
    logoText: 'COSMAX',
    logoBg: 'bg-rose-50 border-rose-200',
    logoTextColor: 'text-rose-700',
  },
  {
    id: 'cli-9',
    name: 'Kemenkes RI',
    sector: 'Sektor Pemerintahan',
    tag: 'Kementerian Kesehatan',
    logoText: 'KEMENKES',
    logoBg: 'bg-teal-50 border-teal-200',
    logoTextColor: 'text-teal-800',
  },
  {
    id: 'cli-10',
    name: 'PT. Hanson International Tbk',
    sector: 'Sektor Investasi & Properti',
    tag: 'Properti & Investasi',
    logoText: 'HANSON',
    logoBg: 'bg-orange-50 border-orange-200',
    logoTextColor: 'text-orange-700',
  },
  {
    id: 'cli-11',
    name: 'PT. Diamond International',
    sector: 'Pabrik Sepatu New Balance',
    tag: 'Manufaktur & Olahraga',
    logoText: 'NB',
    logoBg: 'bg-sky-50 border-sky-200',
    logoTextColor: 'text-sky-800',
  },
  {
    id: 'cli-12',
    name: 'PT. Pratama Abadi Industri',
    sector: 'Pabrik Sepatu Nike',
    tag: 'Manufaktur & Olahraga',
    logoText: 'NIKE',
    logoBg: 'bg-slate-100 border-slate-300',
    logoTextColor: 'text-slate-900',
  },
  {
    id: 'cli-13',
    name: 'PT. Pancha Dana (Amaris Tebet)',
    sector: 'Sektor Perhotelan',
    tag: 'Hospitality & Perhotelan',
    logoText: 'AMARIS',
    logoBg: 'bg-indigo-50 border-indigo-200',
    logoTextColor: 'text-indigo-800',
  },
  {
    id: 'cli-14',
    name: 'PT. Logam Jaya Abadi',
    sector: 'Industri Pengolahan Logam',
    tag: 'Manufaktur & Industri Heavy',
    logoText: 'LJA',
    logoBg: 'bg-stone-100 border-stone-300',
    logoTextColor: 'text-stone-800',
  },
  {
    id: 'cli-15',
    name: 'PT. Tambang Berkat Bersaudara',
    sector: 'Sektor Pertambangan',
    tag: 'Pertambangan & Energi',
    logoText: 'TBB',
    logoBg: 'bg-yellow-50 border-yellow-200',
    logoTextColor: 'text-yellow-800',
  },
];

export const ClientPortfolioSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('all');

  const tags = [
    { id: 'all', label: 'Semua Klien' },
    { id: 'Manufaktur & Olahraga', label: 'Manufaktur & Sepatu' },
    { id: 'Hospitality & Perhotelan', label: 'Hotel & Restoran' },
    { id: 'Properti & Perkantoan', label: 'Properti & Gedung' },
    { id: 'Kementerian Kesehatan', label: 'Instansi Pemerintah' },
  ];

  const filteredClients = CLIENT_PORTFOLIO_LIST.filter((client) => {
    const matchesSearch =
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.sector.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.tag.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesTag =
      selectedTag === 'all' ||
      client.tag.toLowerCase().includes(selectedTag.toLowerCase()) ||
      (selectedTag === 'Hospitality & Perhotelan' && (client.tag.includes('Perhotelan') || client.tag.includes('Restoran')));

    return matchesSearch && matchesTag;
  });

  const handleConsult = (clientName: string) => {
    const text = `Halo S.A. Consulting, saya mau bertanya mengenai perizinan legalitas untuk usaha sejenis ${clientName}.`;
    window.open(`https://wa.me/6281290008892?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="klien" className="py-20 bg-slate-50/70 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Title Header Matching Screenshot */}
        <div className="space-y-3">
          <div className="inline-block">
            <h2 className="text-3xl sm:text-4xl font-black text-[#1B254B] tracking-tight font-heading">
              Portofolio Klien Kami
            </h2>
            <div className="h-1.5 w-20 bg-[#00A86B] rounded-full mt-2" />
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            Berikut adalah sebagian dari klien nasional maupun internasional yang telah mempercayakan pengurusan legalitas dan perizinannya kepada S.A. Consulting:
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/90 shadow-xs">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari nama perusahaan atau sektor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-800 font-medium focus:outline-none focus:border-[#F95716] transition-all"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
            {tags.map((t) => (
              <button
                key={t.id}
                onClick={() => setSelectedTag(t.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  selectedTag === t.id
                    ? 'bg-[#1B254B] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Client Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClients.map((client) => (
            <div
              key={client.id}
              onClick={() => handleConsult(client.name)}
              className="bg-white rounded-2xl p-5 border border-slate-200/90 hover:border-[#00A86B]/50 hover:shadow-lg transition-all duration-300 flex items-center gap-4 group cursor-pointer relative overflow-hidden"
            >
              {/* Logo / Badge Frame */}
              <div
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border flex items-center justify-center font-black text-xs sm:text-sm tracking-wider text-center p-2 shrink-0 transition-transform duration-300 group-hover:scale-105 shadow-2xs ${client.logoBg} ${client.logoTextColor}`}
              >
                <span>{client.logoText}</span>
              </div>

              {/* Client Info */}
              <div className="space-y-1 flex-1 min-w-0">
                <h3 className="text-base font-black text-[#1B254B] group-hover:text-[#00A86B] transition-colors leading-snug truncate">
                  {client.name}
                </h3>
                <p className="text-xs font-semibold text-slate-500 truncate">
                  {client.sector}
                </p>
                <div className="pt-1">
                  <span className="inline-block px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-bold text-slate-600">
                    {client.tag}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredClients.length === 0 && (
          <div className="text-center py-12 bg-white rounded-3xl border border-slate-200 space-y-3">
            <Building2 className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-sm font-bold text-slate-600">Klien yang Anda cari tidak ditemukan.</p>
            <button
              onClick={() => { setSearchTerm(''); setSelectedTag('all'); }}
              className="text-xs font-black text-[#F95716] underline cursor-pointer"
            >
              Tampilkan Semua Klien
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
