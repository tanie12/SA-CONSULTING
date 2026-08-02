import { ServiceItem, ServiceCategoryMeta } from '../types';

export const SERVICE_CATEGORIES: ServiceCategoryMeta[] = [
  {
    slug: 'legalitas-usaha',
    codePrefix: 'LGL',
    label: 'Legalitas Usaha',
    description: 'Pendirian PT, PT PMA, CV, Firma, Yayasan, Koperasi, dan Legalitas Perusahaan',
    iconName: 'Building2',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    totalServices: 22,
  },
  {
    slug: 'pangan-mbg',
    codePrefix: 'MBG',
    label: 'Perizinan Pangan & Dapur MBG',
    description: 'Izin Dapur Makan Bergizi Gratis (MBG), SLHS, Halal, HACCP, & ISO 22000',
    iconName: 'Utensils',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    totalServices: 13,
  },
  {
    slug: 'izin-tka',
    codePrefix: 'TKA',
    label: 'Izin Tenaga Kerja Asing (TKA)',
    description: 'KITAS Investor, KITAS Pekerja, Family KITAS, RPTKA, Notifikasi, & VOA',
    iconName: 'Globe',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
    totalServices: 16,
  },
  {
    slug: 'izin-bangunan',
    codePrefix: 'BGN',
    label: 'Izin Bangunan & Gedung',
    description: 'PBG (Pengganti IMB), SLF (Sertifikat Laik Fungsi), Andalalin, & Amdal Gedung',
    iconName: 'Home',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    totalServices: 15,
  },
  {
    slug: 'izin-usaha-industri',
    codePrefix: 'USH',
    label: 'Izin Usaha & Industri',
    description: 'NIB OSS RBA, Izin Usaha Industri, BPOM, Sertifikasi Halal, & Ekspor Impor',
    iconName: 'ShieldCheck',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
    totalServices: 20,
  },
  {
    slug: 'kesehatan',
    codePrefix: 'KSH',
    label: 'Kesehatan & Fasilitas Medis',
    description: 'Izin Operasional Klinik Pratama/Utama, Apotek, Rumah Sakit, & SATUSEHAT',
    iconName: 'Activity',
    badgeColor: 'bg-teal-100 text-teal-800 border-teal-200',
    totalServices: 12,
  },
  {
    slug: 'izin-pertanahan',
    codePrefix: 'PRT',
    label: 'Izin Pertanahan & BPN',
    description: 'Sertifikat Hak Milik, HGB, Hak Pakai, Pemecahan/Balik Nama, & Plotting ZNT',
    iconName: 'MapPin',
    badgeColor: 'bg-stone-100 text-stone-800 border-stone-200',
    totalServices: 12,
  },
  {
    slug: 'izin-lingkungan-k3',
    codePrefix: 'LKG',
    label: 'Izin Lingkungan & K3',
    description: 'AMDAL, UKL-UPL, SPPL, Pertek Limbah/Emisi, SKK/SMK3 Kemenaker, & K3 Umum',
    iconName: 'Leaf',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    totalServices: 13,
  },
  {
    slug: 'izin-pertambangan',
    codePrefix: 'TAM',
    label: 'Izin Pertambangan',
    description: 'WIUP, IUP Eksplorasi, IUP Operasi Produksi, IUJP, RKAB, & Reklamasi Tambang',
    iconName: 'Pickaxe',
    badgeColor: 'bg-orange-100 text-orange-800 border-orange-200',
    totalServices: 10,
  },
  {
    slug: 'perpajakan-perbankan',
    codePrefix: 'PJK',
    label: 'Perpajakan & Perbankan',
    description: 'NPWP Badan, Pengukuhan PKP, SPT Masa/Tahunan, Audit, & Rekening Perusahaan',
    iconName: 'Calculator',
    badgeColor: 'bg-cyan-100 text-cyan-800 border-cyan-200',
    totalServices: 14,
  },
  {
    slug: 'hukum-umum',
    codePrefix: 'HKM',
    label: 'Hukum Umum & HAKI',
    description: 'Drafting Kontrak, Legal Opinion, Due Diligence, Somasi, HAKI Merek/Paten',
    iconName: 'Scale',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
    totalServices: 16,
  },
  {
    slug: 'sistem-manajemen-mutu',
    codePrefix: 'ISO',
    label: 'Sistem Manajemen & Mutu',
    description: 'Sertifikasi ISO 9001, 14001, 45001, 27001, 22000, 37001, & SMK3 Kemenaker',
    iconName: 'Award',
    badgeColor: 'bg-sky-100 text-sky-800 border-sky-200',
    totalServices: 12,
  },
];

