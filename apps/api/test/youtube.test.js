import test from "node:test";
import assert from "node:assert/strict";
import { config } from "../src/config.js";
import {
  extractYouTubeVideoId,
  fetchYouTubeVideos,
} from "../src/youtube.js";

test("extracts YouTube IDs from supported URL formats", () => {
  assert.equal(
    extractYouTubeVideoId("https://youtu.be/KLm15KpghQA?si=test"),
    "KLm15KpghQA",
  );
  assert.equal(
    extractYouTubeVideoId("https://www.youtube.com/watch?v=KLm15KpghQA"),
    "KLm15KpghQA",
  );
  assert.equal(
    extractYouTubeVideoId("https://www.youtube.com/embed/KLm15KpghQA"),
    "KLm15KpghQA",
  );
});

test("returns null for an invalid YouTube URL", () => {
  assert.equal(extractYouTubeVideoId("not-a-url"), null);
});

test("maps YouTube API metadata without exposing the API key", async () => {
  const originalKey = config.YOUTUBE_API_KEY;
  const originalFetch = globalThis.fetch;
  config.YOUTUBE_API_KEY = "server-only-test-key";
  globalThis.fetch = async (url) => {
    assert.match(String(url), /server-only-test-key/);
    return new Response(
      JSON.stringify({
        items: [
          {
            id: "KLm15KpghQA",
            snippet: {
              title: "Official Satisfy Running Film",
              description: "Official video metadata.",
              publishedAt: "2026-01-01T00:00:00Z",
              thumbnails: {
                high: { url: "https://i.ytimg.com/test.jpg" },
              },
            },
            contentDetails: { duration: "PT2M" },
          },
        ],
      }),
      { status: 200, headers: { "content-type": "application/json" } },
    );
  };

  try {
    const [video] = await fetchYouTubeVideos([
      {
        slug: "satisfy-running",
        title: "Satisfy Running",
        brand: "Satisfy",
        youtubeUrl: "https://youtu.be/KLm15KpghQA",
        image: "/fallback.jpg",
      },
    ]);
    assert.equal(video.title, "Satisfy Running");
    assert.equal(video.youtubeTitle, "Official Satisfy Running Film");
    assert.equal(video.thumbnail, "https://i.ytimg.com/test.jpg");
    assert.equal(video.duration, "PT2M");
    assert.equal(JSON.stringify(video).includes(config.YOUTUBE_API_KEY), false);
  } finally {
    config.YOUTUBE_API_KEY = originalKey;
    globalThis.fetch = originalFetch;
  }
});
