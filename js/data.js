/* ==========================================================
   DATA PORTOFOLIO — edit semua isi website di file ini.
   Teks yang berbeda per bahasa ditulis: S("English", "Indonesia")
   Teks yang sama di kedua bahasa (nama tools, link): tulis biasa.
   Tambah project baru: copy satu blok { ... } di PROJECTS.
   ========================================================== */

const PROFILE = {
  name: "Althaf Farrel Nauval Athallah",
  shortName: "Althaf Farrel",
  role: S("UI/UX Designer & Front/Back-End Developer"),
  intro: S(
  "I'm an Information Systems student at Telkom University Surabaya interested in UI/UX design and web development. I enjoy designing interfaces, developing front-end and back-end features, and building web applications from concept to implementation.",
  "Saya mahasiswa Sistem Informasi di Telkom University Surabaya yang tertarik pada UI/UX design dan pengembangan web. Saya senang merancang antarmuka, mengembangkan fitur front-end maupun back-end, serta membangun aplikasi web dari konsep hingga implementasi."),
  location: "Surabaya, East Java, Indonesia",
  email: "farrelhimself2025@gmail.com",
  linkedin: "https://www.linkedin.com/in/althaffrl",
  github: "",                          // isi link GitHub, kosongkan jika belum ada
  photo: "assets/images/proilephoto.png",
  cv: "",                              // contoh: "assets/Althaf-Farrel-CV.pdf"
  about: [
  S(
    "I'm currently studying Information Systems at Telkom University Surabaya (GPA 3.6/4.00). My interests cover UI/UX design and web development, both front-end and back-end. I enjoy working on different parts of a project, from designing interfaces in Figma to developing features and building web applications using technologies like Laravel and JavaScript.",
    "Saya sedang menempuh pendidikan Sistem Informasi di Telkom University Surabaya (GPA 3.6/4.00). Ketertarikan saya mencakup UI/UX design serta pengembangan web, baik front-end maupun back-end. Saya senang mengerjakan berbagai bagian dalam sebuah project, mulai dari merancang antarmuka di Figma hingga mengembangkan fitur dan membangun aplikasi web menggunakan teknologi seperti Laravel dan JavaScript."
  ),
  S(
    "Outside of university, I also manage two online businesses, lynxtrift and Serenique. Running these businesses has given me hands-on experience in managing operations, marketing products, handling orders, and communicating with customers.",
    "Di luar kegiatan kuliah, saya juga mengelola dua bisnis online, lynxtrift dan Serenique. Menjalankan bisnis ini memberi saya pengalaman langsung dalam mengelola operasional, memasarkan produk, menangani pesanan, dan berkomunikasi dengan pelanggan."
  )
],
  stats: [
    { value: "3.6", label: S("Current GPA", "GPA saat ini") },
    { value: "4",   label: S("Academic projects", "Project kuliah") },
    { value: "2",   label: S("Online businesses", "Bisnis online") }
  ]
};
const BUSINESSES = [
  {
    name: "lynxtrift",
    category: S("Preloved and Trift Fashion Store", "Toko Fashion Preloved dan Trift"),
    description: S(
      "An online fashion store featuring curated preloved and trift clothing. Focused on product curation, pricing, dan digital marketing.",
      "Toko fashion online yang menghadirkan pakaian preloved dan trift pilihan. Berfokus pada kurasi produk, penentuan harga, dan pemasaran digital."
    ),
    instagram: "https://www.instagram.com/lynxtrift/",
    label: "Explore Store"
  },
  {
    name: "Serenique",
    category: S("Online Fashion Store", "Toko Fashion Online"),
    description: S(
      "An online fashion business focused on product management, customer relationships, and digital commerce.",
      "Bisnis fashion online yang berfokus pada pengelolaan produk, hubungan pelanggan, dan perdagangan digital."
    ),
    instagram: "https://www.instagram.com/sereniquee.co/",
    label: "Explore Store"
  }
];
const EDUCATION = [
  { school: "Telkom University Surabaya",
    degree: S("Bachelor of Computer Science (Information Systems)", "Sarjana Ilmu Komputer (Sistem Informasi)"),
    period: S("September 2023 – Present", "September 2023 – Sekarang"), note: "GPA 3.6/4.00" }
];

