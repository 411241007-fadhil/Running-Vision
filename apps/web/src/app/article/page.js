// 📍 Lokasi di project: app/article/page.js

import { getArticles, getMusic, getSearchIndex, getVideos } from "../../api";
import { ArticleCard } from "../../components/ArticleCard";
import { ContentSearch } from "../../components/ContentSearch";
import { EditorialLead } from "../../components/EditorialLead";
import { ListenStrip } from "../../components/ListenStrip";
import { SubscribeForm } from "../../components/SubscribeForm";
import { WatchSection } from "../../components/VideoCard";

export const metadata = {
  title: "Article",
  description:
    "Analisis, panduan, dan cerita seputar dunia lari — dari teknik gait hingga pemilihan sepatu terbaik.",
};
export const dynamic = "force-dynamic";

const articleOrder = [
  "analisis-gait-sepatu-lari",
  "efisiensi-karbon-sepatu-lari",
  "komunitas-lari-inklusif",
  "jakarta-international-marathon",
  "asics-novablast-5",
  "berlin-marathon-2026",
  "finisher-maraton-pemula",
  "mencegah-side-stitch",
  "bromo-marathon",
];

// Optimasi O(N) menggunakan Map lookup untuk performa sorting yang lebih cepat
const articleOrderMap = new Map(articleOrder.map((slug, index) => [slug, index]));

function sortArticles(items) {
  return [...items].sort((a, b) => {
    const indexA = articleOrderMap.has(a.slug) ? articleOrderMap.get(a.slug) : 999;
    const indexB = articleOrderMap.has(b.slug) ? articleOrderMap.get(b.slug) : 999;
    return indexA - indexB;
  });
}

export default async function ArticlePage() {
  const [articleResult, videoResult, trackResult, searchResult] =
    await Promise.allSettled([
      getArticles(),
      getVideos(),
      getMusic(),
      getSearchIndex(),
    ]);

  // Log kegagalan fetch ke server console tanpa mengganggu render halaman
  if (articleResult.status === "rejected") {
    console.error("[ArticlePage] getArticles gagal:", articleResult.reason);
  }
  if (videoResult.status === "rejected") {
    console.error("[ArticlePage] getVideos gagal:", videoResult.reason);
  }
  if (trackResult.status === "rejected") {
    console.error("[ArticlePage] getMusic gagal:", trackResult.reason);
  }
  if (searchResult.status === "rejected") {
    console.error("[ArticlePage] getSearchIndex gagal:", searchResult.reason);
  }

  const rawArticles =
    articleResult.status === "fulfilled" && Array.isArray(articleResult.value)
      ? articleResult.value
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

  const articles = sortArticles(rawArticles);

  // Guard: tidak ada artikel
  if (!articles.length) {
    return (
      <section className="page-shell grid min-h-[50vh] place-items-center py-24 text-center page-reveal">
        <p className="text-neutral-500">Artikel belum tersedia.</p>
      </section>
    );
  }

  const featured = articles[0];
  const supporting = articles.slice(1, 3);
  const remaining = articles.slice(3);

  return (
    <div className="page-reveal">
      <header className="wave-banner border-t border-black/20 py-10 md:py-14">
        <div className="page-shell">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-600">
            Stories & analysis
          </p>
          <h1 className="mt-2 text-4xl font-bold leading-tight tracking-tight">
            Article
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

      {/* Memastikan jumlah video mencukupi sebelum merender bagian video */}
      {videos.length > 2 && (
        <WatchSection videos={videos.slice(2, 6)} interactive />
      )}

      {tracks.length > 0 && <ListenStrip tracks={tracks} />}
      <SubscribeForm />
    </div>
  );
}