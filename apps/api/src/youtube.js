import { config } from "./config.js";

const youtubeApiUrl = "https://www.googleapis.com/youtube/v3/videos";
const YOUTUBE_TIMEOUT_MS = 5000;

let cache;

export function extractYouTubeVideoId(youtubeUrl) {
  if (!youtubeUrl) return null;

  try {
    const url = new URL(youtubeUrl.trim());
    const hostname = url.hostname.replace("www.", "");

    if (hostname === "youtu.be") {
      return url.pathname.split("/").filter(Boolean)[0] ?? null;
    }

    if (
      hostname === "youtube.com" ||
      hostname === "m.youtube.com" ||
      hostname === "youtube-nocookie.com"
    ) {
      if (url.pathname === "/watch") {
        return url.searchParams.get("v");
      }

      if (url.pathname.startsWith("/embed/")) {
        return url.pathname.split("/").filter(Boolean)[1] ?? null;
      }

      if (url.pathname.startsWith("/shorts/")) {
        return url.pathname.split("/").filter(Boolean)[1] ?? null;
      }
    }

    return null;
  } catch {
    return null;
  }
}

function bestThumbnail(thumbnails, fallback) {
  return (
    thumbnails?.maxres?.url ??
    thumbnails?.standard?.url ??
    thumbnails?.high?.url ??
    thumbnails?.medium?.url ??
    thumbnails?.default?.url ??
    fallback
  );
}

function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), YOUTUBE_TIMEOUT_MS);

  return fetch(url, {
    ...options,
    signal: controller.signal,
  }).finally(() => clearTimeout(timeout));
}

export function isYouTubeConfigured() {
  return Boolean(config.YOUTUBE_API_KEY);
}

export async function fetchYouTubeVideos(storedVideos = []) {
  if (!isYouTubeConfigured()) {
    throw new Error("YouTube API key is not configured");
  }

  const records = storedVideos
    .map((video) => ({
      video,
      id: extractYouTubeVideoId(video.youtubeUrl),
    }))
    .filter((record) => record.id);

  if (!records.length) return storedVideos;

  const params = new URLSearchParams({
    part: "snippet,contentDetails",
    id: records.map((record) => record.id).join(","),
    key: config.YOUTUBE_API_KEY,
  });

  const response = await fetchWithTimeout(`${youtubeApiUrl}?${params}`);

  if (!response.ok) {
    const payload = await response.json().catch(() => null);

    throw new Error(
      payload?.error?.message ?? `YouTube API returned ${response.status}`,
    );
  }

  const payload = await response.json();
  const items = Array.isArray(payload.items) ? payload.items : [];
  const byId = new Map(items.map((item) => [item.id, item]));

  return records.map(({ video, id }) => {
    const youtubeVideo = byId.get(id);
    if (!youtubeVideo) return video;

    return {
      ...video,
      youtubeTitle: youtubeVideo.snippet?.title ?? video.title,
      youtubeUrl: `https://youtu.be/${id}`,
      thumbnail: bestThumbnail(youtubeVideo.snippet?.thumbnails, video.image),
      description: youtubeVideo.snippet?.description ?? video.description ?? "",
      publishedAt: youtubeVideo.snippet?.publishedAt ?? null,
      duration: youtubeVideo.contentDetails?.duration ?? null,
    };
  });
}

export async function getYouTubeVideos(storedVideos = [], logger) {
  const now = Date.now();

  if (cache?.expiresAt > now) {
    return cache.value;
  }

  if (!isYouTubeConfigured()) {
    return {
      items: storedVideos,
      source: "fallback",
      cached: false,
    };
  }

  try {
    const items = await fetchYouTubeVideos(storedVideos);

    const freshValue = {
      items,
      source: "youtube",
      cached: false,
    };

    cache = {
      value: {
        ...freshValue,
        cached: true,
      },
      expiresAt: now + config.YOUTUBE_CACHE_TTL_SECONDS * 1000,
    };

    return freshValue;
  } catch (error) {
    logger?.warn?.(
      { error: error.message },
      "YouTube API unavailable; using stored video data",
    );

    return {
      items: storedVideos,
      source: "fallback",
      cached: false,
    };
  }
}

export function clearVideoCache() {
  cache = undefined;
}