const EXPERIENCE = [
  {
    title: S("Web Developer Intern"),
    org: "Dinas Komunikasi dan Informatika Kota Surabaya",
    period: S("June – August 2026", "Juni – Agustus 2026"),
    skills: ["Laravel", "PHP", "JavaScript", "Alpine.js", "Tailwind CSS", "PostgreSQL", "REST API", "Git"],
    points: S([
      "Built a Laravel test client simulating the real WargaKu app to validate a bridging API to Surabaya's Media Center system, enabling end-to-end testing without touching production.",
      "Designed 6 app flows (auth, complaint list/detail/creation, service rating) covering every API interaction pattern the bridging layer needed to support.",
      "Resolved data schema mismatches between systems with normalization functions, later informing the bridging API's own data-mapping feature.",
      "Designed and built the City Facility Map feature end-to-end: 3-tier relational schema, category filtering, facility detail panel, and seed data for 4 categories/19 facility types.",
      "Redesigned the public navbar (Bootstrap → Tailwind CSS/Alpine.js) and rebuilt the City Data Information page, cutting template code by 39%."
    ], [
      "Membangun Laravel test client yang menyimulasikan aplikasi WargaKu untuk memvalidasi bridging API ke sistem Media Center Surabaya tanpa menyentuh production.",
      "Merancang 6 alur aplikasi (auth, daftar/detail/pembuatan pengaduan, penilaian layanan) yang mencakup setiap pola interaksi API.",
      "Mengatasi perbedaan skema data antar sistem lewat fungsi normalisasi, yang kemudian menjadi dasar fitur data-mapping pada bridging API.",
      "Merancang dan membangun fitur City Facility Map secara end-to-end: skema relasional 3 tingkat, filter kategori, panel detail, dan seed data 4 kategori/19 tipe fasilitas.",
      "Mendesain ulang navbar publik (Bootstrap → Tailwind CSS/Alpine.js) dan membangun ulang halaman City Data Information hingga kode template berkurang 39%."
    ])
  },
  {
    title: S("Owner / Founder — Online Thrift Fashion"),
    org: "lynxtrift",
    period: S("April 2026 – Present", "April 2026 – Sekarang"),
    skills: ["Social Media Marketing", "E-commerce", "Product Management", "Pricing Strategy"],
    points: S([
      "Managed end-to-end e-commerce operations: product sourcing, listing, pricing, and order fulfillment.",
      "Curated products for quality and ran social media marketing to grow brand awareness and engagement."
    ], [
      "Mengelola operasional e-commerce dari sourcing, listing, penentuan harga, sampai pengiriman pesanan.",
      "Melakukan kurasi produk dan menjalankan strategi media sosial untuk meningkatkan brand awareness."
    ])
  },
  {
    title: S("Owner / Founder — Online Shop"),
    org: "Serenique",
    period: S("November 2025 – Present", "November 2025 – Sekarang"),
    skills: ["Business Operations", "Digital Marketing", "CRM", "Order Processing"],
    points: S([
      "Oversaw daily operations including procurement, marketing, and customer service.",
      "Maintained the customer database and resolved issues to build long-term relationships."
    ], [
      "Mengawasi operasional harian: pengadaan, pemasaran, dan layanan pelanggan.",
      "Menjaga database pelanggan dan menyelesaikan keluhan untuk membangun hubungan jangka panjang."
    ])
  },
  {
    title: S("Freelance UI/UX Designer"),
    org: S("Mental Health Support Application (Client Project, Remote)", "Aplikasi Dukungan Kesehatan Mental (Client Project, Remote)"),
    period: S("November – December 2023", "November – Desember 2023"),
    skills: ["Figma", "Wireframing", "Prototyping", "User Research", "Usability Testing"],
    points: S([
      "Designed the interface and experience, from wireframes and user flows to interactive Figma prototypes.",
      "Conducted user research and applied the findings to improve usability and accessibility."
    ], [
      "Merancang antarmuka dan pengalaman pengguna, mulai dari wireframe, user flow, hingga prototype interaktif di Figma.",
      "Melakukan user research dan menerapkan hasilnya untuk meningkatkan usability serta aksesibilitas."
    ])
  }
];

