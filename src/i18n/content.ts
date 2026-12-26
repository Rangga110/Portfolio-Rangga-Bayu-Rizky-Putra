import {
  CredentialItem,
  EDUCATION,
  JOURNAL_REFERENCE,
  LeadershipItem,
  PROFILE,
  ProjectItem,
  SkillGroup,
} from '../content/portfolio';
import type { Language } from './LanguageContext';

export function getLocalizedProfile(lang: Language) {
  if (lang === 'id') {
    return {
      ...PROFILE,
      roleHeadline:
        'Mahasiswa S1 Sistem Informasi · Analisis Data, BI & Eksekusi Sistem',
      location: 'Malang, Jawa Timur',
      availability:
        'Terbuka untuk Magang & Posisi Entry-Level (Data Analyst, BI, IT Project / Operasional)',
      education: {
        ...EDUCATION,
        institution: 'Universitas Merdeka Malang (UNMER Malang)',
        degree: 'S1 Sistem Informasi',
        faculty: 'Fakultas Teknologi Informasi',
        nimDisplay: 'Peminatan Data Analysis · Kelas 5F',
        track: 'Peminatan Data Analysis (Kelas 5F, Aktif)',
        location: 'Malang, Jawa Timur, Indonesia',
        courseworkDisplay: [
          'Manajemen Proyek TI (CPM)',
          'Analisis Sistem Informasi',
          'Sistem Basis Data',
          'Desain UI/UX',
        ],
      },
    };
  }

  return {
    ...PROFILE,
    roleHeadline:
      'Information Systems Undergraduate · Data Analytics, BI & Systems Execution',
    location: 'Malang, East Java',
    availability:
      'Open to Internships & Entry-Level Roles (Data Analyst, BI, IT Project / Operations)',
    education: {
      ...EDUCATION,
      institution: 'Universitas Merdeka Malang (UNMER Malang)',
      degree: 'Bachelor of Science in Information Systems (B.Sc.)',
      faculty: 'Faculty of Information Technology',
      nimDisplay: 'Data Analysis Track · Class 5F',
      track: 'Data Analysis Track (Class 5F, Active)',
      location: 'Malang, East Java, Indonesia',
      courseworkDisplay: [
        'IT Project Management (CPM)',
        'Information Systems Analysis',
        'Database Systems',
        'UI/UX Design',
      ],
    },
  };
}

const SKILL_GROUP_ID: Record<string, { title: string; description: string }> = {
  data: {
    title: 'Data & Basis Data',
    description:
      'Perancangan skema relasional, kueri terstruktur, serta dasar pelaporan analitis.',
  },
  engineering: {
    title: 'Rekayasa Perangkat Lunak',
    description:
      'Pengembangan aplikasi web full-stack, utilitas skrip, dan antarmuka mobile lintas platform.',
  },
  product: {
    title: 'Produk & Pemodelan',
    description:
      'Arsitektur antarmuka, diagram alur proses, dan penjadwalan proyek berbasis jalur kritis.',
  },
  cloud: {
    title: 'Penerapan & Konsep',
    description:
      'Alur penerapan modern, kontrol versi, serta penerapan konsep teknologi terbaru.',
  },
};

export function getLocalizedSkillGroup(group: SkillGroup, lang: Language): SkillGroup {
  if (lang === 'en') return group;
  const localized = SKILL_GROUP_ID[group.id];
  if (!localized) return group;
  return {
    ...group,
    title: localized.title,
    description: localized.description,
  };
}

const LEADERSHIP_LOCALIZED: Record<
  Language,
  Record<
    string,
    Pick<LeadershipItem, 'role' | 'organization' | 'period' | 'scope' | 'highlights'>
  >
