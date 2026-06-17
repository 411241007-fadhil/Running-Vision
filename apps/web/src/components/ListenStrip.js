import { PlaylistCard } from "./PlaylistCard";

export function ListenStrip({ tracks }) {
  if (!tracks?.length) return null;

  return (
    <section className="page-shell page-reveal mt-24 md:mt-28">
      <h2 className="section-heading">Listen</h2>
      <div className="listen-strip mt-7 grid auto-cols-[minmax(190px,1fr)] grid-flow-col gap-4 overflow-x-auto pb-4 md:grid-flow-row md:grid-cols-3 md:overflow-visible lg:grid-cols-6">
        {tracks.slice(0, 6).map((track) => (
          <PlaylistCard key={track.slug} track={track} />
        ))}
      </div>
    </section>
  );
}