/* ---------------- PROJECTS ----------------
   content: isi halaman detail. Tipe blok:
   { type: "p",     text: S("...", "...") }
   { type: "h",     text: S("...", "...") }
   { type: "list",  items: S([ "en 1", "en 2" ], [ "id 1", "id 2" ]) }
   { type: "image", src: "assets/images/foto.png", caption: S("...", "...") }   (caption opsional)
   cover: gambar utama. Kalau file belum ada, otomatis tampil blok ungu.
*/
const PROJECTS = [
  {
  slug: "nusaverse",
  title: "Nusaverse",
  subtitle: S("Travel Discovery App for Exploring Indonesia", "Aplikasi Eksplorasi Destinasi Wisata Indonesia"),
  period: S("Personal UI Design Project", "Project Desain UI Personal"),
  role: S("UI/UX Designer"),
  skills: ["Figma", "UI/UX Design", "Wireframing", "Prototyping", "Mobile App Design"],
  cover: "assets/images/Nusaverse.png",
  summary: S(
    "A travel discovery app concept for exploring destinations, stays, events, food, and experiences across Indonesia.",
    "Konsep aplikasi wisata untuk menjelajahi destinasi, penginapan, acara, kuliner, dan pengalaman di berbagai daerah Indonesia."
  ),
  links: [
    { label: "View on Dribbble", url: "https://dribbble.com/althaf-farrel-nauval-athallah" }
  ],
  content: [
    {
      type: "p",
      text: S(
        "Nusaverse is a travel app concept designed to help users discover destinations across Indonesia, starting with Bali. It brings places, stays, events, food, and experiences into one platform to make trip planning easier and more convenient.",
        "Nusaverse merupakan konsep aplikasi wisata yang dirancang untuk membantu pengguna menemukan destinasi di Indonesia, dimulai dari Bali. Aplikasi ini menggabungkan informasi tempat wisata, penginapan, acara, kuliner, dan pengalaman lokal dalam satu platform."
      )
    },
    { type: "h", text: S("Key Features", "Fitur Utama") },
    {
      type: "list",
      items: S([
        "Home: Location header, search bar, category navigation, Popular and Trending Now recommendations.",
        "Search: Dynamic search results grouped by category for easier destination discovery.",
        "Destination Detail: Destination photos, ratings, opening hours, entrance fees, best visiting time, nearby spots, and map shortcut."
      ], [
        "Home: Header lokasi, kolom pencarian, navigasi kategori, serta rekomendasi Popular dan Trending Now.",
        "Search: Hasil pencarian dinamis yang dikelompokkan berdasarkan kategori.",
        "Detail Destinasi: Foto destinasi, rating, jam operasional, biaya masuk, waktu terbaik berkunjung, tempat terdekat, dan akses peta."
      ])
    },
    { type: "h", text: S("Design Approach", "Pendekatan Desain") },
    {
      type: "p",
      text: S(
        "The design uses destination photography as its main visual element, combined with soft purple accents, rounded cards, generous spacing, and floating bottom navigation. The interface is designed to feel light, organized, and easy to explore.",
        "Desain menggunakan fotografi destinasi sebagai elemen visual utama, dipadukan dengan aksen ungu lembut, kartu membulat, jarak antarelemen yang lega, dan navigasi bawah mengambang. Antarmuka dirancang agar terasa ringan, terorganisasi, dan mudah dijelajahi."
      )
    }
  ]
},
{
  slug: "jconnect-redesign",
  title: "JConnect Redesign",
  subtitle: S("A Simpler Mobile Banking Experience for Bank Jatim", "Konsep Desain Ulang Mobile Banking Bank Jatim"),
  period: S("Personal UI Design Project", "Project Desain UI Personal"),
  role: S("UI/UX Designer"),
  skills: ["Figma", "UI/UX Design", "Mobile App Redesign", "Prototyping", "Information Architecture"],
  cover: "assets/images/JConnect.png",
  summary: S(
    "A mobile banking redesign concept focused on simplifying navigation, organizing services, and improving access to account information.",
    "Konsep desain ulang aplikasi mobile banking dengan fokus pada penyederhanaan navigasi, pengelompokan layanan, dan kemudahan akses informasi rekening."
  ),
  links: [
    { label: "View on Dribbble", url: "https://dribbble.com/althaf-farrel-nauval-athallah" }
  ],
  content: [
    {
      type: "p",
      text: S(
        "JConnect Redesign is a concept study for Bank Jatim's mobile banking application. The redesign focuses on simplifying the home screen, consolidating overlapping services, and separating account information from card management.",
        "JConnect Redesign merupakan studi konsep untuk desain ulang aplikasi mobile banking Bank Jatim. Perancangan ini berfokus pada penyederhanaan halaman utama, penggabungan layanan yang memiliki fungsi serupa, serta pemisahan informasi rekening dan pengelolaan kartu."
      )
    },
    { type: "h", text: S("What Changed", "Perubahan Desain") },
    {
      type: "list",
      items: S([
        "Header: Replaced the large banner with a compact greeting section, profile information, and quick actions.",
        "Account Summary: Introduced a swipeable Simpeda Gold card with account number and balance visibility control.",
        "Points: Simplified reward information into two compact tiles with clear actions.",
        "Service Categories: Organized transaction menus into clearer categories such as Pulsa/Data, Bayar/VA, and Top-up.",
        "Recent Activity: Added recent transactions directly to the home screen.",
        "Cards Page: Created a dedicated page for card information and transaction history.",
        "Bottom Navigation: Reorganized navigation into Beranda, Kartu, Riwayat, and Token while retaining the QR action."
      ], [
        "Header: Mengganti banner besar dengan bagian sapaan ringkas, informasi profil, dan akses cepat.",
        "Ringkasan Rekening: Menghadirkan kartu Simpeda Gold yang dapat digeser, dilengkapi nomor rekening dan kontrol visibilitas saldo.",
        "Poin: Menyederhanakan informasi reward menjadi dua tile ringkas dengan aksi yang jelas.",
        "Kategori Layanan: Mengelompokkan menu transaksi ke kategori seperti Pulsa/Data, Bayar/VA, dan Top-up.",
        "Aktivitas Terbaru: Menambahkan transaksi terbaru langsung pada halaman utama.",
        "Halaman Kartu: Membuat halaman khusus untuk informasi kartu dan riwayat transaksi.",
        "Navigasi Bawah: Menyusun ulang navigasi menjadi Beranda, Kartu, Riwayat, dan Token dengan tetap mempertahankan tombol QR."
      ])
    },
    { type: "h", text: S("Design Approach", "Pendekatan Desain") },
    {
      type: "p",
      text: S(
        "The redesign maintains Bank Jatim's green identity and the gold Simpeda card while creating a cleaner interface. Flat colors, rounded cards, soft mint icon containers, consistent spacing, and clearer typography help users scan information more easily.",
        "Desain ulang tetap mempertahankan identitas hijau Bank Jatim dan kartu Simpeda berwarna emas dengan tampilan yang lebih sederhana. Penggunaan warna datar, kartu membulat, wadah ikon berwarna mint, jarak yang konsisten, dan tipografi yang lebih jelas membantu pengguna memahami informasi dengan lebih mudah."
      )
    }
  ]
},
  {
    slug: "booklyst-library",
    title: "Booklyst Library",
    subtitle: S("Microservice-Based Library System", "Sistem Perpustakaan Berbasis Microservice"),
    period: S("April – June 2026 (Semester 6)", "April – Juni 2026 (Semester 6)"),
    role: S("Project Setup, User Service & Kubernetes Deployment"),
    skills: ["Laravel", "GraphQL (Hasura)", "MySQL", "Redis Queue", "Docker", "Kubernetes", "Postman"],
    cover: "assets/images/booklyst-cover.png",
    summary: S("A library management system split into independent microservices with synchronous and asynchronous communication.",
               "Sistem manajemen perpustakaan yang dipecah menjadi microservice independen dengan komunikasi sinkron dan asinkron."),
    links: [],  // contoh: [{ label: "GitHub", url: "https://github.com/..." }]
    content: [
      { type: "p", text: S(
        "Booklyst Library is a team project for the Enterprise Application Integration course: a library management system split into independent microservices (user, book, loan, review). Each service has its own database and communicates through both synchronous (REST/GraphQL) and asynchronous (Redis queue) patterns.",
        "Booklyst Library adalah project tim mata kuliah Enterprise Application Integration: sistem manajemen perpustakaan yang dipecah menjadi microservice independen (user, book, loan, review). Setiap service punya database sendiri dan berkomunikasi lewat pola sinkron (REST/GraphQL) dan asinkron (Redis queue).") },
      { type: "image", src: "assets/images/booklyst-1.png", caption: S("Booklyst microservice architecture", "Arsitektur microservice Booklyst") },
      { type: "h", text: S("My contributions", "Kontribusi saya") },
      { type: "list", items: S([
        "Set up the base Laravel project structure for the microservice architecture.",
        "Built the user-service as a managed GraphQL API with Hasura, exposing member queries and mutations (insert, list, detail, update, delete) through a single endpoint.",
        "Configured Kubernetes deployment for the services.",
        "Tested all GraphQL operations with Postman and published API documentation."
      ], [
        "Menyiapkan struktur dasar project Laravel untuk arsitektur microservice.",
        "Membangun user-service sebagai GraphQL API terkelola dengan Hasura, dengan query dan mutation member (insert, list, detail, update, delete) lewat satu endpoint.",
        "Mengonfigurasi deployment Kubernetes untuk seluruh service.",
        "Menguji semua operasi GraphQL dengan Postman dan menerbitkan dokumentasi API."
      ]) }
    ]
  },
  {
    slug: "penaawan",
    title: "PenaAwan",
    subtitle: S("Cloud-Based Writing Web Application", "Aplikasi Web Menulis Berbasis Cloud"),
    period: S("January 2026", "Januari 2026"),
    role: S("System Developer"),
    skills: ["Laravel", "Microsoft Azure", "Docker", "Jenkins", "Midtrans"],
    cover: "assets/images/penaawan-cover.png",
    summary: S("A cloud-based writing platform with autosave and subscription payments.", "Platform menulis berbasis cloud dengan autosave dan pembayaran langganan."),
    links: [],
    content: [
      { type: "p", text: S("PenaAwan is a cloud-based writing platform for creating and managing content across multiple categories.",
                           "PenaAwan adalah platform menulis berbasis cloud untuk membuat dan mengelola tulisan di berbagai kategori.") },
      { type: "h", text: S("My contributions", "Kontribusi saya") },
      { type: "list", items: S([
        "Developed the platform with Laravel, including content creation and management features.",
        "Deployed the application on Microsoft Azure and implemented cloud-based features.",
        "Applied a CI/CD pipeline with Jenkins and containerization with Docker.",
        "Integrated an autosave system and the Midtrans subscription payment gateway."
      ], [
        "Mengembangkan platform dengan Laravel, termasuk fitur membuat dan mengelola konten.",
        "Men-deploy aplikasi di Microsoft Azure dan menerapkan fitur berbasis cloud.",
        "Menerapkan pipeline CI/CD dengan Jenkins dan containerization dengan Docker.",
        "Mengintegrasikan sistem autosave dan payment gateway langganan Midtrans."
      ]) }
    ]
  },
  {
    slug: "mathify",
    title: "Mathify",
    subtitle: S("Interactive Learning Web Application", "Aplikasi Web Belajar Interaktif"),
    period: S("January 2026 (Semester 5)", "Januari 2026 (Semester 5)"),
    role: S("Development Team", "Tim Pengembang"),
    skills: ["Laravel", "GitHub", "Scrum", "Agile Development"],
    cover: "assets/images/mathify-cover.png",
    summary: S("An interactive learning web app for elementary students, built with Scrum.", "Aplikasi belajar interaktif untuk siswa sekolah dasar, dikerjakan dengan Scrum."),
    links: [],
    content: [
      { type: "p", text: S("Mathify is an interactive learning web application for elementary students, built with the Laravel framework.",
                           "Mathify adalah aplikasi web pembelajaran interaktif untuk siswa sekolah dasar yang dibangun dengan Laravel.") },
      { type: "list", items: S([
        "Implemented Agile methodology using Scrum, including sprint planning and task management with GitHub Projects.",
        "Collaborated in a development team to build structured and scalable application features."
      ], [
        "Menerapkan metodologi Agile dengan Scrum, termasuk sprint planning dan manajemen tugas lewat GitHub Projects.",
        "Berkolaborasi dalam tim untuk membangun fitur aplikasi yang terstruktur dan scalable."
      ]) }
    ]
  },
  {
    slug: "edukids",
    title: "EduKids",
    subtitle: S("Interactive Learning Application", "Aplikasi Belajar Interaktif"),
    period: S("December 2024 (Semester 3)", "Desember 2024 (Semester 3)"),
    role: S("UI Designer"),
    skills: ["Figma", "UI Design", "Wireframing", "Prototyping"],
    cover: "assets/images/edukids-cover.png",
    summary: S("UI design for a learning app covering numbers, letters, colors, animals, fruits, and basic English.",
               "Desain antarmuka aplikasi belajar untuk siswa SD: angka, huruf, warna, hewan, buah, dan bahasa Inggris dasar."),
    links: [],
    content: [
      { type: "p", text: S("EduKids is an interactive learning application for elementary students covering numbers, letters, colors, ethics, animals, fruits, and basic English.",
                           "EduKids adalah aplikasi belajar interaktif untuk siswa sekolah dasar yang mencakup angka, huruf, warna, etika, hewan, buah, dan bahasa Inggris dasar.") },
      { type: "list", items: S([
        "Designed the interface for quizzes, games, storytelling, a leveling system, and progress tracking.",
        "Created wireframes and interactive prototypes in Figma."
      ], [
        "Merancang antarmuka untuk kuis, game, storytelling, sistem level, dan pelacakan progres.",
        "Membuat wireframe dan prototype interaktif di Figma."
      ]) }
    ]
  }
];