> = {
  en: {
    'bem-fti': {
      role: 'Entrepreneurship Division Member',
      organization: 'BEM FTI (Faculty of Information Technology Student Executive Board)',
      period: '2025/2026',
      scope: 'Faculty Operations',
      highlights: [
        'Supported faculty-level initiatives, program revenue operations, and collaborative student execution.',
        'Coordinated across divisions to keep program timelines, logistics, and operational records aligned.',
      ],
    },
    pkkmb: {
      role: 'Group Mentorship Division',
      organization: 'PKKMB Orientation Committee',
      period: '2025/2026',
      scope: 'Student Onboarding',
      highlights: [
        'Guided incoming cohorts through structured orientation stages and academic adaptation (Ref: A.204/D-II/BEMFTI//UM/XII/2025, Sept 2025).',
        'Managed onboarding workflows and coordinated daily group readiness across committee leads.',
      ],
    },
    'pkm-pm': {
      role: 'Team Contributor',
      organization: 'PKM-PM (Community Service Student Creativity Program)',
      period: '2025',
      scope: 'Community Grant Program',
      highlights: [
        'Contributed to community-focused proposal framing, needs assessment, and structured program execution.',
      ],
    },
    'kkn-field': {
      role: 'Active Field Participant & Visual Support',
      organization: 'Community Service Field Program · Group KKN 24',
      period: 'Active',
      scope: 'Field Execution',
      highlights: [
        'Actively participating in Group KKN 24 in Landungsari Village, Dau District, Malang Regency under faculty supervisor coordination.',
        'Provided visual design and promotional support for Pandanlandung Village initiatives.',
      ],
    },
  },
  id: {
    'bem-fti': {
      role: 'Anggota Divisi Kewirausahaan',
      organization: 'BEM FTI (Badan Eksekutif Mahasiswa Fakultas Teknologi Informasi)',
      period: '2025/2026',
      scope: 'Operasional Fakultas',
      highlights: [
        'Mendukung program kerja tingkat fakultas, operasional kegiatan usaha, serta kolaborasi lintas divisi.',
        'Berkoordinasi antarpanitia agar jadwal pelaksanaan, logistik, dan pencatatan operasional tetap selaras.',
      ],
    },
    pkkmb: {
      role: 'Sie Pendamping Kelompok',
      organization: 'Kepanitiaan PKKMB',
      period: '2025/2026',
      scope: 'Pendampingan Mahasiswa Baru',
      highlights: [
        'Mendampingi mahasiswa baru melalui rangkaian orientasi terstruktur dan adaptasi akademik (No. Ref: A.204/D-II/BEMFTI//UM/XII/2025, Sept 2025).',
        'Mengelola alur pendampingan serta mengoordinasikan kesiapan kelompok setiap hari bersama koordinator panitia.',
      ],
    },
    'pkm-pm': {
      role: 'Kontributor Tim',
      organization: 'PKM-PM (Program Kreativitas Mahasiswa — Pengabdian kepada Masyarakat)',
      period: '2025',
      scope: 'Program Hibah Masyarakat',
      highlights: [
        'Berkontribusi dalam penyusunan kerangka proposal, pemetaan kebutuhan mitra, dan pelaksanaan program secara terstruktur.',
      ],
    },
    'kkn-field': {
      role: 'Peserta Aktif & Dukungan Visual',
      organization: 'KKN & Program Lapangan · Kelompok KKN 24',
      period: 'Aktif',
      scope: 'Pelaksanaan Lapangan',
      highlights: [
        'Berpartisipasi aktif dalam Kelompok KKN 24 (Desa Landungsari, Kec. Dau, Kab. Malang) bersama koordinasi Dosen Pembimbing Lapangan (DPL).',
        'Menyusun materi visual dan dukungan promosi untuk kegiatan di Desa Pandanlandung.',
      ],
    },
  },
};

export function getLocalizedLeadership(
  item: LeadershipItem,
  lang: Language
): LeadershipItem {
  const localized = LEADERSHIP_LOCALIZED[lang][item.id];
  if (!localized) return item;
  return { ...item, ...localized };
}

