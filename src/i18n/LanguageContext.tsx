import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';

export type Language = 'en' | 'id';

interface Translations {
  nav: {
    about: string;
    education: string;
    leadership: string;
    projects: string;
    credentials: string;
    search: string;
    contact: string;
    cv: string;
  };
  hero: {
    eyebrowMiddle: string;
    valueProp: string;
    viewProjects: string;
    downloadCv: string;
    contactMe: string;
    copyEmail: string;
    copied: string;
    availabilityCaption: string;
    scrollCue: string;
    typedRoles: string[];
    terminalStatuses: string[];
    educationLabel: string;
    activeTrack: string;
    degreeLabel: string;
    workingPrincipleLabel: string;
    workingPrincipleMotto: string;
    workingPrincipleDesc: string;
    selectedWorks: string;
    liveDeployments: string;
    verifiedRecords: string;
    activeRoles: string;
    courseworkPrefix: string;
  };
  about: {
    title: string;
    summary: string;
    tag: string;
    itemsSuffix: string;
  };
  leadership: {
    title: string;
    summary: string;
  };
  projects: {
    title: string;
    summary: string;
    showingPrefix: string;
    showingOf: string;
    worksSuffix: string;
    viewDetails: string;
    liveSite: string;
    githubRepo: string;
    githubProfile: string;
    categories: Record<'All' | 'Systems & Web' | 'Mobile & UX' | 'Research & Concepts', string>;
  };
  credentials: {
    title: string;
    summary: string;
    certShort: string;
    certFull: string;
    awardShort: string;
    awardFull: string;
    notePrefix: string;
    pubRefTitle: string;
    pubRefNotPersonal: string;
    scanPlaceholder: string;
  };
  footer: {
    copyEmail: string;
    copied: string;
    downloadCv: string;
    ownerInbox: string;
  };
  modals: {
    close: string;
    closePreview: string;
    executionImpact: string;
    stackMethods: string;
    visitLive: string;
    sourceCode: string;
    viewGithub: string;
    certRecord: string;
    awardRecord: string;
    holderPrefix: string;
    docNumber: string;
    copyCode: string;
    copied: string;
    contactTitle: string;
    contactIntro: string;
    copy: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sending: string;
    sendMessage: string;
    messageSent: string;
    messageSavedNote: string;
    emailDispatchedNote: string;
    followUpNote: string;
    sendAnother: string;
    emailDirectly: string;
  };
  resume: {
    buttonLabel: string;
    title: string;
    subtitle: string;
    printPdf: string;
    sectionSummary: string;
    sectionEducation: string;
    sectionSkills: string;
    sectionProjects: string;
    sectionLeadership: string;
    sectionCredentials: string;
    sectionAwards: string;
    summaryText: string;
    printHint: string;
  };
  command: {
    placeholder: string;
    noResults: string;
    groupActions: string;
    groupProjects: string;
    groupCredentials: string;
    groupCapabilities: string;
    openContact: string;
    openContactSub: string;
    openCv: string;
    openCvSub: string;
    copyEmail: string;
    copiedEmail: string;
    navHint: string;
    selectHint: string;
    closeHint: string;
    itemsSuffix: string;
  };
}

