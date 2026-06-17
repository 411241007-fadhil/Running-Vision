import { getHomeContent, getIdeas, getSearchIndex } from "../api";
import { ArticleCard } from "../components/ArticleCard";
import { ContentSearch } from "../components/ContentSearch";
import { HomeHero } from "../components/HomeHero";
import { SectionHeader } from "../components/SectionHeader";
import { SubscribeForm } from "../components/SubscribeForm";
import { WatchSection } from "../components/VideoCard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [{ stories, watch }, ideaItems, searchItems] = await Promise.all([
    getHomeContent(),
    getIdeas(),
    getSearchIndex(),
  ]);

  const featured = stories.find((story) => story.featured) ?? stories[0];
  const supporting = stories
    .filter((story) => story.slug !== featured?.slug)
    .slice(0, 2);
  const supportingSlugs = new Set(supporting.map((item) => item.slug));
  const editorial = stories.filter(
    (story) => story.slug !== featured?.slug && !supportingSlugs.has(story.slug),
  );

  return (
    <>
      <HomeHero featured={featured} supporting={supporting} ideas={ideaItems} />

      <ContentSearch items={searchItems} />

      {editorial.length > 0 && (
        <section className="page-shell page-reveal mt-24 md:mt-28">
          <SectionHeader
            eyebrow="Featured Guides"
            title="Running Vision"
            description="Artikel pilihan untuk membantu pelari bergerak lebih cerdas, memilih perlengkapan tepat, dan menjaga konsistensi latihan."
          />
          <div className="mt-8 grid items-stretch gap-x-7 gap-y-8 sm:grid-cols-2 md:gap-y-10 lg:grid-cols-3">
            {editorial.map((item) => (
              <ArticleCard key={item.slug} item={item} compact />
            ))}
          </div>
        </section>
      )}

      <WatchSection videos={watch} interactive />
      <SubscribeForm />
    </>
  );
}