const PROJECT_LOCALIZED_ID: Record<
  string,
  Pick<ProjectItem, 'title' | 'subtitle' | 'summary' | 'impact' | 'liveLabel'>
> = {
  bandulan: {
    title: 'Sistem Insentif Keagamaan Kelurahan Bandulan (SIKB)',
    subtitle: 'Aplikasi Web Sektor Publik · Tayang Aktif (5 Peran)',
    summary:
      'Aplikasi web operasional untuk mengelola dan memverifikasi honorarium serta insentif keagamaan bagi 5 peran (Guru TPQ, Guru Sekolah Minggu, Marbot, Perawat Jenazah, dan Penjaga Makam) di Kelurahan Bandulan, Kota Malang.',
    impact: [
      'Menghadirkan akses terpisah bagi penerima manfaat dan aparatur kelurahan lengkap dengan fitur cek NIK tanpa login.',
      'Menggantikan pencatatan manual yang tersebar dengan basis data relasional terstruktur berbasis PostgreSQL.',
      'Antarmuka web TypeScript terawat yang sudah diterapkan langsung di Vercel.',
    ],
    liveLabel: 'Buka Aplikasi',
  },
  reloka: {
    title: 'RELOKA — Platform Pindahan & Angkut Barang Malang',
    subtitle: 'Aplikasi Web & Android Aktif · Mode User & Mitra Driver',
    summary:
      'Platform pemesanan jasa pindahan kost, apartemen, dan angkut barang di Malang Raya dengan pemindaian barang RelokaAI, mode ganda User/Mitra Driver, mode gelap, serta proteksi transaksi RelokaChain Escrow.',
    impact: [
      'Tayang aktif di Vercel dengan basis kode TypeScript full-stack (React, Express, Drizzle/PostgreSQL, Firebase) serta struktur build Android.',
      'Merancang alur estimasi tarif transparan (diskon KTM s.d. 30%) untuk area Malang Raya (UB, UM, UMM, Suhat, Sawojajar).',
      'Kode sumber dipublikasikan secara terbuka di GitHub melalui repositori RELOKA dan RELOKA.apk.',
    ],
    liveLabel: 'Buka Aplikasi',
  },
  'web-daftar-tugas': {
    title: 'Web Daftar Tugas Sederhana',
    subtitle: 'Aplikasi Pencatat Tugas · Tayang di Netlify',
    summary:
      'Aplikasi web manajemen daftar tugas ringan dengan input cepat, filter status (Semua, Aktif, Selesai), dan fitur hapus tugas selesai dalam satu klik.',
    impact: [
      'Tayang aktif di Netlify dengan antarmuka bersih yang fokus pada kemudahan pencatatan harian.',
      'Repositori kode sumber dan tautan live tersedia terbuka di GitHub.',
    ],
    liveLabel: 'Buka Aplikasi',
  },
  dklms: {
    title: 'dKLMS (Sistem Pengetahuan & LMS Terdesentralisasi)',
    subtitle: 'Menjaga Pengetahuan. Memberdayakan Organisasi.',
    summary:
      'Konsep dan prototipe sistem manajemen pengetahuan berbasis AI dan blockchain untuk mencegah hilangnya dokumentasi penting saat pergantian anggota atau serah terima tugas.',
    impact: [
      'Merancang alur penyimpanan pengetahuan inti yang memadukan pengindeksan terstruktur dengan konsep pelacakan riwayat terverifikasi.',
      'Menjawab tantangan nyata serah terima tugas pada organisasi yang terus berkembang.',
    ],
  },
  'pepper-sort': {
    title: 'PEPPER-SORT (Konsep PKM-KC)',
    subtitle: 'Pengolahan & Penyortiran Lada Putih Standar Ekspor',
    summary:
      'Konsep mesin pengolah dan penyortir warna RGB semi-otomatis untuk membantu petani menghasilkan lada putih yang konsisten memenuhi standar mutu ekspor.',
    impact: [
      'Merancang alur mekanis dan pemilahan optik menyeluruh berdasarkan ambang batas warna RGB.',
      'Bertujuan mengurangi hambatan penyortiran manual sekaligus meningkatkan konsistensi mutu bagi petani kecil.',
    ],
  },
  'cream-crust': {
    title: 'Cream & Crust (Android)',
    subtitle: 'Aplikasi Menu Cheesecake Multi-Layar',
    summary:
      'Aplikasi menu Android native multi-layar yang dibangun menggunakan Kotlin dan Jetpack Compose dengan navigasi rapi serta penyimpanan lokal ringan.',
    impact: [
      'Menerapkan tata letak antarmuka deklaratif multi-layar dengan Jetpack Compose.',
      'Menyimpan preferensi dan status pengguna secara andal menggunakan SharedPreferences pada Android.',
    ],
  },
  'cpm-cooperative': {
    title: 'Proyek SI Pinjaman Koperasi (MPSI)',
    subtitle: 'Analisis Jadwal Metode Jalur Kritis (CPM)',
    summary:
      'Penyusunan jadwal proyek TI dan analisis ketergantungan antartugas untuk sistem informasi pinjaman koperasi menggunakan metode Critical Path Method (CPM).',
    impact: [
      'Menguraikan tahapan pengerjaan sistem menjadi paket kerja berurutan lengkap dengan ketergantungan pendahulunya.',
      'Mengidentifikasi jalur kritis tanpa kelonggaran waktu guna mengendalikan risiko jadwal dan alokasi sumber daya.',
    ],
  },
  'dunhill-case': {
    title: 'Studi Kasus SI/TI PT Dunhill Malang',
    subtitle: 'Evolusi Sistem & Eksplorasi Permasalahan',
    summary:
      'Studi kasus analitis yang mengevaluasi perkembangan SI/TI di berbagai fungsi operasional, dilengkapi materi presentasi eksplorasi masalah secara terstruktur.',
    impact: [
      'Memetakan hambatan arus informasi perusahaan pada setiap lapisan organisasi.',
      'Merangkum temuan ke dalam presentasi ringkas bagi pengambil keputusan untuk menetapkan prioritas pembaruan sistem.',
    ],
  },
  'hiking-redesign': {
    title: 'Redesain Aplikasi Tiket Pendakian (Figma)',
    subtitle: 'Pembaruan UI/UX Kolaboratif',
    summary:
      'Redesain kolaboratif di Figma untuk menyederhanakan pencarian jalur, pemeriksaan kuota, dan alur pemesanan tiket pendakian gunung.',
    impact: [
      'Menyusun ulang layar pemesanan utama agar lebih mudah dipahami dan memperjelas setiap tahap konfirmasi.',
      'Merancang komponen antarmuka yang dapat digunakan ulang beserta alur interaktif bersama tim di Figma.',
    ],
  },
  'pos-redesign': {
    title: 'Redesain Aplikasi POS Mobile (FigJam)',
    subtitle: 'Evaluasi Kegunaan Heuristik Nielsen',
    summary:
      'Audit dan redesain antarmuka kasir mobile (Point of Sale) menggunakan prinsip heuristik Nielsen untuk mempercepat transaksi dan menekan kesalahan input.',
    impact: [
      'Mengevaluasi alur layar transaksi kasir berdasarkan prinsip heuristik Nielsen melalui FigJam.',
      'Menyederhanakan tampilan ringkasan pesanan dan konfirmasi pembayaran agar lebih nyaman digunakan di perangkat mobile.',
    ],
  },
  'python-undo-redo': {
    title: 'Simulator Undo/Redo dengan Python',
    subtitle: 'Editor Tumpukan Berbasis Linked List',
    summary:
      'Simulator teks berbasis baris perintah yang dibangun dengan Python untuk menerapkan fungsi undo dan redo secara konsisten menggunakan struktur data stack berbasis linked list.',
    impact: [
      'Merancang node stack linked list untuk menangani operasi push, pop, undo, dan redo secara akurat.',
      'Memisahkan riwayat perubahan dari status teks aktif agar alur program tetap rapi dan mudah dipahami.',
    ],
  },
};

