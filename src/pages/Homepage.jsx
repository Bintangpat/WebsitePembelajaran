import React, { useState } from "react";

/**
 * Komponen Reusable untuk Menampilkan Blok Kode
 * Komponen ini memiliki logikanya sendiri, termasuk tombol "Salin".
 */
function CodeBlock({ codeString }) {
  // State untuk mengelola teks tombol "Salin"
  const [copyText, setCopyText] = useState("Salin");

  const handleCopy = () => {
    // Menggunakan API Clipboard bawaan browser
    navigator.clipboard
      .writeText(codeString)
      .then(() => {
        // Berhasil disalin
        setCopyText("✅ Disalin!");
        // Kembalikan ke teks semula setelah 2 detik
        setTimeout(() => {
          setCopyText("Salin");
        }, 2000);
      })
      .catch((err) => {
        console.error("Gagal menyalin kode: ", err);
      });
  };

  return (
    // 'relative' agar kita bisa memposisikan tombol 'absolute'
    <div className="relative rounded-lg bg-neutral-800 text-white shadow-lg">
      <button
        onClick={handleCopy}
        className="absolute right-3 top-3 rounded bg-neutral-700 px-3 py-1 text-sm font-medium text-white transition-colors hover:bg-neutral-600"
      >
        {copyText}
      </button>
      {/* '<pre>' untuk mempertahankan spasi/format, 'overflow-x-auto' agar bisa di-scroll jika kodenya panjang */}
      <pre className="overflow-x-auto p-4 pt-10">
        <code className="font-mono text-sm">{codeString}</code>
      </pre>
    </div>
  );
}

/**
 * Ini adalah komponen CONTOH yang ingin kita dokumentasikan.
 * Ini adalah "Preview" kita.
 */
function ContohKartu() {
  return (
    <div className="rounded-lg bg-white px-6 py-8 shadow-xl ring-1 ring-gray-900/5 dark:bg-gray-800">
      <div>
        <span className="inline-flex items-center justify-center rounded-md bg-indigo-500 p-2 shadow-lg">
          <svg
            className="h-6 w-6 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
        </span>
      </div>
      <h3 className="mt-5 text-base font-medium tracking-tight text-gray-900 dark:text-white">
        Preview Komponen
      </h3>
      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
        Ini adalah komponen React yang dirender sebagai "preview" di halaman
        dokumentasi.
      </p>
    </div>
  );
}

// Ini adalah KODE (sebagai string) dari komponen ContohKartu di atas.
// Kita menggunakan ` (backticks) untuk string multi-baris.
const kodeContohKartu = `function Conto hKartu() {
  return (
    <div className="rounded-lg bg-white px-6 py-8 shadow-xl ring-1 ring-gray-900/5 dark:bg-gray-800">
      <div>
        <span className="inline-flex items-center justify-center rounded-md bg-indigo-500 p-2 shadow-lg">
          <svg
            className="h-6 w-6 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
        </span>
      </div>
      <h3 className="mt-5 text-base font-medium tracking-tight text-gray-900 dark:text-white">
        Preview Komponen
      </h3>
      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
        Ini adalah komponen React yang dirender sebagai "preview" di halaman
        dokumentasi.
      </p>
    </div>
  );
}`;

// Komponen Halaman Utama Anda
export default function Home() {
  return (
    <div className="flex w-full flex-col items-center-safe gap-2 bg-neutral-900">
      {/* Bagian 1: Hero Anda (tidak diubah) */}
      <section className="container flex h-screen justify-center-safe bg-white">
        <div className="relative flex h-full w-full bg-cover p-4">
          <div className="relative flex h-full w-full">
            <img
              className="h-full w-full rounded-2xl bg-cover"
              src="https://placehold.co/1200x800/222/fff?text=foto1.jpg"
              alt=""
            />
            <div className="absolute bottom-0 flex h-80 w-full p-4">
              <div className="grid w-full grid-cols-3 rounded-2xl bg-white p-4">
                <div className="col-span-2">
                  <div className="h-fit w-fit rounded-3xl py-2">
                    <p>
                      Membuat aplikasi yang berkualitas, terjamin, dan sesuai
                    </p>
                  </div>
                  <h1 className="font-host text-6xl font-bold">
                    Halo, Kita tidak membuat aplikasi kita menyelesaikan
                    permasalahan mu
                  </h1>
                </div>
                <div className="col-span-1">
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </p>
                  <button className="h-fit w-full rounded-xl bg-amber-500 py-2">
                    click
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAGIAN 2: INI ADALAH CONTOH HALAMAN DOKUMENTASI BARU ANDA
        (Menggantikan blok kode W3Schools) 
      */}
      <section className="container h-auto bg-neutral-100 p-8">
        <h2 className="mb-4 text-3xl font-bold text-gray-900">
          Contoh Dokumentasi
        </h2>
        <p className="mb-6 text-gray-700">
          Di bawah ini adalah "Preview" dari komponen yang dirender oleh React.
          Diikuti oleh blok kode yang bisa Anda salin.
        </p>

        {/* --- 1. PREVIEW Komponen --- */}
        <div className="mb-8">
          <ContohKartu />
        </div>

        {/* --- 2. BLOK KODE (Menggunakan komponen reusable kita) --- */}
        <h3 className="mb-3 text-2xl font-semibold text-gray-900">Kode</h3>
        <CodeBlock codeString={kodeContohKartu} />
      </section>

      {/* Bagian 3: Test (tidak diubah) */}
      <section className="container h-screen bg-neutral-300 p-8">Test</section>
    </div>
  );
}
