// 📍 Lokasi di project: app/ideas/page.js

import { getIdeas, getMusic, getSearchIndex, getVideos } from "../../api";
import { ArticleCard } from "../../components/ArticleCard";
import { ContentSearch } from "../../components/ContentSearch";
import { EditorialLead } from "../../components/EditorialLead";
import { ListenStrip } from "../../components/ListenStrip";
import { SubscribeForm } from "../../components/SubscribeForm";
import { WatchSection } from "../../components/VideoCard";

export const metadata = {
  title: "Ideas",
  description:
    "Perspektif segar seputar dunia lari — dari perlengkapan, nutrisi, hingga komunitas pelari.",
};
export const dynamic = "force-dynamic";

const visualImages = {
  "perlengkapan-lari-jarak-jauh": "/assets/ideas/top-nutrition.jpg",
  "jaket-lari-tracksmith": "/assets/ideas/story-3.png",
};

export default async function IdeasPage() {
  const [ideaResult, videoResult, trackResult, searchResult] =
    await Promise.allSettled([
      getIdeas(),
      getVideos(),
      getMusic(),
      getSearchIndex(),
    ]);

  // Log kegagalan fetch ke server console tanpa mengganggu render halaman
  if (ideaResult.status === "rejected") {
    console.error("[IdeasPage] getIdeas gagal:", ideaResult.reason);
  }
  if (videoResult.status === "rejected") {
    console.error("[IdeasPage] getVideos gagal:", videoResult.reason);
  }
  if (trackResult.status === "rejected") {
    console.error("[IdeasPage] getMusic gagal:", trackResult.reason);
  }
  if (searchResult.status === "rejected") {
    console.error("[IdeasPage] getSearchIndex gagal:", searchResult.reason);
  }

  const ideaItems =
    ideaResult.status === "fulfilled" && Array.isArray(ideaResult.value)
      ? ideaResult.value
      : [];
  const videos =
    videoResult.status === "fulfilled" && Array.isArray(videoResult.value)
      ? videoResult.value
      : [];
  const tracks =
    trackResult.status === "fulfilled" && Array.isArray(trackResult.value)
      ? trackResult.value
      : [];
  const searchItems =
    searchResult.status === "fulfilled" && Array.isArray(searchResult.value)
      ? searchResult.value
      : [];

  // Guard: tidak ada konten
  if (!ideaItems.length) {
    return (
      <section className="page-shell grid min-h-[50vh] place-items-center py-24 text-center page-reveal">
        <p className="text-neutral-500">Konten belum tersedia.</p>
      </section>
    );
  }

  // Pemetaan gambar visual kustom
  const ideas = ideaItems.map((item) => ({
    ...item,
    image: visualImages[item.slug] ?? item.image,
  }));

  // Segmentasi konten editorial
  const featured = ideas.find((item) => item.featured) ?? ideas[0];
  const supporting = ideas
    .filter((item) => item.slug !== featured.slug)
    .slice(0, 2);

  const supportingSlugs = new Set(supporting.map((item) => item.slug));
  const remaining = ideas.filter(
    (item) => item.slug !== featured.slug && !supportingSlugs.has(item.slug)
  );

  return (
    <div className="page-reveal">
      <header className="wave-banner border-t border-black/20 py-10 md:py-14">
        <div className="page-shell">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-600">
            Editorial running
          </p>
          <h1 className="mt-2 text-4xl font-bold leading-tight tracking-tight">
            Ideas
          </h1>
        </div>
      </header>

      <EditorialLead featured={featured} supporting={supporting} />

      {remaining.length > 0 && (
        <section className="page-shell editorial-enter mt-20 md:mt-24">
          <h2 className="section-heading">Running Vision</h2>
          <div className="mt-8 grid items-stretch gap-x-7 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {remaining.map((item) => (
              <ArticleCard key={item.slug} item={item} compact />
            ))}
          </div>
        </section>
      )}

      {searchItems.length > 0 && <ContentSearch items={searchItems} />}

      {/* Memastikan slot video mencukupi untuk menjaga struktur layout grid */}
      {videos.length > 4 && (
        <WatchSection videos={videos.slice(4, 8)} interactive />
      )}

      {tracks.length > 0 && <ListenStrip tracks={tracks} />}
      <SubscribeForm />
    </div>
  );
}