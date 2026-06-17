"use client";

export default function Error({ reset }) {
  return (
    <section className="page-shell grid min-h-[65vh] place-items-center py-24 text-center">
      <div className="max-w-xl">
        <p className="section-eyebrow justify-center">Something went wrong</p>
        <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight">
          Konten gagal dimuat
        </h1>
        <p className="content-description mx-auto mt-4 max-w-md">
          Silakan coba muat ulang halaman. Data Running Vision tetap aman dan
          bisa diminta kembali dari server.
        </p>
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