const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    nav: {
      about: 'About',
      education: 'Education',
      leadership: 'Leadership',
      projects: 'Projects',
      credentials: 'Credentials',
      search: 'Search',
      contact: 'Contact',
      cv: 'CV',
    },
    hero: {
      eyebrowMiddle: 'Data Analytics & BI',
      valueProp:
        'S1 Sistem Informasi student at Universitas Merdeka Malang (NIM 24083000132, Class 5F, Management Information Systems track) building administrative web systems, data-backed workflows, and applied AI/Web3 concepts.',
      viewProjects: 'View Projects',
      downloadCv: 'Download CV',
      contactMe: 'Contact Me',
      copyEmail: 'Copy Email',
      copied: 'Copied',
      availabilityCaption: 'Open to Data Analyst, BI & IT Ops roles',
      scrollCue: 'Scroll to explore',
      typedRoles: [
        'Information Systems Undergraduate',
        'Data Analytics & Business Intelligence',
        'IT Project & Systems Execution',
        'Full-Stack & Product Prototyping',
      ],
      terminalStatuses: [
        'rangga is here',
        'open for internships',
        'data & systems',
        'clarity first',
      ],
      educationLabel: 'Education',
      activeTrack: 'Active · Class 5F',
      degreeLabel: 'B.Sc. in Information Systems (S1 Sistem Informasi)',
      workingPrincipleLabel: 'Working Principle',
      workingPrincipleMotto: 'Clarity Before Execution',
      workingPrincipleDesc:
        'Turning ambiguity into structured decisions, aligning teams around dependable systems, and delivering with quiet discipline under demanding timelines.',
      selectedWorks: 'Selected Works',
      liveDeployments: 'Live Apps',
      verifiedRecords: 'Verified Records',
      activeRoles: 'Active Roles',
      courseworkPrefix: 'Coursework',
    },
    about: {
      title: 'Capabilities & Stack',
      summary:
        'Focused on calm, structured execution across data modeling, full-stack web delivery, and product systems. Experienced translating stakeholder needs and operational bottlenecks into reliable, shippable interfaces and clear documentation.',
      tag: 'Data · Engineering · Product · Delivery',
      itemsSuffix: 'items',
    },
    leadership: {
      title: 'Leadership, Campus & Community',
      summary:
        'Active ownership across faculty operations, incoming student mentorship, community service grants, and field execution.',
    },
    projects: {
      title: 'Selected Projects',
      summary:
        'Deployed web systems, native mobile apps, UI/UX redesigns, and applied technology research concepts.',
      showingPrefix: 'Showing',
      showingOf: 'of',
      worksSuffix: 'works',
      viewDetails: 'View Details',
      liveSite: 'Visit Live App',
      githubRepo: 'Repository',
      githubProfile: 'GitHub',
      categories: {
        All: 'All',
        'Systems & Web': 'Systems & Web',
        'Mobile & UX': 'Mobile & UX',
        'Research & Concepts': 'Research & Concepts',
      },
    },
    credentials: {
      title: 'Credentials',
      summary:
        'Strictly separated into verified training certificates and awards, competitions, or committee recognition. Select any card to preview details and copy document numbers.',
      certShort: 'Certifications',
      certFull: 'Certifications & Training',
      awardShort: 'Awards',
      awardFull: 'Awards & Committee',
      notePrefix: 'Note',
      pubRefTitle: 'Publication / Accreditation Reference',
      pubRefNotPersonal: 'Not a Personal Certificate',
      scanPlaceholder: 'Original certificate scan can be shared directly upon request during screening.',
    },
    footer: {
      copyEmail: 'Copy Email',
      copied: 'Copied',
      downloadCv: 'Download CV',
      ownerInbox: 'Owner Inbox',
    },
    modals: {
      close: 'Close',
      closePreview: 'Close Preview',
      executionImpact: 'Execution & Impact',
      stackMethods: 'Stack & Methods',
      visitLive: 'Visit Live App',
      sourceCode: 'View Source',
      viewGithub: 'GitHub Profile',
      certRecord: 'Certification & Training Record',
      awardRecord: 'Award / Committee Record',
      holderPrefix: 'Holder',
      docNumber: 'Document / Certificate Number',
      copyCode: 'Copy Code',
      copied: 'Copied',
      contactTitle: 'Get in Touch',
      contactIntro:
        'Open to internships and entry-level opportunities in Data Analytics, Business Intelligence, and IT Project / Operations.',
      copy: 'Copy',
      nameLabel: 'Name',
      namePlaceholder: 'Your name or organization',
      emailLabel: 'Email',
      emailPlaceholder: 'you@company.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Share role details, project scope, or interview availability.',
      sending: 'Sending...',
      sendMessage: 'Send Message',
      messageSent: 'Message Sent',
      messageSavedNote: 'Your inquiry has been saved securely to the portfolio inbox.',
      emailDispatchedNote: ' An email notification has also been dispatched.',
      followUpNote: ' You can also follow up directly via email if urgent.',
      sendAnother: 'Send Another Message',
      emailDirectly: 'Email Directly',
    },
    resume: {
      buttonLabel: 'CV / Resume',
      title: 'Curriculum Vitae (ATS-Ready)',
      subtitle: 'Preview and save directly as a clean PDF document.',
      printPdf: 'Print / Save PDF',
      sectionSummary: 'Professional Summary',
      sectionEducation: 'Education',
      sectionSkills: 'Core Competencies',
      sectionProjects: 'Selected Projects',
      sectionLeadership: 'Leadership & Community',
      sectionCredentials: 'Certifications & Training',
      sectionAwards: 'Awards & Committee Recognition',
      summaryText:
        'Information Systems undergraduate at Universitas Merdeka Malang (Management Information Systems track, Class 5F) focused on Data Analytics, Business Intelligence, administrative digitization, and structured IT project execution. Experienced building PostgreSQL-backed web systems, mobile interfaces, and analytical project documentation.',
      printHint: 'Choose "Save as PDF" in your browser print dialog for an ATS-friendly PDF.',
    },
    command: {
      placeholder: 'Search projects, skills, credentials, or actions...',
      noResults: 'No results found for',
      groupActions: 'Quick Actions',
      groupProjects: 'Projects',
      groupCredentials: 'Credentials',
      groupCapabilities: 'Capabilities & Leadership',
      openContact: 'Open Contact Form',
      openContactSub: 'Send a message directly to',
      openCv: 'Download / Preview CV (PDF)',
      openCvSub: 'Open ATS-ready Curriculum Vitae',
      copyEmail: 'Copy Email Address',
      copiedEmail: 'Email Copied!',
      navHint: 'navigate',
      selectHint: 'select',
      closeHint: 'close',
      itemsSuffix: 'items',
    },
  },
  id: {
    nav: {
      about: 'Keahlian',
      education: 'Pendidikan',
      leadership: 'Organisasi',
      projects: 'Proyek',
      credentials: 'Sertifikat',
      search: 'Cari',
      contact: 'Kontak',
      cv: 'CV',
    },
    hero: {
      eyebrowMiddle: 'Data Analytics & BI',
      valueProp:
        'Mahasiswa S1 Sistem Informasi Universitas Merdeka Malang (NIM 24083000132, Kelas 5F, peminatan Sistem Informasi Manajemen) yang fokus membangun sistem web administratif, alur kerja berbasis data, serta konsep terapan AI/Web3.',
      viewProjects: 'Lihat Proyek',
      downloadCv: 'Unduh CV',
      contactMe: 'Hubungi Saya',
      copyEmail: 'Salin Email',
      copied: 'Disalin',
      availabilityCaption: 'Terbuka untuk magang Data Analyst, BI & IT Ops',
      scrollCue: 'Gulir ke bawah',
      typedRoles: [
        'Mahasiswa S1 Sistem Informasi',
        'Data Analytics & Business Intelligence',
        'IT Project & Eksekusi Sistem',
        'Full-Stack & Prototyping Produk',
      ],
      terminalStatuses: [
        'rangga hadir',
        'terbuka magang',
        'data & sistem',
        'kejelasan utama',
      ],
      educationLabel: 'Pendidikan',
      activeTrack: 'Aktif · Kelas 5F',
      degreeLabel: 'S1 Sistem Informasi (Fakultas Teknologi Informasi)',
      workingPrincipleLabel: 'Prinsip Kerja',
      workingPrincipleMotto: 'Kejelasan Sebelum Eksekusi',
      workingPrincipleDesc:
        'Mengubah ketidakpastian menjadi keputusan terstruktur, menyelaraskan tim pada sistem yang andal, dan menuntaskan target secara tenang di bawah tenggat ketat.',
      selectedWorks: 'Proyek Terpilih',
      liveDeployments: 'Aplikasi Live',
      verifiedRecords: 'Dokumen Resmi',
      activeRoles: 'Peran Aktif',
      courseworkPrefix: 'Mata Kuliah',
    },
    about: {
      title: 'Keahlian & Teknologi',
      summary:
        'Fokus pada eksekusi yang terstruktur mulai dari pemodelan data, pengembangan web full-stack, hingga perancangan produk. Berpengalaman menerjemahkan kebutuhan pemangku kepentingan dan kendala operasional menjadi antarmuka siap pakai dengan dokumentasi jelas.',
      tag: 'Data · Rekayasa · Produk · Eksekusi',
      itemsSuffix: 'item',
    },
    leadership: {
      title: 'Kepemimpinan, Kampus & Komunitas',
      summary:
        'Kontribusi aktif dalam operasional fakultas, pendampingan mahasiswa baru, program kreativitas pengabdian masyarakat, serta kegiatan lapangan.',
    },
    projects: {
      title: 'Proyek Terpilih',
      summary:
        'Sistem web siap pakai, aplikasi mobile native, redesain UI/UX, serta konsep riset teknologi terapan.',
      showingPrefix: 'Menampilkan',
      showingOf: 'dari',
      worksSuffix: 'karya',
      viewDetails: 'Lihat Detail',
      liveSite: 'Buka Aplikasi',
      githubRepo: 'Repositori',
      githubProfile: 'GitHub',
      categories: {
        All: 'Semua',
        'Systems & Web': 'Sistem & Web',
        'Mobile & UX': 'Mobile & UX',
        'Research & Concepts': 'Riset & Konsep',
      },
    },
    credentials: {
      title: 'Sertifikat & Penghargaan',
      summary:
        'Dipisahkan secara tegas antara sertifikat pelatihan terverifikasi dan penghargaan, kompetisi, atau kepanitiaan. Klik kartu untuk melihat detail serta menyalin nomor dokumen.',
      certShort: 'Sertifikat',
      certFull: 'Sertifikat & Pelatihan',
      awardShort: 'Penghargaan',
      awardFull: 'Penghargaan & Panitia',
      notePrefix: 'Catatan',
      pubRefTitle: 'Referensi Publikasi / Akreditasi',
      pubRefNotPersonal: 'Bukan Sertifikat Pribadi',
      scanPlaceholder: 'Pindaian asli sertifikat tersedia dan dapat dikirimkan saat proses seleksi berlangsung.',
    },
    footer: {
      copyEmail: 'Salin Email',
      copied: 'Disalin',
      downloadCv: 'Unduh CV',
      ownerInbox: 'Kotak Masuk',
    },
    modals: {
      close: 'Tutup',
      closePreview: 'Tutup Pratinjau',
      executionImpact: 'Eksekusi & Dampak',
      stackMethods: 'Teknologi & Metode',
      visitLive: 'Buka Aplikasi Live',
      sourceCode: 'Lihat Kode',
      viewGithub: 'Profil GitHub',
      certRecord: 'Catatan Sertifikat & Pelatihan',
      awardRecord: 'Catatan Penghargaan / Panitia',
      holderPrefix: 'Pemilik',
      docNumber: 'Nomor Dokumen / Sertifikat',
      copyCode: 'Salin Nomor',
      copied: 'Disalin',
      contactTitle: 'Hubungi Saya',
      contactIntro:
        'Terbuka untuk kesempatan magang maupun posisi entry-level di bidang Data Analytics, Business Intelligence, dan IT Project / Operations.',
      copy: 'Salin',
      nameLabel: 'Nama',
      namePlaceholder: 'Nama Anda atau instansi',
      emailLabel: 'Email',
      emailPlaceholder: 'anda@perusahaan.com',
      messageLabel: 'Pesan',
      messagePlaceholder: 'Sampaikan detail posisi, lingkup proyek, atau jadwal wawancara.',
      sending: 'Mengirim...',
      sendMessage: 'Kirim Pesan',
      messageSent: 'Pesan Terkirim',
      messageSavedNote: 'Pesan Anda telah tersimpan aman di kotak masuk portofolio.',
      emailDispatchedNote: ' Notifikasi email juga sudah dikirimkan.',
      followUpNote: ' Anda juga dapat menghubungi langsung lewat email jika mendesak.',
      sendAnother: 'Kirim Pesan Lain',
      emailDirectly: 'Kirim Email Langsung',
    },
    resume: {
      buttonLabel: 'CV / Resume',
      title: 'Curriculum Vitae (Siap ATS)',
      subtitle: 'Pratinjau dan simpan langsung sebagai file PDF yang rapi.',
      printPdf: 'Cetak / Simpan PDF',
      sectionSummary: 'Ringkasan Profil',
      sectionEducation: 'Pendidikan',
      sectionSkills: 'Kompetensi Utama',
      sectionProjects: 'Proyek Terpilih',
      sectionLeadership: 'Kepemimpinan & Komunitas',
      sectionCredentials: 'Sertifikat & Pelatihan',
      sectionAwards: 'Penghargaan & Kepanitiaan',
      summaryText:
        'Mahasiswa S1 Sistem Informasi Universitas Merdeka Malang (peminatan Sistem Informasi Manajemen, Kelas 5F) yang berfokus pada Data Analytics, Business Intelligence, digitalisasi administrasi, dan manajemen proyek TI. Berpengalaman membangun sistem web berbasis PostgreSQL, antarmuka mobile, dan dokumentasi analisis sistem.',
      printHint: 'Pilih "Save as PDF" pada jendela cetak browser untuk menghasilkan file PDF siap kirim.',
    },
    command: {
      placeholder: 'Cari proyek, keahlian, sertifikat, atau aksi cepat...',
      noResults: 'Tidak ditemukan hasil untuk',
      groupActions: 'Aksi Cepat',
      groupProjects: 'Proyek',
      groupCredentials: 'Sertifikat & Penghargaan',
      groupCapabilities: 'Keahlian & Organisasi',
      openContact: 'Buka Formulir Kontak',
      openContactSub: 'Kirim pesan langsung ke',
      openCv: 'Unduh / Pratinjau CV (PDF)',
      openCvSub: 'Buka Curriculum Vitae siap ATS',
      copyEmail: 'Salin Alamat Email',
      copiedEmail: 'Email Disalin!',
      navHint: 'navigasi',
      selectHint: 'pilih',
      closeHint: 'tutup',
      itemsSuffix: 'item',
    },
  },
};

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const STORAGE_KEY = 'rb-portfolio-lang';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'id' ? 'id' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang: setLangState,
      toggleLang: () => setLangState((prev) => (prev === 'en' ? 'id' : 'en')),
      t: TRANSLATIONS[lang],
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
