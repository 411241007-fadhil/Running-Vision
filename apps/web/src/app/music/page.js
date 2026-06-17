import { getMusic, getSearchIndex, getVideos } from "../../api";
import { ContentSearch } from "../../components/ContentSearch";
import { PlaylistCard } from "../../components/PlaylistCard";
import { SubscribeForm } from "../../components/SubscribeForm";
import { WatchSection } from "../../components/VideoCard";

export const metadata = { title: "Music" };
export const dynamic = "force-dynamic";

export default async function MusicPage() {
  const [tracks, videos, searchItems] = await Promise.all([
    getMusic(),
    getVideos(),
    getSearchIndex(),
  ]);

  return (
    <>
      <header className="wave-banner border-t border-black/20 py-12 md:py-16">
        <div className="page-shell">
          <p className="section-eyebrow">Runner playlists</p>
          <h1 className="mt-2 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Music
          </h1>
          <p className="content-description mt-4 max-w-2xl">
            Soundtrack untuk tiap kilometer, dari warming up sampai long run.
            Pilih kurator, buka playlist, lalu biarkan ritme menjaga pace.
          </p>
        </div>
      </header>

      <section className="page-shell page-reveal mt-12 md:mt-16">
        <div className="music-intro">
          <p className="section-eyebrow">Curated Energy</p>
          <h2 className="section-title">Dengarkan sesuai mood latihan</h2>
          <p className="content-description section-description">
            Kurasi dari atlet, musisi, dan kreator untuk menemani interval,
            easy run, recovery, hingga sesi jarak jauh.
          </p>
        </div>
        <div className="mt-8 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tracks.map((track, index) => (
            <PlaylistCard
              key={track.slug}
              track={track}
              priority={index < 4}
            />
          ))}
        </div>
      </section>

      <ContentSearch items={searchItems} />
      <WatchSection videos={videos.slice(4, 8)} interactive />
      <SubscribeForm />
    </>
  );
}
