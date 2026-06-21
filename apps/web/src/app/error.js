"use client";
// 📍 Lokasi di project: app/error.js

import { useEffect } from "react";

export default function Error({ error, reset }) {
  // Log error ke konsol saat komponen dimuat
  useEffect(() => {
    console.error("[ErrorBoundary]", error?.message ?? "Unknown error", {
      digest: error?.digest,
    });
  }, [error]);

  return (
    <section
      role="alert"
      className="page-shell page-reveal grid min-h-[65vh] place-items-center py-24 text-center"
    >
      <div className="max-w-xl">
        <p className="section-eyebrow justify-center">Terjadi kesalahan</p>
        <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight">
          Konten gagal dimuat
        </h1>
        <p className="content-description mx-auto mt-4 max-w-md">
          Silakan coba muat ulang halaman. Data Running Vision tetap aman dan
          bisa diminta kembali dari server.
        </p>

        {/* Tampilkan digest untuk kebutuhan debugging di fase development */}
        {process.env.NODE_ENV === "development" && error?.digest && (
          <p className="mt-4 font-mono text-xs text-neutral-400">
            digest: {error.digest}
          </p>
        )}

        <button
          type="button"
          onClick={reset}
          className="rv-button rv-button-dark mt-6"
        >
          Coba lagi
        </button>
      </div>
    </section>
  );
}