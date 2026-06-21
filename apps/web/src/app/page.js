import { getHomeContent, getIdeas, getSearchIndex } from "../api";
import { ArticleCard } from "../components/ArticleCard";
import { ContentSearch } from "../components/ContentSearch";
import { HomeHero } from "../components/HomeHero";
import { SectionHeader } from "../components/SectionHeader";
import { SubscribeForm } from "../components/SubscribeForm";
import { WatchSection } from "../components/VideoCard";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Beranda",
  description:
    "Artikel pilihan untuk membantu pelari bergerak lebih cerdas, memilih perlengkapan tepat, dan menjaga konsistensi latihan.",
};

export default async function HomePage() {
  const [homeResult, ideaResult, searchResult] = await Promise.allSettled([
    getHomeContent(),
    getIdeas(),
    getSearchIndex(),
  ]);

  // Log kegagalan fetch ke server console tanpa mengganggu render halaman
  if (homeResult.status === "rejected") {
    console.error("[HomePage] getHomeContent gagal:", homeResult.reason);
  }
  if (ideaResult.status === "rejected") {
    console.error("[HomePage] getIdeas gagal:", ideaResult.reason);
  }
  if (searchResult.status === "rejected") {
    console.error("[HomePage] getSearchIndex gagal:", searchResult.reason);
  }

  const homeData =
    homeResult.status === "fulfilled" && homeResult.value
      ? homeResult.value
      : {};
  const stories = Array.isArray(homeData.stories) ? homeData.stories : [];
  const watch = Array.isArray(homeData.watch) ? homeData.watch : [];
  const ideaItems =
    ideaResult.status === "fulfilled" && Array.isArray(ideaResult.value)
      ? ideaResult.value
      : [];
  const searchItems =
    searchResult.status === "fulfilled" && Array.isArray(searchResult.value)
      ? searchResult.value
      : [];

  if (!stories.length) {
    return (
      <section className="page-shell grid min-h-[50vh] place-items-center py-24 text-center page-reveal">
        <p className="text-neutral-500">Konten belum tersedia.</p>
      </section>
    );
  }

  const featured = stories.find((story) => story.featured) ?? stories[0];
  const supporting = stories
    .filter((story) => story.slug !== featured.slug)
    .slice(0, 2);
  const supportingSlugs = new Set(supporting.map((item) => item.slug));
  const editorial = stories.filter(
    (story) =>
      story.slug !== featured.slug && !supportingSlugs.has(story.slug)
  );

  return (
    <div className="page-reveal">
      <HomeHero
        featured={featured}
        supporting={supporting}
        ideas={ideaItems}
      />

      {searchItems.length > 0 && <ContentSearch items={searchItems} />}

      {editorial.length > 0 && (
        <section className="page-shell mt-24 md:mt-28">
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

      {watch.length > 0 && <WatchSection videos={watch} />}

      <SubscribeForm />
    </div>
  );
}