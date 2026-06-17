import { getIdeas, getMusic, getSearchIndex, getVideos } from "../../api";
import { ArticleCard } from "../../components/ArticleCard";
import { ContentSearch } from "../../components/ContentSearch";
import { EditorialLead } from "../../components/EditorialLead";
import { ListenStrip } from "../../components/ListenStrip";
import { SubscribeForm } from "../../components/SubscribeForm";
import { WatchSection } from "../../components/VideoCard";

export const metadata = { title: "Ideas" };
export const dynamic = "force-dynamic";

const visualImages = {
  "perlengkapan-lari-jarak-jauh": "/assets/ideas/top-nutrition.jpg",
  "jaket-lari-tracksmith": "/assets/ideas/story-3.png",
};

export default async function IdeasPage() {
  const [ideaItems, videos, tracks, searchItems] = await Promise.all([
    getIdeas(),
    getVideos(),
    getMusic(),
    getSearchIndex(),
  ]);
  const ideas = ideaItems.map((item) => ({
    ...item,
    image: visualImages[item.slug] ?? item.image,
  }));
  const featured = ideas.find((item) => item.featured) ?? ideas[0];
  const supporting = ideas
    .filter((item) => item.slug !== featured?.slug)
    .slice(0, 2);
  const supportingSlugs = new Set(supporting.map((item) => item.slug));
  const remaining = ideas.filter(
    (item) => item.slug !== featured?.slug && !supportingSlugs.has(item.slug),
  );

  return (
    <>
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

      <ContentSearch items={searchItems} />
      <WatchSection videos={videos.slice(4, 8)} interactive />
      <ListenStrip tracks={tracks} />
      <SubscribeForm />
    </>
  );
}