const RAW_SERVICES = [
  // 001 - 022 LEGALITAS USAHA
  { numId: '001', code: 'LGL-PT-0', cat: 'legalitas-usaha', label: 'LEGALITAS USAHA', title: 'AKTA & SK PERSEROAN TERBATAS (PT) MIKRO (MODAL DASAR < 1 M)', price: 3500000, dur: '3-5 Hari Kerja', pop: true },
  { numId: '002', code: 'LGL-PT-1', cat: 'legalitas-usaha', label: 'LEGALITAS USAHA', title: 'AKTA & SK PERSEROAN TERBATAS (PT) KECIL (MODAL DASAR 1 - 5 M)', price: 4500000, dur: '3-5 Hari Kerja', pop: true },
  { numId: '003', code: 'LGL-PT-2', cat: 'legalitas-usaha', label: 'LEGALITAS USAHA', title: 'AKTA & SK PERSEROAN TERBATAS (PT) MENENGAH (MODAL DASAR 5 - 10 M)', price: 6500000, dur: '4-6 Hari Kerja', pop: false },
  { numId: '004', code: 'LGL-PT-3', cat: 'legalitas-usaha', label: 'LEGALITAS USAHA', title: 'AKTA & SK PERSEROAN TERBATAS (PT) BESAR (MODAL DASAR > 10 M)', price: 8500000, dur: '5-7 Hari Kerja', pop: false },
  { numId: '005', code: 'LGL-PT-PMA', cat: 'legalitas-usaha', label: 'LEGALITAS USAHA', title: 'AKTA & SK PERSEROAN TERBATAS PENANAMAN MODAL ASING (PT PMA)', price: 12500000, dur: '7-10 Hari Kerja', pop: true },
  { numId: '006', code: 'LGL-CV', cat: 'legalitas-usaha', label: 'LEGALITAS USAHA', title: 'AKTA & SK COMMANDITAIRE VENNOOTSCHAP (CV)', price: 2500000, dur: '2-4 Hari Kerja', pop: true },
  { numId: '007', code: 'LGL-FRM', cat: 'legalitas-usaha', label: 'LEGALITAS USAHA', title: 'AKTA & SK FIRMA', price: 3000000, dur: '3-5 Hari Kerja', pop: false },
  { numId: '008', code: 'LGL-YYS', cat: 'legalitas-usaha', label: 'LEGALITAS USAHA', title: 'AKTA & SK YAYASAN', price: 4000000, dur: '5-7 Hari Kerja', pop: false },
  { numId: '009', code: 'LGL-PER', cat: 'legalitas-usaha', label: 'LEGALITAS USAHA', title: 'AKTA & SK PERKUMPULAN', price: 4000000, dur: '5-7 Hari Kerja', pop: false },
  { numId: '010', code: 'LGL-KOP', cat: 'legalitas-usaha', label: 'LEGALITAS USAHA', title: 'AKTA & SK KOPERASI', price: 5000000, dur: '7-10 Hari Kerja', pop: false },
  { numId: '011', code: 'LGL-ORG', cat: 'legalitas-usaha', label: 'LEGALITAS USAHA', title: 'AKTA & SK ORGANISASI', price: 4500000, dur: '5-7 Hari Kerja', pop: false },
  { numId: '012', code: 'LGL-REV', cat: 'legalitas-usaha', label: 'LEGALITAS USAHA', title: 'AKTA & SK PERUBAHAN ANGGARAN DASAR (PERUBAHAN PT/CV)', price: 2800000, dur: '2-4 Hari Kerja', pop: true },
  { numId: '013', code: 'LGL-JBS', cat: 'legalitas-usaha', label: 'LEGALITAS USAHA', title: 'JASA DIREKSI & KOMISARIS NOMINEE LEGAL', price: 7500000, dur: '3-5 Hari Kerja', pop: false },
  { numId: '014', code: 'LGL-DISS-PT', cat: 'legalitas-usaha', label: 'LEGALITAS USAHA', title: 'PEMBUBARAN / LIKUIDASI PERSEROAN TERBATAS (PT)', price: 15000000, dur: '30-60 Hari Kerja', pop: false },
  { numId: '015', code: 'LGL-DISS-CV', cat: 'legalitas-usaha', label: 'LEGALITAS USAHA', title: 'PEMBUBARAN COMMANDITAIRE VENNOOTSCHAP (CV)', price: 6000000, dur: '14-30 Hari Kerja', pop: false },
  { numId: '016', code: 'LGL-BRNCH-CLS', cat: 'legalitas-usaha', label: 'LEGALITAS USAHA', title: 'PENUTUPAN KANTOR CABANG PERUSAHAAN', price: 4000000, dur: '7-14 Hari Kerja', pop: false },
  { numId: '017', code: 'LGL-CONSULT', cat: 'legalitas-usaha', label: 'LEGALITAS USAHA', title: 'KONSULTASI STRUKTUR LEGALITAS USAHA & DRAFTING AKTA', price: 1000000, dur: '1 Hari Kerja', pop: false },
  { numId: '018', code: 'LGL-VO-A', cat: 'legalitas-usaha', label: 'LEGALITAS USAHA', title: 'VIRTUAL OFFICE GRADE A + DOMISILI HUKUM (1 TAHUN)', price: 3500000, dur: '1 Hari Kerja', pop: true },
  { numId: '019', code: 'LGL-PT-PERORANGAN', cat: 'legalitas-usaha', label: 'LEGALITAS USAHA', title: 'PENDIRIAN PT PERORANGAN (PT UMKM SIKAP TUNGGAL)', price: 1200000, dur: '1-2 Hari Kerja', pop: true },
  { numId: '020', code: 'LGL-OPINION', cat: 'legalitas-usaha', label: 'LEGALITAS USAHA', title: 'LEGAL OPINION STRUKTUR KEPEMILIKAN SAHAM & VESTING', price: 3500000, dur: '2-3 Hari Kerja', pop: false },
  { numId: '021', code: 'LGL-DUE-DILIGENCE', cat: 'legalitas-usaha', label: 'LEGALITAS USAHA', title: 'LEGAL DUE DILIGENCE AKUISISI & MERGER PERUSAHAAN', price: 18000000, dur: '10-20 Hari Kerja', pop: false },
  { numId: '022', code: 'LGL-JV-CONTRACT', cat: 'legalitas-usaha', label: 'LEGALITAS USAHA', title: 'PENYUSUNAN KONTRAK JOINT VENTURE & KONSORSIUM', price: 5000000, dur: '3-5 Hari Kerja', pop: false },

  // 023 - 038 IZIN TENAGA KERJA ASING
  { numId: '023', code: 'TKA-KIT-INV', cat: 'izin-tka', label: 'IZIN TENAGA KERJA ASING', title: 'KITAS INVESTOR (C313 / C314) MASA BERLAKU 1 - 2 TAHUN', price: 11500000, dur: '7-10 Hari Kerja', pop: true },
  { numId: '024', code: 'TKA-KIT-WRK', cat: 'izin-tka', label: 'IZIN TENAGA KERJA ASING', title: 'KITAS PEKERJA / TENAGA AHLI ASING (E23 / C312)', price: 12500000, dur: '10-14 Hari Kerja', pop: true },
  { numId: '025', code: 'TKA-KIT-FAM', cat: 'izin-tka', label: 'IZIN TENAGA KERJA ASING', title: 'KITAS FAMILY / DEPENDENT (SUAMI/ISTRI/ANAK WNA)', price: 9500000, dur: '7-10 Hari Kerja', pop: false },
  { numId: '026', code: 'TKA-RPTKA', cat: 'izin-tka', label: 'IZIN TENAGA KERJA ASING', title: 'PENGESAHAN RPTKA (Rencana Penggunaan TKA) KEMNAKER', price: 4500000, dur: '3-5 Hari Kerja', pop: true },
  { numId: '027', code: 'TKA-NOTIF', cat: 'izin-tka', label: 'IZIN TENAGA KERJA ASING', title: 'NOTIFIKASI / PERIZINAN KERJA KEMNAKER RI', price: 3000000, dur: '2-3 Hari Kerja', pop: false },
  { numId: '028', code: 'TKA-EPO', cat: 'izin-tka', label: 'IZIN TENAGA KERJA ASING', title: 'EPO (EXIT PERMIT ONLY) & PENGEMBALIAN DOKUMEN IMIGRASI', price: 1800000, dur: '2-3 Hari Kerja', pop: false },
  { numId: '029', code: 'TKA-ERP', cat: 'izin-tka', label: 'IZIN TENAGA KERJA ASING', title: 'ERP (EXIT RE-ENTRY PERMIT) IMIGRASI', price: 2000000, dur: '2-3 Hari Kerja', pop: false },
  { numId: '030', code: 'TKA-VOA-EXT', cat: 'izin-tka', label: 'IZIN TENAGA KERJA ASING', title: 'PERPANJANGAN VISA ON ARRIVAL (VOA) IMIGRASI', price: 1500000, dur: '2-3 Hari Kerja', pop: true },
  { numId: '031', code: 'TKA-VISA-MULTI', cat: 'izin-tka', label: 'IZIN TENAGA KERJA ASING', title: 'VISA BISNIS MULTIPLE ENTRY (D212 / C12)', price: 4500000, dur: '3-5 Hari Kerja', pop: false },
  { numId: '032', code: 'TKA-VISA-SINGLE', cat: 'izin-tka', label: 'IZIN TENAGA KERJA ASING', title: 'VISA BISNIS SINGLE ENTRY (C2 / C6)', price: 2800000, dur: '2-4 Hari Kerja', pop: false },
  { numId: '033', code: 'TKA-SKTT', cat: 'izin-tka', label: 'IZIN TENAGA KERJA ASING', title: 'PENGURUSAN SKTT (SURAT KETERANGAN TINGGAL TETAP) DISDUKCAPIL', price: 1500000, dur: '3-5 Hari Kerja', pop: false },
  { numId: '034', code: 'TKA-STM', cat: 'izin-tka', label: 'IZIN TENAGA KERJA ASING', title: 'SURAT TANDA MELAPOR (STM) KEPOLISIAN UNTUK TKA', price: 1000000, dur: '1-2 Hari Kerja', pop: false },
  { numId: '035', code: 'TKA-KITAP-INV', cat: 'izin-tka', label: 'IZIN TENAGA KERJA ASING', title: 'KITAP INVESTOR (IZIN TINGGAL TETAP 5 TAHUN)', price: 28000000, dur: '14-21 Hari Kerja', pop: false },
  { numId: '036', code: 'TKA-KITAP-WRK', cat: 'izin-tka', label: 'IZIN TENAGA KERJA ASING', title: 'KITAP PEKERJA / EKSPATRIAT TETAP', price: 32000000, dur: '14-21 Hari Kerja', pop: false },
  { numId: '037', code: 'TKA-REP-DKP', cat: 'izin-tka', label: 'IZIN TENAGA KERJA ASING', title: 'PENGURUSAN REKENING & SETORAN DKP-TKA KEMNAKER', price: 1500000, dur: '1 Hari Kerja', pop: false },
  { numId: '038', code: 'TKA-MUTATION', cat: 'izin-tka', label: 'IZIN TENAGA KERJA ASING', title: 'MUTASI PASPOR & ALAMAT TKA KANTOR IMIGRASI', price: 1800000, dur: '2-3 Hari Kerja', pop: false },

  // 039 - 050 IZIN PERTANAHAN
  { numId: '039', code: 'PRT-HGB-0', cat: 'izin-pertanahan', label: 'IZIN PERTANAHAN', title: 'PENGURUSAN HAK GUNA BANGUNAN (HGB) ATAS NAMA PT', price: 8500000, dur: '14-30 Hari Kerja', pop: true },
  { numId: '040', code: 'PRT-HM-0', cat: 'izin-pertanahan', label: 'IZIN PERTANAHAN', title: 'PENDAFTARAN SERTIFIKAT HAK MILIK (SHM) BPN', price: 7500000, dur: '14-30 Hari Kerja', pop: false },
  { numId: '041', code: 'PRT-HP-0', cat: 'izin-pertanahan', label: 'IZIN PERTANAHAN', title: 'PENGURUSAN HAK PAKAI UNTUK WNA / BADAN HUKUM', price: 9500000, dur: '14-30 Hari Kerja', pop: false },
  { numId: '042', code: 'PRT-SPLIT', cat: 'izin-pertanahan', label: 'IZIN PERTANAHAN', title: 'PEMECHAN SERTIFIKAT TANAH (PEMECAHAN SHM/HGB)', price: 4500000, dur: '10-20 Hari Kerja', pop: false },
  { numId: '043', code: 'PRT-MERGE', cat: 'izin-pertanahan', label: 'IZIN PERTANAHAN', title: 'PENGGABUNGAN SERTIFIKAT TANAH BPN', price: 5000000, dur: '10-20 Hari Kerja', pop: false },
  { numId: '044', code: 'PRT-BALIK-NAMA', cat: 'izin-pertanahan', label: 'IZIN PERTANAHAN', title: 'BALIK NAMA SERTIFIKAT TANAH (JUAL BELI / HIBAH / WARIS)', price: 3500000, dur: '7-14 Hari Kerja', pop: true },
  { numId: '045', code: 'PRT-ZNT', cat: 'izin-pertanahan', label: 'IZIN PERTANAHAN', title: 'PENGECEKAN & PLOTTING ZONA NILAI TANAH (ZNT) BPN', price: 1500000, dur: '2-3 Hari Kerja', pop: false },
  { numId: '046', code: 'PRT-SKPT', cat: 'izin-pertanahan', label: 'IZIN PERTANAHAN', title: 'SURAT KETERANGAN PENDAFTARAN TANAH (SKPT) BPN', price: 1800000, dur: '3-5 Hari Kerja', pop: false },
  { numId: '047', code: 'PRT-CONV', cat: 'izin-pertanahan', label: 'IZIN PERTANAHAN', title: 'KONVERSI HAK ATAS TANAH ADAT / GIRIK KE SERTIFIKAT', price: 12000000, dur: '30-60 Hari Kerja', pop: false },
  { numId: '048', code: 'PRT-PBB', cat: 'izin-pertanahan', label: 'IZIN PERTANAHAN', title: 'PENDAFTARAN & MUTASI NOP PBB BADAN USAHA', price: 2000000, dur: '5-10 Hari Kerja', pop: false },
  { numId: '049', code: 'PRT-ROYA', cat: 'izin-pertanahan', label: 'IZIN PERTANAHAN', title: 'PENGURUSAN ROYA HAK TANGGUNGAN SERTIFIKAT BPN', price: 1500000, dur: '3-5 Hari Kerja', pop: true },
  { numId: '050', code: 'PRT-PERPANJANGAN', cat: 'izin-pertanahan', label: 'IZIN PERTANAHAN', title: 'PERPANJANGAN JANGKA WAKTU HGB PERUSAHAAN', price: 8000000, dur: '14-30 Hari Kerja', pop: false },

  // 051 - 065 IZIN BANGUNAN
  { numId: '051', code: 'BGN-PBG-RES', cat: 'izin-bangunan', label: 'IZIN BANGUNAN', title: 'PBG (PERSETUJUAN BANGUNAN GEDUNG) RUMAH TINGGAL', price: 5500000, dur: '7-14 Hari Kerja', pop: true },
  { numId: '052', code: 'BGN-PBG-COM', cat: 'izin-bangunan', label: 'IZIN BANGUNAN', title: 'PBG GEDUNG KOMERSIAL / KANTOR / RUKO / HOTEL', price: 15000000, dur: '14-30 Hari Kerja', pop: true },
  { numId: '053', code: 'BGN-PBG-IND', cat: 'izin-bangunan', label: 'IZIN BANGUNAN', title: 'PBG PABRIK / GUDANG / FASILITAS INDUSTRI', price: 22000000, dur: '20-40 Hari Kerja', pop: true },
  { numId: '054', code: 'BGN-SLF-COM', cat: 'izin-bangunan', label: 'IZIN BANGUNAN', title: 'SLF (SERTIFIKAT LAIK FUNGSI) GEDUNG KOMERSIAL', price: 18000000, dur: '20-40 Hari Kerja', pop: true },
  { numId: '055', code: 'BGN-SLF-IND', cat: 'izin-bangunan', label: 'IZIN BANGUNAN', title: 'SLF PABRIK / GUDANG KAWASAN INDUSTRI', price: 25000000, dur: '30-45 Hari Kerja', pop: true },
  { numId: '056', code: 'BGN-ANDALALIN', cat: 'izin-bangunan', label: 'IZIN BANGUNAN', title: 'DOKUMEN & REKOMENDASI ANDALALIN (ANALISIS DAMPAL LALU LINTAS)', price: 12500000, dur: '14-25 Hari Kerja', pop: true },
  { numId: '057', code: 'BGN-AMD-BGN', cat: 'izin-bangunan', label: 'IZIN BANGUNAN', title: 'AMDAL BANGUNAN & KAWASAN TERPADU', price: 45000000, dur: '45-90 Hari Kerja', pop: false },
  { numId: '058', code: 'BGN-UKL-UPL', cat: 'izin-bangunan', label: 'IZIN BANGUNAN', title: 'UKL-UPL BANGUNAN GEDUNG / KAWASAN', price: 12000000, dur: '14-30 Hari Kerja', pop: false },
  { numId: '059', code: 'BGN-PEIL-BANJIR', cat: 'izin-bangunan', label: 'IZIN BANGUNAN', title: 'REKOMENDASI PEIL BANJIR & DRAINASE DINAS PUPR', price: 6500000, dur: '7-14 Hari Kerja', pop: false },
  { numId: '060', code: 'BGN-DED-ARCH', cat: 'izin-bangunan', label: 'IZIN BANGUNAN', title: 'DED (DETAILED ENGINEERING DESIGN) & GAMBAR AS-BUILT', price: 8500000, dur: '10-20 Hari Kerja', pop: false },
  { numId: '061', code: 'BGN-FEASIBILITY', cat: 'izin-bangunan', label: 'IZIN BANGUNAN', title: 'KAJIAN KELAYAKAN BANGUNAN & TIM TPT/TPA SIMBG', price: 9500000, dur: '10-15 Hari Kerja', pop: false },
  { numId: '062', code: 'BGN-STRUCT-AUDIT', cat: 'izin-bangunan', label: 'IZIN BANGUNAN', title: 'AUDIT KELAYAKAN STRUKTUR GEDUNG / NDT TEST', price: 15000000, dur: '10-20 Hari Kerja', pop: false },
  { numId: '063', code: 'BGN-FIRE-CERT', cat: 'izin-bangunan', label: 'IZIN BANGUNAN', title: 'SERTIFIKAT KESELAMATAN KEBAKARAN (SKK DAMKAR)', price: 7500000, dur: '7-14 Hari Kerja', pop: true },
  { numId: '064', code: 'BGN-DEMOLITION', cat: 'izin-bangunan', label: 'IZIN BANGUNAN', title: 'IZIN PEMBONGKARAN BANGUNAN (PBG DEMOLISI)', price: 6000000, dur: '7-14 Hari Kerja', pop: false },
  { numId: '065', code: 'BGN-KRK-IRK', cat: 'izin-bangunan', label: 'IZIN BANGUNAN', title: 'PENGURUSAN KRK (KETERANGAN RENCANA KOTA) DINAS TATA RUANG', price: 3500000, dur: '5-10 Hari Kerja', pop: true },

  // 066 - 085 IZIN USAHA & INDUSTRI
  { numId: '066', code: 'USH-OSS-NIB', cat: 'izin-usaha-industri', label: 'IZIN USAHA & INDUSTRI', title: 'REGISTRASI NIB (NOMOR INDUK BERUSAHA) OSS RBA', price: 1500000, dur: '1-2 Hari Kerja', pop: true },
  { numId: '067', code: 'USH-OSS-MIGRATE', cat: 'izin-usaha-industri', label: 'IZIN USAHA & INDUSTRI', title: 'MIGRASI AKUN OSS LAMA KE OSS RBA TERBARU', price: 1200000, dur: '1 Hari Kerja', pop: false },
  { numId: '068', code: 'USH-OSS-UPGRADE', cat: 'izin-usaha-industri', label: 'IZIN USAHA & INDUSTRI', title: 'UPGRADE RISIKO MENENGAH TINGGI / TINGGI OSS RBA', price: 2500000, dur: '2-4 Hari Kerja', pop: true },
  { numId: '069', code: 'USH-OSS-VERIF', cat: 'izin-usaha-industri', label: 'IZIN USAHA & INDUSTRI', title: 'VERIFIKASI SERTIFIKAT STANDAR KEMENTERIAN / DINAS', price: 3500000, dur: '5-10 Hari Kerja', pop: true },
  { numId: '070', code: 'USH-IUI-IND', cat: 'izin-usaha-industri', label: 'IZIN USAHA & INDUSTRI', title: 'IZIN USAHA INDUSTRI (IUI) & AKUN SIINAS KEMENPERIN', price: 4500000, dur: '5-7 Hari Kerja', pop: true },
  { numId: '071', code: 'USH-EXP-IMP', cat: 'izin-usaha-industri', label: 'IZIN USAHA & INDUSTRI', title: 'IZIN EKSPOR IMPOR (API-U / API-P & HAK AKSES BEA CUKAI)', price: 3500000, dur: '3-5 Hari Kerja', pop: true },
  { numId: '072', code: 'USH-BPOM-MD', cat: 'izin-usaha-industri', label: 'IZIN USAHA & INDUSTRI', title: 'IZIN EDAR BPOM MD (MAKANAN / MINUMAN DALAM NEGERI)', price: 6500000, dur: '14-25 Hari Kerja', pop: true },
  { numId: '073', code: 'USH-BPOM-ML', cat: 'izin-usaha-industri', label: 'IZIN USAHA & INDUSTRI', title: 'IZIN EDAR BPOM ML (MAKANAN / MINUMAN IMPOR)', price: 8500000, dur: '15-30 Hari Kerja', pop: false },
  { numId: '074', code: 'USH-BPOM-KOS', cat: 'izin-usaha-industri', label: 'IZIN USAHA & INDUSTRI', title: 'NOTIFIKASI BPOM KOSMETIK & DOKUMEN INFORMASI PRODUK (DIP)', price: 4500000, dur: '10-20 Hari Kerja', pop: true },
  { numId: '075', code: 'USH-BPOM-TR', cat: 'izin-usaha-industri', label: 'IZIN USAHA & INDUSTRI', title: 'IZIN EDAR BPOM TR (OBAT TRADISIONAL & HERBAL)', price: 7500000, dur: '15-30 Hari Kerja', pop: false },
  { numId: '076', code: 'USH-HALAL-BPJPH', cat: 'izin-usaha-industri', label: 'IZIN USAHA & INDUSTRI', title: 'SERTIFIKASI HALAL REGULER BPJPH KEMENAG', price: 3500000, dur: '10-20 Hari Kerja', pop: true },
  { numId: '077', code: 'USH-POST-BORDER', cat: 'izin-usaha-industri', label: 'IZIN USAHA & INDUSTRI', title: 'VERIFIKASI POST BORDER & LARTAS KEMENTERIAN PERDAGANGAN', price: 4000000, dur: '3-5 Hari Kerja', pop: false },
  { numId: '078', code: 'USH-WHOLESALE', cat: 'izin-usaha-industri', label: 'IZIN USAHA & INDUSTRI', title: 'PERIZINAN PERDAGANGAN BESAR (PERDAGANGAN EKSPOR/IMPOR/DISTRIBUTOR)', price: 3500000, dur: '3-5 Hari Kerja', pop: false },
  { numId: '079', code: 'USH-ECOMMERCE', cat: 'izin-usaha-industri', label: 'IZIN USAHA & INDUSTRI', title: 'PERIZINAN USAHA E-COMMERCE / PSE KEMKOMINFO', price: 2500000, dur: '2-4 Hari Kerja', pop: true },
  { numId: '080', code: 'USH-ALKES-PKRT', cat: 'izin-usaha-industri', label: 'IZIN USAHA & INDUSTRI', title: 'IZIN EDAR ALAT KESAHATAN & PKRT KEMENKES', price: 8500000, dur: '14-30 Hari Kerja', pop: true },
  { numId: '081', code: 'USH-TRANS-B3', cat: 'izin-usaha-industri', label: 'IZIN USAHA & INDUSTRI', title: 'IZIN ANGKUTAN BARANG B3 / BAHAYA KEMENHUB', price: 15000000, dur: '20-30 Hari Kerja', pop: false },
  { numId: '082', code: 'USH-TOURISM', cat: 'izin-usaha-industri', label: 'IZIN USAHA & INDUSTRI', title: 'TDUP / IZIN USAHA PARIWISATA (TRAVEL, HOTEL, RESTO, CAFE)', price: 4000000, dur: '5-10 Hari Kerja', pop: true },
  { numId: '083', code: 'USH-SBU-JK', cat: 'izin-usaha-industri', label: 'IZIN USAHA & INDUSTRI', title: 'SBU (SERTIFIKAT BADAN USAHA) KONSTRUKSI LPJK / PUPR', price: 8500000, dur: '10-20 Hari Kerja', pop: true },
  { numId: '084', code: 'USH-LOGISTICS', cat: 'izin-usaha-industri', label: 'IZIN USAHA & INDUSTRI', title: 'IZIN USAHA JASA PENGURUSAN TRANSPORTASI (SIUJPT LOGISTIK)', price: 5000000, dur: '7-14 Hari Kerja', pop: false },
  { numId: '085', code: 'USH-PERTEK-ENV', cat: 'izin-usaha-industri', label: 'IZIN USAHA & INDUSTRI', title: 'PERSETUJUAN TEKNIS LINGKUNGAN INDUSTRI (PERTEK DLH)', price: 9500000, dur: '14-25 Hari Kerja', pop: false },

  // 086 - 098 IZIN LINGKUNGAN DAN K3
  { numId: '086', code: 'LKG-AMD-0', cat: 'izin-lingkungan-k3', label: 'IZIN LINGKUNGAN DAN K3', title: 'DOKUMEN AMDAL (ANALISIS MENGENAI DAMPAL LINGKUNGAN HIDUP)', price: 50000000, dur: '60-120 Hari Kerja', pop: false },
  { numId: '087', code: 'LKG-UKL-UPL', cat: 'izin-lingkungan-k3', label: 'IZIN LINGKUNGAN DAN K3', title: 'DOKUMEN UKL-UPL & PERSETUJUAN LINGKUNGAN (PERLING)', price: 12500000, dur: '14-30 Hari Kerja', pop: true },
  { numId: '088', code: 'LKG-SPPL', cat: 'izin-lingkungan-k3', label: 'IZIN LINGKUNGAN DAN K3', title: 'PERNYATAAN SPPL & INTEGRASI SISTEM OSS RBA', price: 1500000, dur: '1-2 Hari Kerja', pop: true },
  { numId: '089', code: 'LKG-DELH', cat: 'izin-lingkungan-k3', label: 'IZIN LINGKUNGAN DAN K3', title: 'DOKUMEN EVALUASI LINGKUNGAN HIDUP (DELH / DPLH)', price: 18000000, dur: '30-45 Hari Kerja', pop: false },
  { numId: '090', code: 'LKG-WASTE-WATER', cat: 'izin-lingkungan-k3', label: 'IZIN LINGKUNGAN DAN K3', title: 'PERTEK PEMBUANGAN AIR LIMBAH (WWTP / IPAL) DLH', price: 12000000, dur: '14-30 Hari Kerja', pop: true },
  { numId: '091', code: 'LKG-HAZ-WASTE', cat: 'izin-lingkungan-k3', label: 'IZIN LINGKUNGAN DAN K3', title: 'PERTEK & TPS LIMBAH B3 (BAHAN BERBAHAYA BERACUN)', price: 9500000, dur: '14-25 Hari Kerja', pop: true },
  { numId: '092', code: 'LKG-EMISSION', cat: 'izin-lingkungan-k3', label: 'IZIN LINGKUNGAN DAN K3', title: 'PERTEK EMISI UDARA & CEROBONG PABRIK DLH', price: 8500000, dur: '10-20 Hari Kerja', pop: false },
  { numId: '093', code: 'LKG-SMK3-KMNKR', cat: 'izin-lingkungan-k3', label: 'IZIN LINGKUNGAN DAN K3', title: 'SERTIFIKASI SMK3 KEMENAKER (SISTEM MANAJEMEN K3)', price: 15000000, dur: '20-30 Hari Kerja', pop: true },
  { numId: '094', code: 'LKG-K3-UMUM', cat: 'izin-lingkungan-k3', label: 'IZIN LINGKUNGAN DAN K3', title: 'SERTIFIKASI AHILI K3 UMUM KEMENAKER UNTUK PERSONIL', price: 6500000, dur: '7-12 Hari Kerja', pop: true },
  { numId: '095', code: 'LKG-K3-ELEC', cat: 'izin-lingkungan-k3', label: 'IZIN LINGKUNGAN DAN K3', title: 'RITSA K3 LISTRIK & PETIR DISNAKER', price: 5500000, dur: '5-10 Hari Kerja', pop: false },
  { numId: '096', code: 'LKG-K3-VESSEL', cat: 'izin-lingkungan-k3', label: 'IZIN LINGKUNGAN DAN K3', title: 'RITSA K3 BEJANA TEKAN & BOILER DISNAKER', price: 6000000, dur: '5-10 Hari Kerja', pop: false },
  { numId: '097', code: 'LKG-ENV-AUDIT', cat: 'izin-lingkungan-k3', label: 'IZIN LINGKUNGAN DAN K3', title: 'AUDIT LINGKUNGAN HIDUP KEMENTERIAN LHK', price: 25000000, dur: '30-45 Hari Kerja', pop: false },
  { numId: '098', code: 'LKG-CONSULT-K3', cat: 'izin-lingkungan-k3', label: 'IZIN LINGKUNGAN DAN K3', title: 'KONSULTASI DAN AUDIT KEPATUHAN LINGKUNGAN & K3', price: 3500000, dur: '2-3 Hari Kerja', pop: false },

  // 099 - 108 IZIN PERTAMBANGAN
  { numId: '099', code: 'TAM-WIUP-0', cat: 'izin-pertambangan', label: 'IZIN PERTAMBANGAN', title: 'WILAYAH IZIN USAHA PERTAMBANGAN (WIUP) KEMEN ESDM', price: 25000000, dur: '30-60 Hari Kerja', pop: true },
  { numId: '100', code: 'TAM-IUP-EKS', cat: 'izin-pertambangan', label: 'IZIN PERTAMBANGAN', title: 'IUP EKSPLORASI MINERAL & BATUBARA / BATIU/BATUAN', price: 35000000, dur: '45-60 Hari Kerja', pop: true },
  { numId: '101', code: 'TAM-IUP-OP', cat: 'izin-pertambangan', label: 'IZIN PERTAMBANGAN', title: 'IUP OPERASI PRODUKSI KEMENTERIAN ESDM', price: 60000000, dur: '60-90 Hari Kerja', pop: true },
  { numId: '102', code: 'TAM-IUPK', cat: 'izin-pertambangan', label: 'IZIN PERTAMBANGAN', title: 'IZIN USAHA PERTAMBANGAN KHUSUS (IUPK)', price: 85000000, dur: '60-120 Hari Kerja', pop: false },
  { numId: '103', code: 'TAM-IUJP', cat: 'izin-pertambangan', label: 'IZIN PERTAMBANGAN', title: 'IUJP (IZIN USAHA JASA PERTAMBANGAN) KEMEN ESDM', price: 18000000, dur: '20-30 Hari Kerja', pop: true },
  { numId: '104', code: 'TAM-RKAB', cat: 'izin-pertambangan', label: 'IZIN PERTAMBANGAN', title: 'PENYUSUNAN & PERSETUJUAN RKAB (RENCANA KERJA & ANGGARAN BIAYA)', price: 25000000, dur: '30-45 Hari Kerja', pop: true },
  { numId: '105', code: 'TAM-AMD-MINE', cat: 'izin-pertambangan', label: 'IZIN PERTAMBANGAN', title: 'AMDAL TAMBANG & STUDI LINGKUNGAN PERTAMBANGAN', price: 75000000, dur: '60-120 Hari Kerja', pop: false },
  { numId: '106', code: 'TAM-FEASIBILITY', cat: 'izin-pertambangan', label: 'IZIN PERTAMBANGAN', title: 'STUDI KELAYAKAN (FEASIBILITY STUDY) PERTAMBANGAN', price: 30000000, dur: '30-45 Hari Kerja', pop: false },
  { numId: '107', code: 'TAM-REKLAMASI', cat: 'izin-pertambangan', label: 'IZIN PERTAMBANGAN', title: 'RANCANGAN REKLAMASI & PASCA TAMBANG ESDM', price: 20000000, dur: '20-40 Hari Kerja', pop: false },
  { numId: '108', code: 'TAM-CONSULT', cat: 'izin-pertambangan', label: 'IZIN PERTAMBANGAN', title: 'KONSULTASI REGULASI & SENGKETA LAHAN PERTAMBANGAN', price: 5000000, dur: '2-3 Hari Kerja', pop: false },

  // 109 - 122 PERPAJAKAN & PERBANKAN
  { numId: '109', code: 'PJK-NPWP-BADAN', cat: 'perpajakan-perbankan', label: 'PERPAJAKAN & PERBANKAN', title: 'PENDAFTARAN NPWP BADAN USAHA & SKT PAJAK ONLINE', price: 750000, dur: '1 Hari Kerja', pop: true },
  { numId: '110', code: 'PJK-PKP-0', cat: 'perpajakan-perbankan', label: 'PERPAJAKAN & PERBANKAN', title: 'PENGUKUHAN PENGUSAHA KENA PAJAK (PKP) & SURVEY KPP', price: 2500000, dur: '3-5 Hari Kerja', pop: true },
  { numId: '111', code: 'PJK-EFAKTUR', cat: 'perpajakan-perbankan', label: 'PERPAJAKAN & PERBANKAN', title: 'PENGURUSAN SERTIFIKAT ELEKTRONIK PAJAK & ENOFA E-FAKTUR', price: 1200000, dur: '1-2 Hari Kerja', pop: true },
  { numId: '112', code: 'PJK-SPT-MASA', cat: 'perpajakan-perbankan', label: 'PERPAJAKAN & PERBANKAN', title: 'PELAPORAN SPT MASA PPH 21, 23, 4(2) & PPN (BULANAN)', price: 1500000, dur: '2-3 Hari Kerja', pop: true },
  { numId: '113', code: 'PJK-SPT-TAHUNAN', cat: 'perpajakan-perbankan', label: 'PERPAJAKAN & PERBANKAN', title: 'PELAPORAN SPT TAHUNAN BADAN USAHA (FORM 1771)', price: 3500000, dur: '3-5 Hari Kerja', pop: true },
  { numId: '114', code: 'PJK-AUDIT-FIN', cat: 'perpajakan-perbankan', label: 'PERPAJAKAN & PERBANKAN', title: 'AUDIT LAPORAN KEUANGAN INDEPENDEN OLEH KAP (KANTOR AKUNTAN)', price: 8500000, dur: '10-20 Hari Kerja', pop: true },
  { numId: '115', code: 'PJK-BOOKKEEPING', cat: 'perpajakan-perbankan', label: 'PERPAJAKAN & PERBANKAN', title: 'JASA PEMBUKUAN AKUNTANSI BULANAN PERUSAHAAN', price: 2000000, dur: 'Bulanan', pop: false },
  { numId: '116', code: 'PJK-BANK-ACC', cat: 'perpajakan-perbankan', label: 'PERPAJAKAN & PERBANKAN', title: 'PENDAMPINGAN PEMBUKAAN REKENING BANK GIRO PERUSAHAAN', price: 1500000, dur: '1-2 Hari Kerja', pop: true },
  { numId: '117', code: 'PJK-TAX-PLAN', cat: 'perpajakan-perbankan', label: 'PERPAJAKAN & PERBANKAN', title: 'PERENCANAAN PAJAK LEGAL (TAX PLANNING) BADAN & PMA', price: 5000000, dur: '3-5 Hari Kerja', pop: false },
  { numId: '118', code: 'PJK-DEBT-RESTRUCT', cat: 'perpajakan-perbankan', label: 'PERPAJAKAN & PERBANKAN', title: 'RESTRUKTURISASI UTANG & FASILITAS KREDIT PERBANKAN', price: 15000000, dur: '14-30 Hari Kerja', pop: false },
  { numId: '119', code: 'PJK-CONSULT', cat: 'perpajakan-perbankan', label: 'PERPAJAKAN & PERBANKAN', title: 'KONSULTASI PAJAK & RESTITUSI PPN PERUSAHAAN', price: 2500000, dur: '1-2 Hari Kerja', pop: false },
  { numId: '120', code: 'PJK-AUDIT-TAX', cat: 'perpajakan-perbankan', label: 'PERPAJAKAN & PERBANKAN', title: 'PENDAMPINGAN PEMERIKSAAN PAJAK (TAX AUDIT) KPP', price: 10000000, dur: '14-30 Hari Kerja', pop: false },
  { numId: '121', code: 'PJK-CERT-RENEW', cat: 'perpajakan-perbankan', label: 'PERPAJAKAN & PERBANKAN', title: 'PERPANJANGAN SERTIFIKAT ELEKTRONIK PAJAK EXPIRED', price: 800000, dur: '1 Hari Kerja', pop: false },
  { numId: '122', code: 'PJK-AMNESTY-PPS', cat: 'perpajakan-perbankan', label: 'PERPAJAKAN & PERBANKAN', title: 'PENGUNGKAPAN HARTA SUKARELA / TAX AMNESTY BADAN', price: 7500000, dur: '5-10 Hari Kerja', pop: false },

  // 123 - 138 HUKUM UMUM
  { numId: '123', code: 'HKM-CONTRACT-DRAFT', cat: 'hukum-umum', label: 'HUKUM UMUM', title: 'DRAFTING KONTRAK PERJANJIAN KERJASAMA BISNIS / MOU', price: 2500000, dur: '2-3 Hari Kerja', pop: true },
  { numId: '124', code: 'HKM-CONTRACT-REV', cat: 'hukum-umum', label: 'HUKUM UMUM', title: 'REVIEW & REVISI KONTRAK BISNIS LOKAL / INTERNASIONAL', price: 1800000, dur: '1-2 Hari Kerja', pop: true },
  { numId: '125', code: 'HKM-SOMASI', cat: 'hukum-umum', label: 'HUKUM UMUM', title: 'PENERBITAN SURAT SOMASI HUKUM / TEGURAN RESMI', price: 3000000, dur: '1-2 Hari Kerja', pop: true },
  { numId: '126', code: 'HKM-LEGAL-OPINION', cat: 'hukum-umum', label: 'HUKUM UMUM', title: 'LEGAL OPINION KASUS BISNIS & ANALISIS HUKUM PERUSAHAAN', price: 4000000, dur: '3-5 Hari Kerja', pop: false },
  { numId: '127', code: 'HKM-DUE-DILIGENCE', cat: 'hukum-umum', label: 'HUKUM UMUM', title: 'DUE DILIGENCE HUKUM ASET & LEGALITAS USAHA', price: 12000000, dur: '10-15 Hari Kerja', pop: false },
  { numId: '128', code: 'HKM-ARBITRATION', cat: 'hukum-umum', label: 'HUKUM UMUM', title: 'PENDAMPINGAN SENGKETA BANI (ARBITRASE BISNIS)', price: 25000000, dur: '30-60 Hari Kerja', pop: false },
  { numId: '129', code: 'HKM-CIVIL-LITIG', cat: 'hukum-umum', label: 'HUKUM UMUM', title: 'PENDAMPINGAN SIDANG PERDATA BISNIS DI PENGADILAN NEGERI', price: 30000000, dur: 'Proses Persidangan', pop: false },
  { numId: '130', code: 'HKM-LEGAL-AUDIT', cat: 'hukum-umum', label: 'HUKUM UMUM', title: 'LEGAL AUDIT KEPATUHAN KORPORASI (CORPORATE COMPLIANCE)', price: 15000000, dur: '14-20 Hari Kerja', pop: false },
  { numId: '131', code: 'HKM-MONTHLY-COUNSEL', cat: 'hukum-umum', label: 'HUKUM UMUM', title: 'RETAINER LEGAL COUNSEL BULANAN UNTUK PERUSAHAAN', price: 5000000, dur: 'Bulanan', pop: true },
  { numId: '132', code: 'HKM-MEDIATION', cat: 'hukum-umum', label: 'HUKUM UMUM', title: 'MEDIASI HUKUM NON-LITIGASI SENGKETA PEMEGANG SAHAM', price: 7500000, dur: '3-7 Hari Kerja', pop: false },
  { numId: '133', code: 'HKM-TRADEMARK', cat: 'hukum-umum', label: 'HUKUM UMUM', title: 'PENDAFTARAN MEREK DAGANG & LOGO DI DJKI KEMENKUMHAM', price: 1800000, dur: '1-2 Hari Kerja', pop: true },
  { numId: '134', code: 'HKM-COPYRIGHT', cat: 'hukum-umum', label: 'HUKUM UMUM', title: 'PENDAFTARAN HAK CIPTA KARYA / SOFTWARE / BUKU DJKI', price: 1500000, dur: '1 Hari Kerja', pop: true },
  { numId: '135', code: 'HKM-PATENT', cat: 'hukum-umum', label: 'HUKUM UMUM', title: 'PENDAFTARAN PATEN SEDERHANA / PATEN BIASA DJKI', price: 7500000, dur: '10-20 Hari Kerja', pop: false },
  { numId: '136', code: 'HKM-TRADE-SECRET', cat: 'hukum-umum', label: 'HUKUM UMUM', title: 'PERLINDUNGAN RAHASIA DAGANG & NDA PERUSAHAAN', price: 3000000, dur: '2-3 Hari Kerja', pop: false },
  { numId: '137', code: 'HKM-IND-DESIGN', cat: 'hukum-umum', label: 'HUKUM UMUM', title: 'PENDAFTARAN DESAIN INDUSTRI DJKI KEMENKUMHAM', price: 4500000, dur: '5-10 Hari Kerja', pop: false },
  { numId: '138', code: 'HKM-BRAND-LICENSE', cat: 'hukum-umum', label: 'HUKUM UMUM', title: 'PERJANJIAN LISENSI BRAND & FRANCHISE (STPW WARALABA)', price: 8500000, dur: '7-14 Hari Kerja', pop: true },

  // 139 - 150 KESEHATAN
  { numId: '139', code: 'KSH-KLN-PRATAMA', cat: 'kesehatan', label: 'KESEHATAN', title: 'IZIN OPERASIONAL KLINIK PRATAMA (RAWAT JALAN / INAP)', price: 8500000, dur: '10-15 Hari Kerja', pop: true },
  { numId: '140', code: 'KSH-KLN-UTAMA', cat: 'kesehatan', label: 'KESEHATAN', title: 'IZIN OPERASIONAL KLINIK UTAMA / SPESIALIS', price: 12500000, dur: '14-20 Hari Kerja', pop: true },
  { numId: '141', code: 'KSH-APOTEK', cat: 'kesehatan', label: 'KESEHATAN', title: 'IZIN OPERASIONAL APOTEK & SIA (SURAT IZIN APOTEKER)', price: 6500000, dur: '7-14 Hari Kerja', pop: true },
  { numId: '142', code: 'KSH-RS-DC', cat: 'kesehatan', label: 'KESEHATAN', title: 'IZIN OPERASIONAL RUMAH SAKIT TIPE C & D DINKES', price: 35000000, dur: '30-60 Hari Kerja', pop: false },
  { numId: '143', code: 'KSH-LAB-MED', cat: 'kesehatan', label: 'KESEHATAN', title: 'IZIN OPERASIONAL LABORATORIUM KLINIK & DIAGNOSTIK', price: 15000000, dur: '14-25 Hari Kerja', pop: false },
  { numId: '144', code: 'KSH-TOKO-OBAT', cat: 'kesehatan', label: 'KESEHATAN', title: 'IZIN OPERASIONAL TOKO OBAT / PEDAGANG ECERAN OBAT', price: 4500000, dur: '5-10 Hari Kerja', pop: false },
  { numId: '145', code: 'KSH-PBF', cat: 'kesehatan', label: 'KESEHATAN', title: 'IZIN PBF (PEDAGANG BESAR FARMASI) KEMENKES', price: 25000000, dur: '30-45 Hari Kerja', pop: true },
  { numId: '146', code: 'KSH-DIST-ALKES', cat: 'kesehatan', label: 'KESEHATAN', title: 'IZIN PENYALUR ALAT KESEHATAN (IPAK / IDAK KEMENKES)', price: 12500000, dur: '14-25 Hari Kerja', pop: true },
  { numId: '147', code: 'KSH-BPOM-DRUG', cat: 'kesehatan', label: 'KESEHATAN', title: 'IZIN EDAR BPOM OBAT & KOSMETIK IMPOR/LOKAL', price: 9500000, dur: '20-30 Hari Kerja', pop: false },
  { numId: '148', code: 'KSH-SATUSEHAT', cat: 'kesehatan', label: 'KESEHATAN', title: 'INTEGRASI REKAM MEDIS ELEKTRONIK (RME) & SATUSEHAT KEMENKES', price: 5000000, dur: '3-7 Hari Kerja', pop: true },
  { numId: '149', code: 'KSH-SIP-MEDIS', cat: 'kesehatan', label: 'KESEHATAN', title: 'PENGURUSAN SIP DOKTER / STR APOTEKER & NAKES DINKES', price: 1800000, dur: '3-5 Hari Kerja', pop: true },
  { numId: '150', code: 'KSH-CONSULT', cat: 'kesehatan', label: 'KESEHATAN', title: 'KONSULTASI STANDARISASI BANGUNAN KLINIK & SARPRAS DINKES', price: 2500000, dur: '1-2 Hari Kerja', pop: false },

  // 151 - 163 PERIZINAN PANGAN & DAPUR MBG (Makan Bergizi Gratis)
  { numId: '151', code: 'MBG-DPR-0', cat: 'pangan-mbg', label: 'PERIZINAN PANGAN & DAPUR MBG', title: 'PERIZINAN UTAMA DAPUR MBG (MAKAN BERGIZI GRATIS PROGRAM NASIONAL)', price: 7500000, dur: '7-14 Hari Kerja', pop: true },
  { numId: '152', code: 'MBG-SLHS-0', cat: 'pangan-mbg', label: 'PERIZINAN PANGAN & DAPUR MBG', title: 'SERTIFIKAT LAIK HIGIENE SANITASI (SLHS) DAPUR MBG / CATERING', price: 4500000, dur: '5-10 Hari Kerja', pop: true },
  { numId: '153', code: 'MBG-HALAL-0', cat: 'pangan-mbg', label: 'PERIZINAN PANGAN & DAPUR MBG', title: 'SERTIFIKASI HALAL KHUSUS DAPUR PRODUKSI & KATERING MBG', price: 3800000, dur: '7-14 Hari Kerja', pop: true },
  { numId: '154', code: 'MBG-PIRT-0', cat: 'pangan-mbg', label: 'PERIZINAN PANGAN & DAPUR MBG', title: 'P-IRT (PANGAN INDUSTRI RUMAH TANGGA) DINKES', price: 1500000, dur: '2-4 Hari Kerja', pop: true },
  { numId: '155', code: 'MBG-HACCP-0', cat: 'pangan-mbg', label: 'PERIZINAN PANGAN & DAPUR MBG', title: 'SERTIFIKASI HACCP (HAZARD ANALYSIS CRITICAL CONTROL POINT) MBG', price: 9500000, dur: '10-20 Hari Kerja', pop: true },
  { numId: '156', code: 'MBG-ISO-22000', cat: 'pangan-mbg', label: 'PERIZINAN PANGAN & DAPUR MBG', title: 'ISO 22000 SISTEM MANAJEMEN KEAMANAN PANGAN DAPUR MBG', price: 14000000, dur: '14-25 Hari Kerja', pop: false },
  { numId: '157', code: 'MBG-SUPPLIER', cat: 'pangan-mbg', label: 'PERIZINAN PANGAN & DAPUR MBG', title: 'PENDAFTARAN MITRA SUPPLIER / VENDOR RESMI PROGRAM MBG', price: 3500000, dur: '3-5 Hari Kerja', pop: true },
  { numId: '158', code: 'MBG-AUDIT-HIGIENE', cat: 'pangan-mbg', label: 'PERIZINAN PANGAN & DAPUR MBG', title: 'AUDIT HIGIENE SANITASI & LAYOUT DAPUR UMUM MBG', price: 3000000, dur: '2-3 Hari Kerja', pop: false },
  { numId: '159', code: 'MBG-BPOM-OLAHAN', cat: 'pangan-mbg', label: 'PERIZINAN PANGAN & DAPUR MBG', title: 'IZIN EDAR BPOM PANGAN OLAHAN SIAP SAJI & KEMASAN', price: 5500000, dur: '10-20 Hari Kerja', pop: false },
  { numId: '160', code: 'MBG-FOOD-SAFETY', cat: 'pangan-mbg', label: 'PERIZINAN PANGAN & DAPUR MBG', title: 'SERTIFIKASI KETAHANAN & KUALITAS MUTU PANGAN MBG', price: 4500000, dur: '5-10 Hari Kerja', pop: false },
  { numId: '161', code: 'MBG-LAB-TEST', cat: 'pangan-mbg', label: 'PERIZINAN PANGAN & DAPUR MBG', title: 'UJI LABORATORIUM AKREDITASI KANDUNGAN GIZI & MIKROBIOLOGI', price: 2500000, dur: '3-5 Hari Kerja', pop: true },
  { numId: '162', code: 'MBG-TRAINING', cat: 'pangan-mbg', label: 'PERIZINAN PANGAN & DAPUR MBG', title: 'PELATIHAN & SERTIFIKASI PENJAMAH FOOD HANDLER DAPUR MBG', price: 1800000, dur: '2 Hari Kerja', pop: true },
  { numId: '163', code: 'MBG-CONSULT', cat: 'pangan-mbg', label: 'PERIZINAN PANGAN & DAPUR MBG', title: 'KONSULTASI STANDARISASI FISIK & SANITASI DAPUR MBG', price: 2000000, dur: '1 Hari Kerja', pop: false },

  // 164 - 175 SISTEM MANAJEMEN & MUTU
  { numId: '164', code: 'ISO-9001-0', cat: 'sistem-manajemen-mutu', label: 'SISTEM MANAJEMEN & MUTU', title: 'ISO 9001:2015 SISTEM MANAJEMEN MUTU PERUSAHAAN', price: 11000000, dur: '10-20 Hari Kerja', pop: true },
  { numId: '165', code: 'ISO-14001-0', cat: 'sistem-manajemen-mutu', label: 'SISTEM MANAJEMEN & MUTU', title: 'ISO 14001:2015 SISTEM MANAJEMEN LINGKUNGAN', price: 12000000, dur: '10-20 Hari Kerja', pop: true },
  { numId: '166', code: 'ISO-45001-0', cat: 'sistem-manajemen-mutu', label: 'SISTEM MANAJEMEN & MUTU', title: 'ISO 45001:2018 SISTEM MANAJEMEN KESELAMATAN & KESEHATAN KERJA', price: 12500000, dur: '10-20 Hari Kerja', pop: true },
  { numId: '167', code: 'ISO-27001-0', cat: 'sistem-manajemen-mutu', label: 'SISTEM MANAJEMEN & MUTU', title: 'ISO 27001:2022 SISTEM MANAJEMEN KEAMANAN INFORMASI (ISMS)', price: 18000000, dur: '14-30 Hari Kerja', pop: true },
  { numId: '168', code: 'ISO-22000-0', cat: 'sistem-manajemen-mutu', label: 'SISTEM MANAJEMEN & MUTU', title: 'ISO 22000:2018 SISTEM MANAJEMEN KEAMANAN PANGAN', price: 13500000, dur: '10-20 Hari Kerja', pop: false },
  { numId: '169', code: 'ISO-37001-0', cat: 'sistem-manajemen-mutu', label: 'SISTEM MANAJEMEN & MUTU', title: 'ISO 37001:2016 SISTEM MANAJEMEN ANTI PENYUAPAN (SMAP)', price: 16000000, dur: '14-25 Hari Kerja', pop: false },
  { numId: '170', code: 'ISO-SMK3-KMNKR', cat: 'sistem-manajemen-mutu', label: 'SISTEM MANAJEMEN & MUTU', title: 'SMK3 KEMENAKER BENDERA EMAS / PERAK UNTUK KONTRAKTOR', price: 15000000, dur: '14-30 Hari Kerja', pop: true },
  { numId: '171', code: 'ISO-AUDIT-CERT', cat: 'sistem-manajemen-mutu', label: 'SISTEM MANAJEMEN & MUTU', title: 'PELAKSANAAN AUDIT SERTIFIKASI ISO OLEH BADAN AKREDITASI', price: 8500000, dur: '5-10 Hari Kerja', pop: false },
  { numId: '172', code: 'ISO-SURVEILLANCE', cat: 'sistem-manajemen-mutu', label: 'SISTEM MANAJEMEN & MUTU', title: 'AUDIT SURVEILLANCE ISO TAHUNAN (TAHUN KE-1 & KE-2)', price: 5500000, dur: '3-5 Hari Kerja', pop: false },
  { numId: '173', code: 'ISO-GAP-ANALYSIS', cat: 'sistem-manajemen-mutu', label: 'SISTEM MANAJEMEN & MUTU', title: 'GAP ANALYSIS & DRAFTING SOP MANAJEMEN MUTU PERUSAHAAN', price: 4500000, dur: '3-5 Hari Kerja', pop: false },
  { numId: '174', code: 'ISO-TRAINING-AUDITOR', cat: 'sistem-manajemen-mutu', label: 'SISTEM MANAJEMEN & MUTU', title: 'PELATIHAN LEAD AUDITOR / INTERNAL AUDITOR ISO RESMI', price: 3500000, dur: '3 Hari Kerja', pop: false },
  { numId: '175', code: 'ISO-CONSULT', cat: 'sistem-manajemen-mutu', label: 'SISTEM MANAJEMEN & MUTU', title: 'KONSULTASI PENDAMPINGAN INTEGRATED MANAGEMENT SYSTEM (IMS)', price: 7500000, dur: '5-10 Hari Kerja', pop: false },
];

