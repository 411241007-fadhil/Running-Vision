"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { contentDescription } from "../descriptions";

const categories = [
  "Semua",
  "Running",
  "Gear",
  "Nutrition",
  "Training",
  "Community",
  "Music",
  "Video",
];

function normalize(value) {
  return value
    .toLocaleLowerCase("id")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

// Search results carry a different item shape than the dedicated video
// objects in VideoCard.js (no reliable `slug` to key off of), so video
// descriptions here are resolved by matching keywords in the title/brand
// instead. Kept as its own function so the per-result render stays readable.
function resolveVideoDescription(item) {
  const titleLower = item.title ? item.title.toLowerCase() : "";
  const brandLower = item.brand ? item.brand.toLowerCase() : "";

  if (titleLower.includes("ultra")) {
    return "Cerita ultra Satisfy tentang eksplorasi dan jarak jauh.";
  }
  if (titleLower.includes("community")) {
    return "Video komunitas ON tentang budaya lari yang inklusif.";
  }
  if (titleLower.includes("on") || brandLower.includes("on")) {
    return "Cerita ON tentang inovasi, gerak, dan teknologi lari.";
  }
  if (titleLower.includes("saysky") || brandLower.includes("saysky")) {
    return "Kampanye Saysky tentang energi olahraga dan kebersamaan.";
  }
  if (titleLower.includes("janji") || brandLower.includes("janji")) {
    return "Janji mengajak pelari menikmati alam dan ketahanan.";
  }
  if (titleLower.includes("norda") || brandLower.includes("norda")) {
    return "Film Norda menyoroti trail, daya tahan, dan medan keras.";
  }
  if (titleLower.includes("tracksmith") || brandLower.includes("tracksmith")) {
    return "Film Tracksmith tentang budaya lari dan latihan disiplin.";
  }
  if (titleLower.includes("satisfy") || brandLower.includes("satisfy")) {
    return "Kampanye Satisfy tentang gerak bebas dan gaya hidup pelari.";
  }
  return "Tonton kurasi konten video kreatif dan cerita inspiratif dari Running Vision.";
}

// Resolves the description shown under a search result card: videos get a
// curated sentence (see resolveVideoDescription), everything else falls back
// to contentDescription() and finally a generic blurb if that's empty too.
function resolveResultDescription(item) {
  const isVideo = item.searchCategory === "Video" || item.category === "Video";

  if (isVideo) return resolveVideoDescription(item);

  return (
    contentDescription(item) ||
    "Eksplorasi cerita, panduan, dan insight seputar dunia lari dari komunitas Running Vision."
  );
}

export function ContentSearch({ items = [] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");
  const deferredQuery = useDeferredValue(query);
  const active = Boolean(deferredQuery.trim()) || category !== "Semua";

  const results = useMemo(() => {
    const term = normalize(deferredQuery);

    return items.filter((item) => {
      const matchesCategory =
        category === "Semua" || item.searchCategory === category;
      const description = contentDescription(item);
      const searchable = normalize(
        [
          item.title,
          item.category,
          item.searchCategory,
          item.source,
          description,
          item.artist,
          item.brand,
        ]
          .filter(Boolean)
          .join(" "),
      );

      return matchesCategory && (!term || searchable.includes(term));
    });
  }, [category, deferredQuery, items]);

  function resetSearch() {
    setQuery("");
    setCategory("Semua");
  }

  return (
    <section
      id="content-search"
      className="page-shell page-reveal mt-20 scroll-mt-32 md:mt-24"
      aria-labelledby="content-search-title"
    >
      <div className="search-panel">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="section-eyebrow">Explore Running Vision</p>
            <h2 id="content-search-title" className="section-title">
              Cari konten
            </h2>
            <p className="content-description section-description">
              Temukan artikel, ideas, playlist, dan video tanpa reload halaman.
            </p>
          </div>

          <div className="search-box">
            <label htmlFor="running-vision-search" className="sr-only">
              Cari artikel, ideas, music, atau video
            </label>
            <input
              id="running-vision-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari artikel, ideas, music, atau video..."
              className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-neutral-500"
            />
            {active && (
              <button
                type="button"
                onClick={resetSearch}
                className="border-l border-black/15 px-4 text-xs font-semibold uppercase tracking-wide hover:bg-neon"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        <div
          className="mt-6 flex gap-2 overflow-x-auto pb-2"
          aria-label="Filter kategori konten"
        >
          {categories.map((item) => {
            const selected = category === item;

            return (
              <button
                key={item}
                type="button"
                aria-pressed={selected}
                onClick={() => setCategory(item)}
                className={`category-chip ${
                  selected ? "category-chip-active" : "bg-white hover:bg-neon"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        {active && (
          <div className="mt-8" aria-live="polite">
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-600">
              {results.length} hasil ditemukan
            </p>

            {results.length ? (
              <div className="mt-4 grid gap-x-6 md:grid-cols-2">
                {results.map((item) => {
                  const desc = resolveResultDescription(item);

                  return (
                    <a
                      key={`${item.source}-${item.slug}`}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="search-result group"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-neon px-2.5 py-1 text-[11px] font-semibold uppercase">
                          {item.searchCategory}
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">
                          {item.source}
                        </span>
                      </div>
                      <h3 className="mt-3 text-base font-bold leading-snug tracking-tight transition-opacity duration-300 group-hover:opacity-65">
                        {item.title}
                      </h3>
                      <p className="content-description mt-2 line-clamp-2">
                        {desc}
                      </p>
                    </a>
                  );
                })}
              </div>
            ) : (
              <p className="mt-6 text-lg font-bold">Konten tidak ditemukan</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}