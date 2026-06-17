import Image from "next/image";

const blurDataURL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTYnIGhlaWdodD0nMTYnIHZpZXdCb3g9JzAgMCAxNiAxNicgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJz48cmVjdCB3aWR0aD0nMTYnIGhlaWdodD0nMTYnIGZpbGw9JyNlY2VjZTUnLz48L3N2Zz4=";

const playlistDescriptions = {
  "Max Jolliffe": "Energi tajam untuk sesi cepat dan interval.",
  "Stian Dahl Sommerset": "Ritme ringan untuk easy run harian.",
  "John Gourley": "Nuansa indie untuk menjaga tempo lari.",
  "Iggor Cavalera": "Beat keras untuk dorongan ekstra.",
  "Corey Duffel": "Pilihan energik untuk lari santai.",
  "Tommie Runz": "Track stabil untuk long run.",
  "Janelle Lincks": "Tempo hidup untuk latihan progresif.",
  "Matt Cherubino": "Kurasi rapi untuk miles panjang.",
  SPEED: "Playlist cepat untuk pace agresif.",
  "Justin Gage": "Pilihan hangat untuk recovery run.",
  "Brice Partouche": "Kurasi Apple Music untuk mood jauh.",
  "Amy Taylor": "Energi vokal untuk menjaga momentum.",
};

export function PlaylistCard({ track, priority = false }) {
  const platform = track.externalUrl?.includes("music.apple.com")
    ? "Apple Music"
    : "Spotify";

  const description = playlistDescriptions[track.title] ?? track.description;

  return (
    <a
      href={track.externalUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="playlist-card group"
    >
      <div className="playlist-cover">
        <Image
          src={track.coverImage}
          alt={track.title}
          fill
          priority={priority}
          placeholder="blur"
          blurDataURL={blurDataURL}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </div>

      <div className="playlist-body">
        <span className="playlist-platform">{platform}</span>
        <h2 className="playlist-title">{track.title}</h2>
        <p className="playlist-description">{description}</p>
        <span className="playlist-action">
          Open Playlist
          <span aria-hidden="true">↗</span>
        </span>
      </div>
    </a>
  );
}