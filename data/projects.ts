export interface Project {
  title: string;
  description: string;
  techStack: string[];
  imageUrl?: string;
  projectUrl?: string;
  /** Status jujur ala template developer-portfolio: hanya "published" kalau ada bukti publik. */
  status: "published" | "completed" | "exercise";
  featured?: boolean;
  /** Kategori untuk filter gaya Linework. */
  category: "AI & RAG" | "Web App" | "AI / ML";
}

// URUTAN HARUS SAMA dengan dictionaries.*.projects.items
export const projects: Project[] = [
  {
    title: "Chatbot Rekomendasi Jurusan — Hybrid RAG + RIASEC",
    description:
      "Chatbot Generative AI berbasis Hybrid RAG dengan integrasi RIASEC untuk rekomendasi jurusan kuliah. Proyek tugas akhir, dipublikasikan di JUPTIK.",
    techStack: ["Next.js", "Python", "Hybrid RAG", "RIASEC", "PostgreSQL"],
    projectUrl: "https://ejournal.ummuba.ac.id/index.php/JUPTIK/en/article/view/4373",
    status: "published",
    featured: true,
    category: "AI & RAG",
  },
  {
    title: "Gempa Global — Pantau Gempa Dunia & Indonesia",
    description:
      "Website pemantau gempa global dari data terbuka USGS: peta interaktif Leaflet, daftar gempa 24 jam terakhir dan magnitudo 4,5+, auto-refresh tiap 1 menit dengan label LIVE.",
    techStack: ["JavaScript", "Leaflet", "USGS API", "HTML/CSS"],
    projectUrl: "https://akuratgempa.mahdini.my.id/",
    status: "completed",
    category: "Web App",
  },
  {
    title: "Jepretin — Photo Booth Online Gratis",
    description:
      "Bilik foto online gratis tanpa login: pilih mode, layout, dan filter, lalu jepret dari kamera dan unduh strip fotonya. Semua diproses di browser, foto tidak diunggah ke server.",
    techStack: ["Next.js", "React", "Tailwind CSS", "Canvas API"],
    projectUrl: "https://jepretin-lvz6.netlify.app/",
    status: "completed",
    category: "Web App",
  },
  {
    title: "Sistem Pembacaan Al-Qur'an & Hadis",
    description:
      "Aplikasi web full-stack untuk pembacaan Al-Qur'an dan Hadis dengan antarmuka interaktif dan responsif.",
    techStack: ["Next.js", "Laravel", "MySQL", "Tailwind CSS"],
    status: "completed",
    category: "Web App",
  },
  {
    title: "Website Penjualan + Kasir (POS) — Es Coklat Roti Kukus Bang Bewok",
    description:
      "Website penjualan interaktif untuk UMKM beserta sistem kasir (POS) terintegrasi, database transaksi dan inventaris.",
    techStack: ["Laravel", "MySQL", "JavaScript", "POS"],
    status: "completed",
    category: "Web App",
  },
  {
    title: "Klasifikasi Kualitas Biji Kopi",
    description:
      "Aplikasi machine learning untuk mengklasifikasikan kualitas biji kopi melalui analisis gambar.",
    techStack: ["Python", "Machine Learning", "Scikit-Learn"],
    status: "completed",
    category: "AI / ML",
  },
  {
    title: "Sistem Pengenalan Warna untuk Penyandang Buta Warna",
    description:
      "Aplikasi computer vision yang membantu penyandang buta warna mengenali warna benda di sekitarnya.",
    techStack: ["Python", "OpenCV", "Computer Vision"],
    status: "completed",
    category: "AI / ML",
  },
];
