// 📍 Lokasi di project: app/loading.js

export default function Loading() {
  return (
    <section
      className="page-shell grid gap-8 py-16 md:grid-cols-[1.4fr_0.8fr]"
      aria-busy="true"
      aria-label="Memuat konten..."
    >
      {/* Thumbnail skeleton */}
      <div className="skeleton-block aspect-[1.5]" role="presentation" />

      {/* Teks skeleton */}
      <div className="grid gap-4" role="presentation">
        <div className="skeleton-line w-28" />
        <div className="skeleton-line h-10 w-full" />
        <div className="skeleton-line h-10 w-4/5" />
        <div className="skeleton-line w-2/3" />
      </div>
    </section>
  );
}