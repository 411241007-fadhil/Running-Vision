"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const videoDescriptions = {
  "satisfy-running-film":
    "Kampanye Satisfy tentang gerak bebas dan gaya hidup pelari.",
  "on-running-film":
    "Cerita ON tentang inovasi, gerak, dan teknologi lari.",
  "tracksmith-running-film":
    "Film Tracksmith tentang budaya lari dan latihan disiplin.",
  "saysky-running-film":
    "Kampanye Saysky tentang energi olahraga dan kebersamaan.",
  "janji-running-film":
    "Janji mengajak pelari menikmati alam dan ketahanan.",
  "norda-running-film":
    "Film Norda menyoroti trail, daya tahan, dan medan keras.",
  "satisfy-running-ultra":
    "Cerita ultra Satisfy tentang eksplorasi dan jarak jauh.",
  "on-running-community":
    "Video komunitas ON tentang budaya lari yang inklusif.",
};

function videoDescription(video) {
  if (video.description) return video.description;

  // 1. Ambil slug bawaan, ubah ke huruf kecil semua, dan buang spasi aman
  let slug = video.slug ? video.slug.toLowerCase().trim() : "";

  // 2. Cek kecocokan langsung
  if (videoDescriptions[slug]) return videoDescriptions[slug];

  // 3. Cek alternatif: kalau ada slug yang punya buntut "-film" atau gak pake "-film"
  if (slug.endsWith("-film") && videoDescriptions[slug.replace("-film", "")]) {
    return videoDescriptions[slug.replace("-film", "")];
  }
  if (!slug.endsWith("-film") && videoDescriptions[`${slug}-film`]) {
    return videoDescriptions[`${slug}-film`];
  }

  // 4. Balik ke fallback default kalau bener-bener zonk
  return `Video ${video.brand || "Running Vision"} tentang brand, aktivitas lari, dan gaya hidup.`;
}

function videoId(url) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === "youtu.be") return parsed.pathname.slice(1);
    if (parsed.pathname.startsWith("/embed/")) return parsed.pathname.split("/")[2];
    return parsed.searchParams.get("v") ?? "";
  } catch {
    return "";
  }
}

function embedUrl(url, { allowNativeFullscreen = true } = {}) {
  const id = videoId(url);
  if (!id) return "about:blank";

  const params = new URLSearchParams({
    autoplay: "0",
    controls: "1",
    fs: allowNativeFullscreen ? "1" : "0",
    modestbranding: "0",
    playsinline: "1",
    rel: "0",
  });

  return `https://www.youtube.com/embed/${id}?${params}`;
}

function getFullscreenElement() {
  return document.fullscreenElement || document.webkitFullscreenElement || null;
}

function requestFullscreen(element) {
  const request =
    element.requestFullscreen ||
    element.webkitRequestFullscreen ||
    element.msRequestFullscreen;

  if (!request) return Promise.reject(new Error("Fullscreen API unavailable"));
  return Promise.resolve(request.call(element));
}

function exitFullscreen() {
  const exit =
    document.exitFullscreen ||
    document.webkitExitFullscreen ||
    document.msExitFullscreen;

  if (!exit) return Promise.reject(new Error("Fullscreen exit unavailable"));
  return Promise.resolve(exit.call(document));
}

