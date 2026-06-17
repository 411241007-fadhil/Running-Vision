import { getArticles, getMusic, getSearchIndex, getVideos } from "../../api";
import { ArticleCard } from "../../components/ArticleCard";
import { ContentSearch } from "../../components/ContentSearch";
import { EditorialLead } from "../../components/EditorialLead";
import { ListenStrip } from "../../components/ListenStrip";
import { SubscribeForm } from "../../components/SubscribeForm";
import { WatchSection } from "../../components/VideoCard";

export const metadata = { title: "Article" };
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

function sortArticles(items) {
  return [...items].sort((a, b) => {
    const indexA = articleOrder.indexOf(a.slug);
    const indexB = articleOrder.indexOf(b.slug);

    return (
      (indexA === -1 ? 999 : indexA) -
      (indexB === -1 ? 999 : indexB)
    );
  });
}

export default async function ArticlePage() {
  const [rawArticles, videos, tracks, searchItems] = await Promise.all([
    getArticles(),
    getVideos(),
    getMusic(),
    getSearchIndex(),
  ]);

  const articles = sortArticles(rawArticles);

  const featured = articles[0];
  const supporting = articles.slice(1, 3);
  const remaining = articles.slice(3);

  return (
    <>
      <header className="wave-banner border-t border-black/20 py-10 md:py-14">
        <div className="page-shell">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-600">
            Stories &amp; analysis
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

      <ContentSearch items={searchItems} />
      <WatchSection videos={videos.slice(2, 6)} interactive />
      <ListenStrip tracks={tracks} />
      <SubscribeForm />
    </>
  );
}