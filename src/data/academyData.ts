import {
  AcademyCourse,
  AcademyFaqItem,
  AcademyLiveClinic,
  AcademyLmsState,
  AcademySubscriptionConfig,
  AcademyTemplateFile,
} from '../types';

export const ACADEMY_STORAGE_KEY = 'sa_consulting_academy_lms_v1';

export const ACADEMY_IMAGES = {
  hero: '/src/assets/images/academy_hero_briefing_1798525461257.jpg',
  oss: '/src/assets/images/course_oss_rba_1798525462392.jpg',
  pbg: '/src/assets/images/course_pbg_slf_1798525460464.jpg',
  mbg: '/src/assets/images/course_mbg_halal_1798525461403.jpg',
  ptPma: '/src/assets/images/course_pt_pma_1798525460288.jpg',
};

export const ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: 'course-oss-rba',
    slug: 'kelas-praktis-oss-rba-penentuan-kbli',
    title: 'Kelas Praktis OSS RBA & Penentuan KBLI',
    subtitle:
      'Kupas tuntas pemetaan KBLI 2020, verifikasi tingkat risiko usaha, pemenuhan Sertifikat Standar, hingga penyelesaian kendala migrasi akun OSS RBA.',
    category: 'OSS RBA & Legalitas',
    price: 499000,
    originalPrice: 750000,
    moduleCount: 6,
    totalDuration: '4 Jam 20 Menit',
    level: 'Pemula - Menengah',
    badge: 'Updated 2026',
    instructor: {
      name: 'Rendra Pratama, S.H., M.Kn.',
      role: 'Senior Licensing Specialist',
      credentials: 'Praktisi Perizinan 10+ Tahun · PT. Sinergi Anugrah Nusantara',
    },
    coverImage: ACADEMY_IMAGES.oss,
    highlights: [
      'Pemetaan KBLI 5 digit tanpa bentrok maksud & tujuan Akta AHU',
      'Simulasi langsung input proyek & pemenuhan komitmen Sertifikat Standar',
      'Solusi lapangan untuk error sinkronisasi NPWP KSWP dan KKPR otomatis',
      'Termasuk Bank Template Surat Pernyataan Mandiri & Panduan Troubleshooting OSS',
    ],
    certificatePrefix: 'SAC-2026-OSS',
    templates: [
      {
        id: 'tpl-oss-1',
        name: 'Panduan Troubleshooting OSS RBA.pdf',
        fileType: 'PDF',
        size: '1.8 MB',
        description: 'Solusi 18 error paling sering muncul saat validasi NIB, KSWP, dan KKPR.',
      },
      {
        id: 'tpl-oss-2',
        name: 'Matriks Pemetaan KBLI 2020 & Tingkat Risiko.xlsx',
        fileType: 'XLSX',
        size: '940 KB',
        description: 'Tabel filter cepat KBLI untuk sektor perdagangan, jasa, F&B, dan industri.',
      },
      {
        id: 'tpl-oss-3',
        name: 'Template Surat Kuasa Perizinan.docx',
        fileType: 'DOCX',
        size: '420 KB',
        description: 'Format surat kuasa resmi pengurusan OSS RBA & perwakilan instansi.',
      },
    ],
    regulationUpdates: [
      {
        quarter: 'Update Q4 2026',
        date: 'November 2026',
        title: 'Sinkronisasi Validasi NPWP 16 Digit & KSWP DJP di Portal OSS RBA',
        summary:
          'Penyesuaian format NPWP badan 16 digit (NIK/NITKU) pada tahap registrasi hak akses dan validasi konfirmasi status wajib pajak otomatis.',
      },
      {
        quarter: 'Update Q2 2026',
        date: 'Mei 2026',
        title: 'Pembaruan Verifikasi KKPR Darat Otomatis untuk Kawasan RDTR Terintegrasi',
        summary:
          'Mekanisme persetujuan kesesuaian kegiatan pemanfaatan ruang secara otomatis pada kabupaten/kota yang telah mengunggah RDTR digital.',
      },
    ],
    chapters: [
      {
        id: 'oss-bab-1',
        title: 'Bab 1: Fondasi Sistem OSS RBA & Arsitektur KBLI 2020',
        lessons: [
          {
            id: 'oss-l1',
            title: 'Memahami Logika Perizinan Berbasis Risiko (PP 5/2021 & Pembaruan 2026)',
            duration: '34:15',
            isFreePreview: true,
            summaryPoints: [
              'Perbedaan klasifikasi Risiko Rendah, Menengah Rendah, Menengah Tinggi, dan Tinggi beserta implikasi dokumen izinnya.',
              'Mengapa 1 perusahaan dengan 3 KBLI dapat memiliki kombinasi jalur verifikasi yang berbeda.',
              'Kesalahan fatal saat mencantumkan terlalu banyak KBLI di Akta Pendirian yang memicu wajib Amdal/UKL-UPL.',
            ],
            regulationNote:
              'Update Q4 2026: Pastikan setiap KBLI yang dipilih telah selaras dengan Lampiran PP 5/2021 dan validasi NITKU terbaru.',
            templates: [
              {
                id: 'tpl-oss-2',
                name: 'Matriks Pemetaan KBLI 2020 & Tingkat Risiko.xlsx',
                fileType: 'XLSX',
                size: '940 KB',
                description: 'Tabel referensi KBLI, tingkat risiko, dan syarat dasar.',
              },
            ],
          },
          {
            id: 'oss-l2',
            title: 'Teknik Audit Akta AHU vs Pemilihan Kode KBLI 5 Digit',
            duration: '42:10',
            summaryPoints: [
              'Cara membaca pasal Maksud dan Tujuan di Akta Notaris agar tidak ditolak sistem SABH-OSS.',
              'Menentukan KBLI Utama vs KBLI Pendukung untuk memisahkan izin operasional inti dan gudang.',
              'Studi kasus: KBLI Katering (56210) vs Restoran (56101) untuk mitra pengadaan pangan.',
            ],
            regulationNote:
              'Catatan Lapangan: Jika KBLI di OSS belum muncul meski sudah ada di Akta, lakukan tarik data ulang AHU melalui menu Perubahan Data Badan Usaha.',
            templates: [
              {
                id: 'tpl-oss-3',
                name: 'Template Surat Kuasa Perizinan.docx',
                fileType: 'DOCX',
                size: '420 KB',
                description: 'Template surat kuasa untuk admin pengelola akun OSS perusahaan.',
              },
            ],
          },
        ],
      },
      {
        id: 'oss-bab-2',
        title: 'Bab 2: Praktik Penginputan Proyek, KKPR, & NIB Terbit',
        lessons: [
          {
            id: 'oss-l3',
            title: 'Registrasi Hak Akses, Validasi KSWP, dan Input Data Lokasi Usaha',
            duration: '48:00',
            summaryPoints: [
              'Langkah verifikasi email direksi penanggung jawab dan aktivasi hak akses OSS RBA.',
              'Cara mengatasi status KSWP Tidak Valid akibat tunggakan pelaporan SPT Tahunan atau beda data NIK.',
              'Pengisian koordinat poligon/titik lokasi dan penentuan luas lahan untuk UMKM vs Non-UMKM.',
            ],
            regulationNote:
              'Update Q4 2026: Sistem mewajibkan kesesuaian data NPWP 16 digit (NITKU) untuk setiap cabang/lokasi proyek baru.',
            templates: [
              {
                id: 'tpl-oss-1',
                name: 'Panduan Troubleshooting OSS RBA.pdf',
                fileType: 'PDF',
                size: '1.8 MB',
                description: 'Langkah penyelesaian kendala KSWP dan validasi NIK.',
              },
            ],
          },
          {
            id: 'oss-l4',
            title: 'Mengurus KKPR, SPPL, dan Surat Pernyataan Mandiri K3L',
            duration: '46:30',
            summaryPoints: [
              'Alur KKPR Otomatis (RDTR) vs KKPR Verifikasi Dinas Tata Ruang (Non-RDTR).',
              'Strategi menghindari penolakan zonasi ruko/kantor virtual untuk bidang usaha perdagangan dan jasa.',
              'Penerbitan NIB dan dokumen pernyataan mandiri SPPL & Kesanggupan Pengelolaan Lingkungan.',
            ],
            regulationNote:
              'Update Q2 2026: Wilayah dengan RDTR digital kini memproses Persetujuan KKPR dalam 1 hari kerja setelah konfirmasi titik koordinat.',
            templates: [
              {
                id: 'tpl-oss-1',
                name: 'Panduan Troubleshooting OSS RBA.pdf',
                fileType: 'PDF',
                size: '1.8 MB',
                description: 'Panduan lengkap checklist KKPR dan poligon SHP.',
              },
            ],
          },
        ],
      },
      {
        id: 'oss-bab-3',
        title: 'Bab 3: Pemenuhan Sertifikat Standar & Pelaporan LKPM',
        lessons: [
          {
            id: 'oss-l5',
            title: 'Verifikasi Sertifikat Standar Menengah Tinggi & Tinggi di DPMPTSP',
            duration: '45:20',
            summaryPoints: [
              'Perbedaan Sertifikat Standar Terverifikasi vs Belum Terverifikasi dan konsekuensi hukumnya.',
              'Format penyusunan dokumen pemenuhan standar teknis agar cepat disetujui verifikator kementerian/dinas.',
              'Alur komunikasi klarifikasi ketika status permohonan tertahan di meja verifikasi dinas daerah.',
            ],
            regulationNote:
              'Catatan Praktisi: Jangan gunakan Sertifikat Standar bertanda "Belum Terverifikasi" untuk tender B2B atau operasional berisiko tinggi.',
            templates: [
              {
                id: 'tpl-oss-3',
                name: 'Template Surat Kuasa Perizinan.docx',
                fileType: 'DOCX',
                size: '420 KB',
                description: 'Draft surat pendampingan verifikasi ke DPMPTSP.',
              },
            ],
          },
          {
            id: 'oss-l6',
            title: 'Bedah Kasus Error Migrasi OSS 1.1 ke OSS RBA & Pelaporan LKPM Berkala',
            duration: '43:45',
            summaryPoints: [
              'Cara menggabungkan NIB lama dan menarik izin eksisting agar tidak terjadi duplikasi proyek.',
              'Jadwal dan tata cara pengisian Laporan Kegiatan Penanaman Modal (LKPM) Triwulanan/Semesteran.',
              'Penanganan sanksi administratif teguran tertulis akibat keterlambatan lapor LKPM.',
            ],
            regulationNote:
              'Update 2026: Pelaku usaha Non-UMK wajib melaporkan LKPM setiap triwulan sebelum tanggal 10 bulan berikutnya.',
            templates: [
              {
                id: 'tpl-oss-1',
                name: 'Panduan Troubleshooting OSS RBA.pdf',
                fileType: 'PDF',
                size: '1.8 MB',
                description: 'Checklist migrasi data proyek dan pelaporan LKPM.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'course-pbg-slf',
    slug: 'bedah-tuntas-pengurusan-pbg-slf-bangunan',
    title: 'Bedah Tuntas Pengurusan PBG & SLF Bangunan',
    subtitle:
      'Pelajari alur lengkap Persetujuan Bangunan Gedung (pengganti IMB) dan Sertifikat Laik Fungsi melalui portal SIMBG beserta persyaratan teknis TPA/TPT.',
    category: 'Bangunan (PBG/SLF)',
    price: 850000,
    originalPrice: 1200000,
    moduleCount: 8,
    totalDuration: '6 Jam 15 Menit',
    level: 'Menengah - Lanjutan',
    badge: 'Updated 2026',
    instructor: {
      name: 'Ir. Bagus Nugroho, S.T., M.T.',
      role: 'Lead Building Compliance & SIMBG Specialist',
      credentials: 'Ahli Kelaikan Bangunan Gedung · 120+ Proyek PBG & SLF Pabrik/Komersial',
    },
    coverImage: ACADEMY_IMAGES.pbg,
    highlights: [
      'Alur teknis SIMBG terbaru 2026 dari KRK, Pengajuan PBG, hingga Sidang TPA',
      'Bedah detail gambar arsitektur, struktur, MEP, & proteksi kebakaran sesuai standar PUPR',
      'Panduan pengurusan SLF untuk bangunan eksisting (As-Built Drawing & Uji Fungsi)',
      'Perhitungan mandiri estimasi Retribusi Daerah PBG tanpa biaya tak terduga',
    ],
    certificatePrefix: 'SAC-2026-PBG',
    templates: [
      {
        id: 'tpl-pbg-1',
        name: 'Checklist Persyaratan PBG.pdf',
        fileType: 'PDF',
        size: '2.4 MB',
        description: 'Daftar periksa lengkap dokumen administrasi dan gambar teknis PBG/SLF.',
      },
      {
        id: 'tpl-pbg-2',
        name: 'Template Surat Pernyataan Kelaikan Fungsi (SLF).docx',
        fileType: 'DOCX',
        size: '510 KB',
        description: 'Format surat pernyataan pengkaji teknis bersertifikat SKK/SKA.',
      },
      {
        id: 'tpl-pbg-3',
        name: 'Kalkulator Estimasi Retribusi PBG & Koefisien Bangunan.xlsx',
        fileType: 'XLSX',
        size: '1.1 MB',
        description: 'Simulasi perhitungan indeks terintegrasi dan tarif retribusi daerah.',
      },
    ],
    regulationUpdates: [
      {
        quarter: 'Update Q4 2026',
        date: 'Oktober 2026',
        title: 'Penyesuaian Alur Verifikasi SIMBG & Integrasi SKK Konstruksi Pengkaji Teknis',
        summary:
          'Wajib verifikasi nomor registrasi STRA/SKK tenaga ahli arsitektur, struktur, dan MEP secara daring saat unggah dokumen di SIMBG.',
      },
      {
        quarter: 'Update Q1 2026',
        date: 'Februari 2026',
        title: 'Sinkronisasi Persetujuan Lingkungan & Andalalin sebelum SKRD PBG Terbit',
        summary:
          'Pemda menerapkan pengecekan silang dokumen UKL-UPL dan Andalalin untuk bangunan komersial di atas ambang batas luas lantai.',
      },
    ],
    chapters: [
      {
        id: 'pbg-bab-1',
        title: 'Bab 1: Transisi IMB ke PBG & Prasyarat Tata Ruang',
        lessons: [
          {
            id: 'pbg-l1',
            title: 'Memahami PP 16/2021: Perbedaan PBG Baru, Perubahan, dan Bangunan Eksisting',
            duration: '44:10',
            isFreePreview: true,
            summaryPoints: [
              'Kapan pemilik gedung wajib mengajukan PBG Bangunan Baru vs PBG Perubahan/Renovasi.',
              'Solusi legal bagi gedung atau gudang yang sudah berdiri tanpa IMB lama (jalur PBG+SLF Eksisting).',
              'Memahami KDB, KLB, KDH, dan GSB dari Keterangan Rencana Kota (KRK).',
            ],
            regulationNote:
              'Update Q4 2026: Pastikan KRK atau KKPR telah sesuai peruntukan zonasi sebelum membuat berkas di portal SIMBG.',
            templates: [
              {
                id: 'tpl-pbg-1',
                name: 'Checklist Persyaratan PBG.pdf',
                fileType: 'PDF',
                size: '2.4 MB',
                description: 'Checklist dokumen prasyarat KRK, tanah, dan legalitas pemohon.',
              },
            ],
          },
          {
            id: 'pbg-l2',
            title: 'Audit Legalitas Tanah, Pemohon, dan Penyusunan KRK/KKPR',
            duration: '46:20',
            summaryPoints: [
              'Persyaratan bukti kepemilikan tanah (SHM/HGB) serta perjanjian sewa menyewa notariil untuk penyewa.',
              'Cara membaca peta zonasi RDTR agar tidak melanggar sempadan jalan atau sungai.',
              'Pengajuan KRK daerah dan penyelarasan dengan OSS RBA.',
            ],
            regulationNote:
              'Catatan Lapangan: Jika menggunakan lahan sewa, pastikan klausul izin mendirikan bangunan dan perizinan tercantum eksplisit.',
            templates: [
              {
                id: 'tpl-pbg-1',
                name: 'Checklist Persyaratan PBG.pdf',
                fileType: 'PDF',
                size: '2.4 MB',
                description: 'Daftar dokumen legalitas lahan untuk pemohon perorangan & PT.',
              },
            ],
          },
        ],
      },
      {
        id: 'pbg-bab-2',
        title: 'Bab 2: Penyusunan Dokumen Teknis & Alur SIMBG',
        lessons: [
          {
            id: 'pbg-l3',
            title: 'Standar Gambar Arsitektur, Struktur, dan Perhitungan Teknis (TPT/TPA)',
            duration: '52:40',
            summaryPoints: [
              'Komponen gambar kerja yang wajib ada: Site Plan, Denah, Tampak, Potongan, Detail Pondasi & Struktur.',
              'Kesalahan umum gambar arsitektur yang menyebabkan status "Dikembalikan untuk Perbaikan" di SIMBG.',
              'Syarat tenaga ahli bersertifikat STRA/SKK untuk menandatangani laporan perhitungan struktur.',
            ],
            regulationNote:
              'Update Q4 2026: Portal SIMBG kini memvalidasi otomatis masa berlaku SKK/STRA tenaga ahli perencana.',
            templates: [
              {
                id: 'tpl-pbg-1',
                name: 'Checklist Persyaratan PBG.pdf',
                fileType: 'PDF',
                size: '2.4 MB',
                description: 'Checklist kelengkapan gambar kerja arsitektur dan struktur.',
              },
            ],
          },
          {
            id: 'pbg-l4',
            title: 'Sistem MEP, Proteksi Kebakaran (Damkar), dan Utilitas Air Limbah',
            duration: '48:15',
            summaryPoints: [
              'Standar jalur evakuasi, APAR, hydrant, dan smoke detector untuk gedung komersial & gudang.',
              'Perhitungan kapasitas IPAL/Septictank dan sumur resapan agar lolos verifikasi dinas teknis.',
              'Integrasi rekomendasi Dinas Pemadam Kebakaran untuk bangunan di atas 4 lantai atau fungsi industri.',
            ],
            regulationNote:
              'Catatan Praktisi: Sertakan diagram satu garis (Single Line Diagram) kelistrikan dan skema air bersih-kotor secara lengkap.',
            templates: [
              {
                id: 'tpl-pbg-1',
                name: 'Checklist Persyaratan PBG.pdf',
                fileType: 'PDF',
                size: '2.4 MB',
                description: 'Checklist sistem utilitas MEP dan proteksi kebakaran.',
              },
            ],
          },
          {
            id: 'pbg-l5',
            title: 'Simulasi Input Portal SIMBG & Persiapan Sidang Konsultasi TPA',
            duration: '50:00',
            summaryPoints: [
              'Demo langkah demi langkah registrasi akun SIMBG hingga mendapatkan nomor registrasi permohonan.',
              'Cara menjawab catatan revisi Tim Profesi Ahli (TPA) atau Tim Penilai Teknis (TPT) secara tepat.',
              'Membaca Berita Acara Konsultasi dan proses penerbitan Surat Pemenuhan Standar Teknis.',
            ],
            regulationNote:
              'Update Q4 2026: Waktu tanggap perbaikan dokumen revisi SIMBG dibatasi sesuai SLA masing-masing Dinas PUPR.',
            templates: [
              {
                id: 'tpl-pbg-3',
                name: 'Kalkulator Estimasi Retribusi PBG & Koefisien Bangunan.xlsx',
                fileType: 'XLSX',
                size: '1.1 MB',
                description: 'Simulasi parameter luas lantai dan fungsi bangunan di SIMBG.',
              },
            ],
          },
        ],
      },
      {
        id: 'pbg-bab-3',
        title: 'Bab 3: Retribusi PBG, SLF, dan Pengawasan Kelaikan Fungsi',
        lessons: [
          {
            id: 'pbg-l6',
            title: 'Menghitung SKRD Retribusi PBG Secara Transparan',
            duration: '39:10',
            summaryPoints: [
              'Rumus resmi perhitungan retribusi PBG berdasarkan Standar Harga Satuan Tertinggi (SHST) daerah.',
              'Mengapa fungsi bangunan hunian, usaha, dan keagamaan memiliki indeks pengali berbeda.',
              'Alur pembayaran VA SKRD hingga penerbitan dokumen PDF PBG bertanda tangan elektronik (TTE).',
            ],
            regulationNote:
              'Catatan Praktisi: Gunakan kalkulator retribusi sebelum pengajuan untuk menyiapkan anggaran proyek yang akurat.',
            templates: [
              {
                id: 'tpl-pbg-3',
                name: 'Kalkulator Estimasi Retribusi PBG & Koefisien Bangunan.xlsx',
                fileType: 'XLSX',
                size: '1.1 MB',
                description: 'Template hitung mandiri retribusi PBG.',
              },
            ],
          },
          {
            id: 'pbg-l7',
            title: 'Proses Penerbitan SLF: Pengkaji Teknis, As-Built Drawing & Uji Fungsi',
            duration: '47:30',
            summaryPoints: [
              'Peran Pengkaji Teknis independen dalam memeriksa kesesuaian bangunan terpasang vs dokumen PBG.',
              'Prosedur uji fungsi mekanikal, elektrikal, sistem pemadam, dan kekuatan struktur bangunan eksisting.',
              'Masa berlaku SLF (5 tahun untuk non-hunian, 20 tahun untuk hunian) dan mekanisme perpanjangan.',
            ],
            regulationNote:
              'Update Q4 2026: Kepemilikan SLF kini menjadi syarat mutlak pencairan izin operasional komersial dan audit ISO/BPOM.',
            templates: [
              {
                id: 'tpl-pbg-2',
                name: 'Template Surat Pernyataan Kelaikan Fungsi (SLF).docx',
                fileType: 'DOCX',
                size: '510 KB',
                description: 'Draft pernyataan kelaikan fungsi dan kelengkapan berkas SLF.',
              },
            ],
          },
          {
            id: 'pbg-l8',
            title: 'Studi Kasus Lengkap: PBG & SLF Gudang Industri & Gedung Kantor 5 Lantai',
            duration: '47:10',
            summaryPoints: [
              'Bedah kronologi nyata pengurusan PBG + SLF proyek komersial dari pengajuan hingga TTE terbit.',
              'Strategi mitigasi ketidaksesuaian bangunan di lapangan terhadap batas KDB.',
              'Checklist serah terima dokumen akhir kepada pemilik proyek atau auditor investor.',
            ],
            regulationNote:
              'Studi Kasus: Proyek yang melampirkan dokumen UKL-UPL dan Andalalin paralel menghemat waktu hingga 40% di fase verifikasi.',
            templates: [
              {
                id: 'tpl-pbg-1',
                name: 'Checklist Persyaratan PBG.pdf',
                fileType: 'PDF',
                size: '2.4 MB',
                description: 'Checklist final audit serah terima PBG dan SLF.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'course-mbg-halal',
    slug: 'panduan-perizinan-dapur-mbg-sertifikasi-halal-bpjph',
    title: 'Panduan Perizinan Dapur MBG & Sertifikasi Halal BPJPH',
    subtitle:
      'Blueprint kepatuhan bagi pengelola dapur program Makan Bergizi Gratis (MBG), katering skala besar, dan UMKM pangan dari SLHS Dinkes hingga Halal BPJPH.',
    category: 'Halal & MBG',
    price: 650000,
    originalPrice: 950000,
    moduleCount: 7,
    totalDuration: '5 Jam 10 Menit',
    level: 'Pemula - Menengah',
    badge: 'Updated 2026',
    instructor: {
      name: 'Nadia Kusuma, S.T.P., M.Si.',
      role: 'Food Safety & Halal Compliance Lead',
      credentials: 'Auditor Higiene Sanitasi & Penyelia Halal Tersertifikasi · S.A. Consulting',
    },
    coverImage: ACADEMY_IMAGES.mbg,
    highlights: [
      'Standar lengkap dapur SPPG / Mitra MBG: tata letak alur bersih-kotor & kualitas air',
      'Proses pendaftaran Sertifikat Laik Higiene Sanitasi (SLHS) Dinas Kesehatan',
      'Panduan step-by-step SIHALAL BPJPH jalur Self-Declare vs Reguler LPH',
      'Bonus SOP Higiene Penjamah Makanan & Checklist Audit Inspeksi Lapangan',
    ],
    certificatePrefix: 'SAC-2026-MBG',
    templates: [
      {
        id: 'tpl-mbg-1',
        name: 'Checklist Standar Dapur MBG & Inspeksi SLHS.pdf',
        fileType: 'PDF',
        size: '2.1 MB',
        description: 'Daftar periksa fisik ruangan, ventilasi, grease trap, dan uji lab air/usap alat.',
      },
      {
        id: 'tpl-mbg-2',
        name: 'SOP Higiene Sanitasi & Penjamah Makanan.docx',
        fileType: 'DOCX',
        size: '680 KB',
        description: 'Template SOP wajib untuk verifikasi Dinkes dan audit BGN/MBG.',
      },
      {
        id: 'tpl-mbg-3',
        name: 'Matriks Bahan Baku & Daftar Periksa SJPH BPJPH.xlsx',
        fileType: 'XLSX',
        size: '780 KB',
        description: 'Format pendataan bahan baku, pemasok, dan sertifikat halal bahan.',
      },
    ],
    regulationUpdates: [
      {
        quarter: 'Update Q4 2026',
        date: 'November 2026',
        title: 'Integrasi Persyaratan SLHS & Penyelia Halal untuk Mitra Dapur MBG 2026',
        summary:
          'Mitra dapur penyedia makanan massal diwajibkan memiliki sertifikat penjamah makanan, hasil uji lab mikrobiologi terbaru, dan dokumen SJPH aktif.',
      },
      {
        quarter: 'Update Q3 2026',
        date: 'Agustus 2026',
        title: 'Pembaruan Alur Unggah Dokumen SJPH di Portal SIHALAL BPJPH',
        summary:
          'Penyederhanaan verifikasi bahan baku kritis serta percepatan penerbitan ketetapan halal melalui sinkronisasi NIB OSS RBA.',
      },
    ],
    chapters: [
      {
        id: 'mbg-bab-1',
        title: 'Bab 1: Standar Teknis Dapur MBG & Legalitas Dasar Mitra',
        lessons: [
          {
            id: 'mbg-l1',
            title: 'Persyaratan Legalitas Badan Usaha & KBLI Mitra Dapur MBG / Katering',
            duration: '38:20',
            isFreePreview: true,
            summaryPoints: [
              'Pemilihan KBLI 56210 / 56290 dan struktur badan usaha (PT, CV, atau Yayasan/Koperasi) yang memenuhi syarat mitra.',
              'Dokumen legal wajib sebelum verifikasi kelayakan lokasi dapur oleh tim lapangan.',
              'Pemetaan izin dasar: NIB, NPWP, perjanjian kerja sama lahan/dapur, dan struktur organisasi dapur.',
            ],
            regulationNote:
              'Update Q4 2026: Pastikan NIB telah mencantumkan alamat dapur produksi secara spesifik sebagai lokasi proyek di OSS RBA.',
            templates: [
              {
                id: 'tpl-mbg-1',
                name: 'Checklist Standar Dapur MBG & Inspeksi SLHS.pdf',
                fileType: 'PDF',
                size: '2.1 MB',
                description: 'Checklist legalitas awal dan tata ruang dapur MBG.',
              },
            ],
          },
          {
            id: 'mbg-l2',
            title: 'Desain Layout Dapur Higienis: Alur Satu Arah, Grease Trap & Ventilasi',
            duration: '46:15',
            summaryPoints: [
              'Prinsip pemisahan zona kotor (penerimaan/pencucian) dan zona bersih (pemasakan/pemorsian) tanpa persilangan.',
              'Spesifikasi lantai epoksi/keramik anti-slip, dinding mudah dibersihkan, exhaust hood, dan perangkap lemak.',
              'Standar penyimpanan bahan kering (dry storage) dan rantai dingin (chiller/freezer) beserta log suhu harian.',
            ],
            regulationNote:
              'Catatan Lapangan: Persilangan alur makanan matang dan sampah merupakan temuan penolakan nomor 1 saat survei lapangan.',
            templates: [
              {
                id: 'tpl-mbg-1',
                name: 'Checklist Standar Dapur MBG & Inspeksi SLHS.pdf',
                fileType: 'PDF',
                size: '2.1 MB',
                description: 'Panduan zona tata letak dan sanitasi dapur.',
              },
            ],
          },
        ],
      },
      {
        id: 'mbg-bab-2',
        title: 'Bab 2: Sertifikat Laik Higiene Sanitasi (SLHS) & Uji Laboratorium',
        lessons: [
          {
            id: 'mbg-l3',
            title: 'Alur Permohonan SLHS via OSS RBA & Inspeksi Kesehatan Lingkungan Dinkes',
            duration: '43:50',
            summaryPoints: [
              'Sinkronisasi PB-UMKU SLHS di OSS RBA menuju sistem verifikasi Dinas Kesehatan Kabupaten/Kota.',
              'Indikator penilaian IKL (Inspeksi Kesehatan Lingkungan) dengan ambang batas skor kelayakan.',
              'Syarat sertifikat pelatihan penjamah pangan (Food Handler) bagi minimal 50%–100% staf dapur.',
            ],
            regulationNote:
              'Update Q4 2026: Uji kualitas air bersih dan uji usap alat makan/masak wajib dilakukan di lab terakreditasi KAN atau Labkesda.',
            templates: [
              {
                id: 'tpl-mbg-2',
                name: 'SOP Higiene Sanitasi & Penjamah Makanan.docx',
                fileType: 'DOCX',
                size: '680 KB',
                description: 'SOP tertulis yang wajib ditunjukkan saat inspeksi Dinkes.',
              },
            ],
          },
          {
            id: 'mbg-l4',
            title: 'Menyiapkan Uji Lab Mikrobiologi (E. coli, Salmonella) & Pest Control',
            duration: '41:10',
            summaryPoints: [
              'Cara mengambil dan menjadwalkan sampel air bersih, usap alat, dan sampel makanan matang.',
              'Kerja sama pengendalian hama (Pest Control) bersertifikat dan catatan monitoring rutin.',
              'Menindaklanjuti Berita Acara perbaikan hasil inspeksi IKL agar SLHS segera terbit.',
            ],
            regulationNote:
              'Catatan Praktisi: Simpan log harian pembersihan dan kartu monitoring pest control minimal 30 hari berjalan sebelum audit.',
            templates: [
              {
                id: 'tpl-mbg-2',
                name: 'SOP Higiene Sanitasi & Penjamah Makanan.docx',
                fileType: 'DOCX',
                size: '680 KB',
                description: 'Form log sanitasi harian dan checklist bahan kimia pembersih.',
              },
            ],
          },
        ],
      },
      {
        id: 'mbg-bab-3',
        title: 'Bab 3: Sertifikasi Halal BPJPH (SIHALAL) & Sistem Jaminan Produk Halal',
        lessons: [
          {
            id: 'mbg-l5',
            title: 'Memilih Jalur Sertifikasi Halal: Self-Declare vs Reguler LPH',
            duration: '39:40',
            summaryPoints: [
              'Kriteria usaha jasa boga/katering yang wajib melalui jalur Reguler (LPH) vs produk UMKM Self-Declare.',
              'Peran wajib Penyelia Halal internal dan cara memenuhi persyaratan sertifikasinya.',
              'Estimasi biaya resmi BPJPH dan biaya pemeriksaan LPH secara transparan.',
            ],
            regulationNote:
              'Update Q3 2026: Usaha jasa boga dengan pengolahan daging/unggas dan skala menengah-besar wajib menempuh jalur Reguler.',
            templates: [
              {
                id: 'tpl-mbg-3',
                name: 'Matriks Bahan Baku & Daftar Periksa SJPH BPJPH.xlsx',
                fileType: 'XLSX',
                size: '780 KB',
                description: 'Template matriks bahan baku dan verifikasi pemasok halal.',
              },
            ],
          },
          {
            id: 'mbg-l6',
            title: 'Menyusun Manual SJPH, Matriks Bahan Baku, & Pengajuan SIHALAL',
            duration: '48:00',
            summaryPoints: [
              'Cara memetakan seluruh bumbu, saus, minyak, dan bahan penolong beserta masa berlaku sertifikat halalnya.',
              'Menyusun dokumen Manual Sistem Jaminan Produk Halal (SJPH) yang siap lolos audit LPH.',
              'Demo input permohonan di ptsp.halal.go.id hingga penerbitan STTD dan jadwal audit.',
            ],
            regulationNote:
              'Catatan Praktisi: Periksa kode sertifikat halal pada kemasan bumbu racikan sebelum memasukkannya ke daftar bahan SIHALAL.',
            templates: [
              {
                id: 'tpl-mbg-3',
                name: 'Matriks Bahan Baku & Daftar Periksa SJPH BPJPH.xlsx',
                fileType: 'XLSX',
                size: '780 KB',
                description: 'Daftar periksa bahan kritis dan bukti pembelian.',
              },
            ],
          },
          {
            id: 'mbg-l7',
            title: 'Simulasi Audit Lapangan LPH & Integrasi Prinsip HACCP Dapur Massal',
            duration: '44:25',
            summaryPoints: [
              'Pertanyaan kunci auditor halal saat memeriksa dapur, gudang, dan proses pencucian peralatan.',
              'Penanganan temuan ketidaksesuaian (CAR) dalam batas waktu 7 hari kerja.',
              'Pengenalan titik kendali kritis (CCP) HACCP untuk menjaga keamanan ribuan porsi harian.',
            ],
            regulationNote:
              'Update Q4 2026: Sertifikat Halal BPJPH kini terhubung langsung dengan validasi kelayakan mitra pangan nasional.',
            templates: [
              {
                id: 'tpl-mbg-1',
                name: 'Checklist Standar Dapur MBG & Inspeksi SLHS.pdf',
                fileType: 'PDF',
                size: '2.1 MB',
                description: 'Ringkasan kesiapan audit terpadu SLHS + Halal BPJPH.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'course-pt-cv-pma',
    slug: 'pendirian-pt-cv-pma-dari-nol-hingga-terbit-nib',
    title: 'Pendirian PT, CV & PMA dari Nol hingga Terbit NIB',
    subtitle:
      'Panduan menyeluruh pemilihan badan usaha, struktur saham & modal dasar, proses Akta Notaris & SK AHU, NPWP Badan, hingga terbitnya NIB OSS RBA.',
    category: 'OSS RBA & Legalitas',
    price: 550000,
    originalPrice: 800000,
    moduleCount: 7,
    totalDuration: '4 Jam 55 Menit',
    level: 'Pemula',
    badge: 'Updated 2026',
    instructor: {
      name: 'Aditya Wibowo, S.H., LL.M.',
      role: 'Corporate Legal & FDI Advisor',
      credentials: 'Konsultan Hukum Korporasi & Investasi Asing · saconsulting.asia',
    },
    coverImage: ACADEMY_IMAGES.ptPma,
    highlights: [
      'Perbandingan objektif PT Perorangan, CV, PT Biasa, dan PT PMA (Modal Asing)',
      'Cara menyusun persentase saham, kewenangan Direksi/Komisaris, & klausul RUPS aman',
      'Aturan terbaru modal minimum PT PMA (Rp 10 Miliar per KBLI) & rencana investasi BKPM',
      'Termasuk Template Perjanjian Pemegang Saham & Checklist Pendirian Badan Usaha',
    ],
    certificatePrefix: 'SAC-2026-CORP',
    templates: [
      {
        id: 'tpl-corp-1',
        name: 'Checklist Dokumen Pendirian PT, CV & PT PMA.pdf',
        fileType: 'PDF',
        size: '1.5 MB',
        description: 'Daftar lengkap syarat pendirian, KTP/NPWP pendiri, dan domisili usaha.',
      },
      {
        id: 'tpl-corp-2',
        name: 'Template Draft Perjanjian Pemegang Saham (Shareholders Agreement).docx',
        fileType: 'DOCX',
        size: '590 KB',
        description: 'Draft klausul hak suara, dividen, dan mekanisme keluar pemegang saham.',
      },
      {
        id: 'tpl-corp-3',
        name: 'Template Surat Kuasa Perizinan.docx',
        fileType: 'DOCX',
        size: '420 KB',
        description: 'Surat kuasa pengurusan NPWP Badan, SKT Pajak, dan aktivasi akun OSS.',
      },
    ],
    regulationUpdates: [
      {
        quarter: 'Update Q4 2026',
        date: 'November 2026',
        title: 'Pembaruan Pelaporan Pemilik Manfaat (Beneficial Ownership) Kemenkumham',
        summary:
          'Setiap pendirian dan perubahan akta PT/CV wajib disertai penginputan data Pemilik Manfaat secara akurat agar akses AHU tidak terblokir.',
      },
      {
        quarter: 'Update Q2 2026',
        date: 'April 2026',
        title: 'Validasi Nilai Investasi Minimum PT PMA di Sistem OSS RBA BKPM',
        summary:
          'Pengecekan otomatis rencana investasi > Rp 10 Miliar di luar tanah dan bangunan per kelompok KBLI 5 digit sesuai Peraturan BKPM.',
      },
    ],
    chapters: [
      {
        id: 'corp-bab-1',
        title: 'Bab 1: Memilih Bentuk Badan Usaha & Struktur Kepemilikan',
        lessons: [
          {
            id: 'corp-l1',
            title: 'Komparasi PT Biasa, PT Perorangan, CV, dan PT PMA dari Sisi Hukum & Pajak',
            duration: '40:15',
            isFreePreview: true,
            summaryPoints: [
              'Pemisahan harta pribadi vs tanggung jawab renteng sekutu aktif pada CV.',
              'Kapan PT Perorangan cukup vs kapan wajib PT Persekutuan Modal untuk ikut tender & cari investor.',
              'Implikasi tarif PPh Final UMKM 0,5% vs PPh Badan Pasal 25/29.',
            ],
            regulationNote:
              'Catatan Praktisi: Gunakan PT Biasa minimal 2 pendiri jika berencana menggandeng mitra bisnis atau mengikuti pengadaan korporat.',
            templates: [
              {
                id: 'tpl-corp-1',
                name: 'Checklist Dokumen Pendirian PT, CV & PT PMA.pdf',
                fileType: 'PDF',
                size: '1.5 MB',
                description: 'Tabel komparasi legalitas, pajak, dan batas modal badan usaha.',
              },
            ],
          },
          {
            id: 'corp-l2',
            title: 'Merancang Nama Perusahaan, Kedudukan, & Komposisi Modal Saham',
            duration: '38:50',
            summaryPoints: [
              'Aturan penamaan PT sesuai PP 43/2011: minimal 3 suku kata Bahasa Indonesia untuk PT Lokal.',
              'Membedakan Modal Dasar, Modal Ditempatkan, dan Modal Disetor (minimal 25%).',
              'Pembagian peran Direktur Utama, Direktur, dan Komisaris beserta batas kewenangan tanda tangan.',
            ],
            regulationNote:
              'Update Q4 2026: Pastikan alamat domisili usaha sesuai aturan zonasi komersial atau menggunakan Virtual Office berizin resmi.',
            templates: [
              {
                id: 'tpl-corp-2',
                name: 'Template Draft Perjanjian Pemegang Saham (Shareholders Agreement).docx',
                fileType: 'DOCX',
                size: '590 KB',
                description: 'Template pembagian hak saham dan pembagian tugas pendiri.',
              },
            ],
          },
        ],
      },
      {
        id: 'corp-bab-2',
        title: 'Bab 2: Proses Notaris, SK Kemenkumham, BO & NPWP Badan',
        lessons: [
          {
            id: 'corp-l3',
            title: 'Alur Akta Pendirian Notaris, SABH, dan Pelaporan Pemilik Manfaat (BO)',
            duration: '45:10',
            summaryPoints: [
              'Proses pemesanan nama di sistem AHU Online dan penandatanganan Akta Pendirian.',
              'Penerbitan SK Pengesahan Badan Hukum Kemenkumham RI untuk PT & SK Terdaftar untuk CV.',
              'Tata cara pelaporan Beneficial Ownership (BO) guna mencegah pemblokiran akses AHU.',
            ],
            regulationNote:
              'Update Q4 2026: Pelaporan Pemilik Manfaat wajib diperbarui setiap tahun atau setiap kali terdapat perubahan susunan pemegang saham.',
            templates: [
              {
                id: 'tpl-corp-1',
                name: 'Checklist Dokumen Pendirian PT, CV & PT PMA.pdf',
                fileType: 'PDF',
                size: '1.5 MB',
                description: 'Checklist proses notaris dan validasi AHU.',
              },
            ],
          },
          {
            id: 'corp-l4',
            title: 'Aktivasi NPWP Badan, SKT Pajak, EFIN, dan Pengukuhan PKP',
            duration: '41:30',
            summaryPoints: [
              'Integrasi penerbitan NPWP Badan otomatis saat pengesahan AHU vs pengajuan manual ke KPP.',
              'Syarat aktivasi EFIN Badan dan Surat Keterangan Terdaftar (SKT) untuk kebutuhan pembukaan rekening bank.',
              'Kapan perusahaan wajib dikukuhkan sebagai Pengusaha Kena Pajak (PKP) dan prosedur survei KPP.',
            ],
            regulationNote:
              'Catatan Lapangan: Pastikan NPWP pribadi seluruh Direksi dan Komisaris aktif dan tidak bermasalah di sistem DJP sebelum akta dibuat.',
            templates: [
              {
                id: 'tpl-corp-3',
                name: 'Template Surat Kuasa Perizinan.docx',
                fileType: 'DOCX',
                size: '420 KB',
                description: 'Surat kuasa pengurusan administrasi perpajakan dan rekening perusahaan.',
              },
            ],
          },
        ],
      },
      {
        id: 'corp-bab-3',
        title: 'Bab 3: Pendirian PT PMA (Investor Asing) & Penerbitan NIB Final',
        lessons: [
          {
            id: 'corp-l5',
            title: 'Daftar Positif Investasi (Perpres 10/2021) & Batasan Saham Asing',
            duration: '43:20',
            summaryPoints: [
              'Cara mengecek apakah suatu KBLI terbuka 100% untuk asing, wajib kemitraan UMKM, atau dibatasi persentasenya.',
              'Menghitung kewajiban nilai investasi > Rp 10 Miliar di luar tanah dan bangunan per KBLI 5 digit.',
              'Struktur direksi lokal vs direksi WNA terkait penandatanganan dokumen pajak dan bank.',
            ],
            regulationNote:
              'Update Q2 2026: Beberapa KBLI usaha mikro/kecil tetap tertutup bagi PMA dan wajib melibatkan kerja sama dengan UMKM lokal.',
            templates: [
              {
                id: 'tpl-corp-1',
                name: 'Checklist Dokumen Pendirian PT, CV & PT PMA.pdf',
                fileType: 'PDF',
                size: '1.5 MB',
                description: 'Panduan khusus syarat paspor & akta badan hukum pendiri asing.',
              },
            ],
          },
          {
            id: 'corp-l6',
            title: 'Integrasi KITAS Investor (C313/C314) & Rencana Investasi di OSS RBA',
            duration: '44:05',
            summaryPoints: [
              'Syarat minimal kepemilikan saham (Rp 10 Miliar pada ketentuan imigrasi terbaru) untuk sponsor KITAS Investor.',
              'Menghubungkan NIB PT PMA dengan kebutuhan rekomendasi visa & izin tinggal direksi asing.',
              'Kesalahan umum penyusunan proyeksi investasi yang menghambat pencairan izin operasional.',
            ],
            regulationNote:
              'Catatan Praktisi: Selaraskan nilai modal disetor di Akta Pendirian dengan syarat modal investor di keimigrasian.',
            templates: [
              {
                id: 'tpl-corp-2',
                name: 'Template Draft Perjanjian Pemegang Saham (Shareholders Agreement).docx',
                fileType: 'DOCX',
                size: '590 KB',
                description: 'Draft perjanjian antara investor asing dan mitra lokal.',
              },
            ],
          },
          {
            id: 'corp-l7',
            title: 'Finalisasi Akun OSS RBA hingga Terbit NIB & Rekening Giro Perusahaan',
            duration: '42:15',
            summaryPoints: [
              'Demo penerbitan NIB lengkap untuk PT baru dari registrasi akun hingga unduh NIB & Lampiran KBLI.',
              'Dokumen lengkap yang diminta bank saat pembukaan rekening giro perusahaan (Corporate Account).',
              'Checklist kepatuhan 90 hari pertama setelah PT resmi berdiri.',
            ],
            regulationNote:
              'Selesai! Simpan seluruh bundel Akta, SK AHU, NPWP, dan NIB dalam arsip digital perusahaan untuk audit mitra.',
            templates: [
              {
                id: 'tpl-corp-1',
                name: 'Checklist Dokumen Pendirian PT, CV & PT PMA.pdf',
                fileType: 'PDF',
                size: '1.5 MB',
                description: 'Checklist final kelengkapan pembukaan rekening bank korporat.',
              },
            ],
          },
        ],
      },
    ],
  },
];

export const ACADEMY_LIVE_CLINICS: AcademyLiveClinic[] = [
  {
    id: 'clinic-oss-2026',
    dateLabel: 'Kamis, 14 Januari 2027',
    timeLabel: '19.00 – 20.30 WIB',
    topic: 'Bedah Kasus Error OSS RBA: Solusi KKPR Ditolak & Migrasi KBLI 2026',
    category: 'OSS RBA & Legalitas',
    speaker: 'Rendra Pratama, S.H., M.Kn.',
    speakerRole: 'Senior Licensing Specialist',
    platform: 'Live via Zoom Meeting',
    remainingSeats: 18,
    description:
      'Sesi tanya jawab interaktif membedah kendala nyata akun OSS peserta, mulai dari status KSWP invalid, kesesuaian zonasi RDTR, hingga pemenuhan Sertifikat Standar.',
  },
  {
    id: 'clinic-pbg-simbg',
    dateLabel: 'Selasa, 19 Januari 2027',
    timeLabel: '19.00 – 20.30 WIB',
    topic: 'Strategi Lolos Sidang TPA SIMBG untuk PBG & SLF Gedung Komersial / Pabrik',
    category: 'Bangunan (PBG/SLF)',
    speaker: 'Ir. Bagus Nugroho, S.T., M.T.',
    speakerRole: 'Lead Building Compliance Specialist',
    platform: 'Live via Zoom Meeting',
    remainingSeats: 12,
    description:
      'Membahas daftar periksa teknis gambar arsitektur, struktur, proteksi kebakaran Damkar, dan strategi pengurusan SLF bangunan eksisting.',
  },
  {
    id: 'clinic-mbg-halal',
    dateLabel: 'Sabtu, 23 Januari 2027',
    timeLabel: '10.00 – 11.30 WIB',
    topic: 'Persiapan Audit Dapur MBG: Integrasi SLHS Dinkes & Sertifikasi Halal BPJPH',
    category: 'Halal & MBG',
    speaker: 'Nadia Kusuma, S.T.P., M.Si.',
    speakerRole: 'Food Safety & Halal Compliance Lead',
    platform: 'Live via Zoom Meeting',
    remainingSeats: 24,
    description:
      'Panduan praktis layout dapur bebas kontaminasi silang, jadwal uji lab air/alat, serta penyusunan manual SJPH di portal SIHALAL.',
  },
];

export const ACADEMY_FAQS: AcademyFaqItem[] = [
  {
    question: 'Bagaimana perbedaan Mode Free dan Paket Berbayar (Subscription)?',
    answer:
      'Dalam Mode Free, pengunjung maupun akun gratis dapat mencoba menonton video pengantar bertanda Gratis di setiap kelas. Untuk membuka seluruh modul video di semua kelas, mengunduh Bank Template & Checklist dokumen, serta menerbitkan E-Certificate kelulusan, silakan daftar dengan akun Google dan aktifkan Membership Subscription All-Access.',
  },
  {
    question: 'Apakah materi cocok bagi pemilik usaha yang belum memiliki latar belakang hukum?',
    answer:
      'Sangat cocok. Setiap modul disusun dengan bahasa praktis oleh konsultan lapangan PT. Sinergi Anugrah Nusantara, lengkap dengan studi kasus nyata, tangkapan layar alur sistem (OSS RBA, SIMBG, SIHALAL), dan template dokumen siap pakai.',
  },
  {
    question: 'Bagaimana cara mendapatkan E-Certificate kelulusan resmi?',
    answer:
      'Di halaman belajar (Course Player), centang tombol "Tandai Selesai" pada setiap modul hingga progres kelas mencapai 100%. Tombol "Lihat & Unduh E-Certificate" akan aktif otomatis dan dapat langsung dicetak atau disimpan sebagai PDF.',
  },
  {
    question: 'Apakah saya mendapatkan file template dokumen pendukung?',
    answer:
      'Ya. Setiap kelas dilengkapi Bank Template & Checklist (PDF, DOCX, XLSX) seperti Checklist Persyaratan PBG, Template Surat Kuasa Perizinan, Matriks KBLI 2020, hingga SOP Higiene Sanitasi Dapur MBG yang dapat diunduh langsung dari ruang belajar.',
  },
  {
    question: 'Bagaimana jika perusahaan saya ingin dibantu pengurusan izin secara langsung (Done-For-You)?',
    answer:
      'Anda dapat menghubungi tim konsultan resmi kami melalui tombol WhatsApp CS atau mengunjungi portal utama PT. Sinergi Anugrah Nusantara di saconsulting.asia untuk layanan pendampingan penuh 175+ jenis perizinan.',
  },
];

export const DEFAULT_SUBSCRIPTION_CONFIG: AcademySubscriptionConfig = {
  id: 'subscription',
  planName: 'Membership Subscription All-Access',
  price: 299000,
  originalPrice: 599000,
  billingLabel: 'Akses Semua Kelas · 30 Hari',
  durationDays: 30,
  badge: 'Semua Kelas Terbuka',
  description:
    'Satu langganan untuk membuka seluruh kelas video S.A. Consulting Academy, Bank Template Dokumen siap pakai, pembaruan regulasi 2026, serta E-Certificate kelulusan.',
  freeModeEnabled: true,
  freeModeNote:
    'Akun Mode Free dapat menonton video pengantar berlabel Gratis di setiap kelas tanpa berlangganan.',
  benefits: [
    'Akses penuh seluruh kelas & modul video perizinan (OSS RBA, PBG/SLF, Halal/MBG, PT/PMA)',
    'Unduh seluruh Bank Template & Checklist dokumen resmi (PDF, DOCX, XLSX)',
    'Update materi & catatan perubahan regulasi terbaru 2026 otomatis terbuka',
    'Terbitkan E-Certificate kelulusan resmi untuk setiap kelas yang diselesaikan',
  ],
};

export const DEFAULT_LMS_STATE: AcademyLmsState = {
  participantName: '',
  enrolledCourseIds: [],
  completedLessonIds: {},
  activeCourseId: 'course-oss-rba',
  activeLessonByCourse: {},
  registeredClinicIds: [],
  purchaseHistory: [],
  subscriptionPlan: 'free',
  subscriptionStatus: 'free',
  subscriptionStartedAt: '',
  subscriptionExpiresAt: '',
};

export function isSubscriptionActive(
  state: Pick<AcademyLmsState, 'subscriptionPlan' | 'subscriptionStatus' | 'subscriptionExpiresAt'>
): boolean {
  if (state.subscriptionPlan !== 'subscription' || state.subscriptionStatus !== 'active') {
    return false;
  }
  if (!state.subscriptionExpiresAt) {
    return true;
  }
  const expMs = new Date(state.subscriptionExpiresAt).getTime();
  if (Number.isNaN(expMs)) return true;
  return expMs > Date.now();
}

export function loadAcademyLmsState(): AcademyLmsState {
  try {
    const raw = localStorage.getItem(ACADEMY_STORAGE_KEY);
    if (!raw) return DEFAULT_LMS_STATE;
    const parsed = JSON.parse(raw) as Partial<AcademyLmsState>;

    const cleanName =
      parsed.participantName === 'Budi Santoso, S.E.'
        ? ''
        : parsed.participantName || '';

    const rawHistory = Array.isArray(parsed.purchaseHistory) ? parsed.purchaseHistory : [];
    const hadOnlyLegacyDemo =
      rawHistory.length === 1 && rawHistory[0]?.paymentMethod === 'Akses Demo Bawaan';
    const cleanPurchaseHistory = rawHistory.filter(
      (p) => p.paymentMethod !== 'Akses Demo Bawaan'
    );

    const enrolledCourseIds = hadOnlyLegacyDemo
      ? []
      : Array.isArray(parsed.enrolledCourseIds)
      ? parsed.enrolledCourseIds
      : [];

    return {
      participantName: cleanName,
      enrolledCourseIds,
      completedLessonIds: hadOnlyLegacyDemo ? {} : parsed.completedLessonIds || {},
      activeCourseId: parsed.activeCourseId || enrolledCourseIds[0] || DEFAULT_LMS_STATE.activeCourseId,
      activeLessonByCourse: parsed.activeLessonByCourse || {},
      registeredClinicIds: Array.isArray(parsed.registeredClinicIds) ? parsed.registeredClinicIds : [],
      purchaseHistory: cleanPurchaseHistory,
      subscriptionPlan: parsed.subscriptionPlan === 'subscription' ? 'subscription' : 'free',
      subscriptionStatus:
        parsed.subscriptionStatus === 'active' || parsed.subscriptionStatus === 'expired'
          ? parsed.subscriptionStatus
          : 'free',
      subscriptionStartedAt: parsed.subscriptionStartedAt || '',
      subscriptionExpiresAt: parsed.subscriptionExpiresAt || '',
    };
  } catch {
    return DEFAULT_LMS_STATE;
  }
}

export function saveAcademyLmsState(state: AcademyLmsState): void {
  try {
    localStorage.setItem(ACADEMY_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function formatIdr(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getCourseTotalLessons(course: AcademyCourse): number {
  return course.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0);
}

export function getCourseProgressPercent(course: AcademyCourse, completedIds: string[] = []): number {
  const total = getCourseTotalLessons(course);
  if (total === 0) return 0;
  const allLessonSet = new Set(course.chapters.flatMap((c) => c.lessons.map((l) => l.id)));
  const validDoneCount = completedIds.filter((id) => allLessonSet.has(id)).length;
  return Math.min(100, Math.round((validDoneCount / total) * 100));
}

export function triggerSimulatedTemplateDownload(file: AcademyTemplateFile, courseTitle: string): void {
  const content = [
    '====================================================================',
    'S.A. CONSULTING ACADEMY — BANK TEMPLATE & CHECKLIST RESMI',
    'Bagian dari PT. Sinergi Anugrah Nusantara (saconsulting.asia)',
    '====================================================================',
    '',
    `Nama Dokumen : ${file.name}`,
    `Format File  : ${file.fileType} (${file.size})`,
    `Kelas Terkait: ${courseTitle}`,
    `Deskripsi    : ${file.description}`,
    '',
    'RINGKASAN CHECKLIST & PANDUAN PRAKTIS:',
    '1. Pastikan legalitas dasar pemohon (Akta Pendirian, SK AHU, NPWP, NIB) telah sinkron.',
    '2. Verifikasi kesesuaian KBLI 2020 dan alamat lokasi proyek pada portal OSS RBA / SIMBG / SIHALAL.',
    '3. Lampirkan surat kuasa resmi apabila pengurusan diwakilkan oleh tim legal internal atau konsultan.',
    '4. Lakukan pengecekan ulang terhadap pembaruan regulasi Q4 2026 sebelum unggah final.',
    '',
    'Butuh bantuan pendampingan pengurusan izin secara langsung?',
    'Hubungi Tim Konsultan PT. Sinergi Anugrah Nusantara:',
    'Website : https://saconsulting.asia',
    'WhatsApp: +62 812-9000-8892',
    'Email   : sa.cons2020@gmail.com',
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${file.name.replace(/\.[^/.]+$/, '')}_SA_Academy.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