export function getLocalizedProject(project: ProjectItem, lang: Language): ProjectItem {
  if (lang === 'en') return project;
  const localized = PROJECT_LOCALIZED_ID[project.id];
  if (!localized) return project;
  return { ...project, ...localized };
}

const CREDENTIAL_LOCALIZED: Record<
  Language,
  Record<
    string,
    Pick<
      CredentialItem,
      'title' | 'issuer' | 'year' | 'categoryLabel' | 'note' | 'summary'
    >
  >
> = {
  en: {
    'cert-huawei-network': {
      title: 'Computer Network Fundamentals',
      issuer: 'Huawei ICT Academy',
      year: 'Nov 11, 2025',
      categoryLabel: 'Course Completion',
      note: 'Course completion certificate (Indonesian track), not an official Huawei certification exam.',
      summary:
        'Completed the foundational computer networking curriculum via Huawei ICT Academy covering network architectures, protocols, and switching/routing essentials.',
    },
    'cert-iot-webinar': {
      title: 'Webinar: "Boundless Connections: The World of IoT for the Digital Generation"',
      issuer: 'BEM FTI UNMER Malang',
      year: '2025',
      categoryLabel: 'Technical Webinar',
      summary:
        'Participated in a faculty-level technical webinar (original title: "Koneksi Tanpa Batas: Dunia IoT untuk Generasi Digital") exploring practical Internet of Things architectures, connected device workflows, and digital adoption.',
    },
    'cert-pkkmb-2024': {
      title: 'PKKMB Orientation Program Participant',
      issuer: 'Universitas Merdeka Malang',
      year: 'Sept–Nov 2024',
      categoryLabel: 'University Orientation',
      summary:
        'Verified completion of the official university orientation and academic onboarding program at Universitas Merdeka Malang.',
    },
    'award-pkkmb-committee': {
      title: 'Committee Member — Group Mentorship Division (PKKMB 2025/2026)',
      issuer: 'BEM FTI UNMER Malang',
      year: 'Sept 2025',
      categoryLabel: 'Committee Recognition',
      summary:
        'Recognized for committee leadership and mentorship guiding incoming Faculty of Information Technology cohorts through PKKMB 2025/2026 (Sept 2–3, 2025).',
    },
    'award-3cc-bplan': {
      title: 'Business Plan Participant — 3CC (Collaboration, Creativity, Competition)',
      issuer: 'FTI UNMER Malang',
      year: 'May 2025',
      categoryLabel: 'Competition',
      summary:
        'Participated in the 3CC business plan competition hosted by the Faculty of Information Technology, developing structured product and feasibility concepts.',
    },
    'award-rektor-cup': {
      title: 'Certificate of Appreciation — Rector Cup 2026 (Basketball)',
      issuer: 'BEM UNMER Malang',
      year: 'May 2026',
      categoryLabel: 'Appreciation',
      summary:
        'Awarded a Certificate of Appreciation for participation and sportsmanship representing the basketball category at Rector Cup 2026 (May 2–16, 2026).',
    },
  },
  id: {
    'cert-huawei-network': {
      title: 'Dasar-Dasar Jaringan Komputer (Computer Network)',
      issuer: 'Huawei ICT Academy',
      year: '11 Nov 2025',
      categoryLabel: 'Penyelesaian Kursus',
      note: 'Sertifikat penyelesaian kursus kelas berbahasa Indonesia, bukan ujian sertifikasi resmi Huawei.',
      summary:
        'Menyelesaikan kurikulum dasar jaringan komputer melalui Huawei ICT Academy yang mencakup arsitektur jaringan, protokol, serta dasar switching dan routing.',
    },
    'cert-iot-webinar': {
      title: 'Webinar: "Koneksi Tanpa Batas: Dunia IoT untuk Generasi Digital"',
      issuer: 'BEM FTI UNMER Malang',
      year: '2025',
      categoryLabel: 'Webinar Teknis',
      summary:
        'Berpartisipasi dalam webinar teknis tingkat fakultas yang membahas penerapan arsitektur Internet of Things (IoT), alur kerja perangkat terhubung, dan adopsi teknologi digital.',
    },
    'cert-pkkmb-2024': {
      title: 'Peserta PKKMB UNMER Malang',
      issuer: 'Universitas Merdeka Malang',
      year: 'Sept–Nov 2024',
      categoryLabel: 'Orientasi Universitas',
      summary:
        'Telah menyelesaikan secara resmi rangkaian pengenalan kehidupan kampus dan orientasi akademik bagi mahasiswa baru di Universitas Merdeka Malang.',
    },
    'award-pkkmb-committee': {
      title: 'Panitia — Sie Pendamping Kelompok (PKKMB 2025/2026)',
      issuer: 'BEM FTI UNMER Malang',
      year: 'Sept 2025',
      categoryLabel: 'Penghargaan Panitia',
      summary:
        'Diakui atas peran aktif dan pendampingan dalam memandu mahasiswa baru Fakultas Teknologi Informasi selama kegiatan PKKMB 2025/2026 (2–3 September 2025).',
    },
    'award-3cc-bplan': {
      title: 'Peserta Kompetisi Business Plan — 3CC (Collaboration, Creativity, Competition)',
      issuer: 'FTI UNMER Malang',
      year: 'Mei 2025',
      categoryLabel: 'Kompetisi',
      summary:
        'Berpartisipasi dalam kompetisi rencana bisnis 3CC yang diselenggarakan Fakultas Teknologi Informasi dengan menyusun konsep produk serta analisis kelayakan secara terstruktur.',
    },
    'award-rektor-cup': {
      title: 'Sertifikat Apresiasi — Rector Cup 2026 (Bola Basket)',
      issuer: 'BEM UNMER Malang',
      year: 'Mei 2026',
      categoryLabel: 'Apresiasi',
      summary:
        'Menerima sertifikat apresiasi atas partisipasi dan sportivitas dalam mewakili kategori cabang olahraga bola basket pada ajang Rector Cup 2026 (2–16 Mei 2026).',
    },
  },
};