export function VideoCard({ video }) {
  const wrapperRef = useRef(null);
  const [nativeFullscreen, setNativeFullscreen] = useState(false);
  const [fallbackFullscreen, setFallbackFullscreen] = useState(false);
  const expanded = nativeFullscreen || fallbackFullscreen;

  useEffect(() => {
    const updateFullscreenState = () => {
      setNativeFullscreen(getFullscreenElement() === wrapperRef.current);
    };

    document.addEventListener("fullscreenchange", updateFullscreenState);
    document.addEventListener("webkitfullscreenchange", updateFullscreenState);

    return () => {
      document.removeEventListener("fullscreenchange", updateFullscreenState);
      document.removeEventListener("webkitfullscreenchange", updateFullscreenState);
    };
  }, []);

  useEffect(() => {
    if (!fallbackFullscreen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setFallbackFullscreen(false);
    };

    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [fallbackFullscreen]);

  const toggleFullscreen = useCallback(async (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (fallbackFullscreen) {
      setFallbackFullscreen(false);
      return;
    }

    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    if (getFullscreenElement() === wrapper) {
      await exitFullscreen().catch(() => undefined);
      setNativeFullscreen(false);
      return;
    }

    if (getFullscreenElement()) {
      await exitFullscreen().catch(() => undefined);
    }

    await requestFullscreen(wrapper)
      .then(() => setNativeFullscreen(true))
      .catch(() => setFallbackFullscreen(true));
  }, [fallbackFullscreen]);

  return (
    <article className="video-card">
      <div
        ref={wrapperRef}
        className={`small-video-wrapper ${
          fallbackFullscreen ? "small-video-wrapper-expanded" : ""
        }`}
      >
    <iframe
      src={embedUrl(video.youtubeUrl, { allowNativeFullscreen: false })}
      title={video.title}
      className="relative z-0 size-full border-0"
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
        <button
          type="button"
          aria-label={`${expanded ? "Perkecil" : "Perbesar"} video ${video.title}`}
          aria-pressed={expanded}
          title={expanded ? "Perkecil video" : "Perbesar video"}
          className="video-expand-button"
          onClick={toggleFullscreen}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
            {expanded ? (
              <path d="M9 3h2v8H3V9h4.6L3.3 4.7l1.4-1.4L9 7.6V3Zm4 0h2v4.6l4.3-4.3 1.4 1.4-4.3 4.3H21v2h-8V3ZM3 13h8v8H9v-4.6l-4.3 4.3-1.4-1.4L7.6 15H3v-2Zm18 0v2h-4.6l4.3 4.3-1.4 1.4-4.3-4.3V21h-2v-8h8Z" />
            ) : (
              <path d="M3 3h8v2H6.4l4.3 4.3-1.4 1.4L5 6.4V11H3V3Zm10 0h8v8h-2V6.4l-4.3 4.3-1.4-1.4L17.6 5H13V3ZM3 13h2v4.6l4.3-4.3 1.4 1.4L6.4 19H11v2H3v-8Zm16 0h2v8h-8v-2h4.6l-4.3-4.3 1.4-1.4 4.3 4.3V13Z" />
            )}
          </svg>
        </button>
      </div>
      <div className="pt-3">
        <h3 className="video-title">{video.title}</h3>
        <p className="video-brand">{video.brand}</p>
        <p className="content-description mt-2">{videoDescription(video)}</p>
      </div>
    </article>
  );
}

export function WatchSection({ videos, title = "Watch" }) {
  if (!videos?.length) return null;

  const featured = videos[0];
  const recommendations = videos.slice(1, 4);

  return (
    <section id="watch" className="page-shell page-reveal mt-24 scroll-mt-32 md:mt-28">
      <h2 className="section-heading">{title}</h2>
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-12">
        <article className="watch-main">
          <div className="aspect-video overflow-hidden bg-black">
            <iframe
              key={featured.slug}
              src={embedUrl(featured.youtubeUrl)}
              title={featured.title}
              className="size-full border-0"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <div className="watch-main-copy">
            <div className="min-w-0 flex-1">
              <h3 className="text-2xl font-bold leading-tight tracking-tight">
                {featured.title}
              </h3>
              <p className="content-description mt-3 max-w-2xl">
                {videoDescription(featured)}
              </p>
            </div>
            <span className="shrink-0 self-start rounded-full bg-neon px-3 py-1 text-xs font-semibold uppercase tracking-wide">
              {featured.brand}
            </span>
          </div>
        </article>

        <aside className="watch-sidebar">
          {recommendations.map((video) => (
            <VideoCard key={video.slug} video={video} />
          ))}
        </aside>
      </div>
    </section>
  );
}