function getCategoryIcon(catSlug: string): string {
  switch (catSlug) {
    case 'legalitas-usaha': return 'Building2';
    case 'pangan-mbg': return 'Utensils';
    case 'izin-tka': return 'Globe';
    case 'izin-bangunan': return 'Home';
    case 'izin-usaha-industri': return 'ShieldCheck';
    case 'kesehatan': return 'Activity';
    case 'izin-pertanahan': return 'MapPin';
    case 'izin-lingkungan-k3': return 'Leaf';
    case 'izin-pertambangan': return 'Pickaxe';
    case 'perpajakan-perbankan': return 'Calculator';
    case 'hukum-umum': return 'Scale';
    case 'sistem-manajemen-mutu': return 'Award';
    default: return 'FileText';
  }
}

function generateFeatures(title: string, categoryLabel: string): string[] {
  return [
    `Pemeriksaan kelengkapan berkas & legalitas awal ${title.toLowerCase()}`,
    `Pengurusan resmi ke instansi terkait (Kemenkumham/OSS RBA/DPRD/DPR/DJKI/Kemenkes)`,
    `Verifikasi teknis & sertifikat standar terverifikasi`,
    `Pendampingan sistem & pembuatan akun master resmi`,
    `Konsultasi langsung dengan konsultan legal senior PT Sinergi Anugrah Nusantara`
  ];
}