const COMMITTEES = [
  { title: S("Liaison Officer"), org: "Anagata Amerta Festival — HMSI", period: S("Sep – Nov 2024") },
  { title: S("Committee Member", "Anggota Panitia"), org: "Student Inauguration Ceremony — Telkom University Surabaya", period: S("Sep 2024") },
  { title: S("Discipline Commission", "Seksi Disiplin"), org: "PKKMB Telkom University Surabaya", period: S("Sep 2024") },
  { title: S("Final Round Operator", "Operator Babak Final"), org: "Brain Challenge Season 1 — Department of Information Systems", period: S("Oct – Dec 2023", "Okt – Des 2023") }
];

const CERTIFICATIONS = [
  { title: "Foundations of User Experience (UX) Design", issuer: "Google (Coursera)", period: S("May 2026", "Mei 2026"), url: "https://coursera.org/verify/Z7RAD12ZT7FD" },
  { title: "PRODISTIK — Applied ICT Program", issuer: "Institut Teknologi Sepuluh Nopember (ITS)", period: S("May 2023", "Mei 2023"), url: "" }
];

const SKILLS = [
  { name: S("Design", "Desain"), items: ["UI/UX Design", "Figma", "Wireframing", "Prototyping", "User Research"] },
  { name: S("Development", "Pengembangan"), items: ["HTML & CSS", "JavaScript", "PHP", "Laravel", "Python", "GitHub", "Docker", "Azure", "Jenkins"] },
  { name: S("Business & Team", "Bisnis & Tim"), items: ["Scrum & Agile", "Social Media Management", "Leadership", "Communication", "Problem Solving"] }
];