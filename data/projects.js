// Satu sumber data project untuk halaman /work.
//
// Cara baca penanda:
//   // CEK    = aku menebak dari isi situs (footer, meta, dll). Pastikan benar.
//   // GANTI  = tidak ada petunjuk sama sekali, isi sementara.
//
// Field:
//   url   : link situs live. Selama `href` kosong, baris project membuka url ini di tab baru.
//   href  : halaman detail di portofoliomu (misal "/work/duta-semesta"). Kalau diisi, mengalahkan `url`.
//   tags  : dipakai tombol filter (All / Design / Development).
//   image : screenshot. Yang baru dibuat oleh scripts/screenshots.mjs ke public/projects/.
export const projects = [
    {
    slug: "portal-lowongan",
    title: "Portal Lowongan",
    location: "Indonesia",
    services: "Design & Development",
    year: "2026",
    tags: ["Design", "Development"],
    description:
      "Portal lowongan kerja, magang, info CPNS, dan beasiswa dari seluruh Indonesia dalam satu tempat, dengan pencarian, filter tipe, dan halaman detail untuk setiap lowongan.",
    url: "https://portal-lowongan-eta.vercel.app/",
    image: "/projects/portal-lowongan.jpg",
    color: "#E8EEF5", // GANTI: warna latar preview, sesuaikan dengan situsnya
  },
  {
    slug: "duta-semesta",
    title: "Duta Semesta",
    location: "Jakarta, Indonesia", // CEK
    services: "Design & Development",
    year: "2026", // CEK (footer situs: 2026)
    tags: ["Design", "Development"],
    description:
      "Website yayasan pendidikan yang mengajak relawan mengajar anak-anak lewat Taman Bacaan Masyarakat di Jakarta Timur, lengkap dengan pendaftaran relawan, login pengajar, dan chat AI.",
    url: "https://dutasemesta.vercel.app/",
    image: "/projects/duta-semesta.jpg",
    color: "#E6ECEF", // GANTI (warna latar preview)
  },
  {
    slug: "agung-toyota-riau",
    title: "Agung Toyota - Riau",
    location: "Pekanbaru, Riau",
    services: "Design & Development",
    year: "2026", // CEK (situs: "Update 2026")
    tags: ["Design", "Development"],
    description:
      "Marketplace dealer resmi Agung Toyota Pekanbaru: katalog unit per kategori, pricelist, testimoni, dan tombol WhatsApp langsung ke sales executive.",
    url: "https://dealertoyota-riau.com",
    image: "/projects/agung-toyota-riau.jpg",
    color: "#706D63",
  },
  {
    slug: "kelas-menulis",
    title: "Kelas Menulis",
    location: "Indonesia", // GANTI
    services: "Design & Development",
    year: "2026", // CEK
    tags: ["Design", "Development"],
    description:
      "Website kelas menulis buku bersama Andre Rianda: karya terbaru, metodologi, roadmap belajar, dan pendaftaran lewat WhatsApp.",
    url: "https://kelas-menulis.vercel.app/",
    image: "/projects/kelas-menulis.jpg",
    color: "#EFEFEF",
  },
  {
    slug: "baliko",
    title: "Baliko Herbal Healthy Food",
    location: "Bekasi, Indonesia",
    services: "Design & Development",
    year: "2026", // GANTI
    tags: ["Design", "Development"],
    description:
      "Website produk minuman herbal, teh herbal, pemanis alami, dan camilan sehat dari bahan lokal.",
    url: "https://baliko-website.vercel.app/",
    image: "/projects/baliko.jpg",
    color: "#DDE5D3", // GANTI
  },
  {
    slug: "dokterkopi",
    title: "DokterKopi",
    location: "Jakarta, Indonesia",
    services: "Design & Development",
    year: "2026", // GANTI
    tags: ["Design", "Development"],
    description:
      "Landing page coffee shop dengan cerita tempat, menu andalan, galeri suasana, dan info lokasi.",
    url: "https://dokterkopi.vercel.app/",
    image: "/projects/dokterkopi.jpg",
    color: "#0B0B09", // dari theme-color situsnya
  },
  {
    slug: "rastani-coffee",
    title: "Rastani Coffee & Friends",
    location: "Jakarta, Indonesia",
    services: "Design & Development",
    year: "2026", // GANTI
    tags: ["Design", "Development"],
    description:
      "Landing page kedai kopi: cerita tempat, menu, suasana interior, dan lokasi.",
    url: "https://rastani-coffe.vercel.app/",
    image: "/projects/rastani-coffee.jpg",
    color: "#E9DCC9", // GANTI
  },
  {
    slug: "async-job-scout",
    title: "Async Job Scout",
    location: "Indonesia", // GANTI
    services: "Development",
    year: "2026", // GANTI
    tags: ["Development"],
    description:
      "Platform ekstraksi lowongan kerja asinkron berbasis Event Loop Node.js, EventEmitter, dan pencatatan File System I/O otomatis.",
    url: "https://async-jobscout.vercel.app/",
    image: "/projects/async-job-scout.jpg",
    color: "#111214", // GANTI
  },
  {
    slug: "metanoia-journal",
    title: "Metanoia Journal",
    location: "Indonesia", // GANTI
    services: "Design & Development",
    year: "2026", // GANTI
    tags: ["Design", "Development"],
    description: "Website jurnal pemikiran digital.",
    url: "https://metanoia-journal.vercel.app/",
    image: "/projects/metanoia-journal.jpg",
    color: "#EFEFEA", // GANTI
  },
  {
    slug: "portofolio-fauziah",
    title: "Fauziah N. Farhi",
    location: "Indonesia", // GANTI
    services: "Design & Development",
    year: "2026", // CEK (footer situs: 2026)
    tags: ["Design", "Development"],
    description:
      "Website portofolio desain grafis: brand identity, logo, font, poster, dan ilustrasi.",
    url: "https://portofolio-fauziah.vercel.app/",
    image: "/projects/portofolio-fauziah.jpg",
    color: "#E7E1F0", // GANTI
  },
  {
    slug: "ameera",
    title: "Ameera",
    location: "Indonesia", // GANTI
    services: "Design & Development",
    year: "2025", // CEK (footer situs: 2025)
    tags: ["Design", "Development"],
    description:
      "Landing page meet up edukasi skincare gratis dari PT Ameera Laboratori Sinergi, dengan countdown dan formulir pendaftaran.",
    url: "https://ameera-laboratory-sinergi.vercel.app/",
    image: "/projects/ameera.jpg",
    color: "#8C8C8C",
  },
  {
    slug: "prodictor-ai",
    title: "Prodictor AI",
    location: "Indonesia", // GANTI
    services: "Design & Development",
    year: "2025", // GANTI
    tags: ["Design", "Development"],
    description: "Aplikasi prediksi bola berbasis AI.",
    // url sengaja dikosongkan: https://raihanramadhan-prediksi-bola-ai.hf.space/ masih 404.
    // Isi lagi setelah Space-nya hidup.
    image: "/project2.png",
    color: "#1C1D20",
  },
];