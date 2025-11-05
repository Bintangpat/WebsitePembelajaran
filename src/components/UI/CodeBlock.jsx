import React, { useState } from "react";

export default function CodeBlock({ codeString }) {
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
