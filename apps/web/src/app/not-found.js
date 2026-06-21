// 📍 Lokasi di project: app/not-found.js

import Link from "next/link";

export const metadata = {
  title: "Halaman Tidak Ditemukan",
  description: "Halaman yang Anda cari tidak tersedia.",
};

export default function NotFound() {
  return (
    <section className="page-shell grid min-h-[65vh] place-items-center py-24 text-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
          404
        </p>
        <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-4 text-neutral-500">
          Halaman yang Anda cari mungkin telah dipindahkan atau dihapus.
        </p>
        <Link
          href="/"
          className="rv-button rv-button-primary mt-6"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </section>
  );
}