export function getLocalizedCredential(
  item: CredentialItem,
  lang: Language
): CredentialItem {
  const localized = CREDENTIAL_LOCALIZED[lang][item.id];
  if (!localized) return item;
  return { ...item, ...localized };
}

export function getLocalizedJournal(lang: Language) {
  if (lang === 'id') {
    return {
      ...JOURNAL_REFERENCE,
      accreditation: 'Terakreditasi Peringkat 4 (SINTA 4)',
      validity: 'Vol. 8 No. 2 (2023) – Vol. 13 No. 1 (2028)',
      disclaimer:
        'Artikel kolaborasi terpublikasi pada JAPI Vol. 11 No. 1 (2026), hlm. 19–24 — "Peningkatan Kualitas Layanan melalui Implementasi Alat Antropometri Berbasis IoT Dan Sistem Pendataan Web Di Posyandu Flamboyan, Kota Malang" (DOI: 10.33366/japi.v11i1.8029).',
    };
  }
  return JOURNAL_REFERENCE;
}

const COURSEWORK_ID_MAP: Record<string, string> = {
  'IT Project Management (CPM)': 'Manajemen Proyek TI (CPM)',
  'Information Systems Analysis': 'Analisis Sistem Informasi',
  'Database Systems': 'Sistem Basis Data',
  'UI/UX Design': 'Desain UI/UX',
};

export function getLocalizedTechLabel(label: string, lang: Language): string {
  if (lang === 'en') return label;
  return COURSEWORK_ID_MAP[label] || label;
}
