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
    eyebrowFirst: string;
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
    courseworkChips: {
      cpm: string;
      isAnalysis: string;
      databases: string;
      uiux: string;
    };
  };
  about: {
    title: string;
    summary: string;
    tag: string;
    itemsSuffix: string;
    convergenceCaption: string;
    moreToolsLabel: string;
  };
  leadership: {
    title: string;
    summary: string;
    kicker: string;
    pillarsTitle: string;
    pillarsSummary: string;
    pillars: { id: string; title: string; desc: string }[];
  };
  showcase: {
    codeKicker: string;
    codeTitle: string;
    copyCode: string;
    copiedCode: string;
    tabs: {
      sql: string;
      python: string;
      schema: string;
    };
    shellKicker: string;
    shellTitle: string;
    replay: string;
  };
  contactSection: {
    kicker: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    copyEmail: string;
    copied: string;
    downloadCv: string;
    openFormTitle: string;
    openFormSub: string;
    emailTileSub: string;
    linkedinTileSub: string;
    githubTileSub: string;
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
    viewAccreditation: string;
    watermarkNote: string;
    scanPlaceholder: string;
  };
  footer: {
    copyEmail: string;
    copied: string;
    downloadCv: string;
    ownerInbox: string;
    tagline: string;
    navigateHeading: string;
    contactHeading: string;
    rights: string;
    builtWith: string;
    navCode: string;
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
    openOriginal: string;
    openOriginalPdf: string;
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
    errorSend: string;
    errorUnreachable: string;
  };
  admin: {
    title: string;
    signOut: string;
    checkingStatus: string;
    setupTitle: string;
    signInTitle: string;
    setupDesc: string;
    signInDesc: string;
    setupLockedTitle: string;
    setupLockedDesc: string;
    passwordLabel: string;
    setupPlaceholder: string;
    signInPlaceholder: string;
    saving: string;
    signingIn: string;
    saveAndOpen: string;
    unlockInbox: string;
    loadingMessages: string;
    emptyTitle: string;
    emptyDesc: string;
    storedSingular: string;
    storedPlural: string;
    sessionExpired: string;
    loadError: string;
    unreachable: string;
    authFailed: string;
    networkError: string;
    removeError: string;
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
    navAboutTitle: string;
    navAboutSub: string;
    navEducationTitle: string;
    navEducationSub: string;
    navLeadershipTitle: string;
    navLeadershipSub: string;
    navProjectsTitle: string;
    navProjectsSubPrefix: string;
    navCredentialsTitle: string;
    navCredentialsSub: string;
  };
  theme: {
    autoShort: string;
    lightShort: string;
    darkShort: string;
    autoLabel: string;
    autoDaySub: string;
    autoNightSub: string;
    lightLabel: string;
    lightSub: string;
    darkLabel: string;
    darkSub: string;
    toggleTitle: string;
  };
  techFilter: {
    clickHint: string;
    filteringBy: string;
    matchedBadge: string;
    relatedBadge: string;
    projectsLabel: string;
    credentialsLabel: string;
    certsLabel: string;
    awardsLabel: string;
    matchWord: string;
    clear: string;
    noMatchesNote: string;
    noCredMatchesNote: string;
    jumpProjects: string;
    jumpCredentials: string;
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
      eyebrowFirst: 'Information Systems',
      eyebrowMiddle: 'Data Analytics & BI',
      valueProp:
        'Bachelor of Science in Information Systems student at Universitas Merdeka Malang (Student ID 24083000132, Class 5F, Data Analysis track) building administrative web systems, data-backed workflows, and applied AI/Web3 concepts.',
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
      degreeLabel: 'Bachelor of Science in Information Systems (B.Sc.)',
      workingPrincipleLabel: 'Working Principle',
      workingPrincipleMotto: 'Clarity Before Execution',
      workingPrincipleDesc:
        'Turning ambiguity into structured decisions, aligning teams around dependable systems, and delivering with quiet discipline under demanding timelines.',
      selectedWorks: 'Selected Works',
      liveDeployments: 'Live Apps',
      verifiedRecords: 'Verified Records',
      activeRoles: 'Active Roles',
      courseworkPrefix: 'Coursework',
      courseworkChips: {
        cpm: 'CPM',
        isAnalysis: 'IS Analysis',
        databases: 'Databases',
        uiux: 'UI/UX',
      },
    },
    about: {
      title: 'Tech Stack',
      summary:
        'Focused on calm, structured execution across data modeling, full-stack web delivery, and product systems. Click any node to highlight related projects and credentials.',
      tag: 'Capabilities & Architecture',
      itemsSuffix: 'items',
      convergenceCaption: 'Tech Stack Convergence',
      moreToolsLabel: 'Also in active toolkit',
    },
    leadership: {
      title: 'Leadership, Campus & Community',
      summary:
        'Active ownership across faculty operations, incoming student mentorship, community service grants, and field execution.',
      kicker: 'Execution Principles',
      pillarsTitle: 'How I work & lead teams',
      pillarsSummary:
        'Structured execution comes from clear data models, dependable schedules, and calm coordination across stakeholders.',
      pillars: [
        {
          id: 'analysis',
          title: 'Data Analysis',
          desc: 'Turn raw operational records into clean relational queries and readable summaries for decisions.',
        },
        {
          id: 'systems',
          title: 'Systems Modeling',
          desc: 'Define clear data boundaries and process flows that stay maintainable as requirements grow.',
        },
        {
          id: 'cpm',
          title: 'Schedule Planning',
          desc: 'Sequence deliverables using Critical Path Method (CPM) so milestones stay visible and realistic.',
        },
        {
          id: 'mentorship',
          title: 'Student Mentorship',
          desc: 'Guide incoming cohorts through structured onboarding stages with consistent communication.',
        },
        {
          id: 'stakeholders',
          title: 'Stakeholder Alignment',
          desc: 'Bridge community, faculty, and technical priorities while communicating trade-offs plainly.',
        },
        {
          id: 'requirements',
          title: 'Requirement Gathering',
          desc: 'Translate operational bottlenecks into structured, testable system specifications.',
        },
        {
          id: 'documentation',
          title: 'Clear Documentation',
          desc: 'Record schemas, workflows, and handovers cleanly so work stays easy to continue.',
        },
        {
          id: 'decisions',
          title: 'Structured Decisions',
          desc: 'Weigh evidence, constraints, and timelines calmly before committing to an implementation path.',
        },
      ],
    },
    showcase: {
      codeKicker: 'Under the Hood',
      codeTitle: 'Systems, in code',
      copyCode: 'Copy',
      copiedCode: 'Copied',
      tabs: {
        sql: 'SQL Analytics',
        python: 'Python Stack',
        schema: 'Data Contract',
      },
      shellKicker: 'In the Shell',
      shellTitle: 'How I think about the stack',
      replay: 'Replay',
    },
    contactSection: {
      kicker: 'Contact',
      title: 'Let’s build something that works',
      subtitle:
        'Open to internships and entry-level roles in Data Analysis, Business Intelligence, and IT Project / Operations.',
      emailLabel: 'Email',
      copyEmail: 'Copy email',
      copied: 'Copied',
      downloadCv: 'Download CV',
      openFormTitle: 'Message Form',
      openFormSub: 'Send inquiry directly',
      emailTileSub: 'bayurangga480@gmail.com',
      linkedinTileSub: '/in/rangga-bayu-r-403ab6392',
      githubTileSub: '@Rangga110',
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
      viewAccreditation: 'View Decree',
      watermarkNote: 'Watermarked preview for screening only. Unwatermarked originals can be shared directly upon request.',
      scanPlaceholder: 'Original certificate scan can be shared directly upon request during screening.',
    },
    footer: {
      copyEmail: 'Copy Email',
      copied: 'Copied',
      downloadCv: 'Download CV',
      ownerInbox: 'Owner Inbox',
      tagline:
        'Information Systems undergraduate focused on data analytics, structured web systems, and clear operational execution.',
      navigateHeading: 'Navigate',
      contactHeading: 'Contact',
      rights: 'All rights reserved.',
      builtWith: 'Built with React, TypeScript & Tailwind',
      navCode: 'Code & Shell',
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
      openOriginal: 'Open Full Image',
      openOriginalPdf: 'Open Original PDF',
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
      errorSend: 'Could not send your message. Please try again.',
      errorUnreachable: 'Server is currently unreachable. You can send an email directly below.',
    },
    admin: {
      title: 'Owner Inbox',
      signOut: 'Sign Out',
      checkingStatus: 'Checking server status...',
      setupTitle: 'Set Owner Password',
      signInTitle: 'Owner Sign In',
      setupDesc:
        'Development setup: create a strong password (at least 12 characters with letters and numbers). Before deploying publicly, set ADMIN_PASSCODE in your server environment secrets.',
      signInDesc: 'Enter your owner password to view inquiries saved on the server.',
      setupLockedTitle: 'Setup Locked in Production',
      setupLockedDesc:
        'For security, browser-based password setup is disabled in production. Set ADMIN_PASSCODE in your hosting environment variables to unlock Owner Inbox.',
      passwordLabel: 'Password',
      setupPlaceholder: 'At least 12 chars (letters + numbers)',
      signInPlaceholder: 'Enter password',
      saving: 'Saving...',
      signingIn: 'Signing In...',
      saveAndOpen: 'Save Password & Open Inbox',
      unlockInbox: 'Unlock Inbox',
      loadingMessages: 'Loading messages...',
      emptyTitle: 'No inquiries yet',
      emptyDesc: 'Messages submitted through the Contact drawer will appear here.',
      storedSingular: 'message stored',
      storedPlural: 'messages stored',
      sessionExpired: 'Session expired. Please sign in again.',
      loadError: 'Unable to load inbox messages.',
      unreachable: 'Unable to reach server.',
      authFailed: 'Authentication failed.',
      networkError: 'Network error while contacting server.',
      removeError: 'Could not remove message.',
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
        'Information Systems undergraduate at Universitas Merdeka Malang (Data Analysis track, Class 5F) focused on Data Analytics, Business Intelligence, administrative digitization, and structured IT project execution. Experienced building PostgreSQL-backed web systems, mobile interfaces, and analytical project documentation.',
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
      navAboutTitle: 'Capabilities & Stack',
      navAboutSub: 'Jump to technical skills and tools',
      navEducationTitle: 'Education & Overview',
      navEducationSub: 'UNMER Malang · B.Sc. in Information Systems · Class 5F',
      navLeadershipTitle: 'Leadership & Community',
      navLeadershipSub: 'BEM FTI, PKKMB, PKM-PM, KKN 24',
      navProjectsTitle: 'Selected Projects',
      navProjectsSubPrefix: 'Explore all',
      navCredentialsTitle: 'Credentials',
      navCredentialsSub: 'Certificates, awards & committee records',
    },
    theme: {
      autoShort: 'Auto',
      lightShort: 'Light',
      darkShort: 'Dark',
      autoLabel: 'Theme: Auto (Local Time)',
      autoDaySub: 'Currently Light · switches at 18:00',
      autoNightSub: 'Currently Dark · switches at 06:00',
      lightLabel: 'Theme: Light Mode',
      lightSub: 'Keep crisp light appearance',
      darkLabel: 'Theme: Dark Mode',
      darkSub: 'Keep midnight dark appearance',
      toggleTitle: 'Cycle theme (Auto / Light / Dark)',
    },
    techFilter: {
      clickHint: 'Click any skill to highlight related work',
      filteringBy: 'Highlighting',
      matchedBadge: 'Matched',
      relatedBadge: 'Related',
      projectsLabel: 'Projects',
      credentialsLabel: 'Credentials',
      certsLabel: 'certifications',
      awardsLabel: 'awards',
      matchWord: 'match',
      clear: 'Clear',
      noMatchesNote: 'No tagged projects yet — core skill in active toolkit.',
      noCredMatchesNote: 'No directly tagged credentials in this tab.',
      jumpProjects: 'Projects',
      jumpCredentials: 'Credentials',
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
      eyebrowFirst: 'Sistem Informasi',
      eyebrowMiddle: 'Analisis Data & BI',
      valueProp:
        'Mahasiswa S1 Sistem Informasi Universitas Merdeka Malang (NIM 24083000132, Kelas 5F, peminatan Data Analysis) yang membangun sistem web administratif, alur kerja berbasis data, serta konsep terapan AI dan Web3.',
      viewProjects: 'Lihat Proyek',
      downloadCv: 'Unduh CV',
      contactMe: 'Hubungi Saya',
      copyEmail: 'Salin Email',
      copied: 'Tersalin',
      availabilityCaption: 'Terbuka untuk magang Data Analyst, BI & IT Ops',
      scrollCue: 'Gulir ke bawah',
      typedRoles: [
        'Mahasiswa S1 Sistem Informasi',
        'Analisis Data & Business Intelligence',
        'Manajemen Proyek TI & Eksekusi Sistem',
        'Pengembangan Web & Prototipe Produk',
      ],
      terminalStatuses: [
        'rangga siap terhubung',
        'terbuka untuk magang',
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
      liveDeployments: 'Aplikasi Aktif',
      verifiedRecords: 'Dokumen Resmi',
      activeRoles: 'Peran Aktif',
      courseworkPrefix: 'Mata Kuliah',
      courseworkChips: {
        cpm: 'CPM',
        isAnalysis: 'Analisis SI',
        databases: 'Basis Data',
        uiux: 'UI/UX',
      },
    },
    about: {
      title: 'Tech Stack',
      summary:
        'Berfokus pada eksekusi yang tenang dan terstruktur mulai dari pemodelan data, pengembangan web, hingga sistem produk. Klik ikon teknologi untuk menyorot proyek dan sertifikat terkait.',
      tag: 'Keahlian & Arsitektur',
      itemsSuffix: 'item',
      convergenceCaption: 'Konvergensi Tech Stack',
      moreToolsLabel: 'Perangkat & metode pendukung',
    },
    leadership: {
      title: 'Kepemimpinan, Kampus & Komunitas',
      summary:
        'Kontribusi aktif dalam operasional fakultas, pendampingan mahasiswa baru, program kreativitas pengabdian masyarakat, serta kegiatan lapangan.',
      kicker: 'Prinsip Eksekusi',
      pillarsTitle: 'Cara saya bekerja & memimpin',
      pillarsSummary:
        'Eksekusi yang rapi bertumpu pada struktur data yang jelas, jadwal yang terukur, dan koordinasi tenang antar tim.',
      pillars: [
        {
          id: 'analysis',
          title: 'Analisis Data',
          desc: 'Mengolah data operasional mentah menjadi kueri relasional bersih dan ringkasan yang siap mendukung keputusan.',
        },
        {
          id: 'systems',
          title: 'Pemodelan Sistem',
          desc: 'Menentukan batasan data dan alur proses yang tetap mudah dirawat saat kebutuhan bertambah.',
        },
        {
          id: 'cpm',
          title: 'Perencanaan Jadwal',
          desc: 'Menyusun urutan kerja dengan metode jalur kritis (CPM) agar target waktu tetap realistis dan terpantau.',
        },
        {
          id: 'mentorship',
          title: 'Pendampingan Tim',
          desc: 'Membimbing mahasiswa baru melewati tahapan orientasi secara terstruktur dan komunikatif.',
        },
        {
          id: 'stakeholders',
          title: 'Penyelarasan Kebutuhan',
          desc: 'Menghubungkan kepentingan mitra, fakultas, dan tim teknis dengan penjelasan prioritas yang jelas.',
        },
        {
          id: 'requirements',
          title: 'Pengumpulan Kebutuhan',
          desc: 'Menerjemahkan kendala operasional menjadi spesifikasi sistem yang terukur dan siap diuji.',
        },
        {
          id: 'documentation',
          title: 'Dokumentasi Jelas',
          desc: 'Mencatat skema data, alur kerja, dan serah terima dengan rapi agar pekerjaan mudah dilanjutkan.',
        },
        {
          id: 'decisions',
          title: 'Keputusan Terstruktur',
          desc: 'Menimbang data, batasan, dan tenggat waktu secara tenang sebelum menentukan solusi teknis.',
        },
      ],
    },
    showcase: {
      codeKicker: 'Di Balik Sistem',
      codeTitle: 'Sistem, dalam kode',
      copyCode: 'Salin',
      copiedCode: 'Tersalin',
      tabs: {
        sql: 'Analitik SQL',
        python: 'Stack Python',
        schema: 'Kontrak Data',
      },
      shellKicker: 'Di Terminal',
      shellTitle: 'Cara saya memandang perangkat kerja',
      replay: 'Putar ulang',
    },
    contactSection: {
      kicker: 'Kontak',
      title: 'Mari bangun solusi yang berdampak',
      subtitle:
        'Terbuka untuk kesempatan magang dan posisi entry-level di bidang Analisis Data, Business Intelligence, serta Manajemen Proyek dan Operasional TI.',
      emailLabel: 'Email',
      copyEmail: 'Salin email',
      copied: 'Tersalin',
      downloadCv: 'Unduh CV',
      openFormTitle: 'Formulir Pesan',
      openFormSub: 'Kirim pesan langsung',
      emailTileSub: 'bayurangga480@gmail.com',
      linkedinTileSub: '/in/rangga-bayu-r-403ab6392',
      githubTileSub: '@Rangga110',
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
      viewAccreditation: 'Lihat Sertifikat',
      watermarkNote: 'Pratinjau ber-watermark untuk keperluan peninjauan. Dokumen asli tanpa watermark dapat diminta langsung saat proses seleksi.',
      scanPlaceholder: 'Pindaian asli sertifikat tersedia dan dapat dikirimkan saat proses seleksi berlangsung.',
    },
    footer: {
      copyEmail: 'Salin Email',
      copied: 'Disalin',
      downloadCv: 'Unduh CV',
      ownerInbox: 'Kotak Masuk',
      tagline:
        'Mahasiswa S1 Sistem Informasi yang berfokus pada analisis data, sistem web terstruktur, dan eksekusi operasional yang rapi.',
      navigateHeading: 'Navigasi',
      contactHeading: 'Kontak',
      rights: 'Seluruh hak cipta dilindungi.',
      builtWith: 'Dibangun dengan React, TypeScript & Tailwind',
      navCode: 'Kode & Terminal',
    },
    modals: {
      close: 'Tutup',
      closePreview: 'Tutup Pratinjau',
      executionImpact: 'Eksekusi & Dampak',
      stackMethods: 'Teknologi & Metode',
      visitLive: 'Buka Aplikasi Aktif',
      sourceCode: 'Lihat Kode Sumber',
      viewGithub: 'Profil GitHub',
      certRecord: 'Arsip Sertifikat & Pelatihan',
      awardRecord: 'Arsip Penghargaan & Kepanitiaan',
      holderPrefix: 'Pemilik',
      docNumber: 'Nomor Dokumen / Sertifikat',
      copyCode: 'Salin Nomor',
      copied: 'Tersalin',
      openOriginal: 'Buka Gambar Penuh',
      openOriginalPdf: 'Buka PDF Asli',
      contactTitle: 'Hubungi Saya',
      contactIntro:
        'Terbuka untuk kesempatan magang maupun posisi entry-level di bidang Analisis Data, Business Intelligence, serta Manajemen Proyek dan Operasional TI.',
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
      messageSavedNote: 'Pesan Anda telah tersimpan dengan aman di kotak masuk portofolio.',
      emailDispatchedNote: ' Notifikasi email juga telah dikirimkan.',
      followUpNote: ' Anda juga dapat menghubungi langsung melalui email apabila mendesak.',
      sendAnother: 'Kirim Pesan Lain',
      emailDirectly: 'Kirim Email Langsung',
      errorSend: 'Pesan belum dapat dikirim. Silakan coba kembali.',
      errorUnreachable: 'Server sedang tidak dapat dijangkau. Anda dapat mengirim email langsung di bawah ini.',
    },
    admin: {
      title: 'Kotak Masuk Pemilik',
      signOut: 'Keluar',
      checkingStatus: 'Memeriksa status server...',
      setupTitle: 'Buat Kata Sandi Pemilik',
      signInTitle: 'Masuk Pemilik',
      setupDesc:
        'Pengaturan awal (mode pengembangan): buat kata sandi kuat (minimal 12 karakter kombinasi huruf dan angka). Sebelum dipublikasikan, wajib atur ADMIN_PASSCODE pada pengaturan Secrets server.',
      signInDesc: 'Masukkan kata sandi pemilik untuk melihat pesan yang tersimpan di server.',
      setupLockedTitle: 'Pengaturan Dikunci di Produksi',
      setupLockedDesc:
        'Demi keamanan, pembuatan kata sandi dari browser dinonaktifkan di produksi. Atur ADMIN_PASSCODE pada environment variables hosting untuk membuka Kotak Masuk.',
      passwordLabel: 'Kata Sandi',
      setupPlaceholder: 'Minimal 12 karakter (huruf + angka)',
      signInPlaceholder: 'Masukkan kata sandi',
      saving: 'Menyimpan...',
      signingIn: 'Memproses...',
      saveAndOpen: 'Simpan & Buka Kotak Masuk',
      unlockInbox: 'Buka Kotak Masuk',
      loadingMessages: 'Memuat pesan...',
      emptyTitle: 'Belum ada pesan masuk',
      emptyDesc: 'Pesan yang dikirim melalui formulir kontak akan muncul di sini.',
      storedSingular: 'pesan tersimpan',
      storedPlural: 'pesan tersimpan',
      sessionExpired: 'Sesi berakhir. Silakan masuk kembali.',
      loadError: 'Tidak dapat memuat daftar pesan.',
      unreachable: 'Tidak dapat menghubungi server.',
      authFailed: 'Autentikasi gagal.',
      networkError: 'Terjadi gangguan jaringan saat menghubungi server.',
      removeError: 'Pesan belum dapat dihapus.',
    },
    resume: {
      buttonLabel: 'CV / Resume',
      title: 'Curriculum Vitae (Siap ATS)',
      subtitle: 'Pratinjau dan simpan langsung sebagai dokumen PDF yang rapi.',
      printPdf: 'Cetak / Simpan PDF',
      sectionSummary: 'Ringkasan Profil',
      sectionEducation: 'Pendidikan',
      sectionSkills: 'Kompetensi Utama',
      sectionProjects: 'Proyek Terpilih',
      sectionLeadership: 'Kepemimpinan & Komunitas',
      sectionCredentials: 'Sertifikat & Pelatihan',
      sectionAwards: 'Penghargaan & Kepanitiaan',
      summaryText:
        'Mahasiswa S1 Sistem Informasi Universitas Merdeka Malang (peminatan Data Analysis, Kelas 5F) yang berfokus pada Analisis Data, Business Intelligence, digitalisasi administrasi, dan manajemen proyek TI. Berpengalaman membangun sistem web berbasis PostgreSQL, antarmuka mobile, serta dokumentasi analisis sistem.',
      printHint: 'Pilih "Simpan sebagai PDF" pada jendela cetak browser untuk menghasilkan berkas PDF siap kirim.',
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
      copiedEmail: 'Email Tersalin!',
      navHint: 'navigasi',
      selectHint: 'pilih',
      closeHint: 'tutup',
      itemsSuffix: 'item',
      navAboutTitle: 'Keahlian & Teknologi',
      navAboutSub: 'Menuju daftar keahlian teknis dan perangkat',
      navEducationTitle: 'Pendidikan & Ringkasan',
      navEducationSub: 'UNMER Malang · S1 Sistem Informasi · Kelas 5F',
      navLeadershipTitle: 'Kepemimpinan & Komunitas',
      navLeadershipSub: 'BEM FTI, PKKMB, PKM-PM, KKN 24',
      navProjectsTitle: 'Proyek Terpilih',
      navProjectsSubPrefix: 'Jelajahi seluruh',
      navCredentialsTitle: 'Sertifikat & Penghargaan',
      navCredentialsSub: 'Sertifikat, penghargaan, dan arsip panitia',
    },
    theme: {
      autoShort: 'Auto',
      lightShort: 'Terang',
      darkShort: 'Gelap',
      autoLabel: 'Tema: Otomatis (Waktu Lokal)',
      autoDaySub: 'Sedang Terang · beralih pukul 18:00',
      autoNightSub: 'Sedang Gelap · beralih pukul 06:00',
      lightLabel: 'Tema: Mode Terang',
      lightSub: 'Gunakan tampilan terang selalu',
      darkLabel: 'Tema: Mode Gelap',
      darkSub: 'Gunakan tampilan gelap selalu',
      toggleTitle: 'Ganti tema (Auto / Terang / Gelap)',
    },
    techFilter: {
      clickHint: 'Klik keahlian untuk menyorot proyek & sertifikat terkait',
      filteringBy: 'Menyorot',
      matchedBadge: 'Cocok',
      relatedBadge: 'Terkait',
      projectsLabel: 'Proyek',
      credentialsLabel: 'Dokumen',
      certsLabel: 'sertifikat',
      awardsLabel: 'penghargaan',
      matchWord: 'cocok',
      clear: 'Hapus',
      noMatchesNote: 'Belum ada proyek yang ditandai langsung — bagian dari kompetensi aktif.',
      noCredMatchesNote: 'Tidak ada dokumen terkait langsung pada tab ini.',
      jumpProjects: 'Proyek',
      jumpCredentials: 'Dokumen',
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