function generateRequirements(title: string): string[] {
  return [
    'KTP & NPWP Pengurus / Direktur Utama Perusahaan',
    'Akta Pendirian & SK Kemenkumham Terakhir (untuk Badan Usaha)',
    'NIB OSS RBA & KBLI terkait kegiatan usaha',
    'Alamat domisili usaha & dokumen bukti tempat usaha / sewa'
  ];
}

function generateOutputDocuments(title: string): string[] {
  return [
    `Dokumen/Sertifikat Resmi ${title}`,
    'Surat Terdaftar & Bukti Pengesahan Instansi Pemerintah',
    'Hak Akses Master Akun Portal Resmi Instansi'
  ];
}

export const ALL_175_SERVICES: ServiceItem[] = RAW_SERVICES.map((raw) => {
  return {
    id: `service-${raw.numId}`,
    numId: raw.numId,
    code: raw.code,
    title: raw.title,
    category: raw.cat as any,
    categoryLabel: raw.label,
    description: `Layanan legalitas dan perizinan resmi ${raw.title} oleh PT Sinergi Anugrah Nusantara. Proses profesional, transparan, dan bergaransi legal.`,
    priceStart: raw.price,
    duration: raw.dur,
    popular: raw.pop,
    features: generateFeatures(raw.title, raw.label),
    requirements: generateRequirements(raw.title),
    outputDocuments: generateOutputDocuments(raw.title),
    iconName: getCategoryIcon(raw.cat)
  };
});
