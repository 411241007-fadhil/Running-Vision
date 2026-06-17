const apiUrl =
  process.env.API_INTERNAL_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:4000/api/v1";

async function request(path, fallback) {
  try {
    const response = await fetch(`${apiUrl}${path}`, {
      cache: "no-store",
      headers: { accept: "application/json" },
    });

    if (!response.ok) {
      return fallback;
    }

    const payload = await response.json();
    return payload.data ?? fallback;
  } catch {
    return fallback;
  }
}

export function getHomeContent() {
  return request("/content/home", { stories: [], watch: [] });
}

export function getIdeas() {
  return request("/ideas", []);
}

export function getArticles() {
  return request("/articles", []);
}

export function getMusic() {
  return request("/music", []);
}

export function getVideos() {
  return request("/videos", []);
}

function searchCategory(item, source) {
  if (source === "Music" || source === "Video") return source;

  const text = [
    item.title,
    item.category,
    item.excerpt,
    item.summary,
    item.description,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  if (text.includes("community") || text.includes("komunitas")) {
    return "Community";
  }

  if (
    text.includes("nutrisi") ||
    text.includes("makanan") ||
    text.includes("nutrition") ||
    text.includes("recovery")
  ) {
    return "Nutrition";
  }

  if (
    text.includes("training") ||
    text.includes("latihan") ||
    text.includes("pemula") ||
    text.includes("stamina") ||
    text.includes("napas") ||
    text.includes("kram")
  ) {
    return "Training";
  }

  if (
    text.includes("gear") ||
    text.includes("sepatu") ||
    text.includes("jaket") ||
    text.includes("perlengkapan") ||
    text.includes("brand") ||
    text.includes("distributor") ||
    text.includes("merawat")
  ) {
    return "Gear";
  }

  return "Running";
}

function searchItem(item, source, fallbackHref) {
  const href = item.externalUrl ?? item.youtubeUrl ?? fallbackHref;

  return {
    ...item,
    category: item.category ?? "General",
    searchCategory: searchCategory(item, source),
    source,
    description: item.description ?? item.summary ?? item.excerpt ?? "",
    href,
    external: Boolean(item.externalUrl || item.youtubeUrl),
  };
}

export async function getSearchIndex() {
  const [home, ideas, articles, music, videos] = await Promise.all([
    getHomeContent(),
    getIdeas(),
    getArticles(),
    getMusic(),
    getVideos(),
  ]);

  return [
    ...(home.stories ?? []).map((item) => searchItem(item, "Article", "/")),
    ...ideas.map((item) => searchItem(item, "Ideas", "/ideas")),
    ...articles.map((item) => searchItem(item, "Article", "/article")),
    ...music.map((item) => searchItem(item, "Music", "/music")),
    ...videos.map((item) => searchItem(item, "Video", "/")),
  ];
}