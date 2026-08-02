import { KbliItem } from '../types';

export const KBLI_DATA: KbliItem[] = [
  {
    code: '62019',
    title: 'Aktivitas Pemrograman Komputer Lainnya',
    category: 'Teknologi & Informasi',
    riskLevel: 'Rendah',
    permitsNeeded: ['NIB OSS RBA', 'Pernyataan Mandiri K3L', 'SPPL'],
    description: 'Pembuatan software, konsultasi IT, aplikasi mobile, web development, dan solusi perangkat lunak.'
  },
  {
    code: '62021',
    title: 'Aktivitas Konsultasi Perangkat Keras (Hardware)',
    category: 'Teknologi & Informasi',
    riskLevel: 'Rendah',
    permitsNeeded: ['NIB OSS RBA'],
    description: 'Konsultasi kebutuhan perangkat keras komputer, integrasi sistem hardware perusahaan.'
  },
  {
    code: '56101',
    title: 'Restoran dan Rumah Makan',
    category: 'Kuliner & Parawisata',
    riskLevel: 'Menengah Tinggi',
    permitsNeeded: ['NIB OSS RBA', 'Sertifikat Standar Terverifikasi', 'Sertifikat Halal BPJPH', 'Sertifikat Laik Higiene Sanitasi (SLHS)'],
    description: 'Penyediaan makanan dan minuman untuk dikonsumsi di tempat dengan fasilitas meja dan kursi.'
  },
  {
    code: '56102',
    title: 'Warung Makan',
    category: 'Kuliner & Parawisata',
    riskLevel: 'Rendah',
    permitsNeeded: ['NIB OSS RBA', 'Sertifikat Halal BPJPH Self Declare'],
    description: 'Usaha penyediaan makanan skala mikro/kecil tanpa tempat duduk mewah.'
  },
  {
    code: '41011',
    title: 'Konstruksi Gedung Hunian',
    category: 'Konstruksi & Real Estate',
    riskLevel: 'Tinggi',
    permitsNeeded: ['NIB OSS RBA', 'SBU (Sertifikat Badan Usaha)', 'SKK Konstruksi', 'PBG & SLF', 'Persetujuan Lingkungan'],
    description: 'Pembangunan, pemeliharaan, dan perbaikan gedung tempat tinggal seperti rumah, apartemen, dan perumahan.'
  },
  {
    code: '41012',
    title: 'Konstruksi Gedung Perkantoran',
    category: 'Konstruksi & Real Estate',
    riskLevel: 'Tinggi',
    permitsNeeded: ['NIB OSS RBA', 'SBU Konstruksi Bangunan Gedung', 'Izin Lingkungan UKL-UPL', 'PBG/SLF Gedung'],
    description: 'Pembangunan gedung komersial, gedung perkantoran, dan pusat perbelanjaan.'
  },
  {
    code: '86101',
    title: 'Aktivitas Rumah Sakit Swasta',
    category: 'Kesehatan & Farmasi',
    riskLevel: 'Tinggi',
    permitsNeeded: ['NIB OSS RBA', 'Izin Operasional RS', 'AMDAL Lingkungan', 'MoU Limbah Medis B3', 'Persetujuan Bangunan RS'],
    description: 'Layanan perawatan medis rawat inap dan rawat jalan yang diselenggarakan oleh badan swasta.'
  },
  {
    code: '86201',
    title: 'Aktivitas Praktik Dokter Umum / Klinik Pratama',
    category: 'Kesehatan & Farmasi',
    riskLevel: 'Menengah Tinggi',
    permitsNeeded: ['NIB OSS RBA', 'Sertifikat Standar Klinik Pratama', 'SIP Dokter Penanggung Jawab', 'UKL-UPL / SPPL'],
    description: 'Layanan medis tingkat pertama tanpa rawat inap atau dengan rawat inap skala pratama.'
  },
  {
    code: '47721',
    title: 'Perdagangan Eceran Barang Farmasi di Apotek',
    category: 'Kesehatan & Farmasi',
    riskLevel: 'Menengah Tinggi',
    permitsNeeded: ['NIB OSS RBA', 'Sertifikat Standar Apotek', 'SIPA (Surat Izin Praktik Apoteker)'],
    description: 'Penjualan eceran obat-obatan, resep dokter, alat kesehatan, dan perlengkapan medis.'
  },
  {
    code: '70209',
    title: 'Aktivitas Konsultasi Manajemen Lainnya',
    category: 'Jasa Profesional',
    riskLevel: 'Rendah',
    permitsNeeded: ['NIB OSS RBA', 'Pernyataan Mandiri SPPL'],
    description: 'Jasa konsultasi hukum, legalitas, manajemen usaha, SDM, pemasaran, dan strategi bisnis.'
  },
  {
    code: '47911',
    title: 'Perdagangan Eceran Melalui Media (E-Commerce / Online Store)',
    category: 'Perdagangan & E-Commerce',
    riskLevel: 'Rendah',
    permitsNeeded: ['NIB OSS RBA', 'PSE Kominfo (Penyelenggara Sistem Elektronik)'],
    description: 'Penjualan produk fisik maupun digital secara langsung via marketplace, website, atau media sosial.'
  },
  {
    code: '55101',
    title: 'Hotel Bintang',
    category: 'Kuliner & Parawisata',
    riskLevel: 'Menengah Tinggi',
    permitsNeeded: ['NIB OSS RBA', 'Sertifikat Standar Usaha Hotel', 'Dokumen Lingkungan UKL-UPL', 'PBG & SLF Hotel', 'Izin Sertifikat K3'],
    description: 'Akomodasi penginapan komersial berbintang dengan fasilitas lengkap seperti restoran dan kolam renang.'
  },
  {
    code: '46100',
    title: 'Perdagangan Besar Atas Dasar Balas Jasa (Fee) atau Kontrak',
    category: 'Perdagangan & E-Commerce',
    riskLevel: 'Rendah',
    permitsNeeded: ['NIB OSS RBA'],
    description: 'Aktivitas perantara, agen, distributor, dan broker komoditas perdagangan skala besar.'
  },
  {
    code: '68111',
    title: 'Real Estat Yang Dimiliki Sendiri Atau Disewa',
    category: 'Konstruksi & Real Estate',
    riskLevel: 'Menengah Rendah',
    permitsNeeded: ['NIB OSS RBA', 'Persetujuan Kesesuaian Kegiatan Pemanfaatan Ruang (KKPR)'],
    description: 'Pembelian, penjualan, penyewaan, dan pengoperasian bangunan real estat milik pribadi atau sewaan.'
  },
  {
    code: '79111',
    title: 'Aktivitas Agen Perjalanan Wisata',
    category: 'Kuliner & Parawisata',
    riskLevel: 'Menengah Rendah',
    permitsNeeded: ['NIB OSS RBA', 'Sertifikat Standar Usaha Perjalanan Wisata'],
    description: 'Jasa pemesanan tiket, paket wisata, pengurusan paspor/visa, dan agen perjalanan.'
  }
];
