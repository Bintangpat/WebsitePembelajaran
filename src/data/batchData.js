// src/data/batch.js

export const batchData = [
  {
    id: 1,
    judul: "Batch 1 - Dasar Pemrograman Web",
    tanggal: "20 Oktober 2025",
    deskripsi:
      "Batch pertama berfokus pada pengenalan dasar pemrograman web modern menggunakan HTML, CSS, dan JavaScript. Cocok bagi pemula yang baru memulai karier sebagai web developer.",
    courses: [
      {
        id: 101,
        judul: "HTML & CSS Fundamental",
        durasi: "7 Hari",
        level: "Beginner",
        deskripsi:
          "Pelajari dasar-dasar struktur HTML, styling menggunakan CSS, serta praktik membangun halaman web sederhana.",
        code: `<section className="container h-screen bg-white">
        <div className="flex h-full w-full flex-row gap-4 bg-fuchsia-600 p-4">
          <div id="1" className="flex h-full w-full items-center-safe bg-white">
            <div className="flex flex-col gap-4">
              <h1 className="text-6xl font-bold">
                We are software engineering
              </h1>
              <p>
                from repair to enhance te roof of your house. be secure in
                finance and get a insurance by yourself
              </p>
              <button className="h-fit w-fit cursor-pointer rounded-2xl bg-amber-300 p-4 px-12">
                click{" "}
              </button>
            </div>
          </div>
          <div
            id="2"
            className="flex h-full w-full overflow-hidden rounded-2xl bg-white"
          >
            <img className="object-cover" src="/foto1.jpg" alt="" />
          </div>
          <div id="3" className="flex h-full w-full bg-white">
            <div className=""></div>
            <div className=""></div>
            <div className=""></div>
          </div>
        </div>
      </section>`,
      },
      {
        id: 102,
        judul: "JavaScript Dasar",
        durasi: "10 Hari",
        level: "Beginner",
        deskripsi:
          "Pahami logika dasar JavaScript, manipulasi DOM, dan pengenalan konsep interaktivitas di sisi klien.",
      },
    ],
  },
  {
    id: 2,
    judul: "Batch 2 - Frontend Framework Development",
    tanggal: "15 November 2025",
    deskripsi:
      "Batch kedua memperdalam kemampuan frontend development menggunakan framework populer seperti React.",
    courses: [
      {
        id: 201,
        judul: "React Fundamental",
        durasi: "10 Hari",
        level: "Intermediate",
        deskripsi:
          "Pelajari konsep React seperti komponen, props, state, dan pengelolaan alur data menggunakan hook.",
      },
      {
        id: 202,
        judul: "Tailwind CSS untuk Developer Modern",
        durasi: "5 Hari",
        level: "Intermediate",
        deskripsi:
          "Membangun tampilan UI responsif dan modern menggunakan Tailwind CSS dengan praktik langsung.",
      },
    ],
  },
  {
    id: 3,
    judul: "Batch 3 - Backend Development dengan Node.js",
    tanggal: "1 Desember 2025",
    deskripsi:
      "Batch ketiga fokus pada pembuatan backend API dengan Node.js dan Express. Kamu akan belajar menghubungkan database serta mengelola autentikasi.",
    courses: [
      {
        id: 301,
        judul: "Node.js dan Express API",
        durasi: "12 Hari",
        level: "Intermediate",
        deskripsi:
          "Membangun RESTful API, memahami routing, middleware, dan koneksi database menggunakan MongoDB.",
      },
      {
        id: 302,
        judul: "Autentikasi dan Manajemen User",
        durasi: "8 Hari",
        level: "Advanced",
        deskripsi:
          "Implementasi autentikasi menggunakan JWT, bcrypt, dan praktik keamanan backend untuk aplikasi produksi.",
      },
    ],
  },
  {
    id: 4,
    judul: "Batch 4 - Fullstack Project & Deployment",
    tanggal: "10 Januari 2026",
    deskripsi:
      "Batch terakhir menggabungkan semua kemampuan peserta untuk membangun proyek fullstack siap produksi dan belajar deployment ke server.",
    courses: [
      {
        id: 401,
        judul: "Integrasi Frontend dan Backend",
        durasi: "10 Hari",
        level: "Advanced",
        deskripsi:
          "Menghubungkan aplikasi React dengan API backend Node.js, serta mengelola data secara real-time.",
      },
      {
        id: 402,
        judul: "Deployment ke Server",
        durasi: "5 Hari",
        level: "Advanced",
        deskripsi:
          "Pelajari cara melakukan deployment ke platform seperti Vercel, Render, atau DigitalOcean, serta konfigurasi environment variable.",
      },
    ],
  },
];
